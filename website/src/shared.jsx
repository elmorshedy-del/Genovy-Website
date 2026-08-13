/* eslint-disable react-refresh/only-export-components */

import { useState, useEffect, useRef, useMemo, useCallback, useLayoutEffect } from 'react'
import { HPO_TERMS, CASES } from './data.js'

// ─── Knowledge graph (real data, lightweight 3D projection, no three.js) ──────
// Every node is a real HPO term, gene, or disease from data.js — nothing here
// is randomly generated. The rotation is animated by writing geometry straight
// to the SVG nodes: re-rendering ~60 elements through React on every frame
// pegged the main thread hard enough for mobile browsers to kill the tab.

const FOV = 520

function project(p, rot, w, h) {
  const cy = Math.cos(rot.y), sy = Math.sin(rot.y)
  const cx = Math.cos(rot.x), sx = Math.sin(rot.x)
  const x1 = p.x * cy - p.z * sy
  const z1 = p.x * sy + p.z * cy
  const y1 = p.y * cx - z1 * sx
  const z2 = p.y * sx + z1 * cx
  const k = FOV / (FOV + z2)
  return { x: w / 2 + x1 * k, y: h / 2 + y1 * k, z: z2, s: k }
}

function buildGraph() {
  const hpos = HPO_TERMS.slice(0, 8)
  const nodes = []
  const R = 160
  hpos.forEach((it, i) => {
    const a = (i / hpos.length) * Math.PI * 2
    nodes.push({
      id: `hpo:${it.id}`, label: it.label, kind: 'hpo',
      pos: { x: Math.cos(a) * R * 1.1, y: Math.sin(a) * R * 0.85, z: -R * 0.9 },
    })
  })
  CASES.forEach((c, i) => {
    const a = (i / CASES.length) * Math.PI * 2 + 0.3
    nodes.push({ id: `gene:${c.gene}`, label: c.gene, kind: 'gene', pos: { x: Math.cos(a) * 60, y: Math.sin(a) * 40, z: 0 } })
  })
  CASES.forEach((c, i) => {
    const a = (i / CASES.length) * Math.PI * 2 + 0.7
    nodes.push({ id: `dis:${c.disease}`, label: c.disease, kind: 'disease', pos: { x: Math.cos(a) * R * 1.15, y: Math.sin(a) * R * 0.8, z: R * 0.9 } })
  })

  const indexOf = Object.fromEntries(nodes.map((n, i) => [n.id, i]))
  const edges = []
  CASES.forEach(c => {
    const gi = indexOf[`gene:${c.gene}`]
    c.phenotypes.forEach(hp => {
      const hi = indexOf[`hpo:${hp}`]
      if (hi !== undefined && gi !== undefined) edges.push({ ai: hi, bi: gi })
    })
    const di = indexOf[`dis:${c.disease}`]
    if (gi !== undefined && di !== undefined) edges.push({ ai: gi, bi: di })
  })
  return { nodes, edges }
}

const RADIUS = { gene: 7, disease: 6, hpo: 4 }

export function KnowledgeGraph({
  palette, autoRotate = true, showLabels = true, rotationSpeed = 0.1,
  width = 1000, height = 620, interactive = true,
}) {
  const { nodes, edges } = useMemo(() => buildGraph(), [])

  const svgRef = useRef(null)
  const edgePathRef = useRef(null)
  const nodeRefs = useRef([])
  const textRefs = useRef([])
  const haloRef = useRef(null)

  const rot = useRef({ x: -0.35, y: 0.2 })
  const hover = useRef(-1)
  const pointer = useRef({ down: false, lx: 0, ly: 0 })
  const rafRef = useRef()
  const lastT = useRef(0)
  const lastPaint = useRef(0)

  const [onScreen, setOnScreen] = useState(false)

  // Writes the current rotation into the DOM. No React state, no reconciliation.
  // Geometry goes through one path `d` for every edge and a single `transform`
  // per node — setting cx/cy/r/font-size individually forces SVG layout and
  // text reshaping on every frame, which is what made this unusable on phones.
  const paint = useCallback(() => {
    const proj = nodes.map(n => project(n.pos, rot.current, width, height))

    const path = edgePathRef.current
    if (path) {
      let d = ''
      for (let i = 0; i < edges.length; i++) {
        const a = proj[edges[i].ai], b = proj[edges[i].bi]
        d += `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`
      }
      path.setAttribute('d', d)
    }

    for (let i = 0; i < nodes.length; i++) {
      const p = proj[i]
      const g = nodeRefs.current[i]
      if (!g) continue
      g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${p.s.toFixed(3)})`)
      g.setAttribute('opacity', Math.max(0.35, Math.min(1, 0.55 + p.s * 0.5)).toFixed(2))
    }

    const halo = haloRef.current
    const hi = hover.current
    if (halo && hi >= 0) {
      const p = proj[hi]
      halo.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${p.s.toFixed(3)})`)
    }
  }, [nodes, edges, width, height])

  // Label/halo visibility only changes on hover, so keep it out of the frame loop.
  const applyHover = useCallback(() => {
    for (let i = 0; i < nodes.length; i++) {
      const t = textRefs.current[i]
      if (t) t.setAttribute('display', nodes[i].kind !== 'hpo' || hover.current === i ? 'inline' : 'none')
    }
    const halo = haloRef.current
    if (halo) halo.setAttribute('display', hover.current >= 0 ? 'inline' : 'none')
  }, [nodes])

  useLayoutEffect(() => { applyHover(); paint() }, [paint, applyHover])

  // Several of these graphs are mounted at once; only animate the visible one.
  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.01 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!autoRotate || !onScreen) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    // Phones get a slightly lower repaint rate; the rotation is slow enough
    // that it still reads as continuous.
    const fps = window.matchMedia?.('(max-width: 768px)').matches ? 24 : 30
    const minDelta = 1000 / fps
    lastT.current = performance.now()
    lastPaint.current = 0

    const tick = () => {
      rafRef.current = requestAnimationFrame(tick)
      const now = performance.now()
      if (now - lastPaint.current < minDelta) return
      const dt = (now - lastT.current) / 1000
      lastT.current = now
      lastPaint.current = now
      if (!pointer.current.down) {
        rot.current = { x: rot.current.x, y: rot.current.y + dt * rotationSpeed }
        paint()
      }
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [autoRotate, rotationSpeed, onScreen, paint])

  const onDown = e => { if (interactive) pointer.current = { down: true, lx: e.clientX, ly: e.clientY } }
  const onMove = e => {
    if (!pointer.current.down) return
    const dx = e.clientX - pointer.current.lx
    const dy = e.clientY - pointer.current.ly
    pointer.current.lx = e.clientX
    pointer.current.ly = e.clientY
    rot.current = {
      x: Math.max(-1.2, Math.min(0.4, rot.current.x - dy * 0.005)),
      y: rot.current.y + dx * 0.005,
    }
    paint()
  }
  const onUp = () => { pointer.current.down = false }
  const setHover = i => { hover.current = i; applyHover(); paint() }

  return (
    <svg ref={svgRef} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet"
      style={{ width: '100%', height: '100%', display: 'block', cursor: interactive ? 'grab' : 'default', touchAction: 'none' }}
      onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}>
      <defs>
        <radialGradient id="gnv-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.halo || palette.hpo} stopOpacity="0.45" />
          <stop offset="100%" stopColor={palette.halo || palette.hpo} stopOpacity="0" />
        </radialGradient>
      </defs>

      {palette.bg && <rect width={width} height={height} fill={palette.bg} />}
      {palette.grid && <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke={palette.grid} strokeWidth="1" />}

      <g ref={haloRef} display="none">
        <circle r={22} fill="url(#gnv-halo)" />
      </g>

      <path ref={edgePathRef} stroke={palette.edge} strokeWidth={0.9} fill="none" opacity={0.28} />

      <g>
        {nodes.map((n, i) => {
          const r = RADIUS[n.kind] ?? 5
          return (
            <g key={n.id} ref={el => { nodeRefs.current[i] = el }}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => { if (hover.current === i) setHover(-1) }}
              style={{ cursor: 'pointer' }}>
              <circle r={r} fill={palette[n.kind] || palette.gene}
                stroke={palette.stroke || 'none'} strokeWidth="0.5" />
              {showLabels && (
                <text ref={el => { textRefs.current[i] = el }} display="none"
                  x={r + 6} y={3} fontSize={10}
                  fontFamily={palette.font || 'ui-monospace, monospace'}
                  fontWeight={n.kind === 'gene' ? 600 : 400}
                  fill={palette.label} style={{ pointerEvents: 'none' }}>
                  {n.label}
                </text>
              )}
            </g>
          )
        })}
      </g>

      {palette.legend !== false && (
        <g fontFamily={palette.font || 'ui-monospace, monospace'} fontSize="10" fill={palette.sub || palette.label} opacity="0.7">
          <circle cx={20} cy={height - 46} r={3} fill={palette.hpo} /><text x={30} y={height - 43}>Phenotype</text>
          <circle cx={20} cy={height - 28} r={4} fill={palette.gene} /><text x={30} y={height - 25}>Gene</text>
          <circle cx={20} cy={height - 10} r={4} fill={palette.disease} /><text x={30} y={height - 7}>Disease</text>
        </g>
      )}
    </svg>
  )
}

// ─── DNA helix — thin decorative rail used around the hero ────────────────────

export function DnaHelix({ color = '#0b0b0b', accent = '#ff5c2b', width = 100, height = 600 }) {
  const points = useMemo(() => {
    const turns = 4, steps = 60
    const out = []
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const phase = t * turns * Math.PI * 2
      out.push({ y: t * height, x1: width / 2 + Math.cos(phase) * width / 3, x2: width / 2 - Math.cos(phase) * width / 3, d: Math.cos(phase) })
    }
    return out
  }, [width, height])

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ display: 'block', width: '100%', height: '100%' }} aria-hidden>
      {points.filter((_, i) => i % 2 === 0).map((p, i) => (
        <line key={`r${i}`} x1={p.x1} y1={p.y} x2={p.x2} y2={p.y} stroke={accent} strokeWidth={p.d > 0 ? 1.4 : 0.6} opacity={Math.abs(p.d) * 0.4 + 0.2} />
      ))}
      <path d={points.map((p, i) => `${i ? 'L' : 'M'}${p.x1},${p.y}`).join(' ')} stroke={color} strokeWidth="1.6" fill="none" />
      <path d={points.map((p, i) => `${i ? 'L' : 'M'}${p.x2},${p.y}`).join(' ')} stroke={color} strokeWidth="1.6" fill="none" opacity="0.6" />
    </svg>
  )
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useInView(threshold = 0.2) {
  const ref = useRef()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

export function useCountUp(target, duration = 1600, go = false) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!go) return
    let raf = 0
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      raf = requestAnimationFrame(() => setVal(target))
      return () => cancelAnimationFrame(raf)
    }
    let start = null
    const tick = ts => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setVal(Math.floor((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [go, target, duration])
  return val
}

export function Counter({ value, suffix = '', prefix = '' }) {
  const ref = useRef()
  const [go, setGo] = useState(false)
  const count = useCountUp(value, 1600, go)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); obs.disconnect() } }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}

// ─── Buttons ────────────────────────────────────────────────────────────────

export function PrimaryBtn({ href, children, onClick }) {
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} onClick={onClick} className="btn-primary">{children}</Tag>
}

export function GhostBtn({ href, children, onClick }) {
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} onClick={onClick} className="btn-ghost">{children}</Tag>
}

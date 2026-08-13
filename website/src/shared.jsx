/* eslint-disable react-refresh/only-export-components */

import { useState, useEffect, useRef, useMemo } from 'react'
import { HPO_TERMS, CASES } from './data.js'

// ─── Knowledge graph (real data, lightweight 3D projection, no three.js) ──────
// Every node is a real HPO term, gene, or disease from data.js — nothing here
// is randomly generated. A slow ambient rotation keeps it legible as a live
// instrument rather than a static illustration; drag to inspect it by hand.

function project(p, rot, w, h, fov) {
  const cy = Math.cos(rot.y), sy = Math.sin(rot.y)
  const cx = Math.cos(rot.x), sx = Math.sin(rot.x)
  const x1 = p.x * cy - p.z * sy
  const z1 = p.x * sy + p.z * cy
  const y1 = p.y * cx - z1 * sx
  const z2 = p.y * sx + z1 * cx
  const k = fov / (fov + z2)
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
  const edges = []
  CASES.forEach(c => {
    c.phenotypes.forEach(hp => {
      const h = nodes.find(n => n.id === `hpo:${hp}`)
      const g = nodes.find(n => n.id === `gene:${c.gene}`)
      if (h && g) edges.push({ a: h.id, b: g.id })
    })
    const g = nodes.find(n => n.id === `gene:${c.gene}`)
    const d = nodes.find(n => n.id === `dis:${c.disease}`)
    if (g && d) edges.push({ a: g.id, b: d.id })
  })
  return { nodes, edges }
}

export function KnowledgeGraph({
  palette, autoRotate = true, showLabels = true, rotationSpeed = 0.1,
  width = 1000, height = 620, interactive = true,
}) {
  const { nodes, edges } = useMemo(() => buildGraph(), [])
  const [rot, setRot] = useState({ x: -0.35, y: 0.2 })
  const [hover, setHover] = useState(null)
  const rafRef = useRef()
  const pointer = useRef({ down: false, lx: 0, ly: 0 })
  const lastT = useRef(0)

  useEffect(() => {
    if (!autoRotate) return
    lastT.current = performance.now()
    const tick = () => {
      const now = performance.now()
      const dt = (now - lastT.current) / 1000
      lastT.current = now
      setRot(r => (pointer.current.down ? r : { x: r.x, y: r.y + dt * rotationSpeed }))
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [autoRotate, rotationSpeed])

  const onDown = e => { if (interactive) pointer.current = { down: true, lx: e.clientX, ly: e.clientY } }
  const onMove = e => {
    if (!pointer.current.down) return
    const dx = e.clientX - pointer.current.lx
    const dy = e.clientY - pointer.current.ly
    pointer.current.lx = e.clientX
    pointer.current.ly = e.clientY
    setRot(r => ({ x: Math.max(-1.2, Math.min(0.4, r.x - dy * 0.005)), y: r.y + dx * 0.005 }))
  }
  const onUp = () => { pointer.current.down = false }

  const FOV = 520
  const projected = nodes.map(n => ({ ...n, p: project(n.pos, rot, width, height, FOV) }))
  const byId = Object.fromEntries(projected.map(p => [p.id, p]))

  const sortedEdges = edges
    .map(e => ({ a: byId[e.a], b: byId[e.b] }))
    .filter(e => e.a && e.b)
    .sort((a, b) => (a.a.p.z + a.b.p.z) / 2 - (b.a.p.z + b.b.p.z) / 2)
  const sortedNodes = [...projected].sort((a, b) => a.p.z - b.p.z)
  const nodeColor = k => palette[k] || palette.gene

  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet"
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
      {sortedEdges.map((e, i) => {
        const depth = ((e.a.p.z + e.b.p.z) / 2) / 200
        const opacity = Math.max(0.06, Math.min(0.55, 0.4 - depth * 0.25))
        return <line key={i} x1={e.a.p.x} y1={e.a.p.y} x2={e.b.p.x} y2={e.b.p.y} stroke={palette.edge} strokeWidth={0.9} opacity={opacity} />
      })}
      {sortedNodes.map(n => {
        const col = nodeColor(n.kind)
        const r = n.kind === 'gene' ? 7 : n.kind === 'disease' ? 6 : 4
        const depthOpacity = Math.max(0.35, Math.min(1, 0.55 + n.p.s * 0.5))
        const isHover = hover === n.id
        return (
          <g key={n.id} onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(h => (h === n.id ? null : h))} style={{ cursor: 'pointer' }}>
            {isHover && <circle cx={n.p.x} cy={n.p.y} r={r * 4} fill="url(#gnv-halo)" />}
            <circle cx={n.p.x} cy={n.p.y} r={r * n.p.s} fill={col} opacity={depthOpacity} stroke={palette.stroke || 'none'} strokeWidth="0.5" />
            {showLabels && (n.kind !== 'hpo' || isHover) && (
              <text x={n.p.x + r * n.p.s + 6} y={n.p.y + 3}
                fontFamily={palette.font || 'ui-monospace, monospace'}
                fontSize={10 * Math.max(0.7, n.p.s)}
                fontWeight={n.kind === 'gene' ? 600 : 400}
                fill={palette.label} opacity={depthOpacity} style={{ pointerEvents: 'none' }}>
                {n.label}
              </text>
            )}
          </g>
        )
      })}
      {!hover && palette.legend !== false && (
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
  const turns = 4, steps = 60
  const points = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const y = t * height
    const phase = t * turns * Math.PI * 2
    points.push({ y, x1: width / 2 + Math.cos(phase) * width / 3, x2: width / 2 - Math.cos(phase) * width / 3, d: Math.cos(phase) })
  }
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
    let start = null
    const tick = ts => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      setVal(Math.floor((1 - Math.pow(1 - p, 3)) * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [go, target, duration])
  return val
}

export function Counter({ value, suffix = '', prefix = '' }) {
  const ref = useRef()
  const [go, setGo] = useState(false)
  const count = useCountUp(value, 1600, go)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setGo(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}

// ─── Buttons ────────────────────────────────────────────────────────────────

export function PrimaryBtn({ href, children, onClick }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} onClick={onClick} className="btn-primary">{children}</Tag>
  )
}

export function GhostBtn({ href, children, onClick }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} onClick={onClick} className="btn-ghost">{children}</Tag>
  )
}

import { useState, useEffect, useCallback } from 'react'
import { Mail, GitFork, FileText, ChevronDown, Check, ArrowRight, Stethoscope, Activity, Microscope } from 'lucide-react'
import { KnowledgeGraph, DnaHelix, useInView, Counter, PrimaryBtn, GhostBtn } from './shared.jsx'
import { SITE_LINKS } from './siteConfig.js'
import { HPO_TERMS, CASES, BENCH, GRAPH, MEET } from './data.js'

const HPO_BY_ID = Object.fromEntries(HPO_TERMS.map(h => [h.id, h]))

const GRAPH_PALETTE = {
  hpo: '#ff5c2b', gene: '#0b0b0b', disease: '#1f5ed1', edge: '#3a3a3a',
  halo: '#ff5c2b', label: '#0b0b0b', sub: '#3a3a3a', stroke: '#f2ece1',
  grid: 'rgba(11,11,11,0.06)', font: 'var(--mono)',
}

const GRAPH_PALETTE_DARK = {
  ...GRAPH_PALETTE, label: '#f2ece1', sub: '#b8b0a0', hpo: '#ff8a5c',
  gene: '#f2ece1', disease: '#5ca0ff', edge: '#777', stroke: '#0b0b0b',
}

// ─────────────────────────────────────────────────────────────────────────────
// NAV
// ─────────────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links = [
    { label: 'Method', href: '#platform' },
    { label: 'Evidence', href: '#evidence' },
    { label: 'Built for', href: '#usecases' },
    { label: 'Paper', href: SITE_LINKS.paper },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'nav-scrolled py-4' : 'py-6'}`}
      style={{ background: scrolled ? undefined : 'transparent' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2.5 group">
            <span className="w-2 h-2 rounded-full" style={{ background: 'var(--rust)' }} />
            <span className="text-2xl serif font-medium tracking-tight" style={{ color: 'var(--ink)' }}>Genovy</span>
            <span className="mono text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full border"
              style={{ borderColor: 'var(--ink)', color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
              Working paper
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a key={l.label} href={l.href} className="mono text-xs uppercase tracking-widest transition-colors"
                style={{ color: 'var(--ink-3)' }}
                onMouseEnter={e => (e.target.style.color = 'var(--rust)')}
                onMouseLeave={e => (e.target.style.color = 'var(--ink-3)')}
              >{l.label}</a>
            ))}
            <a href="#contact" className="mono text-xs uppercase tracking-widest px-4 py-2 rounded-full border transition-all"
              style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}>
              Request access
            </a>
          </div>
          <button className="md:hidden p-2 flex flex-col gap-1.5" onClick={() => setOpen(!open)} aria-label="Menu">
            {[1, 0.75, 0.5].map((w, i) => (
              <span key={i} className="block h-0.5 rounded" style={{ background: 'var(--ink)', width: `${w * 20}px` }} />
            ))}
          </button>
        </div>
        {open && (
          <div className="md:hidden mt-5 pb-5 pt-4 flex flex-col gap-5 border-t" style={{ borderColor: 'var(--line)' }}>
            {links.map(l => (
              <a key={l.label} href={l.href} className="mono text-xs uppercase tracking-widest" style={{ color: 'var(--ink-3)' }}
                onClick={() => setOpen(false)}>{l.label}</a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────────────────────────────────────

function Hero() {
  const [ref, vis] = useInView(0)

  return (
    <section id="hero" className="relative pt-32 sm:pt-36 pb-16 px-5 sm:px-10" style={{ background: 'var(--paper)' }}>
      <div ref={ref} className={`fade-up ${vis ? 'in' : ''} max-w-7xl mx-auto`}>
        <div className="flex justify-between mono text-[11px] tracking-widest uppercase pb-6 border-b"
          style={{ color: 'var(--ink-3)', borderColor: 'var(--ink)' }}>
          <span>N&deg; 01</span>
          <span>Genovy &mdash; a working paper</span>
          <span>2026</span>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-16 opacity-40 pointer-events-none">
            <DnaHelix color="var(--ink)" accent="var(--rust)" height={700} />
          </div>
          <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-16 opacity-40 pointer-events-none">
            <DnaHelix color="var(--ink)" accent="var(--blue)" height={700} />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-14 pb-6 text-center">
            <span className="serif font-medium leading-[0.9] tracking-tight" style={{ fontSize: 'clamp(52px, 10vw, 150px)', color: 'var(--ink)' }}>Symptom</span>
            <svg viewBox="0 0 120 40" className="w-16 sm:w-24" style={{ height: 'clamp(20px, 2.5vw, 36px)' }}>
              <path d="M0,20 Q40,0 80,20 T120,20" stroke="var(--rust)" strokeWidth="2.2" fill="none" />
              <path d="M108,14 L120,20 L108,26" stroke="var(--rust)" strokeWidth="2.2" fill="none" />
            </svg>
            <span className="serif font-medium leading-[0.9] tracking-tight" style={{ fontSize: 'clamp(52px, 10vw, 150px)', color: 'var(--ink)' }}>diagnosis.</span>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end gap-6 px-2 sm:px-10 pb-8">
            <span className="serif italic font-normal" style={{ fontSize: 'clamp(34px, 5vw, 80px)', color: 'var(--rust)', lineHeight: 1 }}>In seconds.</span>
            <span className="mono text-xs sm:text-sm tracking-widest uppercase max-w-xs text-center sm:text-right" style={{ color: 'var(--ink-3)' }}>
              No sequencing. No specialist. No wait.
            </span>
          </div>

          <div className="relative border-t border-b" style={{ borderColor: 'var(--ink)', background: 'var(--paper-light)' }}>
            <div className="absolute inset-0 pointer-events-none" style={{
              background: 'radial-gradient(ellipse at 20% 30%, rgba(255,92,43,0.08), transparent 55%), radial-gradient(ellipse at 80% 70%, rgba(31,94,209,0.06), transparent 55%)',
            }} />
            <div className="aspect-[16/9] sm:aspect-[16/7]">
              <KnowledgeGraph palette={GRAPH_PALETTE} width={1100} height={480} rotationSpeed={0.08} />
            </div>
            <div className="absolute left-4 sm:left-6 bottom-3 sm:bottom-4 mono text-[10px] uppercase tracking-widest px-2.5 py-1.5 border"
              style={{ color: 'var(--ink-3)', background: 'var(--paper)', borderColor: 'var(--ink)' }}>
              Fig. &alpha; &middot; live knowledge graph &middot; drag to rotate
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 items-start pt-10 border-t" style={{ borderColor: 'var(--ink)' }}>
          <div>
            <p className="serif" style={{ fontSize: 'clamp(19px, 2.2vw, 26px)', lineHeight: 1.5, color: 'var(--ink-2)' }}>
              Genovy is a phenotype-driven diagnostic engine for rare disease. Give it a patient's
              standardized HPO terms and it returns a ranked, source-auditable list of candidate
              genes &mdash; <strong style={{ color: 'var(--rust)', fontWeight: 500 }}>the right gene at rank one or two in more than half of published cases.</strong>
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <PrimaryBtn href="#evidence">See the evidence</PrimaryBtn>
              <GhostBtn href="#platform">How it works <ArrowRight size={14} /></GhostBtn>
            </div>
          </div>
          <div className="text-center lg:text-right">
            <div className="serif font-medium leading-none" style={{ fontSize: 'clamp(64px, 9vw, 110px)', color: 'var(--ink)', letterSpacing: '-0.03em' }}>
              92<span style={{ color: 'var(--rust)', fontSize: '0.5em', verticalAlign: 'super' }}>%</span>
            </div>
            <div className="mono text-[11px] uppercase tracking-widest mt-2" style={{ color: 'var(--ink-3)' }}>
              recall &middot; 100-case phenotype-only benchmark
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// PROBLEM
// ─────────────────────────────────────────────────────────────────────────────

const STATS = [
  { value: 300, suffix: 'M+', label: 'people living with a rare disease worldwide' },
  { value: 7, prefix: 'Up to ', suffix: ' years', label: 'average time to a correct diagnosis' },
  { value: 7000, suffix: '+', label: 'known rare diseases, most genetically driven' },
]

function Problem() {
  const [ref, vis] = useInView(0.15)
  return (
    <section className="border-t" style={{ background: 'var(--paper-light)', borderColor: 'var(--ink)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div ref={ref} className={`fade-up ${vis ? 'in' : ''}`}>
          <div className="kicker mb-8">/ The problem</div>
          <h2 className="serif font-medium mb-14 leading-[0.98]" style={{ fontSize: 'clamp(36px, 6vw, 76px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            The rarest diseases<br />have the longest waits.
          </h2>

          <div className="flex flex-col border-t mb-14" style={{ borderColor: 'var(--ink)' }}>
            {STATS.map(s => (
              <div key={s.label} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8 py-6 border-b" style={{ borderColor: 'var(--line)' }}>
                <div className="serif font-medium" style={{ fontSize: 'clamp(36px, 4.5vw, 52px)', color: 'var(--ink)', letterSpacing: '-0.02em', minWidth: '180px' }}>
                  {s.prefix || ''}<Counter value={s.value} suffix={s.suffix} />
                </div>
                <span className="mono text-xs uppercase tracking-widest" style={{ color: 'var(--ink-3)' }}>{s.label}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl">
            <p className="serif" style={{ fontSize: '19px', lineHeight: 1.6, color: 'var(--ink-2)' }}>
              Sequencing is routine. Phenotyping has been standardized through shared ontologies.
              Computational methods now rank candidate genes with genuine skill. Almost all of that
              effort has gone into the algorithm &mdash; comparing a patient against a catalogue of
              diseases and ordering the possibilities well. <em>Far less attention has gone into the
              catalogue itself.</em>
            </p>
            <p className="serif" style={{ fontSize: '19px', lineHeight: 1.6, color: 'var(--ink-2)' }}>
              Most of what is known about rare disease has never been converted into a form a machine
              can reason over. It lives in prose &mdash; expert reviews, case series, the discussion
              sections of papers, and the judgment of specialists who have managed a disorder for
              twenty years. The structured databases the field runs on are a summary of that
              knowledge, and a lossy one. Genovy exists to close that gap.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// METHOD
// ─────────────────────────────────────────────────────────────────────────────

function Platform() {
  const [ref, vis] = useInView(0.1)
  const c = CASES[0]

  return (
    <section id="platform" className="border-t" style={{ background: 'var(--paper)', borderColor: 'var(--ink)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div ref={ref} className={`fade-up ${vis ? 'in' : ''}`}>
          <div className="kicker mb-8 text-center">/ The method</div>
          <h2 className="serif font-medium mb-16 text-center leading-[0.98]" style={{ fontSize: 'clamp(34px, 5vw, 58px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            Phenotype in.<br /><em>Ranked diagnosis out.</em>
          </h2>

          <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 md:gap-4 items-stretch">
            <div className="border p-7 flex flex-col" style={{ borderColor: 'var(--ink)', background: 'var(--paper-light)' }}>
              <div className="mono text-[11px] tracking-widest font-bold mb-2" style={{ color: 'var(--rust)' }}>01</div>
              <div className="serif text-2xl font-medium mb-5" style={{ color: 'var(--ink)' }}>Phenotypes</div>
              <ul className="flex flex-col">
                {c.phenotypes.map(hp => (
                  <li key={hp} className="flex flex-col gap-0.5 py-2 border-t first:border-t-0" style={{ borderColor: 'var(--line)' }}>
                    <b className="mono text-[11px] font-semibold" style={{ color: 'var(--rust)' }}>{hp}</b>
                    <span className="text-sm" style={{ color: 'var(--ink-2)' }}>{HPO_BY_ID[hp]?.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden md:flex items-center justify-center">
              <svg viewBox="0 0 60 20" width="48" height="16"><path d="M0,10 L50,10 M42,4 L50,10 L42,16" stroke="var(--ink)" strokeWidth="1.5" fill="none" /></svg>
            </div>

            <div className="border p-7 flex flex-col" style={{ borderColor: 'var(--ink)', background: 'var(--paper-light)' }}>
              <div className="mono text-[11px] tracking-widest font-bold mb-2" style={{ color: 'var(--rust)' }}>02</div>
              <div className="serif text-2xl font-medium mb-5" style={{ color: 'var(--ink)' }}>Graph search</div>
              <div className="flex-1 min-h-[160px] border mb-4" style={{ borderColor: 'var(--line)', background: 'var(--paper)' }}>
                <KnowledgeGraph palette={GRAPH_PALETTE} width={380} height={240} rotationSpeed={0.16} interactive={false} showLabels={false} />
              </div>
              <div className="flex justify-between mono text-[11px] tracking-wide" style={{ color: 'var(--ink-3)' }}>
                <span>{GRAPH.diseases.toLocaleString()} diseases</span>
                <span>{GRAPH.genes.toLocaleString()} genes</span>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center">
              <svg viewBox="0 0 60 20" width="48" height="16"><path d="M0,10 L50,10 M42,4 L50,10 L42,16" stroke="var(--ink)" strokeWidth="1.5" fill="none" /></svg>
            </div>

            <div className="border p-7 flex flex-col" style={{ borderColor: 'var(--ink)', background: 'var(--paper-light)' }}>
              <div className="mono text-[11px] tracking-widest font-bold mb-2" style={{ color: 'var(--rust)' }}>03</div>
              <div className="serif text-2xl font-medium mb-5" style={{ color: 'var(--ink)' }}>Ranked genes</div>
              <ol className="flex flex-col">
                {CASES.slice(0, 4).map((cs, i) => (
                  <li key={cs.gene} className="grid grid-cols-[24px_1fr] gap-x-3 gap-y-0.5 py-2.5 border-t first:border-t-0 items-baseline" style={{ borderColor: 'var(--line)' }}>
                    <span className="mono text-[11px]" style={{ color: 'var(--ink-4)' }}>#{i + 1}</span>
                    <span className="mono font-semibold" style={{ color: 'var(--rust)', fontSize: '16px' }}>{cs.gene}</span>
                    <span />
                    <span className="text-xs" style={{ color: 'var(--ink-3)' }}>{cs.disease}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto mt-16 pt-12 border-t" style={{ borderColor: 'var(--line)' }}>
            <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--ink-2)' }}>
              Every relationship in the graph &mdash; a phenotype, a qualifier, a differential, a
              contraindication &mdash; is stored as the same atomic unit: a typed relation between
              identified entities, carrying its own qualifiers and its own evidence. A finding that is
              congenital and obligate is not the same fact as one that is late-onset and occasional.
            </p>
            <p style={{ fontSize: '16px', lineHeight: 1.7, color: 'var(--ink-2)' }}>
              Genovy keeps that distinction through scoring rather than collapsing it into a single
              yes/no association, the way most structured rare-disease databases do. Each atom also
              carries its own provenance &mdash; the source it came from, down to the sentence &mdash;
              so any single claim can be audited on its own.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// EVIDENCE
// ─────────────────────────────────────────────────────────────────────────────

function Evidence() {
  const [ref, vis] = useInView(0.1)

  return (
    <section id="evidence" className="border-t" style={{ background: 'var(--paper-light)', borderColor: 'var(--ink)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div ref={ref} className={`fade-up ${vis ? 'in' : ''}`}>
          <div className="kicker mb-8 text-center">/ The evidence</div>
          <h2 className="serif font-medium mb-6 text-center leading-[0.98]" style={{ fontSize: 'clamp(34px, 5vw, 58px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            Genovy vs. Exomiser.<br />100 cases. <em>Phenotype-only.</em>
          </h2>
          <p className="serif text-center max-w-2xl mx-auto mb-16" style={{ fontSize: '18px', color: 'var(--ink-3)', lineHeight: 1.6 }}>
            Evaluated on real Phenopacket cases against Exomiser, the field's established
            phenotype-driven baseline, using phenotype input alone &mdash; no variant or sequencing data.
          </p>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10">
            <div className="border p-7 sm:p-9" style={{ borderColor: 'var(--ink)', background: 'var(--paper)' }}>
              <div className="mono text-[11px] uppercase tracking-widest pb-4 mb-6 border-b" style={{ color: 'var(--ink-3)', borderColor: 'var(--ink)' }}>
                Genovy (dark) vs. Exomiser (rust) &middot; {BENCH.cases} cases &middot; phenotype-only
              </div>
              <div className="flex flex-col gap-5">
                {BENCH.metrics.map(m => (
                  <div key={m.key} className="grid grid-cols-[60px_1fr] gap-4 items-center">
                    <div className="mono text-xs font-semibold" style={{ color: 'var(--ink)' }}>{m.key}</div>
                    <div className="flex flex-col gap-1">
                      <div className="h-5 flex items-center justify-end pr-2.5 mono text-[11px] font-semibold text-white" style={{ width: `${m.genovy}%`, minWidth: '38px', background: 'var(--ink)' }}>
                        {m.genovy}{m.key === 'MRR' ? '' : '%'}
                      </div>
                      <div className="h-5 flex items-center justify-end pr-2.5 mono text-[11px] font-semibold text-white" style={{ width: `${m.exomiser}%`, minWidth: '38px', background: 'var(--rust)' }}>
                        {m.exomiser}{m.key === 'MRR' ? '' : '%'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-5 justify-center">
              <div className="border-l-[3px] pl-5" style={{ borderColor: 'var(--rust)' }}>
                <div className="serif font-medium leading-none" style={{ fontSize: '56px', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
                  2 <small className="mono font-normal" style={{ fontSize: '18px', color: 'var(--ink-3)' }}>vs 7.5</small>
                </div>
                <p className="mt-2 text-sm" style={{ color: 'var(--ink-2)' }}>Median rank of the correct gene &mdash; not six scrolls down.</p>
              </div>
              <div className="border-l-[3px] pl-5" style={{ borderColor: 'var(--rust)' }}>
                <div className="serif font-medium leading-none" style={{ fontSize: '56px', color: 'var(--ink)', letterSpacing: '-0.02em' }}>2.3&times;</div>
                <p className="mt-2 text-sm" style={{ color: 'var(--ink-2)' }}>More often Genovy ranks the causal gene higher, when both systems find it.</p>
              </div>
              <div className="border-l-[3px] pl-5" style={{ borderColor: 'var(--rust)' }}>
                <div className="serif font-medium leading-none" style={{ fontSize: '56px', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
                  7<small className="mono font-normal" style={{ fontSize: '18px', color: 'var(--ink-3)' }}>/8</small>
                </div>
                <p className="mt-2 text-sm" style={{ color: 'var(--ink-2)' }}>Metrics Genovy leads on against Exomiser in this benchmark.</p>
              </div>
            </div>
          </div>

          <div className="mt-10 border p-6 sm:p-8 max-w-4xl mx-auto" style={{ borderColor: 'var(--line-strong)', background: 'var(--paper)' }}>
            <p style={{ fontSize: '15px', lineHeight: 1.7, color: 'var(--ink-2)' }}>
              <strong style={{ color: 'var(--ink)' }}>Where Exomiser still leads:</strong> total recall.
              Exomiser recovers the causal gene in 100% of cases against Genovy's 92%, finding it in
              eight cases Genovy currently misses. That gap traces to source coverage in the graph, not
              to the ranking method, and is the immediate object of ongoing work.
            </p>
          </div>

          <p className="mono text-xs text-center mt-10" style={{ color: 'var(--ink-3)' }}>
            100 published rare-disease cases &middot; phenotype-only input &middot; no variant or sequencing data used
          </p>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// BUILT FOR
// ─────────────────────────────────────────────────────────────────────────────

const USE_CASES = [
  {
    id: 'clinical',
    title: 'Clinical diagnosis',
    subtitle: 'A ranked candidate list before the first test is ordered.',
    body: "The average rare-disease patient waits years for a diagnosis while the responsible gene sits, already known, in disconnected literature. Genovy takes a structured phenotype profile and returns a ranked, inspectable candidate list before sequencing or specialist referral.",
    points: ['No sequencing required', 'Standard HPO coding', 'Every result sourced and explainable'],
    Icon: Stethoscope,
  },
  {
    id: 'pharma',
    title: 'Target discovery',
    subtitle: 'Query gene-disease-phenotype relationships directly.',
    body: "Because the graph links diseases, phenotypes, genes, variants, and trials in one inspectable structure, it supports target discovery, phenotype-based patient stratification, cross-disease mechanism overlap, and indication-adjacent hypothesis generation.",
    points: ['5,705 genes indexed', 'Cross-disease overlap analysis', 'Built on ClinGen, MONDO & OMIM'],
    Icon: Activity,
  },
  {
    id: 'research',
    title: 'Research acceleration',
    subtitle: 'A source-auditable baseline, not another hand-built map.',
    body: "Computational biology and rare-disease research teams can use the graph as a source-auditable baseline for phenotype-to-gene reasoning and cohort framing, without rebuilding the same relationship surface from primary literature by hand.",
    points: ['16,000+ HPO terms', 'Reproducible, sourced scoring', 'Benchmarked on 100 published cases'],
    Icon: Microscope,
  },
]

function UseCaseCard({ uc, i }) {
  const [ref, vis] = useInView(0.15)
  return (
    <div ref={ref} className={`fade-up ${vis ? 'in' : ''} border flex flex-col`} style={{ borderColor: 'var(--ink)', background: i % 2 === 0 ? 'var(--paper-light)' : 'var(--paper)' }}>
      <div className="p-8 sm:p-10 flex-1 flex flex-col">
        <div className="w-12 h-12 rounded-full flex items-center justify-center mb-8 border" style={{ borderColor: 'var(--ink)' }}>
          <uc.Icon size={20} style={{ color: 'var(--rust)' }} />
        </div>
        <div className="mono text-[11px] uppercase tracking-widest mb-3" style={{ color: 'var(--rust)' }}>0{i + 1}</div>
        <h3 className="serif font-medium mb-3" style={{ fontSize: '28px', color: 'var(--ink)', letterSpacing: '-0.01em' }}>{uc.title}</h3>
        <p className="mb-5 font-medium" style={{ fontSize: '15px', color: 'var(--ink-2)' }}>{uc.subtitle}</p>
        <p className="mb-8 flex-1" style={{ fontSize: '15px', lineHeight: 1.65, color: 'var(--ink-3)' }}>{uc.body}</p>
        <ul className="flex flex-col gap-2.5 pt-6 border-t" style={{ borderColor: 'var(--line)' }}>
          {uc.points.map(p => (
            <li key={p} className="flex items-center gap-3 text-sm" style={{ color: 'var(--ink-2)' }}>
              <Check size={13} style={{ color: 'var(--rust)' }} className="shrink-0" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function BuiltFor() {
  return (
    <section id="usecases" className="border-t" style={{ background: 'var(--paper)', borderColor: 'var(--ink)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div className="kicker mb-8 text-center">/ Built for</div>
        <h2 className="serif font-medium mb-16 text-center leading-[0.98]" style={{ fontSize: 'clamp(34px, 5vw, 58px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
          One graph.<br /><em>Three audiences.</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-0 border-t border-l" style={{ borderColor: 'var(--ink)' }}>
          {USE_CASES.map((uc, i) => (
            <div key={uc.id} className="border-r border-b" style={{ borderColor: 'var(--ink)' }}>
              <UseCaseCard uc={uc} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// DEMO
// ─────────────────────────────────────────────────────────────────────────────

const DEMO_DEFAULT = `HP:0001263 Global developmental delay
HP:0001250 Seizure
HP:0001252 Hypotonia
HP:0000252 Microcephaly
HP:0001274 Agenesis of corpus callosum`

const DEMO_RESULTS = [
  { rank: 1, gene: 'PPP2R1A', disease: 'Houge-Janssens syndrome 2', score: '0.159' },
  { rank: 2, gene: 'HNRNPC', disease: 'IDD, autosomal dominant 74', score: '0.134' },
  { rank: 3, gene: 'SCN1A', disease: 'Dravet syndrome', score: '0.128' },
  { rank: 4, gene: 'STXBP1', disease: 'DEE4', score: '0.119' },
  { rank: 5, gene: 'MECP2', disease: 'Rett syndrome', score: '0.112' },
]

function Demo() {
  const [input, setInput] = useState(DEMO_DEFAULT)
  const [results, setResults] = useState([])
  const [running, setRunning] = useState(false)
  const [expanded, setExpanded] = useState(null)

  const run = useCallback(() => {
    setResults([]); setExpanded(null); setRunning(true)
    setTimeout(() => {
      DEMO_RESULTS.forEach((r, i) => {
        setTimeout(() => {
          setResults(prev => [...prev, r])
          if (i === DEMO_RESULTS.length - 1) setRunning(false)
        }, i * 150)
      })
    }, 400)
  }, [])

  const [ref, vis] = useInView(0.1)

  return (
    <section className="border-t" style={{ background: 'var(--paper-light)', borderColor: 'var(--ink)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div ref={ref} className={`fade-up ${vis ? 'in' : ''}`}>
          <div className="kicker mb-8 text-center">/ Try it</div>
          <h2 className="serif font-medium mb-4 text-center leading-[0.98]" style={{ fontSize: 'clamp(32px, 5vw, 52px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            See Genovy in action.
          </h2>
          <p className="text-center mb-14" style={{ color: 'var(--ink-3)' }}>Enter HPO terms and get a ranked gene list. (Simulated demo.)</p>

          <div className="grid lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="border p-6 sm:p-8 flex flex-col" style={{ borderColor: 'var(--ink)', background: 'var(--paper)' }}>
              <label className="mono text-[11px] uppercase tracking-widest mb-4" style={{ color: 'var(--ink-3)' }}>Patient phenotypes</label>
              <textarea value={input} onChange={e => setInput(e.target.value)}
                className="w-full flex-1 min-h-[220px] mono text-sm resize-none outline-none p-4 mb-6 border"
                style={{ lineHeight: 1.8, background: 'var(--paper-light)', color: 'var(--ink-2)', borderColor: 'var(--line-strong)' }}
              />
              <button onClick={run} disabled={running} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
                {running ? 'Processing…' : 'Diagnose case'}
              </button>
            </div>

            <div className="border p-6 sm:p-8 flex flex-col min-h-[380px]" style={{ borderColor: 'var(--ink)', background: 'var(--paper)' }}>
              <div className="mono text-[11px] uppercase tracking-widest mb-6" style={{ color: 'var(--ink-3)' }}>Ranked candidates</div>

              {results.length === 0 && !running && (
                <div className="flex-1 flex flex-col items-center justify-center opacity-60" style={{ color: 'var(--ink-4)' }}>
                  <GitFork size={28} className="mb-4 opacity-60" />
                  <p className="text-sm">Awaiting phenotypes&hellip;</p>
                </div>
              )}
              {running && results.length === 0 && (
                <div className="flex-1 flex items-center justify-center">
                  <div className="w-7 h-7 border-2 rounded-full animate-spin" style={{ borderColor: 'var(--rust)', borderTopColor: 'transparent' }} />
                </div>
              )}

              <div className="space-y-3">
                {results.map(r => (
                  <div key={r.rank} className="result-row in">
                    <button onClick={() => setExpanded(expanded === r.rank ? null : r.rank)}
                      className="w-full text-left transition-all duration-200 border px-4 sm:px-5 py-4"
                      style={{ background: expanded === r.rank ? 'var(--rust-soft)' : 'var(--paper-light)', borderColor: expanded === r.rank ? 'var(--rust)' : 'var(--line-strong)' }}>
                      <div className="flex items-center justify-between pointer-events-none">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <span className="mono text-xs font-bold w-4" style={{ color: 'var(--ink-4)' }}>#{r.rank}</span>
                          <span className="serif font-medium" style={{ fontSize: '20px', color: 'var(--ink)' }}>{r.gene}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="mono text-xs px-2 py-1 border" style={{ color: 'var(--ink-3)', borderColor: 'var(--line-strong)' }}>{r.score}</span>
                          {expanded === r.rank ? <ChevronDown size={14} style={{ color: 'var(--rust)' }} /> : <Check size={14} style={{ color: 'var(--ink-4)' }} />}
                        </div>
                      </div>
                      <div className="mt-2 text-xs truncate pl-7 sm:pl-8" style={{ color: 'var(--ink-3)' }}>{r.disease}</div>
                    </button>
                    {expanded === r.rank && (
                      <div className="mt-1 px-4 py-3 text-xs tracking-wide border-t-0 border" style={{ color: 'var(--ink-2)', background: 'var(--paper)', borderColor: 'var(--line-strong)' }}>
                        Supported by: MONDO:0014605 &middot; Exact overlaps: 5 &middot; Sources: HPO, ClinGen, Orphadata
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// GRAPH (dark, inverted)
// ─────────────────────────────────────────────────────────────────────────────

function GraphSection() {
  const [ref, vis] = useInView(0.1)
  return (
    <section id="graph" style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div ref={ref} className={`fade-up ${vis ? 'in' : ''}`}>
          <div className="kicker mb-8" style={{ color: 'var(--rust)' }}>/ The graph</div>
          <h2 className="serif font-medium mb-14 leading-[0.98] max-w-3xl" style={{ fontSize: 'clamp(32px, 5vw, 58px)', color: 'var(--paper)', letterSpacing: '-0.02em' }}>
            Every answer <em style={{ color: 'var(--rust)' }}>traceable</em> to a primary source.
          </h2>

          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10 items-center">
            <div className="aspect-video" style={{ background: '#1a1a1a', border: '1px solid #333' }}>
              <KnowledgeGraph palette={GRAPH_PALETTE_DARK} width={1000} height={560} rotationSpeed={0.07} />
            </div>
            <aside>
              <div className="flex flex-col border-t border-b mb-8" style={{ borderColor: '#444' }}>
                {[[GRAPH.diseases.toLocaleString(), 'Diseases'], [GRAPH.genes.toLocaleString(), 'Genes'], [`${GRAPH.hpoTerms.toLocaleString()}+`, 'HPO terms']].map(([v, l]) => (
                  <div key={l} className="flex justify-between items-baseline py-4 border-t first:border-t-0" style={{ borderColor: '#222' }}>
                    <b className="serif font-medium" style={{ fontSize: '34px', letterSpacing: '-0.02em' }}>{v}</b>
                    <span className="mono text-[11px] uppercase tracking-widest" style={{ color: '#aaa' }}>{l}</span>
                  </div>
                ))}
              </div>
              <div className="mono text-[11px] uppercase tracking-widest mb-4" style={{ color: 'var(--rust)' }}>Built from</div>
              {GRAPH.sources.map(s => (
                <div key={s} className="serif py-2.5 border-t" style={{ fontSize: '17px', color: 'var(--paper)', borderColor: '#222' }}>
                  <span className="mono mr-2" style={{ color: 'var(--rust)' }}>/</span>{s}
                </div>
              ))}
            </aside>
          </div>

          <p className="mt-14 max-w-3xl" style={{ fontSize: '16px', lineHeight: 1.7, color: '#c5bfae' }}>
            Each relationship carries the chapter and section it came from, the source quotation
            itself, the characteristics of the evidence, and its quality-control state. Nothing in the
            graph is an orphan claim &mdash; any single assertion can be traced back to the sentence
            that produced it, without reconstructing the document around it.
          </p>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT / CONTACT
// ─────────────────────────────────────────────────────────────────────────────

function About() {
  const [ref, vis] = useInView(0.2)
  return (
    <section id="contact" style={{ background: 'var(--rust)' }}>
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-24 sm:py-32 text-center">
        <div ref={ref} className={`fade-up ${vis ? 'in' : ''}`}>
          <div className="kicker mb-8" style={{ color: '#ffe3d6' }}>/ The mission</div>
          <h2 className="serif font-medium mb-8 leading-[1.05]" style={{ fontSize: 'clamp(30px, 4.5vw, 50px)', color: 'var(--paper-light)', letterSpacing: '-0.02em' }}>
            Making rare-disease knowledge computable at the resolution specialists actually reason in.
          </h2>
          <p className="serif mb-12 max-w-2xl mx-auto" style={{ fontSize: '19px', lineHeight: 1.6, color: 'var(--paper-light)' }}>
            Genovy was built independently by <b style={{ color: 'var(--ink)' }}>Ahmed Elmorshedy</b> as a
            phenotype-driven rare-disease intelligence platform with strong benchmark performance.
            We're now seeking clinical partners, research collaborators, and aligned funding to
            accelerate deployment, product development, and real-world adoption.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <a href={SITE_LINKS.founderEmail}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold mono text-xs uppercase tracking-widest transition-all"
              style={{ background: 'var(--ink)', color: 'var(--paper-light)' }}>
              Contact Ahmed <ArrowRight size={14} />
            </a>
            <a href={SITE_LINKS.paper}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold mono text-xs uppercase tracking-widest transition-all border"
              style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}>
              Read the paper <FileText size={14} />
            </a>
            <a href={SITE_LINKS.github} target="_blank" rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold mono text-xs uppercase tracking-widest transition-all border"
              style={{ borderColor: 'var(--ink)', color: 'var(--ink)' }}>
              View GitHub <GitFork size={14} />
            </a>
          </div>

          <div className="flex justify-center gap-4 mono text-xs uppercase tracking-widest" style={{ color: 'var(--ink)', opacity: 0.85 }}>
            <span>{MEET.contact}</span>
            <span>&middot;</span>
            <span>{MEET.status}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--paper)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-3 mono text-[11px] uppercase tracking-widest text-center sm:text-left" style={{ color: '#a89f8c' }}>
        <div>Genovy &middot; 2026</div>
        <div>For research use only. Not a substitute for clinical judgment or diagnostic testing.</div>
      </div>
    </footer>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Nav />
      <main className="selection:bg-[var(--rust)] selection:text-white">
        <Hero />
        <Problem />
        <Platform />
        <Evidence />
        <BuiltFor />
        <Demo />
        <GraphSection />
        <About />
      </main>
      <Footer />
    </>
  )
}

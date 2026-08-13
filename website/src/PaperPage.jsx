import { ArrowLeft, FileText, GitFork, Mail } from 'lucide-react'
import { SITE_LINKS } from './siteConfig.js'

const PAPER_TITLE = 'Making rare-disease knowledge computable'

const PAPER_SUBTITLE =
  'A working paper on Genovy: why the bottleneck in rare-disease diagnosis is the catalogue rather than the algorithm, how the graph represents clinical knowledge at the resolution specialists actually reason in, the phenotype-driven benchmark evidence this produces, and the translational and product direction it opens.'

const GRAPH_FACTS = [
  { value: '12,132', label: 'Diseases indexed' },
  { value: '5,705', label: 'Genes covered' },
  { value: '16,000+', label: 'HPO terms' },
  { value: '7', label: 'Authoritative source families' },
]

const DATA_SOURCES = ['MONDO', 'HPO', 'OMIM', 'ClinGen', 'ClinVar', 'Orphadata', 'ClinicalTrials.gov']

const BENCHMARK_HEADERS = ['Metric', 'Genovy', 'Exomiser']

const BENCHMARK_ROWS = [
  ['Found', '92%', '100%'],
  ['Top-1', '42%', '39%'],
  ['Top-3', '53%', '46%'],
  ['Top-5', '57%', '48%'],
  ['Top-10', '65%', '55%'],
  ['Median rank', '2', '7.5'],
  ['MRR', '0.503832', '0.447212'],
  ['Head-to-head wins', '41', '18'],
]

const PAPER_SECTIONS = [
  {
    title: 'Abstract',
    paragraphs: [
      'Rare-disease diagnosis has advanced substantially: sequencing is routine, phenotyping has been standardized through shared ontologies, and computational methods now rank candidate genes with genuine skill. Nearly all of that effort has gone into the algorithm — how to compare a patient against a catalogue of diseases and order the possibilities well. Far less attention has gone into the catalogue itself.',
      'A diagnostic algorithm can reason only over knowledge that has already been converted into structured form. Most of what is known about rare disease has not been converted — it remains in prose, in expert reviews, in case series, in clinical experience that never reaches publication. Genovy\'s premise is that this substrate, rather than the ranking method built on top of it, is where the larger remaining gain sits.',
      'Genovy extracts a graph from GeneReviews — expert-authored, peer-reviewed disease chapters — preserving the qualifiers that make a clinical finding diagnostic (onset, frequency, progression, laterality) and the provenance of every assertion down to the source sentence. On top of that graph, a phenotype-driven ranking workflow is already benchmarked against Exomiser on the official 100-case phenotype-only rare-disease benchmark: 92% found, 65% Top-10, median rank 2, and MRR 0.504. It leads Exomiser on every ranking metric while still trailing on total recall, which keeps the primary open problem evidence completeness rather than ranking architecture.',
    ],
  },
  {
    title: '1. The ceiling',
    paragraphs: [
      'A diagnostic algorithm can reason only over knowledge that has already been converted into structured form. Everything else — however well established, however familiar to the specialist who has managed the disorder for twenty years — is invisible to it. This is not a deficiency of any particular method; it is a property of the substrate every method shares.',
      'The consequence is a ceiling that no improvement in ranking can raise. A system may weigh, normalize, and score its inputs impeccably and still fail, because the fact that would have settled the case was never among its inputs. Refining the algorithm under these conditions optimizes the wrong term: it recovers more signal from a representation that has already discarded most of it.',
      'Most of what is known about rare disease has not been converted. It remains in prose — in expert reviews, in case series, in the discussion sections of papers, in clinical experience that never reaches publication at all. The structured databases the field depends on are real achievements, but they are a summary of that knowledge, and a lossy one.',
    ],
  },
  {
    title: '2. The flattening',
    paragraphs: [
      'A second failure concerns the knowledge that does get through. Structured resources typically record the association between a disease and a phenotype as a binary fact: this disorder involves this finding. Clinical reality is not binary. A finding may be obligate or occasional, present at birth or emerging in the fourth decade, progressive or static, confined to one sex, restricted to a particular class of variant, provoked only under specific conditions, or valuable chiefly because it is the one feature that separates this disorder from the one it otherwise resembles.',
      'These qualifiers are not annotations on the finding — they are what make the finding diagnostic. Hearing loss present from birth and hearing loss beginning in adulthood are, for the purposes of narrowing a differential, two different pieces of evidence; recorded as a single association, they become the same one. A feature reported in most affected individuals and a feature reported once in a single family carry entirely different weight; flattened into a list, they carry identical weight.',
      'Absence is treated with still less care. That a finding was looked for and not present is often decisive, yet it is rarely recorded in a form an algorithm can use — so a negative finding, frequently the most informative thing in a workup, contributes nothing.',
    ],
    note: 'The computable layer beneath rare-disease diagnosis is both narrower and shallower than the knowledge it represents. Genovy\'s premise is that this substrate, rather than the ranking method built on top of it, is where the greater gain remains.',
  },
  {
    title: '3. Why GeneReviews',
    paragraphs: [
      'The natural place to begin is not the primary literature but its synthesis. GeneReviews consists of expert-authored, peer-reviewed chapters, each covering a single genetic disorder and written by clinicians and researchers who work on it directly. The critical property is that the weighing has already been done — a chapter states what is established about the disorder, having reconciled the evidence in advance, with the reasoning still visible on the page.',
      'The chapters are also written to a consistent structure: suggestive findings and how the diagnosis is established; clinical description, genotype–phenotype correlations, penetrance, and prevalence; related disorders and differential diagnosis; recommended evaluations, treatment, surveillance, and agents to avoid; genetic counseling and molecular genetics. That convention is a latent schema — the same questions are answered in the same order across the corpus, so extraction targets a stable structure rather than arbitrary prose, and the qualifiers this project exists to capture appear where they can be found reliably.',
      'These chapters are, finally, the documents clinicians actually consult when they encounter a disorder they see rarely. The knowledge in them is decision-relevant by construction.',
    ],
  },
  {
    title: '4. The unit of representation',
    paragraphs: [
      'A graph is only as useful as the shape of the thing it stores. Genovy rests on one decision held consistently across every chapter: all knowledge in the corpus, whatever it concerns, reduces to the same atomic form. An atom is one assertion — small enough that it cannot be divided further without ceasing to be true, complete enough that it does not need its neighbors to be understood.',
      'What follows is uniformity. A phenotypic finding, a surveillance recommendation, a genotype–phenotype correlation, a contraindication, and a distinguishing feature in a differential are, at the level of structure, the same object: a typed relation between identified entities, carrying its qualifiers and its evidence with it. They differ in what they say, never in how they are shaped — which is why the qualifiers survive. An atom retrieved in isolation still carries whether a finding is congenital or late-onset, obligate or occasional, progressive or static, and so it means, standing alone, exactly what it meant in place.',
      'Provenance is carried the same way: not at the level of the chapter or the section, but the sentence that produced it. Any single claim can be audited without reconstructing the document it came from — nothing in the graph is an orphan claim.',
    ],
  },
  {
    title: '5. Platform overview',
    paragraphs: [
      'Genovy is built as a multi-layer system rather than a single diagnostic model. The live layer today is the knowledge graph and the phenotype-driven ranking stack extracted from it. The planned next layer is a case-intelligence system that turns real patient records into a structured clinical workup.',
    ],
    subsections: [
      {
        heading: 'Knowledge graph layer',
        body: 'Diseases, phenotypes, genes, variants, trials, canonical concepts, raw source records, and typed evidence relationships are kept separate rather than flattened into one surface, so provenance, confidence, and update history remain inspectable.',
      },
      {
        heading: 'Phenotype-ranking layer',
        body: 'The current diagnostic path is phenotype-first: it takes structured clinical findings, weighs their qualifiers against the graph, and produces a ranked gene list with an explainable evidence path rather than an opaque score.',
      },
      {
        heading: 'Case-intelligence layer',
        body: 'The planned next layer turns uploaded patient records into a longitudinal case representation: normalized findings, unresolved workup questions, and a clinician-ready brief.',
      },
      {
        heading: 'Translational layer',
        body: 'Because the graph already links diseases, phenotypes, genes, variants, and trials, the same backbone can support diagnosis, target discovery, cohort discovery, and future eligibility workflows.',
      },
    ],
    facts: GRAPH_FACTS,
  },
  {
    title: '6. Data foundation and graph design',
    paragraphs: [
      'The graph is built from seven source families and keeps source lineage explicit rather than treating ingestion as a one-time import, because rare-disease reasoning depends on distinguishing raw source claims from canonical concepts and downstream inferred relationships.',
    ],
    bullets: [
      'Canonical concepts sit above raw source entities so multiple vocabularies can be reconciled without losing provenance.',
      'Disease-gene, disease-phenotype, gene-phenotype, variant-disease, and trial-disease relationships remain typed rather than collapsed.',
      'Clinical evidence is preserved as evidence, not absorbed into a final score.',
      'Source sync state is preserved so the graph can be refreshed and reprocessed without erasing what was previously ingested.',
    ],
    chips: DATA_SOURCES,
  },
  {
    title: '7. Methodology',
    paragraphs: [
      'The current Genovy methodology is a graph-and-scoring system rather than a foundation-model diagnostic system. The ranking path is intentionally explainable and still constrained by the quality of the evidence layer beneath it.',
    ],
    subsections: [
      {
        heading: '7.1 Source integration and normalization',
        body: 'Upstream data from MONDO, HPO, OMIM, ClinGen, ClinVar, Orphadata, and ClinicalTrials.gov are normalized into a shared graph surface with canonical identifiers, aliases, memberships, and source-specific lineage retained.',
      },
      {
        heading: '7.2 Evidence modeling',
        body: 'Genovy separates entities, typed relationships, and relationship evidence, preserving whether a signal comes from direct disease-phenotype support, propagated support, gene linkage, or variant evidence instead of mixing them into one undifferentiated score.',
      },
      {
        heading: '7.3 Phenotype-driven ranking',
        body: 'The deployed ranking path is phenotype-first and explainable, using direct phenotype overlap, propagated support, disease-to-gene handoff geometry, and evidence-backed support selection. The benchmarked workflow does not require variant or sequencing input.',
      },
      {
        heading: '7.4 Benchmark protocol',
        body: 'Public benchmark evidence comes from the official 100-case phenotype-only rare-disease benchmark used for direct comparison with Exomiser, tracking found rate, Top-1, Top-3, Top-5, Top-10, median rank, and mean reciprocal rank.',
      },
      {
        heading: '7.5 Planned learning layer',
        body: 'Machine learning is planned as the next ranking layer, not positioned as the current core of the system. Candidate features include exact and propagated overlap, semantic similarity, support-disease quality, gene-level support density, and source coverage; candidate model families include CatBoost, XGBoost, and ranking losses such as LambdaMART. The layer is intentionally gated until the evidence surface is cleaner.',
      },
    ],
    note: 'The intended ML direction is to learn over a stronger evidence surface, not to let a model compensate for thin or missing graph truth.',
  },
  {
    title: '8. Current results',
    paragraphs: [
      'The headline benchmark shows Genovy is already competitive where rank quality matters most. The remaining deficit is total recall, which points to evidence completeness and truth-branch depth rather than a failure of the ranking architecture.',
    ],
    table: {
      caption: 'Official 100-case phenotype-only benchmark. Genovy graph-enrichment benchmark compared with Exomiser.',
      headers: BENCHMARK_HEADERS,
      rows: BENCHMARK_ROWS,
    },
    bullets: [
      'Genovy leads Exomiser on Top-1, Top-3, Top-5, Top-10, median rank, MRR, and head-to-head wins in this benchmark.',
      'Exomiser still leads on total found rate — 100% vs. 92% — recovering the causal gene in eight cases Genovy currently misses. That is a gap in source coverage, not in ranking, and the immediate object of ongoing work.',
      'The benchmark is still small — 100 cases — which means the results are encouraging but should be interpreted with appropriate caution.',
    ],
  },
  {
    title: '9. Beyond diagnosis',
    paragraphs: [
      'The entities and relationships that make diagnosis possible are the same ones translational research depends on. A structured path from disease to phenotype to gene to variant class to mechanism to pathway to tissue to treatment lets the graph be interrogated well beyond the diagnostic question: which disorders share a molecular mechanism despite unrelated clinical labels; which phenotypically similar diseases converge on a common pathway; which existing treatments act on mechanisms implicated in another disorder; which diseases rest on strong mechanistic evidence but have attracted little therapeutic development; and where the primary literature and the established structured databases disagree, or fall silent altogether.',
    ],
    subsections: [
      {
        heading: 'Clinical diagnosis',
        body: 'The phenotype-driven ranking layer is already useful as an intake accelerator — a structured phenotype profile produces a ranked, inspectable candidate list before sequencing or downstream specialist review.',
      },
      {
        heading: 'Pharma and target discovery',
        body: 'A graph that makes gene-disease-phenotype relationships queryable in one place supports target discovery, phenotype-based patient stratification, cross-disease overlap analysis, and indication-adjacent hypothesis generation — functioning as a translational map rather than only a diagnostic engine.',
      },
      {
        heading: 'Research acceleration',
        body: 'Computational biology and rare-disease research teams can use the graph as a source-auditable baseline for phenotype-to-gene reasoning, cohort framing, and reproducible comparison work, without rebuilding the same relationship surface from scratch.',
      },
    ],
    note: 'The graph makes no claim to discover a drug. It supplies the structured evidence substrate on which mechanistic and therapeutic hypotheses can be generated, traced to their sources, and evaluated systematically rather than assembled by hand.',
  },
  {
    title: '10. Product direction',
    paragraphs: [
      'The next stage of Genovy is not just better ranking — it is a case-intelligence layer that can accept years of fragmented patient records and turn them into a structured, clinician-usable workup surface: case ingestion, timeline stitching, normalized findings, document-linked evidence, clinician briefs, and next-step workup suggestions.',
      'The graph remains the foundation, but the product expands from rare-disease search into workflow infrastructure — eventually including trial and eligibility workflows built on the same disease-phenotype-gene-trial backbone.',
    ],
  },
  {
    title: '11. Limitations and open work',
    paragraphs: [
      'The current system is meaningful, but it should not be presented as complete.',
    ],
    bullets: [
      'The official phenotype-only benchmark is only 100 cases, which limits how confidently small metric changes can be interpreted.',
      'The biggest remaining bottleneck is evidence completeness and truth-branch richness, not scoring logic alone.',
      'The case-intelligence layer is planned, not yet complete.',
      'The future ML ranker is scoped but intentionally not presented as already production-defining.',
      'Model-organism and semantic-similarity channels remain planned sophistication rather than the current public core.',
    ],
  },
  {
    title: '12. The mission',
    paragraphs: [
      'Genovy\'s mission is to make rare-disease knowledge computable at the resolution at which specialists actually reason. The long-term aim is a continuously expanding, fully auditable evidence graph joining clinical presentation to molecular biology and therapeutic possibility.',
      'GeneReviews extraction and phenotype-driven diagnosis are the first implementation of that effort, and its first validation: evidence that better-structured clinical knowledge measurably improves diagnosis. The larger question is what becomes possible when the whole of the rare-disease literature can be queried and reasoned over as a single connected scientific system.',
    ],
  },
]

function PaperFactGrid({ facts }) {
  if (!facts?.length) return null
  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
      {facts.map(fact => (
        <div key={fact.label} className="border p-5" style={{ borderColor: 'var(--ink)', background: 'var(--paper)' }}>
          <div className="text-2xl sm:text-3xl serif font-medium" style={{ color: 'var(--rust)' }}>{fact.value}</div>
          <div className="text-sm mt-2" style={{ color: 'var(--ink-3)' }}>{fact.label}</div>
        </div>
      ))}
    </div>
  )
}

function PaperChipRow({ chips }) {
  if (!chips?.length) return null
  return (
    <div className="flex flex-wrap gap-3 mt-6">
      {chips.map(chip => (
        <span key={chip} className="mono px-4 py-2 text-xs uppercase tracking-widest border" style={{ borderColor: 'var(--ink)', color: 'var(--ink-2)' }}>
          {chip}
        </span>
      ))}
    </div>
  )
}

function PaperTable({ table }) {
  if (!table) return null
  return (
    <div className="mt-6 border overflow-hidden" style={{ borderColor: 'var(--ink)' }}>
      <div className="px-5 py-4 text-sm border-b" style={{ background: 'var(--paper-dim)', borderColor: 'var(--ink)', color: 'var(--ink-2)' }}>{table.caption}</div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead style={{ background: 'var(--paper-dim)' }}>
            <tr>
              {table.headers.map(header => (
                <th key={header} className="px-5 py-3 mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--ink-3)' }}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(row => (
              <tr key={row[0]} className="border-t" style={{ borderColor: 'var(--line)' }}>
                {row.map((cell, index) => (
                  <td key={`${row[0]}-${index}`} className="px-5 py-4 text-sm sm:text-base" style={{ color: 'var(--ink)' }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PaperSection({ section }) {
  return (
    <section className="border p-8 sm:p-10" style={{ background: 'var(--paper-light)', borderColor: 'var(--ink)' }}>
      <h2 className="serif font-medium mb-5" style={{ fontSize: 'clamp(24px, 3vw, 32px)', color: 'var(--ink)', letterSpacing: '-0.01em' }}>{section.title}</h2>

      {section.paragraphs?.map(paragraph => (
        <p key={paragraph} className="serif mb-4 last:mb-0" style={{ fontSize: '17px', lineHeight: 1.7, color: 'var(--ink-2)' }}>{paragraph}</p>
      ))}

      {section.subsections ? (
        <div className="grid gap-5 mt-6">
          {section.subsections.map(subsection => (
            <div key={subsection.heading} className="border p-6" style={{ borderColor: 'var(--line-strong)', background: 'var(--paper)' }}>
              <h3 className="serif font-medium mb-3" style={{ fontSize: '19px', color: 'var(--ink)' }}>{subsection.heading}</h3>
              <p style={{ color: 'var(--ink-2)', lineHeight: 1.65, fontSize: '15px' }}>{subsection.body}</p>
            </div>
          ))}
        </div>
      ) : null}

      {section.bullets ? (
        <ul className="mt-6 space-y-3" style={{ color: 'var(--ink-2)' }}>
          {section.bullets.map(bullet => (
            <li key={bullet} className="flex gap-3 leading-7">
              <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: 'var(--rust)' }} />
              <span style={{ fontSize: '15px' }}>{bullet}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <PaperFactGrid facts={section.facts} />
      <PaperChipRow chips={section.chips} />
      <PaperTable table={section.table} />

      {section.note ? (
        <div className="mt-6 border-l-[3px] pl-5 py-1 text-sm sm:text-base leading-7" style={{ borderColor: 'var(--rust)', color: 'var(--ink-2)' }}>
          {section.note}
        </div>
      ) : null}
    </section>
  )
}

export default function PaperPage() {
  return (
    <div style={{ background: 'var(--paper)', color: 'var(--ink)' }}>
      <header className="sticky top-0 z-40 border-b backdrop-blur-xl" style={{ background: 'rgba(242,236,225,0.9)', borderColor: 'var(--ink)' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <a href={SITE_LINKS.home} className="inline-flex items-center gap-2.5 font-medium tracking-tight">
            <span className="w-2 h-2 rounded-full" style={{ background: 'var(--rust)' }} />
            <span className="serif text-xl" style={{ color: 'var(--ink)' }}>Genovy</span>
            <span className="mono text-[10px] px-2 py-1 border" style={{ borderColor: 'var(--ink)', color: 'var(--ink-3)' }}>Paper</span>
          </a>
          <nav className="flex flex-wrap items-center gap-6 mono text-xs uppercase tracking-widest" style={{ color: 'var(--ink-3)' }}>
            <a href={SITE_LINKS.home} className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity">
              <ArrowLeft size={14} />Home
            </a>
            <a href={`${SITE_LINKS.home}#platform`} className="hover:opacity-70 transition-opacity">Method</a>
            <a href={SITE_LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity">
              <GitFork size={14} />GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 lg:px-8 py-14 sm:py-20">
        <section className="border px-8 py-10 sm:px-12 sm:py-14 mb-8" style={{ background: 'var(--paper-light)', borderColor: 'var(--ink)' }}>
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border mono text-xs font-bold tracking-widest" style={{ borderColor: 'var(--ink)', color: 'var(--rust)' }}>
            <FileText size={14} />
            WORKING PAPER
          </div>
          <h1 className="serif font-medium leading-[1.02] max-w-4xl" style={{ fontSize: 'clamp(34px, 5.5vw, 64px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            {PAPER_TITLE}
          </h1>
          <p className="serif mt-6 max-w-4xl" style={{ fontSize: 'clamp(17px, 2vw, 21px)', lineHeight: 1.6, color: 'var(--ink-2)' }}>{PAPER_SUBTITLE}</p>
          <div className="flex flex-wrap gap-3 mt-8 mono text-xs uppercase tracking-widest">
            <span className="px-4 py-2 border" style={{ borderColor: 'var(--ink)', color: 'var(--ink-2)' }}>Author: Ahmed Elmorshedy</span>
            <span className="px-4 py-2 border" style={{ borderColor: 'var(--ink)', color: 'var(--ink-2)' }}>Status: active working paper</span>
            <span className="px-4 py-2 border" style={{ borderColor: 'var(--ink)', color: 'var(--ink-2)' }}>Scope: representation, methods, benchmark evidence, product direction</span>
          </div>
        </section>

        <div className="space-y-6">
          {PAPER_SECTIONS.map(section => (
            <PaperSection key={section.title} section={section} />
          ))}
        </div>

        <section className="mt-8 border px-8 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={{ background: 'var(--ink)', borderColor: 'var(--ink)' }}>
          <div>
            <p className="kicker mb-3" style={{ color: 'var(--rust)' }}>/ Discuss Genovy</p>
            <h2 className="serif mb-3" style={{ fontSize: '26px', color: 'var(--paper)' }}>Independent build. Ready for strategic partnerships.</h2>
            <p className="max-w-2xl leading-7" style={{ color: '#c5bfae' }}>
              Genovy was built independently by Ahmed Elmorshedy as a phenotype-driven rare-disease intelligence platform with strong benchmark performance. We are now seeking clinical partners, research collaborators, and aligned funding to accelerate deployment, product development, and real-world adoption.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href={SITE_LINKS.founderEmail} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold mono text-xs uppercase tracking-widest" style={{ background: 'var(--rust)', color: '#fff' }}>
              <Mail size={15} />Contact Ahmed
            </a>
            <a href={SITE_LINKS.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-semibold mono text-xs uppercase tracking-widest border" style={{ borderColor: '#555', color: 'var(--paper)' }}>
              <GitFork size={15} />View GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}

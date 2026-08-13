export const SITE_LINKS = {
  home: '/',
  paper: '/paper',
  github: 'https://github.com/elmorshedy-del/genovy',
  founderEmail: 'mailto:ahmed@genovy.org?subject=Genovy%20collaboration',
}

export const PAGE_META = {
  home: {
    title: 'Genovy — Phenotype-Driven Rare-Disease Diagnostic Engine',
    description:
      'Genovy is a phenotype-driven diagnostic engine for rare disease. Give it a patient\'s HPO terms and it returns a ranked, source-auditable list of candidate genes — right at rank one or two in more than half of published cases.',
    ogTitle: 'Genovy — Phenotype-Driven Rare-Disease Diagnostic Engine',
    ogDescription:
      'Phenotype in. Ranked diagnosis out. Benchmarked against Exomiser on the official 100-case phenotype-only rare-disease benchmark.',
  },
  paper: {
    title: 'Making Rare-Disease Knowledge Computable — Genovy Working Paper',
    description:
      'Why the bottleneck in rare-disease diagnosis is the catalogue rather than the algorithm, how Genovy\'s graph represents clinical knowledge at the resolution specialists reason in, and the benchmark evidence and product direction that follow.',
    ogTitle: 'Making Rare-Disease Knowledge Computable — Genovy Working Paper',
    ogDescription:
      'A working paper on Genovy\'s graph architecture, diagnostic methodology, benchmark results, translational use cases, and planned case-intelligence layer.',
  },
}

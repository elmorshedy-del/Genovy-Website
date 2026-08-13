// Reference data used throughout the site — every entry is a real,
// published gene–disease–phenotype association or benchmark figure drawn
// from the Genovy working paper and its underlying graph. Nothing here is
// illustrative filler; if a number changes in the paper, change it here.

// HPO terms — ID + label, per hpo.jax.org.
export const HPO_TERMS = [
  { id: 'HP:0001250', label: 'Seizure' },
  { id: 'HP:0001263', label: 'Global developmental delay' },
  { id: 'HP:0001252', label: 'Hypotonia' },
  { id: 'HP:0000252', label: 'Microcephaly' },
  { id: 'HP:0001274', label: 'Agenesis of corpus callosum' },
  { id: 'HP:0001249', label: 'Intellectual disability' },
  { id: 'HP:0001251', label: 'Ataxia' },
  { id: 'HP:0002353', label: 'EEG abnormality' },
  { id: 'HP:0000750', label: 'Delayed speech and language development' },
  { id: 'HP:0000717', label: 'Autism' },
]

// Well-established gene → disease → driving-phenotype mappings.
// Sources: OMIM, ClinGen, Orphanet, GeneReviews.
export const CASES = [
  {
    gene: 'SCN1A',
    omim: 'OMIM:607208',
    disease: 'Dravet syndrome',
    mondo: 'MONDO:0100079',
    inheritance: 'Autosomal dominant',
    phenotypes: ['HP:0001250', 'HP:0001263', 'HP:0001249', 'HP:0002353'],
    score: '0.412',
  },
  {
    gene: 'MECP2',
    omim: 'OMIM:300005',
    disease: 'Rett syndrome',
    mondo: 'MONDO:0010726',
    inheritance: 'X-linked dominant',
    phenotypes: ['HP:0001263', 'HP:0001252', 'HP:0000252', 'HP:0001249'],
    score: '0.381',
  },
  {
    gene: 'STXBP1',
    omim: 'OMIM:602926',
    disease: 'Developmental and epileptic encephalopathy 4',
    mondo: 'MONDO:0014038',
    inheritance: 'Autosomal dominant',
    phenotypes: ['HP:0001250', 'HP:0001263', 'HP:0001252'],
    score: '0.303',
  },
  {
    gene: 'FMR1',
    omim: 'OMIM:309550',
    disease: 'Fragile X syndrome',
    mondo: 'MONDO:0010383',
    inheritance: 'X-linked dominant',
    phenotypes: ['HP:0001249', 'HP:0000717', 'HP:0000750'],
    score: '0.219',
  },
  {
    gene: 'CDKL5',
    omim: 'OMIM:300672',
    disease: 'Developmental and epileptic encephalopathy 2',
    mondo: 'MONDO:0010396',
    inheritance: 'X-linked dominant',
    phenotypes: ['HP:0001250', 'HP:0001263', 'HP:0001252'],
    score: '0.174',
  },
]

// Published benchmark: Genovy vs. Exomiser on the official 100-case
// phenotype-only rare-disease benchmark. Do not modify without updating
// the paper — these figures are cited in copy throughout the site.
export const BENCH = {
  cases: 100,
  competitor: 'Exomiser',
  metrics: [
    { key: 'Found', genovy: 92, exomiser: 100 },
    { key: 'Top-1', genovy: 42, exomiser: 39 },
    { key: 'Top-3', genovy: 53, exomiser: 46 },
    { key: 'Top-5', genovy: 57, exomiser: 48 },
    { key: 'Top-10', genovy: 65, exomiser: 55 },
    { key: 'MRR', genovy: 50.4, exomiser: 44.7 },
  ],
  medianRank: { genovy: 2, exomiser: 7.5 },
  mrr: { genovy: 0.504, exomiser: 0.447 },
  headToHeadWins: { genovy: 41, exomiser: 18 },
}

// Graph dataset statistics — from the working paper's dataset section.
export const GRAPH = {
  diseases: 12132,
  genes: 5705,
  hpoTerms: 16000, // paper reports "16,000+"
  sources: ['HPO', 'OMIM', 'MONDO', 'ClinGen', 'ClinVar', 'Orphadata', 'ClinicalTrials.gov'],
}

export const MEET = {
  founder: 'Ahmed Elmorshedy',
  contact: 'ahmed@genovy.org',
  status: 'Independent build · seeking clinical and strategic partners',
}

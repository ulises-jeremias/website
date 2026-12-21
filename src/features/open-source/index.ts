/** Open Source feature barrel. */
export { default as Constellation } from './components/Constellation.astro';
export { default as EvidenceLedger } from './components/EvidenceLedger.astro';
export { default as OpenSourcePageView } from './components/OpenSourcePageView.astro';
export {
  evidenceItems,
  featuredEvidence,
  formatEvidenceDate,
  getConstellationNodes,
  getEvidenceKindLabel,
  getEvidenceLastUpdated,
  getEvidenceNotes,
  getEvidenceProvenanceLabel,
  getLocalizedEvidenceItems,
  githubEvidenceCache,
} from '@/data/open-source/index.js';
export type { EvidenceItem, EvidenceKind, EvidenceRole, GithubEvidenceCache } from '@/data/open-source/schema.js';

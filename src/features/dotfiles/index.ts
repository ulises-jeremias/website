export { default as DotfilesWorld } from './components/DotfilesWorld.astro';
export {
  dotfilesLayers,
  narrativeSections,
  screenshotItems,
  attributionEntries,
  verifiedFacts,
  dotfilesMeta,
  dotfilesHeaderMedia,
  getLocalizedDotfilesLayers,
  getLocalizedNarrativeSections,
  getLocalizedScreenshotItems,
} from './data/index.js';

export type { DotfilesLayer, NarrativeSection, ScreenshotItem, AttributionEntry } from './types/index.js';

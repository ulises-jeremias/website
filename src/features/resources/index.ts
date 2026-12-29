export { default as ResourcesIndexView } from './components/ResourcesIndexView.astro';
export { default as ResourceDetailView } from './components/ResourceDetailView.astro';
export { default as OptionalFollowCard } from './components/OptionalFollowCard.astro';
export { default as ResourceReadingTools } from './components/ResourceReadingTools.astro';
export { default as ResourceFilterTools } from './components/ResourceFilterTools.astro';
export { getResourceCategoryMeta, resourceCategories } from './data/categories.js';
export {
  buildUtmUrl,
  filterResources,
  formatReadingTime,
  formatVerifiedDate,
  getDifficultyLabel,
  getRelatedResources,
  getResourceCanonicalPath,
  getUniqueEcosystems,
  sortResources,
} from './lib/helpers.js';
export type {
  ResourceCategory,
  ResourceCategoryMeta,
  ResourceDifficulty,
  ResourceEntry,
  ResourceLike,
  ResourceSourceRepo,
} from './types/index.js';

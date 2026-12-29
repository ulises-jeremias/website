import type { CollectionEntry } from 'astro:content';

export type ResourceCategory =
  'agentic-workflows' | 'desktop-frameworks' | 'mcp-architecture' | 'linux-workstations' | 'scientific-v';

export type ResourceDifficulty = 'intermediate' | 'advanced';

export interface ResourceSourceRepo {
  label: string;
  url: string;
  ref?: string;
}

export interface ResourceCategoryMeta {
  id: ResourceCategory;
  label: {
    en: string;
    es: string;
  };
  shortDescription: {
    en: string;
    es: string;
  };
  accent: string;
}

export type ResourceEntry = CollectionEntry<'resources'>;

export interface ResourceLike {
  id: string;
  data: {
    title: string;
    summary: string;
    description: string;
    category: ResourceCategory;
    ecosystems: string[];
    tags: string[];
    pubDate: Date;
    lastVerified: string;
    readingTimeMinutes: number;
    difficulty: ResourceDifficulty;
    order: number;
    accent?: string;
    canonicalUtmCampaign: string;
    sourceRepos: ResourceSourceRepo[];
    relatedSlugs: string[];
    relatedProjectPaths: string[];
    lang?: 'en' | 'es';
    draft?: boolean;
  };
}

import type { PortfolioLens } from '@/data/portfolio.js';
import type { WorldAccent, WorldIllustration } from '@/data/project-worlds.js';
import type { CanonicalStatus, Locale } from '@/i18n/types.js';

export type AtlasWorld = {
  id: string;
  number: string;
  title: string;
  description: string;
  path: string;
  theme: string;
  accent: WorldAccent;
  illustration: WorldIllustration;
  /** ZIP island art basename under /assets/nest/ (without extension). */
  island: string;
  relatedWorlds: string[];
};

export type NestStatusItem = {
  label: string;
  value: string;
  tone: 'magenta' | 'cyan' | 'violet' | 'muted';
};

export type ContactLink = {
  label: string;
  href: string;
  hint: string;
  illustration: 'github' | 'linkedin' | 'email' | 'discord';
  external: boolean;
};

export interface FeaturedArea {
  id: string;
  title: string;
  path: string;
  proposition: string;
  accent: 'magenta' | 'pink' | 'violet' | 'blue' | 'cyan' | 'orange';
  island: string;
  aestheticId: string;
  media: {
    src: string;
    width: number;
    height: number;
    alt: string;
    credit: string;
  };
  lens: PortfolioLens<Locale>;
  members?: string;
  memberLinks: Array<{
    id: string;
    title: string;
    path: string;
    canonicalStatus: CanonicalStatus;
    isArchived: boolean;
    repoOnly: boolean;
    websiteUrl?: string;
    maturity?: string;
    aestheticId?: string;
  }>;
  proof?: string;
}

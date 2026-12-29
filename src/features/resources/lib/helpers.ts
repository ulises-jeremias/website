import type { Locale } from '@/i18n/types.js';
import { localizePath } from '@/i18n/utils.js';
import type { ResourceCategory, ResourceLike } from '../types/index.js';

export function sortResources<T extends ResourceLike>(entries: readonly T[]): T[] {
  return [...entries].sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

export function filterResources<T extends ResourceLike>(
  entries: readonly T[],
  filters: {
    category?: ResourceCategory | 'all';
    ecosystem?: string | 'all';
  } = {},
): T[] {
  const { category = 'all', ecosystem = 'all' } = filters;

  return entries.filter((entry) => {
    if (entry.data.draft) return false;
    if (category !== 'all' && entry.data.category !== category) return false;
    if (ecosystem !== 'all' && !entry.data.ecosystems.includes(ecosystem)) return false;
    return true;
  });
}

export function getUniqueEcosystems(entries: readonly ResourceLike[]): string[] {
  const seen = new Set<string>();
  for (const entry of entries) {
    if (entry.data.draft) continue;
    for (const ecosystem of entry.data.ecosystems) {
      seen.add(ecosystem);
    }
  }
  return [...seen];
}

export function getRelatedResources<T extends ResourceLike>(current: T, allEntries: readonly T[], limit = 3): T[] {
  const published = sortResources(allEntries.filter((entry) => !entry.data.draft && entry.id !== current.id));
  const byId = new Map(published.map((entry) => [entry.id, entry]));

  const explicit = current.data.relatedSlugs
    .map((slug) => byId.get(slug))
    .filter((entry): entry is T => Boolean(entry));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const chosenIds = new Set(explicit.map((entry) => entry.id));
  const fallback = published.filter((entry) => !chosenIds.has(entry.id));

  return [...explicit, ...fallback].slice(0, limit);
}

export function buildUtmUrl(
  rawUrl: string,
  options: {
    campaign: string;
    content?: string;
    source?: string;
    medium?: string;
  },
): string {
  if (!/^https?:\/\//i.test(rawUrl)) {
    return rawUrl;
  }

  const parsed = new URL(rawUrl);
  if (!parsed.searchParams.has('utm_source')) {
    parsed.searchParams.set('utm_source', options.source ?? 'ulises-jeremias-dev');
  }
  if (!parsed.searchParams.has('utm_medium')) {
    parsed.searchParams.set('utm_medium', options.medium ?? 'resource-library');
  }
  if (!parsed.searchParams.has('utm_campaign')) {
    parsed.searchParams.set('utm_campaign', options.campaign);
  }
  if (options.content && !parsed.searchParams.has('utm_content')) {
    parsed.searchParams.set('utm_content', options.content);
  }
  return parsed.toString();
}

export function formatVerifiedDate(isoDate: string, locale: Locale = 'en'): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.valueOf())) return isoDate;
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-AR' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function formatReadingTime(minutes: number, locale: Locale = 'en'): string {
  return locale === 'es' ? `${minutes} min de lectura` : `${minutes} min read`;
}

export function getResourceCanonicalPath(slug: string, locale: Locale = 'en'): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return localizePath(`/resources/${clean}`, locale);
}

export function getDifficultyLabel(difficulty: 'intermediate' | 'advanced', locale: Locale = 'en'): string {
  if (locale === 'es') {
    return difficulty === 'advanced' ? 'Avanzado' : 'Intermedio';
  }
  return difficulty === 'advanced' ? 'Advanced' : 'Intermediate';
}

import { describe, expect, it } from 'vitest';
import { getLocalizedPortfolioAreas, getLocalizedPortfolioEntries } from '@/data/portfolio.js';
import { getLocalizedProfile } from '@/data/profile.js';
import { getLocalizedCrossLinks, getLocalizedProjectWorlds } from '@/data/project-worlds.js';
import { getLocalizedRouteMeta, routes } from '@/data/routes.js';
import {
  DEFAULT_LOCALE,
  en,
  es,
  getAlternatePath,
  getLocaleFromPath,
  getStatusLabel,
  isLocale,
  LOCALES,
  localizePath,
  stripLocalePrefix,
  t,
} from './index.js';

const PLACEHOLDER_PATTERNS: readonly RegExp[] = [
  /\bTODO\b/,
  /\bTBD\b/,
  /\bFIXME\b/,
  /\[es\]/i,
  /\[en\]/i,
  /\blorem\s+ipsum\b/i,
];

function collectLeafEntries(value: unknown, prefix = ''): Array<{ path: string; value: unknown }> {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const entries: Array<{ path: string; value: unknown }> = [];
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      const nextPath = prefix ? `${prefix}.${key}` : key;
      entries.push(...collectLeafEntries(nested, nextPath));
    }
    return entries;
  }
  return [{ path: prefix, value }];
}

function getKeyShape(value: unknown): unknown {
  if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
    const shape: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      shape[key] = getKeyShape((value as Record<string, unknown>)[key]);
    }
    return shape;
  }
  return typeof value;
}

function assertCleanLocalizedText(text: string, context: string): void {
  expect(typeof text, `${context} must be a string`).toBe('string');
  expect(text.trim().length, `${context} must be non-empty after trim`).toBeGreaterThan(0);
  for (const pattern of PLACEHOLDER_PATTERNS) {
    expect(text, `${context} must not match placeholder ${pattern}`).not.toMatch(pattern);
  }
}

describe('i18n dictionaries and parity', () => {
  it('defines expected locale constants', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(LOCALES).toEqual(['en', 'es']);
    expect(en.lang).toBe('en');
    expect(es.lang).toBe('es');
    expect(en.ogLocale).toBe('en_US');
    expect(es.ogLocale).toBe('es_AR');
    expect(en.alternateOgLocale).toBe('es_AR');
    expect(es.alternateOgLocale).toBe('en_US');
  });

  it('maintains deep key-tree equality between en and es dictionaries', () => {
    expect(getKeyShape(es)).toEqual(getKeyShape(en));
  });

  it('has non-empty trimmed strings and zero placeholder markers on every leaf in en and es', () => {
    for (const [locale, dict] of [
      ['en', en],
      ['es', es],
    ] as const) {
      const leaves = collectLeafEntries(dict);
      expect(leaves.length).toBeGreaterThan(50);

      for (const leaf of leaves) {
        expect(typeof leaf.value, `${locale}.${leaf.path} should be a string`).toBe('string');
        assertCleanLocalizedText(leaf.value as string, `${locale}.${leaf.path}`);
      }
    }
  });

  it('enforces exact EN and ES status taxonomy', () => {
    expect(en.statuses.ownWebsite).toBe('Own website');
    expect(es.statuses.ownWebsite).toBe('Sitio propio');
    expect(en.statuses.archived).toBe('Archived');
    expect(es.statuses.archived).toBe('Archivado');
    expect(en.statuses.absorbed).toBe('Absorbed');
    expect(es.statuses.absorbed).toBe('Absorbido');
    expect(en.statuses.archivedAbsorbed).toBe('Archived · Absorbed');
    expect(es.statuses.archivedAbsorbed).toBe('Archivado · Absorbido');
    expect(en.statuses.repository).toBe('Repository');
    expect(es.statuses.repository).toBe('Repositorio');

    expect(getStatusLabel('own-website', {}, 'en')).toBe('Own website');
    expect(getStatusLabel('own-website', {}, 'es')).toBe('Sitio propio');
    expect(getStatusLabel('own-website', { repoOnly: true }, 'en')).toBe('Repository');
    expect(getStatusLabel('own-website', { repoOnly: true }, 'es')).toBe('Repositorio');
    expect(getStatusLabel('archived', {}, 'en')).toBe('Archived');
    expect(getStatusLabel('archived', {}, 'es')).toBe('Archivado');
    expect(getStatusLabel('absorbed', {}, 'en')).toBe('Absorbed');
    expect(getStatusLabel('absorbed', {}, 'es')).toBe('Absorbido');
    expect(getStatusLabel('absorbed', { isArchived: true }, 'en')).toBe('Archived · Absorbed');
    expect(getStatusLabel('absorbed', { isArchived: true }, 'es')).toBe('Archivado · Absorbido');
  });
});

describe('i18n path and translation helpers', () => {
  it('isLocale narrows only supported locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale('')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(isLocale(null)).toBe(false);
  });

  it.each([
    ['/', 'en'],
    ['/projects', 'en'],
    ['/projects?status=archived#ledger', 'en'],
    ['/es-ar/projects', 'en'],
    ['/es', 'es'],
    ['/es/', 'es'],
    ['/es/projects', 'es'],
    ['/es/projects#v', 'es'],
    ['/es/blog/hello-world?ref=nav', 'es'],
  ] as const)('getLocaleFromPath(%s) -> %s', (pathname, expected) => {
    expect(getLocaleFromPath(pathname)).toBe(expected);
  });

  it.each([
    ['/', '/'],
    ['/projects', '/projects'],
    ['/es', '/'],
    ['/es/', '/'],
    ['/es/projects', '/projects'],
    ['/es/projects?view=all#v', '/projects?view=all#v'],
    ['es/about', '/about'],
    ['/es-custom', '/es-custom'],
  ] as const)('stripLocalePrefix(%s) -> %s', (pathname, expected) => {
    expect(stripLocalePrefix(pathname)).toBe(expected);
  });

  it.each([
    ['/', 'en', '/'],
    ['/', 'es', '/es/'],
    ['/projects', 'es', '/es/projects'],
    ['/projects#v', 'es', '/es/projects#v'],
    ['/projects?filter=active#v', 'es', '/es/projects?filter=active#v'],
    ['/es/projects', 'es', '/es/projects'],
    ['/es/projects#v', 'en', '/projects#v'],
    ['/es/', 'en', '/'],
    ['/es', 'en', '/'],
    ['', 'es', '/es/'],
    ['', 'en', '/'],
    ['https://www.veasel.dev', 'es', 'https://www.veasel.dev'],
    ['mailto:ulisescf.24@gmail.com', 'es', 'mailto:ulisescf.24@gmail.com'],
    ['#content', 'es', '#content'],
  ] as const)('localizePath(%s, %s) -> %s', (path, locale, expected) => {
    expect(localizePath(path, locale)).toBe(expected);
  });

  it('getAlternatePath swaps EN and ES routes while preserving queries and hashes', () => {
    expect(getAlternatePath('/')).toEqual({ locale: 'es', href: '/es/' });
    expect(getAlternatePath('/es/')).toEqual({ locale: 'en', href: '/' });
    expect(getAlternatePath('/projects#v')).toEqual({ locale: 'es', href: '/es/projects#v' });
    expect(getAlternatePath('/es/projects?q=vsl#ledger')).toEqual({
      locale: 'en',
      href: '/projects?q=vsl#ledger',
    });
  });

  it('t() returns the requested dictionary and defaults safely to en', () => {
    expect(t()).toBe(en);
    expect(t('en')).toBe(en);
    expect(t('es')).toBe(es);
    expect(t('unknown' as 'en')).toBe(en);
  });
});

describe('localized data parity (EN vs ES)', () => {
  it('getLocalizedPortfolioAreas produces distinct, clean EN and ES propositions', () => {
    const areasEn = getLocalizedPortfolioAreas('en');
    const areasEs = getLocalizedPortfolioAreas('es');

    expect(areasEs.map((a) => a.id)).toEqual(areasEn.map((a) => a.id));
    for (const [index, areaEn] of areasEn.entries()) {
      const areaEs = areasEs[index]!;
      assertCleanLocalizedText(areaEn.title, `portfolioArea.en.${areaEn.id}.title`);
      assertCleanLocalizedText(areaEs.title, `portfolioArea.es.${areaEs.id}.title`);
      assertCleanLocalizedText(areaEn.proposition, `portfolioArea.en.${areaEn.id}.proposition`);
      assertCleanLocalizedText(areaEs.proposition, `portfolioArea.es.${areaEs.id}.proposition`);
      expect(areaEs.proposition, `portfolioArea ${areaEn.id} proposition should be translated`).not.toBe(
        areaEn.proposition,
      );
    }
  });

  it('getLocalizedPortfolioEntries produces distinct, clean EN and ES descriptions and alt texts', () => {
    const entriesEn = getLocalizedPortfolioEntries('en');
    const entriesEs = getLocalizedPortfolioEntries('es');

    expect(entriesEs.map((e) => e.id)).toEqual(entriesEn.map((e) => e.id));
    for (const [index, entryEn] of entriesEn.entries()) {
      const entryEs = entriesEs[index]!;
      assertCleanLocalizedText(entryEn.description, `portfolioEntry.en.${entryEn.id}.description`);
      assertCleanLocalizedText(entryEs.description, `portfolioEntry.es.${entryEs.id}.description`);
      expect(entryEs.description, `portfolioEntry ${entryEn.id} description should be translated`).not.toBe(
        entryEn.description,
      );

      if (entryEn.currentFocus) {
        assertCleanLocalizedText(entryEn.currentFocus.text, `portfolioEntry.en.${entryEn.id}.currentFocus`);
        assertCleanLocalizedText(entryEs.currentFocus!.text, `portfolioEntry.es.${entryEs.id}.currentFocus`);
        expect(entryEs.currentFocus!.text, `portfolioEntry ${entryEn.id} currentFocus should be translated`).not.toBe(
          entryEn.currentFocus.text,
        );
      }

      if (entryEn.media) {
        assertCleanLocalizedText(entryEn.media.altEn, `portfolioEntry.${entryEn.id}.media.altEn`);
        assertCleanLocalizedText(entryEn.media.altEs, `portfolioEntry.${entryEn.id}.media.altEs`);
        expect(entryEn.media.altEs, `portfolioEntry ${entryEn.id} media.altEs should be translated`).not.toBe(
          entryEn.media.altEn,
        );
      }
    }
  });

  it('getLocalizedRouteMeta produces clean EN and ES metadata for every route', () => {
    for (const route of routes) {
      const metaEn = getLocalizedRouteMeta(route.id, 'en');
      const metaEs = getLocalizedRouteMeta(route.id, 'es');

      expect(metaEn, `route ${route.id} en meta`).toBeDefined();
      expect(metaEs, `route ${route.id} es meta`).toBeDefined();

      assertCleanLocalizedText(metaEn!.title, `route.en.${route.id}.title`);
      assertCleanLocalizedText(metaEs!.title, `route.es.${route.id}.title`);
      assertCleanLocalizedText(metaEn!.description, `route.en.${route.id}.description`);
      assertCleanLocalizedText(metaEs!.description, `route.es.${route.id}.description`);
      assertCleanLocalizedText(metaEn!.ogImageAlt ?? '', `route.en.${route.id}.ogImageAlt`);
      assertCleanLocalizedText(metaEs!.ogImageAlt ?? '', `route.es.${route.id}.ogImageAlt`);

      expect(metaEs!.description, `route ${route.id} description should be translated`).not.toBe(metaEn!.description);
      expect(metaEs!.ogImageAlt, `route ${route.id} ogImageAlt should be translated`).not.toBe(metaEn!.ogImageAlt);
      expect(metaEs!.path).toBe(localizePath(route.path, 'es'));
      expect(getLocalizedRouteMeta(metaEs!.path, 'es')?.id).toBe(route.id);
    }

    expect(getLocalizedRouteMeta('non-existent-route', 'es')).toBeUndefined();
  });

  it('getLocalizedProfile produces distinct, clean EN and ES narrative fields', () => {
    const profileEn = getLocalizedProfile('en');
    const profileEs = getLocalizedProfile('es');

    for (const field of ['title', 'bio', 'summary', 'tagline', 'funFact', 'pronouns'] as const) {
      assertCleanLocalizedText(profileEn[field], `profile.en.${field}`);
      assertCleanLocalizedText(profileEs[field], `profile.es.${field}`);
      expect(profileEs[field], `profile.${field} should be translated`).not.toBe(profileEn[field]);
    }

    expect(profileEs.focusAreas).toHaveLength(profileEn.focusAreas.length);
    for (const [index, areaEn] of profileEn.focusAreas.entries()) {
      const areaEs = profileEs.focusAreas[index]!;
      assertCleanLocalizedText(areaEn, `profile.en.focusAreas[${index}]`);
      assertCleanLocalizedText(areaEs, `profile.es.focusAreas[${index}]`);
      expect(areaEs).not.toBe(areaEn);
    }

    expect(profileEs.roles).toHaveLength(profileEn.roles.length);
    for (const [index, roleEn] of profileEn.roles.entries()) {
      const roleEs = profileEs.roles[index]!;
      assertCleanLocalizedText(roleEn.label, `profile.en.roles[${index}].label`);
      assertCleanLocalizedText(roleEs.label, `profile.es.roles[${index}].label`);
      expect(roleEs.label).not.toBe(roleEn.label);
    }
  });

  it('getLocalizedProjectWorlds and getLocalizedCrossLinks produce distinct, clean EN and ES copy', () => {
    const worldsEn = getLocalizedProjectWorlds('en');
    const worldsEs = getLocalizedProjectWorlds('es');

    expect(worldsEs.map((w) => w.id)).toEqual(worldsEn.map((w) => w.id));
    for (const [index, worldEn] of worldsEn.entries()) {
      const worldEs = worldsEs[index]!;
      assertCleanLocalizedText(worldEn.title, `projectWorld.en.${worldEn.id}.title`);
      assertCleanLocalizedText(worldEs.title, `projectWorld.es.${worldEs.id}.title`);
      assertCleanLocalizedText(worldEn.description, `projectWorld.en.${worldEn.id}.description`);
      assertCleanLocalizedText(worldEs.description, `projectWorld.es.${worldEs.id}.description`);
      expect(worldEs.description, `projectWorld ${worldEn.id} description should be translated`).not.toBe(
        worldEn.description,
      );
    }

    const linksEn = getLocalizedCrossLinks('en');
    const linksEs = getLocalizedCrossLinks('es');
    expect(linksEs).toHaveLength(linksEn.length);
    for (const [index, linkEn] of linksEn.entries()) {
      const linkEs = linksEs[index]!;
      assertCleanLocalizedText(linkEn.label, `crossLink.en[${index}].label`);
      assertCleanLocalizedText(linkEs.label, `crossLink.es[${index}].label`);
      expect(linkEs.label).not.toBe(linkEn.label);
    }
  });
});

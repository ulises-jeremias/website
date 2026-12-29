import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as routeModule from './routes.js';
import {
  getCanonicalUrl,
  getCanonicalUrlForResourceSlug,
  getCanonicalUrlForSlug,
  getFooterRouteGroups,
  getLocalizedRouteMeta,
  getNavLabel,
  getNavRoutes,
  getRouteById,
  getRouteByPath,
  isExternalHref,
  routeMetaSchema,
  routes,
} from './routes.js';

type PrimaryNavigationItem = {
  id: string;
  path: string;
  label: string;
  isActive: boolean;
};

const getPrimaryNavigation = (
  routeModule as unknown as {
    getPrimaryNavigation?: (currentPath: string, locale?: 'en' | 'es') => PrimaryNavigationItem[];
  }
).getPrimaryNavigation;
const publicDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../public');

describe('routes', () => {
  it('all routes validate against Zod schema', () => {
    for (const route of routes) {
      const result = routeMetaSchema.safeParse(route);
      expect(result.success, `route ${route.id} should validate: ${result.success ? '' : result.error.message}`).toBe(
        true,
      );
    }
  });

  it('covers all active canonical paths', () => {
    const paths = routes.map((r) => r.path);
    const expected = [
      '/',
      '/about',
      '/agentic',
      '/dotfiles',
      '/agent-toolkit',
      '/v',
      '/create-awesome',
      '/community',
      '/blog',
      '/blog/[slug]',
      '/resources',
      '/resources/[slug]',
      '/projects',
      '/open-source',
      '/hornero-os',
      '/sponsor',
    ];
    for (const p of expected) {
      expect(paths).toContain(p);
    }
    expect(paths).not.toContain('/agentic-workstation');
    expect(paths).not.toContain('/agentic-harness');
  });

  it('getRouteByPath finds static, dynamic, and /es-prefixed routes', () => {
    expect(getRouteByPath('/')?.id).toBe('home');
    expect(getRouteByPath('/es/')?.id).toBe('home');
    expect(getRouteByPath('/es/projects')?.id).toBe('projects');
    expect(getRouteByPath('/blog')?.id).toBe('blog');
    expect(getRouteByPath('/blog/[slug]')?.id).toBe('blog-post');
    expect(getRouteByPath('/not-found')).toBeUndefined();
  });

  it('getRouteById finds by id', () => {
    expect(getRouteById('toolkit')?.path).toBe('/agent-toolkit');
    expect(getRouteById('unknown')).toBeUndefined();
  });

  it('getNavRoutes returns the compact canonical header navigation in EN and ES', () => {
    const navEn = getNavRoutes('en');
    expect(navEn.map((route) => route.id)).toEqual(['projects', 'open-source', 'resume', 'about', 'sponsor']);
    expect(navEn.map((route) => route.navLabel)).toEqual(['Work', 'Open Source', 'Experience', 'About', 'Sponsor']);
    expect(navEn.filter((route) => route.headerVariant === 'cta').map((route) => route.id)).toEqual(['sponsor']);

    const navEs = getNavRoutes('es');
    expect(navEs.map((route) => route.navLabel)).toEqual([
      'Proyectos',
      'Código abierto',
      'Experiencia',
      'Sobre mí',
      'Apoyar',
    ]);
    expect(navEs.map((route) => route.path)).toEqual([
      '/es/projects',
      '/es/open-source',
      '/es/resume',
      '/es/about',
      '/es/sponsor',
    ]);
  });

  it('projects known EN and ES routes into exactly one active header item', () => {
    expect(getPrimaryNavigation).toBeTypeOf('function');
    if (!getPrimaryNavigation) return;

    const expectations = new Map<string, string | null>([
      ['/', null],
      ['/es/', null],
      ['/dotfiles', 'projects'],
      ['/es/dotfiles', 'projects'],
      ['/agent-toolkit/', 'projects'],
      ['/v', 'projects'],
      ['/es/v', 'projects'],
      ['/create-awesome', 'projects'],
      ['/projects', 'projects'],
      ['/es/projects', 'projects'],
      ['/blog', null],
      ['/blog/a-field-note', null],
      ['/open-source', 'open-source'],
      ['/es/open-source', 'open-source'],
      ['/community', null],
      ['/hornero-os', 'projects'],
      ['/es/hornero-os', 'projects'],
      ['/agentic', 'projects'],
      ['/sponsor', 'sponsor'],
      ['/es/sponsor', 'sponsor'],
      ['/about', 'about'],
      ['/es/about', 'about'],
    ]);

    for (const [path, expectedId] of expectations) {
      const navigation = getPrimaryNavigation(path);
      if (expectedId === null) {
        expect(
          navigation.filter((item) => item.isActive),
          `no active header item for secondary route ${path}`,
        ).toEqual([]);
      } else {
        expect(
          navigation.filter((item) => item.isActive).map((item) => item.id),
          `active header item for ${path}`,
        ).toEqual([expectedId]);
      }
    }

    expect(getPrimaryNavigation('/not-found').filter((item) => item.isActive)).toEqual([]);
  });

  it('getLocalizedRouteMeta localizes titles, descriptions, and paths for ES', () => {
    const esHornero = getLocalizedRouteMeta('hornero-os', 'es')!;
    expect(esHornero.path).toBe('/es/hornero-os');
    expect(esHornero.title).toContain('HorneroOS v0.3.0');
    expect(esHornero.description).toContain('horneroos.com');
  });

  it('getNavLabel falls back to title', () => {
    const withLabel = routes.find((r) => r.navLabel)!;
    expect(getNavLabel(withLabel)).toBe(withLabel.navLabel);
    const dynamic = getRouteById('blog-post')!;
    expect(getNavLabel(dynamic)).toBe(dynamic.title);
  });

  it('gives every route a distinct, accessible social card', () => {
    for (const route of routes) {
      expect(route.ogImage, `${route.id} social image`).toMatch(/^\/social\/.+\.jpg$/);
      expect(route.ogImageAlt, `${route.id} social image alt`).toBeTruthy();
      expect(existsSync(resolve(publicDirectory, route.ogImage!.slice(1))), route.ogImage).toBe(true);
    }
    expect(
      new Set(
        routes
          .filter((route) => route.id !== 'blog-post' && route.id !== 'resource-detail')
          .map((route) => route.ogImage),
      ).size,
    ).toBe(17);
  });

  it('groups the footer directory by visitor intent in EN and ES (ADR-004)', () => {
    const groupsEn = getFooterRouteGroups('en');
    expect(groupsEn.map((group) => group.id)).toEqual(['portfolio', 'site', 'support']);
    const listed = groupsEn.flatMap((group) => group.routes.map((route) => route.path));
    expect(new Set(listed).size).toBe(listed.length);
    expect(groupsEn.find((group) => group.id === 'support')!.routes.map((route) => route.path)).toEqual(['/sponsor']);
    expect(groupsEn.find((group) => group.id === 'portfolio')!.routes.map((route) => route.path)).toEqual([
      '/agentic',
      '/agent-toolkit',
      '/dotfiles',
      '/hornero-os',
      '/vulpi',
      '/v',
      '/create-awesome',
      '/nanlabs',
    ]);

    const groupsEs = getFooterRouteGroups('es');
    expect(groupsEs.map((group) => group.label)).toEqual(['Proyectos', 'Digital Nest', 'Apoyar el trabajo']);
    expect(groupsEs.find((group) => group.id === 'support')!.routes.map((route) => route.path)).toEqual([
      '/es/sponsor',
    ]);
  });

  it('exposes /sponsor and /hornero-os (v0.3.0) as indexable canonical routes (ADR-004)', () => {
    const sponsor = getRouteById('sponsor')!;
    expect(sponsor.path).toBe('/sponsor');
    expect(sponsor.noIndex ?? false).toBe(false);
    expect(sponsor.ogImage).toBe('/social/sponsor.jpg');
    const os = getRouteById('hornero-os')!;
    expect(os.headerParentId).toBe('projects');
    expect(os.description).toContain('v0.3.0');
    expect(os.description).toContain('horneroos.com');
    expect(os.description.toLowerCase()).not.toContain('not yet installable');
  });

  it('getCanonicalUrl builds absolute URL', () => {
    expect(getCanonicalUrl('/blog', 'https://example.com')).toBe('https://example.com/blog');
    expect(getCanonicalUrl('blog', 'https://example.com/')).toBe('https://example.com/blog');
    expect(getCanonicalUrl('/', 'https://example.com')).toBe('https://example.com/');
    expect(getCanonicalUrl('/projects')).toContain('/projects');
  });

  it('getCanonicalUrlForSlug handles slugs and locales', () => {
    expect(getCanonicalUrlForSlug('my-post', 'https://example.com')).toBe('https://example.com/blog/my-post');
    expect(getCanonicalUrlForSlug('/my-post/', 'https://example.com')).toBe('https://example.com/blog/my-post');
    expect(getCanonicalUrlForSlug('my-post', 'https://example.com', 'es')).toBe('https://example.com/es/blog/my-post');
    expect(getCanonicalUrlForResourceSlug('multi-agent-coding-setup', 'https://example.com')).toBe(
      'https://example.com/resources/multi-agent-coding-setup',
    );
    expect(getCanonicalUrlForResourceSlug('multi-agent-coding-setup', 'https://example.com', 'es')).toBe(
      'https://example.com/es/resources/multi-agent-coding-setup',
    );
  });

  it('isExternalHref detects external urls', () => {
    expect(isExternalHref('https://github.com/ulises-jeremias')).toBe(true);
    expect(isExternalHref('http://example.com')).toBe(true);
    expect(isExternalHref('//example.com/path')).toBe(true);
    expect(isExternalHref('/blog')).toBe(false);
    expect(isExternalHref('/projects#anchor')).toBe(false);
    expect(isExternalHref('mailto:a@b.com')).toBe(false);
  });

  it('exposes /about as a first-class ProfilePage route (#401)', () => {
    const about = getRouteByPath('/about');
    expect(about).toBeDefined();
    expect(about!.navLabel).toBe('About');
    expect(about!.structuredDataType).toBe('ProfilePage');
    expect(about!.ogImage).toBe('/social/about.jpg');
    const nav = getNavRoutes();
    expect(nav.map((route) => route.id)).toContain('about');
    const aboutPage = resolve(dirname(fileURLToPath(import.meta.url)), '../pages/about/index.astro');
    expect(existsSync(aboutPage)).toBe(true);
  });

  it('exposes /agentic as a secondary overview that does not duplicate detail routes (#400)', () => {
    const agentic = getRouteByPath('/agentic');
    expect(agentic).toBeDefined();
    expect(agentic!.structuredDataType).toBe('ItemList');
    expect(agentic!.ogImage).toBe('/social/agentic.jpg');
    expect(agentic!.headerNavOrder).toBeUndefined();
    for (const detailPath of ['/agent-toolkit']) {
      const detail = getRouteByPath(detailPath);
      expect(detail, `${detailPath} remains canonical`).toBeDefined();
      expect(detail!.path).toBe(detailPath);
    }
    const agenticPage = resolve(dirname(fileURLToPath(import.meta.url)), '../pages/agentic/index.astro');
    expect(existsSync(agenticPage)).toBe(true);
  });
});

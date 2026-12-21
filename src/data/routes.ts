import { z } from 'astro/zod';
import type { Locale } from '../i18n/types.js';
import { getLocaleFromPath, localizePath, stripLocalePrefix, t } from '../i18n/utils.js';

/**
 * Route metadata — single source of truth for SEO, canonicals, OG, navigation,
 * footer directory, and sitemap. Route set: ADR-001 paths, ADR-003 additions
 * (/agentic, /about), and ADR-004 additions (/hornero-os, /sponsor).
 * Bilingual EN/ES support via `getLocalizedRouteMeta`, `getPrimaryNavigation`,
 * and `getFooterRouteGroups`.
 */

export const routeThemeSchema = z.enum([
  'home',
  'about',
  'dotfiles',
  'workstation',
  'toolkit',
  'harness',
  'v',
  'create-awesome',
  'community',
  'blog',
  'projects',
  'open-source',
  'sponsor',
  'hornero-os',
]);

export type RouteTheme = z.infer<typeof routeThemeSchema>;

export const structuredDataTypeSchema = z.enum([
  'WebSite',
  'WebPage',
  'CollectionPage',
  'BlogPosting',
  'ProfilePage',
  'ItemList',
]);

/**
 * Footer directory groups (ADR-004). The footer renders the complete public
 * route directory grouped by visitor intent instead of one flat numbered list.
 */
export const footerGroupSchema = z.enum(['portfolio', 'site', 'support']);
export type FooterGroup = z.infer<typeof footerGroupSchema>;

export const footerGroupLabels: Record<FooterGroup, string> = {
  portfolio: 'Projects',
  site: 'Digital Nest',
  support: 'Support the work',
};

export const routeMetaSchema = z.object({
  id: z.string().min(1),
  /** Absolute path, e.g. "/" or "/blog". Dynamic segments use bracket notation, e.g. "/blog/[slug]". */
  path: z.string().startsWith('/'),
  /** SEO title (50-60 chars ideal, not enforced here). */
  title: z.string().min(1),
  /** SEO description (120-160 chars ideal). */
  description: z.string().min(1),
  /** Optional OG image path (absolute or root-relative). */
  ogImage: z.string().optional(),
  /** Meaningful description for the route social card. */
  ogImageAlt: z.string().min(1).optional(),
  /** Structured-data @type hint. */
  structuredDataType: structuredDataTypeSchema.optional(),
  /** When true, emit noindex. Useful for draft/preview routes. */
  noIndex: z.boolean().default(false),
  /** Where content comes from. Route-independent for subdomain split. */
  dataSource: z.enum(['static', 'collection', 'generated', 'external']).default('static'),
  theme: routeThemeSchema.optional(),
  /** Label shown in nav; defaults to title if omitted. */
  navLabel: z.string().optional(),
  /** Order in the complete route directory; omitted means not listed. */
  navOrder: z.number().int().optional(),
  /** Order in the compact global header; omitted means represented by a parent route. */
  headerNavOrder: z.number().int().optional(),
  /** Footer directory group; required for routes listed via navOrder. */
  footerGroup: footerGroupSchema.optional(),
  /** Visual treatment in the compact header — `cta` renders as an outlined action. */
  headerVariant: z.enum(['link', 'cta']).default('link'),
  /** Header route that represents this route, for example project worlds → Projects. */
  headerParentId: z.string().min(1).optional(),
  /** Future subdomain, e.g. "dotfiles" → dotfiles.<domain>. */
  subdomain: z.string().optional(),
});

export type RouteMeta = z.input<typeof routeMetaSchema>;

export type PrimaryNavigationItem = {
  id: string;
  path: string;
  label: string;
  isActive: boolean;
  variant: 'link' | 'cta';
};

/**
 * Canonical route table — covers all B-01 preferred paths.
 * Sorted by navOrder where applicable.
 */
export const routes: RouteMeta[] = [
  {
    id: 'home',
    path: '/',
    title: 'Ulises Jeremias — Digital Nest',
    description:
      'Personal engineering portfolio of Ulises Jeremias: Veasel Code, HorneroOS, Vlang Science, Vulpi, Agent Toolkit, and Create Awesome.',
    ogImage: '/social/home.jpg',
    ogImageAlt: 'Digital Nest — personal engineering portfolio by Ulises Jeremias',
    structuredDataType: 'WebSite',
    dataSource: 'static',
    theme: 'home',
    navLabel: 'Home',
    navOrder: 20,
    footerGroup: 'site',
  },
  {
    id: 'agentic',
    path: '/agentic',
    title: 'Agentic Engineering — Veasel Code, Agent Toolkit & Lineage',
    description:
      'How Ulises Jeremias architects agentic developer tools: Veasel Code (veasel.dev) and Agent Toolkit (agent-toolkit.io), plus the absorbed Agentic Harness and archived Agentic Workstation.',
    ogImage: '/social/agentic.jpg',
    ogImageAlt: 'Agentic Engineering — Veasel Code, Agent Toolkit, and lineage',
    structuredDataType: 'ItemList',
    dataSource: 'static',
    navLabel: 'Agentic Stack',
    navOrder: 1,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
  },
  {
    id: 'toolkit',
    path: '/agent-toolkit',
    title: 'Agent Toolkit — Portable Agent Capabilities Case Study',
    description:
      'Personal case study for Agent Toolkit (agent-toolkit.io): portable skills, agents, loops, and MCP templates decoupled from any single editor.',
    ogImage: '/social/agent-toolkit.jpg',
    ogImageAlt: 'Agent Toolkit portable skills, agents, loops, and MCP tooling',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'toolkit',
    navLabel: 'Agent Toolkit',
    navOrder: 2,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
    subdomain: 'agents',
  },
  {
    id: 'workstation',
    path: '/agentic-workstation',
    title: 'Agentic Workstation — Archived & Absorbed Case Study',
    description:
      'Retrospective on Agentic Workstation (archived): thin-host provisioning and policy now absorbed into HorneroConfig (dotfiles) and Agent Toolkit.',
    ogImage: '/social/agentic-workstation.jpg',
    ogImageAlt: 'Agentic Workstation archived and absorbed retrospective',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'workstation',
    navLabel: 'Agentic Workstation',
    navOrder: 3,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
    subdomain: 'workstation',
  },
  {
    id: 'harness',
    path: '/agentic-harness',
    title: 'Agentic Harness — Evolved .veasel/ Starter Case Study',
    description:
      'Retrospective on Agentic Harness: evolved from a global workspace monolith into a minimal per-repo .veasel/ starter paired with Veasel Code.',
    ogImage: '/social/agentic-harness.jpg',
    ogImageAlt: 'Agentic Harness minimal .veasel/ workspace starter and Veasel Code integration',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'harness',
    navLabel: 'Agentic Harness',
    navOrder: 4,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
    subdomain: 'harness',
  },
  {
    id: 'dotfiles',
    path: '/dotfiles',
    title: 'HorneroConfig — Personal chezmoi Overlay for HorneroOS',
    description:
      'Personal Arch Linux chezmoi overlay for HorneroOS (github.com/ulises-jeremias/dotfiles) that absorbed agentic-workstation host provisioning.',
    ogImage: '/social/dotfiles.jpg',
    ogImageAlt: 'HorneroConfig personal Linux configuration overlay for HorneroOS',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'dotfiles',
    navLabel: 'HorneroConfig',
    navOrder: 5,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
    subdomain: 'dotfiles',
  },
  {
    id: 'hornero-os',
    path: '/hornero-os',
    title: 'HorneroOS v0.3.0 — Wayland Desktop OS Case Study',
    description:
      'Builder story behind HorneroOS v0.3.0 (horneroos.com): Arch-based Wayland desktop with Hyprland and Niri, Desktop/Studio/Gaming editions, Calamares installer, and browser playground.',
    ogImage: '/social/hornero-os.jpg',
    ogImageAlt: 'HorneroOS v0.3.0 — Wayland desktop operating system case study',
    structuredDataType: 'WebPage',
    dataSource: 'static',
    theme: 'hornero-os',
    navLabel: 'HorneroOS',
    navOrder: 6,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
  },
  {
    id: 'v',
    path: '/v',
    title: 'V & Native Systems — Vlang Science, Vulpi & RxV',
    description:
      'Ulises Jeremias in the V ecosystem: Vlang Science (VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim), Vulpi desktop framework, RxV, setup-v, and archived cmathl.',
    ogImage: '/social/v.jpg',
    ogImageAlt: 'Vlang Science, Vulpi, RxV, and V ecosystem systems portfolio',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'v',
    navLabel: 'V Ecosystem',
    navOrder: 7,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
    subdomain: 'v',
  },
  {
    id: 'create-awesome',
    path: '/create-awesome',
    title: 'Create Awesome — Multi-Language Scaffolding Case Study',
    description:
      'One composable application scaffolding model across Node.js, Python, V, and Rust CLIs, plus its archived react-webpack-starter lineage.',
    ogImage: '/social/create-awesome.jpg',
    ogImageAlt: 'Create Awesome application scaffolding for Node, Python, V, and Rust',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'create-awesome',
    navLabel: 'Create Awesome',
    navOrder: 8,
    footerGroup: 'portfolio',
    headerParentId: 'projects',
    subdomain: 'create',
  },
  {
    id: 'projects',
    path: '/projects',
    title: 'Work — Projects & Ecosystem Ledger by Ulises Jeremias',
    description:
      'Portfolio directory of Ulises Jeremias: Veasel Code, HorneroOS, Vlang Science, Vulpi, Create Awesome, Gura, Recoil DevTools, and audited repository statuses.',
    ogImage: '/social/projects.jpg',
    ogImageAlt: 'Digital Nest portfolio directory and audited project ledger',
    structuredDataType: 'CollectionPage',
    dataSource: 'generated',
    theme: 'projects',
    navLabel: 'Work',
    navOrder: 21,
    footerGroup: 'site',
    headerNavOrder: 1,
  },
  {
    id: 'open-source',
    path: '/open-source',
    title: 'Open Source — Evidence-Based Contributions',
    description:
      'Authored, maintained, organization, and upstream open-source work across veasel-labs, vlang-science, vulpi-apps, HorneroOS, gura-conf, and vlang/v.',
    ogImage: '/social/open-source.jpg',
    ogImageAlt: 'Evidence-based open-source contributions across ecosystems',
    structuredDataType: 'CollectionPage',
    dataSource: 'generated',
    theme: 'open-source',
    navLabel: 'Open Source',
    navOrder: 22,
    footerGroup: 'site',
    headerNavOrder: 2,
  },
  {
    id: 'about',
    path: '/about',
    title: 'About — Ulises Jeremias',
    description:
      'Solutions Architect and open-source builder from La Plata, Argentina: building Veasel Code, HorneroOS, Vlang Science, Vulpi, Gura, and Create Awesome.',
    ogImage: '/social/about.jpg',
    ogImageAlt: 'About Ulises Jeremias — systems architect and open-source builder',
    structuredDataType: 'ProfilePage',
    dataSource: 'static',
    theme: 'about',
    navLabel: 'About',
    navOrder: 23,
    footerGroup: 'site',
    headerNavOrder: 3,
  },
  {
    id: 'community',
    path: '/community',
    title: 'Community — Digital Nest Workshop',
    description:
      'One Discord workshop across Veasel, Agent Toolkit, HorneroOS, Vlang Science, Vulpi, and Create Awesome — plus open contribution paths.',
    ogImage: '/social/community.jpg',
    ogImageAlt: 'Digital Nest community contribution workshop',
    structuredDataType: 'CollectionPage',
    dataSource: 'static',
    theme: 'community',
    navLabel: 'Community',
    navOrder: 24,
    footerGroup: 'site',
    subdomain: 'community',
  },
  {
    id: 'blog',
    path: '/blog',
    title: 'Writing — Field Notes',
    description:
      'Field notes on agentic engineering, developer experience, V, Linux, and open source — written from shipped work, not announcements.',
    ogImage: '/social/blog.jpg',
    ogImageAlt: 'Digital Nest field notes on developer experience and open source',
    structuredDataType: 'CollectionPage',
    dataSource: 'collection',
    theme: 'blog',
    navLabel: 'Writing',
    navOrder: 25,
    footerGroup: 'site',
    subdomain: 'blog',
  },
  {
    id: 'blog-post',
    path: '/blog/[slug]',
    title: 'Writing Post',
    description: 'Field note — technical writing from shipped open-source work.',
    ogImage: '/social/blog.jpg',
    ogImageAlt: 'Digital Nest field note',
    structuredDataType: 'BlogPosting',
    dataSource: 'collection',
    theme: 'blog',
    subdomain: 'blog',
  },
  {
    id: 'sponsor',
    path: '/sponsor',
    title: 'Sponsor & Partner — Open Source by Ulises Jeremias',
    description:
      'Support open-source developer tooling through GitHub Sponsors, or partner on integrations, infrastructure, Linux hardware testing, and community work.',
    ogImage: '/social/sponsor.jpg',
    ogImageAlt: 'Sponsor the work — Digital Nest open source by Ulises Jeremias',
    structuredDataType: 'WebPage',
    dataSource: 'static',
    theme: 'sponsor',
    navLabel: 'Sponsor',
    navOrder: 40,
    footerGroup: 'support',
    headerNavOrder: 4,
    headerVariant: 'cta',
  },
];

type RouteLocalizedOverride = {
  title: string;
  description: string;
  ogImageAlt: string;
  navLabel?: string;
};

const routeTranslationsEs: Record<string, RouteLocalizedOverride> = {
  home: {
    title: 'Ulises Jeremias — Digital Nest',
    description:
      'Portafolio personal de ingeniería de Ulises Jeremias: Veasel Code, HorneroOS, Vlang Science, Vulpi, Agent Toolkit y Create Awesome.',
    ogImageAlt: 'Digital Nest — portafolio personal de ingeniería de Ulises Jeremias',
    navLabel: 'Inicio',
  },
  agentic: {
    title: 'Ingeniería Agéntica — Veasel Code, Agent Toolkit y Linaje',
    description:
      'Cómo Ulises Jeremias diseña herramientas agénticas: Veasel Code (veasel.dev) y Agent Toolkit (agent-toolkit.io), junto al linaje de Agentic Harness y Agentic Workstation.',
    ogImageAlt: 'Ingeniería Agéntica — Veasel Code, Agent Toolkit y su linaje',
    navLabel: 'Stack Agéntico',
  },
  toolkit: {
    title: 'Agent Toolkit — Caso de Estudio de Capacidades Portables',
    description:
      'Caso de estudio personal de Agent Toolkit (agent-toolkit.io): habilidades, agentes, bucles y plantillas MCP portables e independientes del editor.',
    ogImageAlt: 'Agent Toolkit — habilidades, agentes, bucles y herramientas MCP portables',
    navLabel: 'Agent Toolkit',
  },
  workstation: {
    title: 'Agentic Workstation — Caso de Estudio Archivado y Absorbido',
    description:
      'Retrospectiva sobre Agentic Workstation (archivado): aprovisionamiento y políticas absorbidos en HorneroConfig (dotfiles) y Agent Toolkit.',
    ogImageAlt: 'Agentic Workstation — retrospectiva de proyecto archivado y absorbido',
    navLabel: 'Agentic Workstation',
  },
  harness: {
    title: 'Agentic Harness — Evolución hacia el starter .veasel/',
    description:
      'Retrospectiva de Agentic Harness: de monolito global de espacio de trabajo a un starter mínimo .veasel/ integrado con Veasel Code.',
    ogImageAlt: 'Agentic Harness — starter mínimo .veasel/ e integración con Veasel Code',
    navLabel: 'Agentic Harness',
  },
  dotfiles: {
    title: 'HorneroConfig — Overlay personal con chezmoi para HorneroOS',
    description:
      'Overlay personal en Arch Linux con chezmoi para HorneroOS (github.com/ulises-jeremias/dotfiles) que absorbió el aprovisionamiento de agentic-workstation.',
    ogImageAlt: 'HorneroConfig — configuración personal de Linux sobre HorneroOS',
    navLabel: 'HorneroConfig',
  },
  'hornero-os': {
    title: 'HorneroOS v0.3.0 — Caso de Estudio de Escritorio Wayland',
    description:
      'Historia de construcción de HorneroOS v0.3.0 (horneroos.com): escritorio Wayland basado en Arch con Hyprland y Niri, ediciones Desktop/Studio/Gaming, instalador Calamares y playground web.',
    ogImageAlt: 'HorneroOS v0.3.0 — caso de estudio del sistema operativo Wayland',
    navLabel: 'HorneroOS',
  },
  v: {
    title: 'V y Sistemas Nativos — Vlang Science, Vulpi y RxV',
    description:
      'Trabajo de Ulises Jeremias en el ecosistema V: Vlang Science (VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim), Vulpi, RxV, setup-v y cmathl archivado.',
    ogImageAlt: 'Vlang Science, Vulpi, RxV y portafolio de sistemas en el ecosistema V',
    navLabel: 'Ecosistema V',
  },
  'create-awesome': {
    title: 'Create Awesome — Caso de Estudio de Scaffolding Multilenguaje',
    description:
      'Un único modelo composable de scaffolding para CLIs de Node.js, Python, V y Rust, junto al linaje archivado de react-webpack-starter.',
    ogImageAlt: 'Create Awesome — scaffolding de aplicaciones para Node, Python, V y Rust',
    navLabel: 'Create Awesome',
  },
  projects: {
    title: 'Proyectos — Portafolio y Registro del Ecosistema de Ulises Jeremias',
    description:
      'Directorio de proyectos de Ulises Jeremias: Veasel Code, HorneroOS, Vlang Science, Vulpi, Create Awesome, Gura, Recoil DevTools y registro auditado.',
    ogImageAlt: 'Digital Nest — directorio del portafolio y registro auditado de proyectos',
    navLabel: 'Proyectos',
  },
  'open-source': {
    title: 'Código abierto — Contribuciones con Evidencia Verificable',
    description:
      'Proyectos propios, bibliotecas mantenidas, organizaciones y pull requests integrados en veasel-labs, vlang-science, vulpi-apps, HorneroOS, gura-conf y vlang/v.',
    ogImageAlt: 'Contribuciones open source verificadas en distintos ecosistemas',
    navLabel: 'Código abierto',
  },
  about: {
    title: 'Sobre mí — Ulises Jeremias',
    description:
      'Arquitecto de Soluciones y constructor open source desde La Plata, Argentina: creador de Veasel Code, HorneroOS, Vlang Science, Vulpi, Gura y Create Awesome.',
    ogImageAlt: 'Sobre Ulises Jeremias — arquitecto de sistemas y constructor open source',
    navLabel: 'Sobre mí',
  },
  community: {
    title: 'Comunidad — Taller Digital Nest',
    description:
      'Un taller compartido en Discord y rutas abiertas de contribución en GitHub para Veasel, Agent Toolkit, HorneroOS, Vlang Science, Vulpi y Create Awesome.',
    ogImageAlt: 'Taller comunitario de contribución Digital Nest',
    navLabel: 'Comunidad',
  },
  blog: {
    title: 'Artículos — Notas de Campo',
    description:
      'Notas técnicas sobre ingeniería agéntica, experiencia de desarrollo, V, Linux y open source — escritas desde sistemas reales.',
    ogImageAlt: 'Digital Nest — notas de campo sobre ingeniería y open source',
    navLabel: 'Artículos',
  },
  'blog-post': {
    title: 'Artículo',
    description: 'Nota de campo — escritura técnica basada en proyectos open source en producción.',
    ogImageAlt: 'Nota de campo en Digital Nest',
  },
  sponsor: {
    title: 'Apoyar y Colaborar — Open Source por Ulises Jeremias',
    description:
      'Apoyá el desarrollo de herramientas open source mediante GitHub Sponsors o conversá sobre alianzas de integración, infraestructura y pruebas en hardware Linux.',
    ogImageAlt: 'Apoyar el trabajo — open source de Digital Nest por Ulises Jeremias',
    navLabel: 'Apoyar',
  },
};

// Validate at import time in dev/test — fail fast if table drifts.
for (const route of routes) {
  const parsed = routeMetaSchema.safeParse(route);
  if (!parsed.success) {
    throw new Error(`Invalid route meta for id="${route.id}": ${parsed.error.message}`);
  }
  if (typeof route.navOrder === 'number' && !route.footerGroup) {
    throw new Error(`Route id="${route.id}" is listed in the directory but has no footerGroup`);
  }
  if (route.headerParentId) {
    const parent = routes.find((candidate) => candidate.id === route.headerParentId);
    if (!parent || typeof parent.headerNavOrder !== 'number') {
      throw new Error(`Invalid header parent "${route.headerParentId}" for route id="${route.id}"`);
    }
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Canonical production host — www is preferred; apex should redirect in hosting. */
export const DEFAULT_SITE_URL = 'https://www.ulises-jeremias.dev';

/** Resolve site base URL. Prefers explicit arg, then Astro SITE, then env, then default. */
export function getSiteUrl(explicit?: string): string {
  if (explicit) return explicit.replace(/\/$/, '');
  const astroSite = (import.meta.env.SITE as string | undefined)?.replace(/\/$/, '');
  if (astroSite) return astroSite;
  const envUrl =
    (typeof process !== 'undefined' && (process.env.PUBLIC_SITE_URL ?? process.env.SITE ?? process.env.URL)) ||
    undefined;
  if (envUrl) return envUrl.replace(/\/$/, '');
  return DEFAULT_SITE_URL;
}

/**
 * Build a canonical URL for a given path.
 * - `path` must be absolute (leading "/"). Bracket segments like "/blog/[slug]" should be interpolated before calling.
 * - `siteUrl` overrides the default resolution chain.
 */
export function getCanonicalUrl(path: string, siteUrl?: string): string {
  const base = getSiteUrl(siteUrl);
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalizedPath, `${base}/`).toString();
}

/** Like `getCanonicalUrl` but for a dynamic blog slug. */
export function getCanonicalUrlForSlug(slug: string, siteUrl?: string, locale: Locale = 'en'): string {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return getCanonicalUrl(localizePath(`/blog/${clean}`, locale), siteUrl);
}

/** Find route meta by exact path (supports `/es/...` prefixes too). */
export function getRouteByPath(path: string): RouteMeta | undefined {
  const clean = stripLocalePrefix(path);
  return routes.find((r) => r.path === clean);
}

/** Find route meta by id. */
export function getRouteById(id: string): RouteMeta | undefined {
  return routes.find((r) => r.id === id);
}

/** Return localized route metadata by id or path. */
export function getLocalizedRouteMeta(idOrPath: string, locale: Locale = 'en'): RouteMeta | undefined {
  const route = idOrPath.startsWith('/') ? getRouteByPath(idOrPath) : getRouteById(idOrPath);
  if (!route) return undefined;
  if (locale === 'en') return route;

  const override = routeTranslationsEs[route.id];
  return {
    ...route,
    path: route.path.includes('[') ? localizePath(route.path, locale) : localizePath(route.path, locale),
    title: override?.title ?? route.title,
    description: override?.description ?? route.description,
    ogImageAlt: override?.ogImageAlt ?? route.ogImageAlt,
    navLabel: override?.navLabel ?? route.navLabel,
  };
}

/** Routes that appear in the compact global header, sorted by headerNavOrder. */
export function getNavRoutes(locale: Locale = 'en'): RouteMeta[] {
  return routes
    .filter((r) => typeof r.headerNavOrder === 'number')
    .sort((a, b) => (a.headerNavOrder as number) - (b.headerNavOrder as number))
    .map((route) => getLocalizedRouteMeta(route.id, locale) ?? route);
}

/** Complete public route directory, used by the footer, sitemap, and 404 index. */
export function getFooterRoutes(locale: Locale = 'en'): RouteMeta[] {
  return routes
    .filter((r) => typeof r.navOrder === 'number')
    .sort((a, b) => (a.navOrder as number) - (b.navOrder as number))
    .map((route) => getLocalizedRouteMeta(route.id, locale) ?? route);
}

export type FooterRouteGroup = { id: FooterGroup; label: string; routes: RouteMeta[] };

/** Public route directory grouped by visitor intent (ADR-004). */
export function getFooterRouteGroups(locale: Locale = 'en'): FooterRouteGroup[] {
  const directory = getFooterRoutes(locale);
  const labels = t(locale).shell.footerGroups;
  return footerGroupSchema.options.map((id) => ({
    id,
    label: labels[id],
    routes: directory.filter((route) => route.footerGroup === id),
  }));
}

function normalizePathname(path: string): string {
  const stripped = stripLocalePrefix(path);
  const pathname = stripped.split(/[?#]/, 1)[0] || '/';
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLeadingSlash === '/' ? withLeadingSlash : withLeadingSlash.replace(/\/+$/, '');
}

function routePatternMatches(routePath: string, currentPath: string): boolean {
  if (!routePath.includes('[')) return false;
  const pattern = routePath
    .split('/')
    .map((segment) => (segment.startsWith('[') && segment.endsWith(']') ? '[^/]+' : segment))
    .join('/');
  return new RegExp(`^${pattern}/?$`).test(currentPath);
}

function getRouteForCurrentPath(currentPath: string): RouteMeta | undefined {
  const normalized = normalizePathname(currentPath);
  const exact = routes.find((route) => !route.path.includes('[') && normalizePathname(route.path) === normalized);
  if (exact) return exact;

  const dynamic = routes.find((route) => routePatternMatches(route.path, normalized));
  if (dynamic) return dynamic;

  return routes
    .filter((route) => route.path !== '/' && !route.path.includes('['))
    .sort((a, b) => b.path.length - a.path.length)
    .find((route) => normalized.startsWith(`${normalizePathname(route.path)}/`));
}

/** Canonical header items with parent-aware active state for worlds and dynamic routes. */
export function getPrimaryNavigation(currentPath: string, locale?: Locale): PrimaryNavigationItem[] {
  const resolvedLocale = locale ?? getLocaleFromPath(currentPath);
  const currentRoute = getRouteForCurrentPath(currentPath);
  const activeId = currentRoute?.headerParentId ?? currentRoute?.id;

  return getNavRoutes(resolvedLocale).map((route) => ({
    id: route.id,
    path: route.path,
    label: getNavLabel(route, resolvedLocale),
    isActive: route.id === activeId,
    variant: route.headerVariant ?? 'link',
  }));
}

/** Whether a href is external (http(s) or protocol-relative). */
export function isExternalHref(href: string): boolean {
  return /^(https?:)?\/\//.test(href);
}

/** Resolve navLabel fallback. */
export function getNavLabel(route: RouteMeta, locale: Locale = 'en'): string {
  if (locale === 'es') {
    const localized = routeTranslationsEs[route.id]?.navLabel;
    if (localized) return localized;
  }
  return route.navLabel ?? route.title;
}

// Compat: foundation pages expect getRouteMeta(path) -> RouteMeta
export function getRouteMeta(path: string, locale: Locale = 'en'): RouteMeta | undefined {
  return getLocalizedRouteMeta(path, locale);
}

export function canonicalUrl(path: string, site: string): string {
  return getCanonicalUrl(path, site);
}

export { localizePath };

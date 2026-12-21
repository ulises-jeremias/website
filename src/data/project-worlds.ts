import { z } from 'astro/zod';
import { inventoryStrip } from '@/features/agent-toolkit/data/inventory.js';
import type { Locale } from '../i18n/types.js';

// ---------------------------------------------------------------------------
// Boundary (ADR-003, #393): this module owns the DIGITAL NEST EXPLORATION
// layer — visual world identity, atlas ordering, immersive navigation,
// themes, and illustrations.
// ---------------------------------------------------------------------------

export const themeIdSchema = z.enum([
  'home',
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
]);

export type ThemeId = z.infer<typeof themeIdSchema>;

export const worldAccentSchema = z.enum(['magenta', 'pink', 'violet', 'blue', 'cyan', 'orange', 'emerald']);
export type WorldAccent = z.infer<typeof worldAccentSchema>;

export const worldIllustrationSchema = z.enum([
  'desktop',
  'workstation',
  'capability-core',
  'persistent-workspace',
  'computation-lab',
  'scaffold',
  'contributor-network',
  'field-notes',
  'project-ledger',
  'source-branch',
]);
export type WorldIllustration = z.infer<typeof worldIllustrationSchema>;

export const projectWorldSchema = z.object({
  id: z.string().min(1).describe('Stable identifier, kebab-case'),
  slug: z.string().min(1).describe('URL segment without leading slash'),
  title: z.string().min(1).describe('Display label'),
  description: z.string().min(1).describe('One-line description for nav/card'),
  path: z
    .string()
    .regex(/^\/[a-z0-9-]*(\/[a-z0-9-]+)*\/?$/, 'Must be an absolute path like /dotfiles')
    .describe('Absolute path, e.g. /dotfiles'),
  theme: themeIdSchema.describe('Theme token reference'),
  accent: worldAccentSchema.describe('Synthwave atlas accent family'),
  illustration: worldIllustrationSchema.describe('Original SVG environment identifier'),
  priority: z.number().int().min(0).max(100).describe('Ordering weight — lower is earlier'),
  featured: z.boolean().default(false).describe('Whether featured on homepage hero'),
  subdomain: z.string().min(1).optional().describe('Future subdomain label, e.g. dotfiles for dotfiles.ulises.dev'),
  relatedWorlds: z.array(z.string()).default([]).describe('IDs of related worlds for cross-links'),
  subWorlds: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        path: z.string().regex(/^\/[a-z0-9-]*(\/[a-z0-9-]+)*(#[a-z0-9-]+)?$/),
        description: z.string().optional(),
      }),
    )
    .optional()
    .describe('Optional sub-worlds, e.g. V → VSL/VTL/RxV/setup-v'),
});

export type ProjectWorld = z.infer<typeof projectWorldSchema>;

export const projectWorlds: ProjectWorld[] = [
  {
    id: 'dotfiles',
    slug: 'dotfiles',
    title: 'Dotfiles',
    description: 'HorneroConfig — personal chezmoi overlay on HorneroOS',
    path: '/dotfiles',
    theme: 'dotfiles',
    accent: 'magenta',
    illustration: 'desktop',
    priority: 10,
    featured: true,
    subdomain: 'dotfiles',
    relatedWorlds: ['workstation', 'open-source'],
  },
  {
    id: 'toolkit',
    slug: 'agent-toolkit',
    title: 'Agent Toolkit',
    description: `${inventoryStrip()} — decoupled portable catalog at agent-toolkit.io`,
    path: '/agent-toolkit',
    theme: 'toolkit',
    accent: 'violet',
    illustration: 'capability-core',
    priority: 20,
    featured: true,
    subdomain: 'agents',
    relatedWorlds: ['workstation', 'community'],
  },
  {
    id: 'workstation',
    slug: 'agentic-workstation',
    title: 'Agentic Workstation',
    description: 'Archived & absorbed — provisioning merged into HorneroConfig & Agent Toolkit',
    path: '/agentic-workstation',
    theme: 'workstation',
    accent: 'cyan',
    illustration: 'workstation',
    priority: 30,
    featured: true,
    subdomain: 'workstation',
    relatedWorlds: ['toolkit', 'dotfiles', 'community'],
  },
  {
    id: 'harness',
    slug: 'agentic-harness',
    title: 'Agentic Harness',
    description: 'Absorbed — evolved into minimal .veasel/ starter for Veasel Code',
    path: '/agentic-harness',
    theme: 'harness',
    accent: 'emerald',
    illustration: 'persistent-workspace',
    priority: 35,
    featured: true,
    subdomain: 'harness',
    relatedWorlds: ['toolkit', 'workstation', 'community'],
  },
  {
    id: 'v',
    slug: 'v',
    title: 'V Ecosystem',
    description: 'Vlang Science (VSL, VTL), Vulpi, RxV, setup-v, and compiler contributions',
    path: '/v',
    theme: 'v',
    accent: 'blue',
    illustration: 'computation-lab',
    priority: 40,
    featured: true,
    subdomain: 'v',
    relatedWorlds: ['open-source', 'community'],
    subWorlds: [
      { id: 'v', title: 'V', path: '/v#v', description: 'V language and toolchain' },
      { id: 'vsl', title: 'VSL', path: '/v#vsl', description: 'V Scientific Library (vlang-science/vsl)' },
      { id: 'vtl', title: 'VTL', path: '/v#vtl', description: 'V Tensor Library & autograd (vlang-science/vtl)' },
      { id: 'rxv', title: 'RxV', path: '/v#rxv', description: 'Reactive extensions for V' },
      { id: 'setup-v', title: 'setup-v', path: '/v#setup-v', description: 'GitHub Action for installing V in CI' },
      { id: 'awesome-v', title: 'Awesome V', path: '/v#awesome-v', description: 'Community-curated V resources' },
    ],
  },
  {
    id: 'create-awesome',
    slug: 'create-awesome',
    title: 'Create Awesome',
    description: 'Create Awesome — Node / Python / V / Rust scaffolding CLIs',
    path: '/create-awesome',
    theme: 'create-awesome',
    accent: 'orange',
    illustration: 'scaffold',
    priority: 50,
    featured: true,
    subdomain: 'create',
    relatedWorlds: ['community', 'open-source'],
    subWorlds: [
      { id: 'create-node', title: 'create-node-app', path: '/create-awesome#node', description: 'Node templates' },
      {
        id: 'create-python',
        title: 'create-python-app',
        path: '/create-awesome#python',
        description: 'Python templates',
      },
      { id: 'create-v', title: 'create-vlang-app', path: '/create-awesome#v', description: 'V templates' },
      { id: 'create-rust', title: 'create-rust-app', path: '/create-awesome#rust', description: 'Rust templates' },
    ],
  },
  {
    id: 'community',
    slug: 'community',
    title: 'Community',
    description: 'Shared Discord workshop across Digital Nest projects',
    path: '/community',
    theme: 'community',
    accent: 'pink',
    illustration: 'contributor-network',
    priority: 60,
    featured: false,
    subdomain: 'community',
    relatedWorlds: ['toolkit', 'create-awesome', 'blog'],
  },
  {
    id: 'blog',
    slug: 'blog',
    title: 'Blog',
    description: 'Field notes on systems, agentic runtimes, V, and Linux',
    path: '/blog',
    theme: 'blog',
    accent: 'blue',
    illustration: 'field-notes',
    priority: 70,
    featured: false,
    subdomain: 'blog',
    relatedWorlds: ['community', 'projects'],
  },
  {
    id: 'projects',
    slug: 'projects',
    title: 'Projects',
    description: 'Projects — curated portfolio & audited repository ledger',
    path: '/projects',
    theme: 'projects',
    accent: 'violet',
    illustration: 'project-ledger',
    priority: 80,
    featured: false,
    relatedWorlds: ['open-source', 'blog'],
  },
  {
    id: 'open-source',
    slug: 'open-source',
    title: 'Open Source',
    description: 'Open Source — evidence-based contributions across orgs',
    path: '/open-source',
    theme: 'open-source',
    accent: 'cyan',
    illustration: 'source-branch',
    priority: 90,
    featured: false,
    relatedWorlds: ['projects', 'community'],
  },
];

const projectWorldTranslationsEs: Record<string, { title: string; description: string }> = {
  dotfiles: {
    title: 'Dotfiles',
    description: 'HorneroConfig — overlay personal con chezmoi sobre HorneroOS',
  },
  toolkit: {
    title: 'Agent Toolkit',
    description: `${inventoryStrip()} — catálogo portable en agent-toolkit.io`,
  },
  workstation: {
    title: 'Agentic Workstation',
    description: 'Archivado y absorbido — integrado en HorneroConfig y Agent Toolkit',
  },
  harness: {
    title: 'Agentic Harness',
    description: 'Absorbido — evolucionó al starter mínimo .veasel/ para Veasel Code',
  },
  v: {
    title: 'Ecosistema V',
    description: 'Vlang Science (VSL, VTL), Vulpi, RxV, setup-v y contribuciones al compilador',
  },
  'create-awesome': {
    title: 'Create Awesome',
    description: 'Create Awesome — CLIs de scaffolding para Node / Python / V / Rust',
  },
  community: {
    title: 'Comunidad',
    description: 'Taller compartido en Discord para todos los proyectos de Digital Nest',
  },
  blog: {
    title: 'Artículos',
    description: 'Notas de campo sobre sistemas, runtimes agénticos, V y Linux',
  },
  projects: {
    title: 'Proyectos',
    description: 'Proyectos — portafolio curado y registro auditado',
  },
  'open-source': {
    title: 'Código abierto',
    description: 'Código abierto — contribuciones verificadas en organizaciones y repositorios',
  },
};

export const worldsByPriority: ProjectWorld[] = [...projectWorlds].sort((a, b) => a.priority - b.priority);
export const featuredWorlds: ProjectWorld[] = worldsByPriority.filter((w) => w.featured);

export function getLocalizedProjectWorlds(locale: Locale = 'en'): ProjectWorld[] {
  if (locale === 'en') return projectWorlds;
  return projectWorlds.map((world) => {
    const tr = projectWorldTranslationsEs[world.id];
    return tr ? { ...world, title: tr.title, description: tr.description } : world;
  });
}

export function getWorldById(id: string): ProjectWorld | undefined {
  return projectWorlds.find((w) => w.id === id);
}

export function getWorldByPath(path: string): ProjectWorld | undefined {
  return projectWorlds.find((w) => w.path === path);
}

export function getWorldBySlug(slug: string): ProjectWorld | undefined {
  return projectWorlds.find((w) => w.slug === slug);
}

export type CrossLink = {
  from: string;
  to: string;
  label: string;
};

export const crossLinks: CrossLink[] = [
  { from: 'workstation', to: 'toolkit', label: 'Provisioning absorbed into HorneroConfig & Agent Toolkit' },
  { from: 'toolkit', to: 'workstation', label: 'Successor to Workstation agent capabilities' },
  { from: 'toolkit', to: 'harness', label: 'Pairs portable skills with .veasel/ starters' },
  { from: 'harness', to: 'toolkit', label: 'Calls Agent Toolkit skills alongside Veasel Code' },
  { from: 'workstation', to: 'harness', label: 'Historical workstation companion' },
  { from: 'dotfiles', to: 'workstation', label: 'Absorbed Workstation machine provisioning' },
  { from: 'workstation', to: 'dotfiles', label: 'Succeeded by HorneroConfig (dotfiles)' },
  { from: 'v', to: 'open-source', label: 'Vlang Science & V compiler contributions' },
  { from: 'create-awesome', to: 'community', label: 'Join the shared community' },
  { from: 'blog', to: 'community', label: 'Continue in Discord' },
  { from: 'toolkit', to: 'community', label: 'Discuss or contribute' },
  { from: 'dotfiles', to: 'community', label: 'Contribute through the Digital Nest community' },
  { from: 'workstation', to: 'community', label: 'Discuss Personal DX evolution' },
  { from: 'projects', to: 'open-source', label: 'See contributions' },
];

const crossLinksEs: string[] = [
  'Aprovisionamiento absorbido por HorneroConfig y Agent Toolkit',
  'Sucesor de las capacidades agénticas de Workstation',
  'Combina habilidades portables con starters .veasel/',
  'Invoca habilidades de Agent Toolkit junto a Veasel Code',
  'Acompañante histórico de Workstation',
  'Absorbió el aprovisionamiento de máquina de Workstation',
  'Sucedido por HorneroConfig (dotfiles)',
  'Contribuciones a Vlang Science y al compilador de V',
  'Sumate a la comunidad compartida',
  'Continuar en Discord',
  'Debatir o contribuir',
  'Contribuir a través de la comunidad Digital Nest',
  'Conversar sobre la evolución de Personal DX',
  'Ver contribuciones',
];

export function getLocalizedCrossLinks(locale: Locale = 'en'): CrossLink[] {
  if (locale === 'en') return crossLinks;
  return crossLinks.map((link, index) => ({
    ...link,
    label: crossLinksEs[index] ?? link.label,
  }));
}

export function validateTaxonomy(worlds: ProjectWorld[] = projectWorlds): string[] {
  const errors: string[] = [];
  const ids = new Set(worlds.map((w) => w.id));
  const paths = new Set<string>();
  const slugs = new Set<string>();

  for (const w of worlds) {
    const parsed = projectWorldSchema.safeParse(w);
    if (!parsed.success) {
      errors.push(`[${w.id}] schema: ${parsed.error.issues.map((i) => i.message).join('; ')}`);
    }
    if (paths.has(w.path)) errors.push(`Duplicate path: ${w.path}`);
    paths.add(w.path);
    if (slugs.has(w.slug)) errors.push(`Duplicate slug: ${w.slug}`);
    slugs.add(w.slug);
    for (const rel of w.relatedWorlds) {
      if (!ids.has(rel)) errors.push(`[${w.id}] relatedWorlds references unknown id: ${rel}`);
    }
    if (w.subWorlds) {
      for (const sub of w.subWorlds) {
        if (!sub.path.startsWith(w.path)) {
          errors.push(`[${w.id}] subWorld ${sub.id} path ${sub.path} must be under ${w.path}`);
        }
      }
    }
  }

  const priorities = worlds.map((w) => w.priority);
  if (new Set(priorities).size !== priorities.length) {
    errors.push('Duplicate priority values — ordering must be unambiguous');
  }

  return errors;
}

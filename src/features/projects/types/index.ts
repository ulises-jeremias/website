import { z } from 'astro/zod';
import { type CanonicalStatus, canonicalStatusSchema } from '@/data/portfolio.js';
import type { Locale } from '@/i18n/types.js';
import { t } from '@/i18n/utils.js';

export type { CanonicalStatus };

export const projectStatusSchema = z.enum(['active', 'maintained', 'experimental', 'archived']);
export type ProjectStatus = z.infer<typeof projectStatusSchema>;

export const projectKindSchema = z.enum(['library', 'tool', 'template', 'resource', 'app', 'world']);
export type ProjectKind = z.infer<typeof projectKindSchema>;

export const projectRoleSchema = z.enum(['author', 'maintainer', 'contributor', 'curator', 'org-maintainer']);
export type ProjectRole = z.infer<typeof projectRoleSchema>;

export const projectVisibilitySchema = z.enum(['public', 'world', 'hidden']);
export type ProjectVisibility = z.infer<typeof projectVisibilitySchema>;

export const projectGroupSchema = z.enum(['personal-dx', 'agentic', 'v', 'create-awesome', 'dev-tools', 'experiments']);
export type ProjectGroup = z.infer<typeof projectGroupSchema>;

export const projectLinkSchema = z.object({
  label: z.string().min(1),
  href: z
    .string()
    .url()
    .or(z.string().regex(/^\/[a-z0-9\-/#]*$/i)),
  kind: z.enum(['repo', 'site', 'docs', 'world']),
});
export type ProjectLink = z.infer<typeof projectLinkSchema>;

/** Build-time verified volatile metrics — never hand-maintained without verifiedAt. */
export const projectMetricsSchema = z.object({
  stars: z.number().int().nonnegative().optional(),
  downloads: z.number().int().nonnegative().optional(),
  verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}/, 'ISO date required'),
  source: z.literal('GENERATED_GITHUB_SOURCE').default('GENERATED_GITHUB_SOURCE'),
});
export type ProjectMetrics = z.infer<typeof projectMetricsSchema>;

export const projectMediaSchema = z.object({
  src: z.string().startsWith('/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  altEn: z.string().min(1),
  altEs: z.string().min(1),
  credit: z.string().min(1),
});
export type ProjectMedia = z.infer<typeof projectMediaSchema>;

export const projectSchema = z
  .object({
    slug: z.string().min(1),
    title: z.string().min(1),
    summary: z.string().min(1),
    summaryEs: z.string().min(1).optional(),
    status: projectStatusSchema,
    canonicalStatus: canonicalStatusSchema,
    isArchived: z.boolean().default(false),
    repoOnly: z.boolean().default(false),
    websiteUrl: z.string().url().optional(),
    absorbedInto: z
      .object({
        label: z.string().min(1),
        href: z.string().min(1),
      })
      .optional(),
    aestheticId: z.string().min(1).optional(),
    media: projectMediaSchema.optional(),
    visibility: projectVisibilitySchema.default('public'),
    featured: z.boolean().default(false),
    tags: z.array(z.string().min(1)).default([]),
    kind: projectKindSchema,
    role: projectRoleSchema,
    group: projectGroupSchema,
    /** Dedicated world this entry points to (required when visibility is `world`). */
    worldId: z.string().min(1).optional(),
    links: z.array(projectLinkSchema).min(1),
    lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}/),
    metrics: projectMetricsSchema.optional(),
    archivedNote: z.string().optional(),
    archivedNoteEs: z.string().optional(),
    /** License / attribution caution shown in the ledger (e.g. CC BY-NC). */
    licenseNote: z.string().optional(),
    licenseNoteEs: z.string().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.visibility === 'world' && !value.worldId) {
      ctx.addIssue({
        code: 'custom',
        message: 'world visibility requires worldId',
        path: ['worldId'],
      });
    }
    if (value.status === 'archived' && value.featured) {
      ctx.addIssue({
        code: 'custom',
        message: 'archived projects must not be featured',
        path: ['featured'],
      });
    }
    if (value.canonicalStatus === 'absorbed' && !value.absorbedInto) {
      ctx.addIssue({
        code: 'custom',
        message: 'absorbed projects require absorbedInto',
        path: ['absorbedInto'],
      });
    }
    if (value.canonicalStatus === 'own-website' && !value.repoOnly && !value.websiteUrl) {
      ctx.addIssue({
        code: 'custom',
        message: 'own-website projects without repoOnly require websiteUrl',
        path: ['websiteUrl'],
      });
    }
    if (value.metrics && !value.metrics.verifiedAt) {
      ctx.addIssue({
        code: 'custom',
        message: 'metrics require verifiedAt',
        path: ['metrics', 'verifiedAt'],
      });
    }
  });

export type Project = z.infer<typeof projectSchema>;

export const statusLabels: Record<ProjectStatus, string> = {
  active: 'Active',
  maintained: 'Maintained',
  experimental: 'Experimental',
  archived: 'Archived',
};

export const statusDescriptions: Record<ProjectStatus, string> = {
  active: 'Actively developed, issues welcome',
  maintained: 'Stable, maintenance mode',
  experimental: 'Early, API may change',
  archived: 'Preserved, no longer maintained',
};

export const roleLabels: Record<ProjectRole, string> = {
  author: 'Author',
  maintainer: 'Maintainer',
  contributor: 'Contributor',
  curator: 'Curator',
  'org-maintainer': 'Org maintainer',
};

const roleLabelsEs: Record<ProjectRole, string> = {
  author: 'Autor',
  maintainer: 'Mantenedor',
  contributor: 'Colaborador',
  curator: 'Curador',
  'org-maintainer': 'Mantenedor de org',
};

export function getRoleLabel(role: ProjectRole, locale: Locale = 'en'): string {
  return locale === 'es' ? roleLabelsEs[role] : roleLabels[role];
}

const kindLabelsEs: Record<ProjectKind, string> = {
  library: 'biblioteca',
  tool: 'herramienta',
  template: 'plantilla',
  resource: 'recurso',
  app: 'aplicación',
  world: 'mundo',
};

export function getKindLabel(kind: ProjectKind, locale: Locale = 'en'): string {
  return locale === 'es' ? kindLabelsEs[kind] : kind;
}

export const groupLabels: Record<ProjectGroup, string> = {
  'personal-dx': 'Hornero Linux Desktop',
  agentic: 'Agentic Engineering',
  v: 'V & Native Systems',
  'create-awesome': 'Create Awesome',
  'dev-tools': 'Independent Dev Tools',
  experiments: 'Labs & Academic Archives',
};

const groupLabelsEs: Record<ProjectGroup, string> = {
  'personal-dx': 'Escritorio Linux Hornero',
  agentic: 'Ingeniería Agéntica',
  v: 'V y Sistemas Nativos',
  'create-awesome': 'Create Awesome',
  'dev-tools': 'Herramientas Independientes',
  experiments: 'Laboratorios y Archivos',
};

export function getGroupLabel(group: ProjectGroup, locale: Locale = 'en'): string {
  return locale === 'es' ? groupLabelsEs[group] : groupLabels[group];
}

export function getLinkLabel(kind: ProjectLink['kind'], fallback: string, locale: Locale = 'en'): string {
  if (locale === 'en') return fallback;
  const dict = t('es');
  if (kind === 'site') return dict.statuses.visitSite;
  if (kind === 'repo') return dict.statuses.viewRepo;
  if (kind === 'world') return dict.statuses.readCaseStudy;
  return 'Documentación';
}

/** Stable display order for ledger groups. */
export const groupOrder: ProjectGroup[] = ['agentic', 'personal-dx', 'v', 'create-awesome', 'dev-tools', 'experiments'];

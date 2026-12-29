import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    ogImage: z.string().startsWith('/').optional(),
    ogImageAlt: z.string().min(1).optional(),
    lang: z.enum(['en', 'es']).default('en'),
    draft: z.boolean().default(false),
  }),
});

export const resourceCategorySchema = z.enum([
  'agentic-workflows',
  'desktop-frameworks',
  'mcp-architecture',
  'linux-workstations',
  'scientific-v',
]);

export const resourceSourceRepoSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
  ref: z.string().min(1).optional(),
});

export const resourceSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  category: resourceCategorySchema,
  ecosystems: z.array(z.string().min(1)).min(1),
  tags: z.array(z.string().min(1)).min(1),
  pubDate: z.coerce.date(),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  readingTimeMinutes: z.number().int().positive(),
  difficulty: z.enum(['intermediate', 'advanced']).default('intermediate'),
  order: z.number().int().positive(),
  accent: z.string().min(1).optional(),
  canonicalUtmCampaign: z.string().min(1),
  sourceRepos: z.array(resourceSourceRepoSchema).min(1),
  relatedSlugs: z.array(z.string().min(1)).default([]),
  relatedProjectPaths: z.array(z.string().startsWith('/')).default([]),
  ogImage: z.string().startsWith('/').optional(),
  ogImageAlt: z.string().min(1).optional(),
  lang: z.enum(['en', 'es']).default('en'),
  draft: z.boolean().default(false),
});

const resources = defineCollection({
  loader: glob({ base: './src/content/resources', pattern: '**/*.{md,mdx}' }),
  schema: resourceSchema,
});

export const collections = { blog, resources };

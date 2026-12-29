/**
 * O-18 — Content schema tests
 *
 * Verifies the blog collection Zod schema accepts valid entries and rejects
 * invalid ones.  The blog collection is empty at site launch, so these tests
 * guard the schema definition itself — if the schema changes, tests must
 * update explicitly.
 */
import { z } from 'astro/zod';
import { describe, expect, it } from 'vitest';

// Mirror of the schema defined in src/content.config.ts so it can be tested
// in isolation without an Astro build context.
const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  ogImage: z.string().startsWith('/').optional(),
  ogImageAlt: z.string().min(1).optional(),
  lang: z.enum(['en', 'es']).default('en'),
  draft: z.boolean().default(false),
});

const validEntry = {
  title: 'My first post',
  description: 'A short description of the post.',
  pubDate: '2026-01-01',
};

describe('blog collection schema', () => {
  it('accepts a minimal valid entry', () => {
    const result = blogSchema.safeParse(validEntry);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.draft).toBe(false);
      expect(result.data.lang).toBe('en');
      expect(result.data.pubDate).toBeInstanceOf(Date);
    }
  });

  it('accepts a full entry with all optional fields', () => {
    const result = blogSchema.safeParse({
      ...validEntry,
      updatedDate: '2026-02-01',
      ogImage: '/assets/blog/my-post.png',
      ogImageAlt: 'A screenshot of the project',
      draft: true,
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.draft).toBe(true);
      expect(result.data.ogImage).toBe('/assets/blog/my-post.png');
    }
  });

  it('rejects an entry missing title', () => {
    const { title: _, ...rest } = validEntry;
    expect(blogSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects an entry missing description', () => {
    const { description: _, ...rest } = validEntry;
    expect(blogSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects an entry missing pubDate', () => {
    const { pubDate: _, ...rest } = validEntry;
    expect(blogSchema.safeParse(rest).success).toBe(false);
  });

  it('rejects an ogImage that does not start with /', () => {
    const result = blogSchema.safeParse({
      ...validEntry,
      ogImage: 'https://example.com/image.png',
    });
    expect(result.success).toBe(false);
  });

  it('rejects an empty ogImageAlt', () => {
    const result = blogSchema.safeParse({
      ...validEntry,
      ogImage: '/assets/img.png',
      ogImageAlt: '',
    });
    expect(result.success).toBe(false);
  });

  it('coerces pubDate string to a Date object', () => {
    const result = blogSchema.safeParse({ ...validEntry, pubDate: '2026-06-15' });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.pubDate).toBeInstanceOf(Date);
      expect(result.data.pubDate.getUTCFullYear()).toBe(2026);
    }
  });

  it('coerces updatedDate string to a Date object when provided', () => {
    const result = blogSchema.safeParse({ ...validEntry, updatedDate: '2026-07-01' });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.updatedDate).toBeInstanceOf(Date);
    }
  });

  it('accepts es lang and rejects unsupported locales', () => {
    const esResult = blogSchema.safeParse({ ...validEntry, lang: 'es' });
    expect(esResult.success).toBe(true);
    if (esResult.success) {
      expect(esResult.data.lang).toBe('es');
    }
    expect(blogSchema.safeParse({ ...validEntry, lang: 'fr' }).success).toBe(false);
  });
});

const resourceSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  category: z.enum([
    'agentic-workflows',
    'desktop-frameworks',
    'mcp-architecture',
    'linux-workstations',
    'scientific-v',
  ]),
  ecosystems: z.array(z.string().min(1)).min(1),
  tags: z.array(z.string().min(1)).min(1),
  pubDate: z.coerce.date(),
  lastVerified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  readingTimeMinutes: z.number().int().positive(),
  difficulty: z.enum(['intermediate', 'advanced']).default('intermediate'),
  order: z.number().int().positive(),
  accent: z.string().min(1).optional(),
  canonicalUtmCampaign: z.string().min(1),
  sourceRepos: z
    .array(
      z.object({
        label: z.string().min(1),
        url: z.string().url(),
        ref: z.string().min(1).optional(),
      }),
    )
    .min(1),
  relatedSlugs: z.array(z.string().min(1)).default([]),
  relatedProjectPaths: z.array(z.string().startsWith('/')).default([]),
  ogImage: z.string().startsWith('/').optional(),
  ogImageAlt: z.string().min(1).optional(),
  lang: z.enum(['en', 'es']).default('en'),
  draft: z.boolean().default(false),
});

const validResource = {
  title: 'The Multi-Agent Coding Setup',
  summary: 'Standalone multi-agent guide.',
  description: 'A reproducible multi-provider coding workflow.',
  category: 'agentic-workflows',
  ecosystems: ['Veasel Labs', 'Agent Toolkit'],
  tags: ['veasel', 'agent-toolkit'],
  pubDate: '2026-12-29',
  lastVerified: '2026-12-29',
  readingTimeMinutes: 11,
  order: 1,
  canonicalUtmCampaign: 'multi-agent-coding-setup',
  sourceRepos: [
    {
      label: 'veasel-labs/veasel',
      url: 'https://github.com/veasel-labs/veasel',
      ref: 'v0.172.2-next.0',
    },
  ],
};

describe('resources collection schema', () => {
  it('accepts a valid resource blueprint with defaults applied', () => {
    const result = resourceSchema.safeParse(validResource);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.draft).toBe(false);
      expect(result.data.difficulty).toBe('intermediate');
      expect(result.data.relatedSlugs).toEqual([]);
      expect(result.data.pubDate).toBeInstanceOf(Date);
    }
  });

  it('rejects invalid lastVerified date formats or missing sourceRepos', () => {
    expect(resourceSchema.safeParse({ ...validResource, lastVerified: '12/29/2026' }).success).toBe(false);
    expect(resourceSchema.safeParse({ ...validResource, sourceRepos: [] }).success).toBe(false);
    expect(resourceSchema.safeParse({ ...validResource, relatedProjectPaths: ['no-leading-slash'] }).success).toBe(
      false,
    );
  });
});

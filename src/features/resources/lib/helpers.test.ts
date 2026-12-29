import { describe, expect, it } from 'vitest';
import {
  buildUtmUrl,
  filterResources,
  formatReadingTime,
  formatVerifiedDate,
  getDifficultyLabel,
  getRelatedResources,
  getResourceCanonicalPath,
  getUniqueEcosystems,
  sortResources,
} from './helpers.js';
import type { ResourceLike } from '../types/index.js';

const sampleResources: ResourceLike[] = [
  {
    id: 'multi-agent-coding-setup',
    data: {
      title: 'Multi-Agent Coding Setup',
      summary: 'Multi-agent setup guide.',
      description: 'Guide description.',
      category: 'agentic-workflows',
      ecosystems: ['Veasel Labs', 'Agent Toolkit'],
      tags: ['veasel', 'agent-toolkit'],
      pubDate: new Date('2026-12-29T00:00:00Z'),
      lastVerified: '2026-12-29',
      readingTimeMinutes: 11,
      difficulty: 'intermediate',
      order: 1,
      canonicalUtmCampaign: 'multi-agent-coding-setup',
      sourceRepos: [{ label: 'veasel', url: 'https://github.com/veasel-labs/veasel' }],
      relatedSlugs: ['production-mcp-and-context-engineering'],
      relatedProjectPaths: ['/agentic'],
    },
  },
  {
    id: 'electron-tauri-vulpi-benchmarks',
    data: {
      title: 'Desktop Benchmarks',
      summary: 'Benchmarks summary.',
      description: 'Benchmarks description.',
      category: 'desktop-frameworks',
      ecosystems: ['Vulpi', 'V'],
      tags: ['vulpi', 'tauri'],
      pubDate: new Date('2026-12-29T00:00:00Z'),
      lastVerified: '2026-12-29',
      readingTimeMinutes: 10,
      difficulty: 'intermediate',
      order: 2,
      canonicalUtmCampaign: 'electron-tauri-vulpi-benchmarks',
      sourceRepos: [{ label: 'vulpi-benchmarks', url: 'https://github.com/vulpi-apps/benchmarks' }],
      relatedSlugs: [],
      relatedProjectPaths: ['/vulpi'],
    },
  },
  {
    id: 'production-mcp-and-context-engineering',
    data: {
      title: 'Production MCP',
      summary: 'MCP summary.',
      description: 'MCP description.',
      category: 'mcp-architecture',
      ecosystems: ['Veasel Labs', 'Agent Toolkit'],
      tags: ['mcp'],
      pubDate: new Date('2026-12-29T00:00:00Z'),
      lastVerified: '2026-12-29',
      readingTimeMinutes: 12,
      difficulty: 'advanced',
      order: 3,
      canonicalUtmCampaign: 'production-mcp-and-context-engineering',
      sourceRepos: [{ label: 'agent-toolkit', url: 'https://github.com/ulises-jeremias/agent-toolkit' }],
      relatedSlugs: ['multi-agent-coding-setup'],
      relatedProjectPaths: ['/agent-toolkit'],
    },
  },
  {
    id: 'draft-guide',
    data: {
      title: 'Draft Guide',
      summary: 'Draft summary.',
      description: 'Draft description.',
      category: 'scientific-v',
      ecosystems: ['Vlang Science'],
      tags: ['draft'],
      pubDate: new Date('2026-12-29T00:00:00Z'),
      lastVerified: '2026-12-29',
      readingTimeMinutes: 5,
      difficulty: 'intermediate',
      order: 4,
      canonicalUtmCampaign: 'draft-guide',
      sourceRepos: [{ label: 'vsl', url: 'https://github.com/vlang-science/vsl' }],
      relatedSlugs: [],
      relatedProjectPaths: ['/v'],
      draft: true,
    },
  },
];

describe('resources helpers', () => {
  it('sorts resources by explicit order ascending', () => {
    const sorted = sortResources([sampleResources[2], sampleResources[0], sampleResources[1]]);
    expect(sorted.map((item) => item.id)).toEqual([
      'multi-agent-coding-setup',
      'electron-tauri-vulpi-benchmarks',
      'production-mcp-and-context-engineering',
    ]);
  });

  it('filters by category and ecosystem while excluding drafts', () => {
    expect(filterResources(sampleResources)).toHaveLength(3);
    expect(filterResources(sampleResources, { category: 'desktop-frameworks' }).map((item) => item.id)).toEqual([
      'electron-tauri-vulpi-benchmarks',
    ]);
    expect(filterResources(sampleResources, { ecosystem: 'Veasel Labs' }).map((item) => item.id)).toEqual([
      'multi-agent-coding-setup',
      'production-mcp-and-context-engineering',
    ]);
    expect(
      filterResources(sampleResources, { category: 'mcp-architecture', ecosystem: 'Agent Toolkit' }).map(
        (item) => item.id,
      ),
    ).toEqual(['production-mcp-and-context-engineering']);
  });

  it('collects unique ecosystems from published entries only', () => {
    expect(getUniqueEcosystems(sampleResources)).toEqual(['Veasel Labs', 'Agent Toolkit', 'Vulpi', 'V']);
  });

  it('prioritizes explicit related slugs and fills remaining slots with published entries', () => {
    const related = getRelatedResources(sampleResources[0], sampleResources, 2);
    expect(related.map((item) => item.id)).toEqual([
      'production-mcp-and-context-engineering',
      'electron-tauri-vulpi-benchmarks',
    ]);
  });

  it('builds UTM-tagged external URLs without overwriting existing params or touching relative paths', () => {
    const tagged = buildUtmUrl('https://www.veasel.dev/try/', {
      campaign: 'multi-agent-coding-setup',
      content: 'follow-cta',
    });
    expect(tagged).toBe(
      'https://www.veasel.dev/try/?utm_source=ulises-jeremias-dev&utm_medium=resource-library&utm_campaign=multi-agent-coding-setup&utm_content=follow-cta',
    );
    expect(buildUtmUrl('/resources', { campaign: 'test' })).toBe('/resources');
    expect(
      buildUtmUrl('https://www.veasel.dev/try/?utm_source=custom', {
        campaign: 'test',
      }),
    ).toContain('utm_source=custom');
  });

  it('formats dates, reading times, difficulty labels, and canonical paths for EN and ES', () => {
    expect(formatVerifiedDate('2026-12-29', 'en')).toContain('2026');
    expect(formatVerifiedDate('not-a-date', 'en')).toBe('not-a-date');
    expect(formatReadingTime(11, 'en')).toBe('11 min read');
    expect(formatReadingTime(11, 'es')).toBe('11 min de lectura');
    expect(getDifficultyLabel('advanced', 'en')).toBe('Advanced');
    expect(getDifficultyLabel('advanced', 'es')).toBe('Avanzado');
    expect(getResourceCanonicalPath('multi-agent-coding-setup', 'en')).toBe('/resources/multi-agent-coding-setup');
    expect(getResourceCanonicalPath('multi-agent-coding-setup', 'es')).toBe('/es/resources/multi-agent-coding-setup');
  });
});

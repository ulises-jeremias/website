import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assetProvenance } from './asset-provenance.js';
import { ecosystemConnections, ecosystems, ecosystemSnapshot, emergingProjects } from './ecosystems.js';
import {
  careerSummary,
  experienceEntries,
  nanlabsAreas,
  publications,
  talks,
  upstreamHighlights,
} from './experience.js';

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../public');

describe('living ecosystem registry & asset provenance', () => {
  it('registers all six featured ecosystems with valid official URLs and local assets', () => {
    expect(ecosystems.map((e) => e.id)).toEqual([
      'veasel-agentic',
      'hornero',
      'vulpi',
      'v-science',
      'create-awesome',
      'nanlabs',
    ]);
    for (const eco of ecosystems) {
      expect(eco.officialUrl).toMatch(/^https:\/\//);
      expect(eco.githubUrl).toMatch(/^https:\/\/github\.com\//);
      expect(eco.caseStudyPath).toMatch(/^\//);
    }
  });

  it('has every registered brand asset present on disk under public/media/brands', () => {
    expect(assetProvenance.length).toBeGreaterThanOrEqual(30);
    for (const asset of assetProvenance) {
      const fullPath = resolve(publicDir, asset.localPath.slice(1));
      expect(existsSync(fullPath), `Missing local asset ${asset.localPath}`).toBe(true);
    }
  });

  it('commits a validated living GitHub ecosystem snapshot with published releases', () => {
    expect(ecosystemSnapshot.schemaVersion).toBe(1);
    expect(ecosystemSnapshot.repos.length).toBeGreaterThanOrEqual(30);
    for (const repo of ecosystemSnapshot.repos) {
      if (repo.releaseUrl) {
        expect(repo.releaseUrl).not.toContain('untagged-');
      }
    }
  });

  it('defines verified ecosystem connections, emerging projects, and professional evidence', () => {
    expect(ecosystemConnections.length).toBeGreaterThanOrEqual(5);
    expect(emergingProjects.map((p) => p.id)).toContain('kestrel');
    expect(emergingProjects.map((p) => p.id)).toContain('witty');
    expect(nanlabsAreas.length).toBe(5);
    expect(experienceEntries.length).toBe(3);
    expect(publications.length).toBe(2);
    expect(talks.length).toBe(2);
    expect(upstreamHighlights.map((u) => u.repo)).toContain('react/react');
    expect(upstreamHighlights.map((u) => u.repo)).toContain('vlang/v');
  });

  it('enforces zero em dashes across new living portfolio copy', () => {
    const serialized = JSON.stringify({
      ecosystems,
      emergingProjects,
      ecosystemConnections,
      careerSummary,
      experienceEntries,
      nanlabsAreas,
      talks,
      upstreamHighlights,
    });
    expect(serialized).not.toContain('\u2014');
  });
});

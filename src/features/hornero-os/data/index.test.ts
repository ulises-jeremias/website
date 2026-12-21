import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getLocalizedHorneroContent, horneroAssets, horneroFacts } from './index.js';

const page = readFileSync(resolve(process.cwd(), 'src/features/hornero-os/components/HorneroOsPage.astro'), 'utf8');

describe('HorneroOS facts & bilingual portfolio case study (2026-12-21 audit)', () => {
  it('points to canonical https://www.horneroos.com and v0.3.0 release truth', () => {
    expect(horneroFacts.websiteUrl).toBe('https://www.horneroos.com');
    expect(horneroFacts.playgroundUrl).toBe('https://www.horneroos.com/try');
    expect(horneroFacts.editionsUrl).toBe('https://www.horneroos.com/editions');
    expect(horneroFacts.latestRelease).toBe('v0.3.0');
    expect(horneroFacts.latestReleaseDate).toBe('2026-12-09');
    expect(horneroFacts.repositoryCount).toBe(12);
    expect(page).not.toContain('Royal-Linux');
    expect(page).not.toContain('agentic-workstation');
  });

  it('provides full EN and ES portfolio narratives, editions, and verified captures', () => {
    const en = getLocalizedHorneroContent('en');
    const es = getLocalizedHorneroContent('es');

    expect(en.editions.map((e) => e.id)).toEqual(['desktop', 'studio', 'gaming']);
    expect(es.editions.map((e) => e.id)).toEqual(['desktop', 'studio', 'gaming']);
    expect(en.captures.length).toBeGreaterThanOrEqual(4);
    expect(es.captures).toHaveLength(en.captures.length);
    for (const cap of [...en.captures, ...es.captures]) {
      expect(cap.src).toMatch(/^\/media\/projects\/hornero-os\/.+\.webp$/);
      expect(cap.width).toBeGreaterThan(0);
      expect(cap.height).toBeGreaterThan(0);
    }
    expect(horneroAssets.heroCapture.src).toBe('/media/projects/hornero-os/vm-welcome-arrival-1080p.webp');
  });

  it('uses ProjectStatusBadge, FlagshipProvenance, and HorneroExtractionBridge without stale preview claims', () => {
    expect(page).toContain('ProjectStatusBadge');
    expect(page).toContain('FlagshipProvenance entryId="hornero-os"');
    expect(page).toContain('HorneroExtractionBridge');
    expect(page).not.toContain('not installable yet');
  });
});

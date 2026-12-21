import { describe, expect, it } from 'vitest';
import { profile } from '@/data/profile';
import { projectWorlds } from '@/data/project-worlds';
import * as homeData from '@/features/home/data';

type AtlasWorld = {
  id: string;
  path: string;
  number: string;
  illustration: string;
  accent: string;
  relatedWorlds: string[];
};

type NestStatusItem = {
  label: string;
  value: string;
};

const atlasWorlds = (homeData as unknown as { atlasWorlds?: AtlasWorld[] }).atlasWorlds;
const nestStatus = (homeData as unknown as { nestStatus?: NestStatusItem[] }).nestStatus;
const contactLinks = (
  homeData as unknown as {
    contactLinks?: Array<{ label: string; href: string; illustration: string }>;
  }
).contactLinks;

describe('homepage canonical data', () => {
  it('projects all ten canonical worlds into a numbered atlas in EN and ES', () => {
    expect(atlasWorlds).toBeTypeOf('object');
    if (!atlasWorlds) return;

    expect(atlasWorlds).toHaveLength(10);
    expect(atlasWorlds.map((world) => world.id)).toEqual(projectWorlds.map((world) => world.id));
    expect(atlasWorlds.map((world) => world.number)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
    ]);
    expect(new Set(atlasWorlds.map((world) => world.path)).size).toBe(10);

    const esWorlds = homeData.getAtlasWorlds('es');
    expect(esWorlds).toHaveLength(10);
    expect(esWorlds.every((world) => world.path.startsWith('/es/'))).toBe(true);
  });

  it('uses qualitative or derived status instead of generated telemetry', () => {
    expect(nestStatus).toBeTypeOf('object');
    if (!nestStatus) return;

    expect(nestStatus.length).toBeGreaterThanOrEqual(3);
    expect(nestStatus.some((item) => item.value.includes(String(projectWorlds.length)))).toBe(true);
    expect(JSON.stringify(nestStatus)).not.toMatch(/commits|stars|downloads|coffee|years.hacking/i);
  });

  it('derives featured flagship areas from the portfolio taxonomy, not the legacy world list (#402)', async () => {
    const { featuredAreas } = await import('../data/index.js');
    const { getHomepagePortfolioAreas } = await import('@/data/portfolio');

    expect(featuredAreas).toHaveLength(4);
    // Editorial facts match the selector output exactly — no retyping.
    for (const [index, area] of featuredAreas.entries()) {
      const canonical = getHomepagePortfolioAreas()[index]!;
      expect(area.id).toBe(canonical.id);
      expect(area.proposition).toBe(canonical.proposition);
      expect(area.lens).toBe(canonical.lens);
      // Visual mapping present per area.
      expect(area.island).toMatch(/^island-/);
    }
  });

  it('derives contact links from the verified profile', () => {
    expect(contactLinks).toBeTypeOf('object');
    if (!contactLinks) return;

    expect(contactLinks.map((item) => item.href)).toEqual([
      profile.links.github,
      profile.links.linkedin,
      `mailto:${profile.links.email}`,
      profile.links.discord,
    ]);
  });

  it('contains no emoji icons, fake metrics, or leaked issue identifiers', () => {
    const serialized = JSON.stringify(homeData);

    expect(serialized).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(serialized).not.toMatch(/\b(?:52 skills|20\+ public repos|commits|stars|downloads)\b/i);
    expect(serialized).not.toMatch(/\b(?:Epic\s+[A-Z]|[A-Z]-\d{2,})\b/);
  });
});

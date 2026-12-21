import { describe, expect, it } from 'vitest';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const componentsDirectory = dirname(fileURLToPath(import.meta.url));
const sourceDirectory = resolve(componentsDirectory, '../../..');

async function readSource(path: string): Promise<string> {
  try {
    return await readFile(resolve(sourceDirectory, path), 'utf8');
  } catch {
    return '';
  }
}

describe('Synthwave Systems Atlas homepage', () => {
  it('uses the immersive hero, flagship areas, selected strip, evidence, and secondary exploration in EN and ES', async () => {
    const [pageEn, pageEs, view] = await Promise.all([
      readSource('pages/index.astro'),
      readSource('pages/es/index.astro'),
      readSource('features/home/components/HomePageView.astro'),
    ]);

    expect(pageEn).toContain('<HomePageView locale="en" />');
    expect(pageEs).toContain('<HomePageView locale="es" />');
    expect(view).toContain("import NestExplore from './NestExplore.astro'");
    expect(view).toContain("import SelectedWorkStrip from './SelectedWorkStrip.astro'");
    expect(view).toContain("import NestStatus from './NestStatus.astro'");
    expect(view).toContain("import AboutPanel from './AboutPanel.astro'");
    expect(view).not.toContain('FeaturedProjectLedger');
    expect(view).not.toContain('slot="atlas"');
    expect(view).not.toMatch(/ProfileSection|CurrentlyBuilding|FeaturedWorlds|Strengths|OpenSourceProof|Contact/);
    // Zero extra <script> tags on Home.
    expect(view).not.toContain('<script');
  });

  it('presents exactly four flagship areas as the first project-oriented section (#402)', async () => {
    const view = await readSource('features/home/components/HomePageView.astro');
    const data = await readSource('features/home/data/index.ts');

    const heroIndex = view.indexOf('<Hero');
    const featuredIndex = view.indexOf('<FeaturedAreas');
    const selectedIndex = view.indexOf('<SelectedWorkStrip');
    const evidenceIndex = view.indexOf('home-evidence');
    const nestIndex = view.indexOf('<NestExplore');
    expect(featuredIndex).toBeGreaterThan(heroIndex);
    expect(selectedIndex).toBeGreaterThan(featuredIndex);
    expect(evidenceIndex).toBeGreaterThan(selectedIndex);
    expect(nestIndex).toBeGreaterThan(evidenceIndex);

    expect(data).toContain('getHomepagePortfolioAreas()');
    expect(data).not.toContain("proposition: 'Portable agentic capabilities");
    const { getLocalizedHomepagePortfolioAreas, portfolioAreas } = await import('@/data/portfolio');
    const derived = getLocalizedHomepagePortfolioAreas('en');
    expect(derived).toHaveLength(4);
    expect(derived.map((area) => area.id)).toEqual(portfolioAreas.map((area) => area.id));
    const agentic = derived.find((area) => area.id === 'agentic');
    expect(agentic?.members).toBe('Veasel Code · Agent Toolkit');
    expect(data).not.toMatch(/\d+\s+stars/i);
  });

  it('repositions Digital Nest as labeled secondary exploration with textual routes (#403)', async () => {
    const nest = await readSource('features/home/components/NestExplore.astro');
    const view = await readSource('features/home/components/HomePageView.astro');

    expect(nest).toContain('nestExploreTitle');
    expect(nest).toContain('nestExploreLead');
    expect(nest).toContain('nest-explore__routes');
    expect(nest).toContain('atlasWorlds.map');
    expect(nest).toContain('<ProjectAtlas');
    const evidenceIndex = view.indexOf('home-evidence');
    const nestIndex = view.indexOf('<NestExplore');
    expect(nestIndex).toBeGreaterThan(evidenceIndex);
  });

  it('renders verified profile identity as accessible HTML text', async () => {
    const hero = await readSource('features/home/components/Hero.astro');

    expect(hero).toContain("from '@/data/profile");
    expect(hero).toContain('getHeroKeywords');
    expect(hero).toContain('<CurrentFocus');
    expect(hero).toContain('<SynthwaveEnvironment');
    expect(hero).toMatch(/hero__name/);
    expect(hero).not.toMatch(/avatar\.png|placeholder-user/i);
  });

  it('derives the dated homepage focus beacon from canonical portfolio entries', async () => {
    const component = await readSource('features/home/components/CurrentFocus.astro');
    const data = await readSource('features/home/data/index.ts');
    const { getLocalizedHomepageCurrentFocus } = await import('@/data/portfolio');

    expect(data).toContain('getHomepageCurrentFocus()');
    expect(component).toContain('currentFocus.map');
    expect(component).toContain('<time datetime={item.verifiedAt}>');
    expect(getLocalizedHomepageCurrentFocus('en').map((item) => item.id)).toEqual([
      'veasel',
      'hornero-os',
      'vlang-science',
      'vulpi',
    ]);
  });

  it('leads with personal portfolio positioning and localized CTAs before Digital Nest exploration (#395)', async () => {
    const hero = await readSource('features/home/components/Hero.astro');

    expect(hero).toContain('dict.hero.pitch');
    expect(hero).toContain("localizePath('/projects', resolvedLocale)");
    expect(hero).toContain('dict.hero.primaryCta');
    expect(hero).toContain('dict.hero.secondaryCta');
    expect(hero).not.toContain('href="#project-atlas"');
    expect(hero).not.toMatch(/\d+\s+(skills|agents|loops|stars|downloads)/i);
  });

  it('builds the atmosphere from the ZIP hero plate plus CSS/SVG layers', async () => {
    const environment = await readSource('features/home/components/SynthwaveEnvironment.astro');

    expect(environment).toContain('hero-bg.webp');
    expect(environment).toContain('hero-bg.jpg');
    expect(environment).toContain('texture-scanline');
    expect(environment).toContain('synthwave-environment__veil');
    expect(environment).toContain('synthwave-environment__scanlines');
    expect(environment).toContain('synthwave-environment__floor-fade');
    expect(environment).toContain('aria-hidden="true"');
  });

  it('renders all canonical worlds as ZIP-style island cards with constellation overlay', async () => {
    const atlas = await readSource('features/home/components/ProjectAtlas.astro');
    const world = await readSource('features/home/components/ProjectWorld.astro');

    expect(atlas).toContain('atlasWorlds');
    expect(atlas).toContain('<AtlasConnections');
    expect(atlas).toContain('<ProjectWorld');
    expect(atlas).toContain('project-atlas__chevron');
    expect(atlas).not.toContain('<WorldIllustration');
    expect(world).toContain('data-world-id');
    expect(world).toContain('href={world.path}');
    expect(world).toContain('data-related-worlds');
    expect(world).toContain('/assets/nest/');
    expect(world).toContain('art-fade');
    expect(world).toContain('atlas-world__island');
    expect(world).toContain('atlas-world__dock');
    expect(world).toContain('island-atlas-dock-sm.webp');
    expect(world).not.toContain('atlas-world__dock-signal');
  });

  it('includes the factual responsibility topology with a structured fallback', async () => {
    const home = await readSource('features/home/components/HomePageView.astro');
    const topology = await readSource('shared/components/ResponsibilityTopology.astro');

    expect(home).not.toContain('ResponsibilityTopology');
    expect(topology).toContain('aria-hidden="true"');
    expect(topology).toContain('class="dx-topology__structured"');
    expect(topology).toContain('Edges describe responsibility, not required installation');
  });

  it('keeps original SVG illustration vocabulary available for non-atlas uses', async () => {
    const illustrations = await readSource('features/home/components/WorldIllustration.astro');
    const expected = [
      'desktop',
      'workstation',
      'capability-core',
      'computation-lab',
      'scaffold',
      'contributor-network',
      'field-notes',
      'project-ledger',
      'source-branch',
    ];

    for (const illustration of expected) expect(illustrations).toContain(`'${illustration}'`);
  });

  it('uses canonical evidence data without generated metrics or portraits', async () => {
    const evidence = (
      await Promise.all([
        readSource('features/home/components/NestStatus.astro'),
        readSource('features/home/components/AboutPanel.astro'),
        readSource('features/home/components/FeaturedAreas.astro'),
      ])
    ).join('\n');

    expect(evidence).toContain('nestStatus');
    expect(evidence).not.toContain('nest-status__spark');
    expect(evidence).toContain("from '@/data/profile");
    expect(evidence).toContain('featuredAreas');
    expect(evidence).not.toMatch(/commits|stars|downloads|coffee|generated portrait/i);
    expect(evidence).not.toMatch(/avatar\.png|placeholder-user/i);
  });

  it('keeps the legacy six-project ledger out of the homepage hierarchy (#402)', async () => {
    const view = await readSource('features/home/components/HomePageView.astro');
    expect(view).not.toContain('FeaturedProjectLedger');
    const data = await readSource('features/home/data/index.ts');
    expect(data).not.toContain('featuredProjectLedger');
    expect(view).toContain('<FeaturedAreas');
  });

  it('applies chrome-text and recomposes the atlas for mobile and reduced motion', async () => {
    const [styles, effects, hero] = await Promise.all([
      readSource('styles/home.css'),
      readSource('styles/effects.css'),
      readSource('features/home/components/Hero.astro'),
    ]);

    expect(hero).toContain('chrome-text');
    expect(effects).toContain('.chrome-text');
    expect(styles).toMatch(/@media\s*\(width\s*<\s*768px\)/);
    expect(styles).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
    expect(styles).toContain('.project-atlas__worlds');
    expect(styles).toContain('.atlas-world:focus-visible');
    expect(styles).toContain('atlas-world--drop');
    expect(styles).toContain('object-position: center 38%');
  });
});

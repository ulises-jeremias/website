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

describe('Digital Nest editorial living portfolio homepage', () => {
  it('composes editorial hero, brand-aware ecosystems, map, emerging/upstream, and connect in EN and ES', async () => {
    const [pageEn, pageEs, view] = await Promise.all([
      readSource('pages/index.astro'),
      readSource('pages/es/index.astro'),
      readSource('features/home/components/HomePageView.astro'),
    ]);

    expect(pageEn).toContain('<HomePageView locale="en" />');
    expect(pageEs).toContain('<HomePageView locale="es" />');
    expect(view).toContain("import EditorialHero from './EditorialHero.astro'");
    expect(view).toContain("import EcosystemChapters from './EcosystemChapters.astro'");
    expect(view).toContain("import EcosystemMap from './EcosystemMap.astro'");
    expect(view).toContain("import EmergingAndUpstream from './EmergingAndUpstream.astro'");
    expect(view).toContain("import ConnectBand from './ConnectBand.astro'");

    const heroIndex = view.indexOf('<EditorialHero');
    const chaptersIndex = view.indexOf('<EcosystemChapters');
    const mapIndex = view.indexOf('<EcosystemMap');
    const emergingIndex = view.indexOf('<EmergingAndUpstream');
    const connectIndex = view.indexOf('<ConnectBand');
    expect(chaptersIndex).toBeGreaterThan(heroIndex);
    expect(mapIndex).toBeGreaterThan(chaptersIndex);
    expect(emergingIndex).toBeGreaterThan(mapIndex);
    expect(connectIndex).toBeGreaterThan(emergingIndex);
  });

  it('presents all six brand-aware ecosystems with distinct authentic aesthetics', async () => {
    const chapters = await readSource('features/home/components/EcosystemChapters.astro');

    for (const id of [
      'ecosystem-veasel-agentic',
      'ecosystem-hornero',
      'ecosystem-vulpi',
      'ecosystem-v-science',
      'ecosystem-create-awesome',
      'ecosystem-nanlabs',
    ]) {
      expect(chapters).toContain(`id="${id}"`);
    }
    expect(chapters).toContain('data-project-aesthetic="veasel"');
    expect(chapters).toContain('data-project-aesthetic="hornero-os"');
    expect(chapters).toContain('data-project-aesthetic="vulpi"');
    expect(chapters).toContain('data-project-aesthetic="vlang-science"');
    expect(chapters).toContain('data-project-aesthetic="create-awesome"');
    expect(chapters).toContain('data-project-aesthetic="nanlabs"');
  });

  it('renders verified live snapshot data and accessible hero links', async () => {
    const hero = await readSource('features/home/components/EditorialHero.astro');

    expect(hero).toContain("from '@/data/experience");
    expect(hero).toContain("from '@/data/ecosystems");
    expect(hero).toContain('<time datetime=');
    expect(hero).toContain("localizePath('/resume', locale)");
    expect(hero).not.toMatch(/avatar\.png|placeholder-user/i);
  });

  it('includes responsive breakpoints and reduced-motion rules in home.css', async () => {
    const styles = await readSource('styles/home.css');

    expect(styles).toMatch(/@media\s*\(max-width:\s*1024px\)/);
    expect(styles).toMatch(/@media\s*\(max-width:\s*720px\)/);
    expect(styles).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  });
});

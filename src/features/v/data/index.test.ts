import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  getLocalizedVContent,
  licenseEntries,
  SETUP_V_PIN,
  vEcosystemUrls,
  vlangScienceModules,
  vProjects,
  vulpiMedia,
} from './index.js';

const readSourceFile = (relativePath: string) =>
  readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8');

describe('V Ecosystem & Native Systems portfolio data (2026-12-21 audit)', () => {
  it('defines the canonical six-station order with vlang-science/vsl and vlang-science/vtl', () => {
    expect(vProjects.map((project) => project.id)).toEqual(['v', 'vsl', 'vtl', 'rxv', 'setup-v', 'awesome-v']);
    const vsl = vProjects.find((p) => p.id === 'vsl')!;
    const vtl = vProjects.find((p) => p.id === 'vtl')!;
    expect(vsl.href).toBe('https://github.com/vlang-science/vsl');
    expect(vtl.href).toBe('https://github.com/vlang-science/vtl');
    expect(SETUP_V_PIN).toBe('vlang/setup-v@v1.7');
  });

  it('covers Vlang Science modules, Vulpi, RxV, and archived cmathl without stale vlang/vsl URLs', () => {
    expect(vEcosystemUrls.vlangScienceSite).toBe('https://vlang-science.github.io/');
    expect(vEcosystemUrls.vulpiSite).toBe('https://vulpi-apps.github.io/');
    expect(vEcosystemUrls.rxvSite).toBe('https://ulises-jeremias.github.io/rxv/');
    expect(vEcosystemUrls.cmathlSite).toBe('https://scientificc.github.io/cmathl/');

    const ids = vlangScienceModules.map((m) => m.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'vsl',
        'vtl',
        'studio',
        'vdl',
        'vql',
        'vpqc',
        'vsciml',
        'vsim',
        'langchainv',
        'science-mcp',
        'jupyter-v-kernel',
        'llama-v',
      ]),
    );
    const llama = vlangScienceModules.find((m) => m.id === 'llama-v')!;
    expect(llama.credit).toBe('@james-yusuke');

    const serialized = JSON.stringify({ vProjects, vlangScienceModules, vEcosystemUrls, vulpiMedia });
    expect(serialized).not.toMatch(/github\.com\/vlang\/vsl|github\.com\/vlang\/vtl|vlang\.github\.io\/v[st]l/);
  });

  it('keeps CC BY-NC v-mascot / veasel imagery completely absent from /v', () => {
    const lab = readSourceFile('../components/VComputationalLab.astro');
    const serialized = JSON.stringify({ vProjects, vlangScienceModules, licenseEntries, vulpiMedia });
    expect(lab).not.toMatch(/veasel|v-mascot/i);
    expect(serialized).not.toMatch(/veasel|v-mascot/i);
    expect(vulpiMedia.hero.src).toBe('/media/projects/vulpi/vulpi-3d-hero.webp');
  });

  it('provides full EN and ES localized copy', () => {
    const en = getLocalizedVContent('en');
    const es = getLocalizedVContent('es');
    expect(en.vlangScienceTitle).toBe('Vlang Science');
    expect(es.vlangScienceTitle).toBe('Vlang Science');
    expect(en.vulpiTitle).not.toBe(es.vulpiTitle);
  });
});

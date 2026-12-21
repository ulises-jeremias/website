import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getArchivedAndAbsorbed,
  getHomepageCurrentFocus,
  getHomepageFlagships,
  getHomepagePortfolioAreas,
  getLabAndDemo,
  getLocalizedHomepageCurrentFocus,
  getLocalizedHomepagePortfolioAreas,
  getLocalizedPortfolioAreas,
  getLocalizedPortfolioEntries,
  getPortfolioAreaById,
  getPortfolioEntriesByArea,
  getPortfolioEntriesByTier,
  getSelectedWork,
  portfolioAreas,
  portfolioEntries,
  validatePortfolio,
} from '@/data/portfolio';

const publicDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '../../public');

describe('portfolio taxonomy (2026-12 audit)', () => {
  it('has exactly four flagship areas (ADR-003, Hornero area per ADR-004)', () => {
    expect(portfolioAreas).toHaveLength(4);
    expect(portfolioAreas.map((a) => a.id)).toEqual(['agentic', 'hornero', 'v-ecosystem', 'create-awesome']);
  });

  it('Hornero area holds HorneroConfig (repoOnly) and HorneroOS v0.3.0 (horneroos.com)', () => {
    const hornero = getPortfolioAreaById('hornero')!;
    expect(hornero.memberIds).toEqual(['horneroconfig', 'hornero-os']);

    const os = portfolioEntries.find((e) => e.id === 'hornero-os')!;
    expect(os.path).toBe('/hornero-os');
    expect(os.repositoryOwner).toBe('HorneroOS');
    expect(os.canonicalStatus).toBe('own-website');
    expect(os.websiteUrl).toBe('https://www.horneroos.com');
    expect(os.maturity).toBe('active');
    expect(os.homepageEligible).toBe(true);
    expect(os.description).toContain('v0.3.0');
    expect(os.description.toLowerCase()).not.toContain('not installable');

    const config = portfolioEntries.find((e) => e.id === 'horneroconfig')!;
    expect(config.maturity).toBe('established');
    expect(config.canonicalStatus).toBe('own-website');
    expect(config.repoOnly).toBe(true);
    expect(config.websiteUrl).toBeUndefined();
  });

  it('no entry claims an unverifiable V "Core Team" title', () => {
    for (const entry of portfolioEntries) {
      expect(entry.roleLabel ?? '').not.toMatch(/core team/i);
      expect(entry.description).not.toMatch(/core team/i);
    }
  });

  it('passes full validation with no errors', () => {
    expect(validatePortfolio()).toEqual([]);
  });

  it('every entry passes the Zod schema and references valid local media if present', () => {
    for (const entry of portfolioEntries) {
      const errors = validatePortfolio().filter((e) => e.startsWith(`[${entry.id}]`));
      expect(errors, `entry ${entry.id} should have no validation errors`).toEqual([]);
      if (entry.media) {
        expect(existsSync(resolve(publicDirectory, entry.media.src.slice(1))), entry.media.src).toBe(true);
      }
    }
  });

  it('agentic area centers Veasel Code & Agent Toolkit cleanly without archived/absorbed projects', () => {
    const agentic = getPortfolioAreaById('agentic');
    expect(agentic).toBeDefined();
    expect(agentic!.memberIds).toEqual(['veasel', 'agent-toolkit']);

    const veasel = portfolioEntries.find((e) => e.id === 'veasel')!;
    expect(veasel.canonicalStatus).toBe('own-website');
    expect(veasel.websiteUrl).toBe('https://www.veasel.dev');
    expect(veasel.repositoryOwner).toBe('veasel-labs');

    const toolkit = portfolioEntries.find((e) => e.id === 'agent-toolkit')!;
    expect(toolkit.canonicalStatus).toBe('own-website');
    expect(toolkit.websiteUrl).toBe('https://www.agent-toolkit.io');
  });

  it('excludes all archived, absorbed, and older unrelated projects', () => {
    expect(getArchivedAndAbsorbed()).toEqual([]);
    const ids = new Set(portfolioEntries.map((e) => e.id));
    for (const excluded of [
      'agentic-workstation',
      'agentic-workstation-demo',
      'agentic-harness',
      'royal-linux-hornero',
      'rofi-themes',
      'react-webpack-starter',
      'cmathl',
      'onecontext',
      'hello-vsl',
      'v-pendulum-simulation',
      'fft-parallel',
      'informatica-unlp',
      'gura',
    ]) {
      expect(ids.has(excluded), `${excluded} should not be in portfolioEntries`).toBe(false);
    }
  });

  it('HorneroConfig is the display title with /dotfiles path', () => {
    const entry = portfolioEntries.find((e) => e.id === 'horneroconfig')!;
    expect(entry.title).toBe('HorneroConfig');
    expect(entry.path).toBe('/dotfiles');
    expect(entry.repositorySlug).toBe('dotfiles');
    expect(entry.homepageEligible).toBe(true);
    expect(entry.timeLens).toBe('current-and-proven');
  });

  it('VSL and VTL live under vlang-science while V compiler and setup-v stay under vlang', () => {
    const vsl = portfolioEntries.find((e) => e.id === 'vsl')!;
    const vtl = portfolioEntries.find((e) => e.id === 'vtl')!;
    expect(vsl.repositoryOwner).toBe('vlang-science');
    expect(vsl.websiteUrl).toBe('https://vlang-science.github.io/vsl/');
    expect(vtl.repositoryOwner).toBe('vlang-science');
    expect(vtl.websiteUrl).toBe('https://vlang-science.github.io/vtl/');

    const vlangEntries = portfolioEntries.filter((e) => e.repositoryOwner === 'vlang');
    expect(vlangEntries.length).toBeGreaterThan(0);
    for (const entry of vlangEntries) {
      expect(entry.responsibility).not.toBe('author-owner');
      expect(['org-member-work', 'primary-maintainer', 'maintainer', 'contributor']).toContain(entry.responsibility);
    }
  });

  it('includes Vulpi and Vlang Science active subprojects', () => {
    const vulpi = portfolioEntries.find((e) => e.id === 'vulpi')!;
    expect(vulpi.websiteUrl).toBe('https://vulpi-apps.github.io/');
    expect(vulpi.canonicalStatus).toBe('own-website');

    for (const id of ['vlang-science-studio', 'vdl', 'vql', 'vpqc', 'vsciml', 'vsim']) {
      expect(
        portfolioEntries.some((e) => e.id === id),
        `missing ${id}`,
      ).toBe(true);
    }
  });

  it('never links dead 404 URLs from the 2026-12 audit', () => {
    const serialized = JSON.stringify(portfolioEntries);
    expect(serialized).not.toContain('ulises-jeremias.github.io/dotfiles');
    expect(serialized).not.toContain('create-awesome-rust-app.vercel.app');
    expect(serialized).not.toContain('github.com/vlang/vsl');
    expect(serialized).not.toContain('github.com/vlang/vtl');
  });

  it('Create Awesome variants reflect real canonical URLs and repo-only Rust CLI', () => {
    const node = portfolioEntries.find((e) => e.id === 'create-node-app')!;
    const py = portfolioEntries.find((e) => e.id === 'create-python-app')!;
    const v = portfolioEntries.find((e) => e.id === 'create-vlang-app')!;
    const rust = portfolioEntries.find((e) => e.id === 'create-rust-app')!;
    expect(node.timeLens).toBe('current-and-proven');
    expect(py.timeLens).toBe('current');
    expect(v.timeLens).toBe('current');
    expect(rust.repoOnly).toBe(true);
    expect(rust.websiteUrl).toBeUndefined();
  });

  it('no lab-demo, supporting-resource, or archive entry is homepage eligible', () => {
    const ineligible = portfolioEntries.filter(
      (e) => e.tier === 'lab-demo' || e.tier === 'supporting-resource' || e.tier === 'archive',
    );
    for (const entry of ineligible) {
      expect(entry.homepageEligible, `${entry.id} should not be homepage eligible`).toBe(false);
    }
  });

  it('no external-project entry is owned by ulises-jeremias', () => {
    for (const entry of portfolioEntries) {
      if (entry.responsibility === 'external-project') {
        expect(entry.repositoryOwner).not.toBe('ulises-jeremias');
      }
    }
  });

  it('generated-snapshot evidence always carries verifiedAt', () => {
    for (const entry of portfolioEntries) {
      if (entry.evidence.sourceType === 'generated-snapshot') {
        expect(entry.evidence.verifiedAt).toBeDefined();
      }
    }
  });

  it('getHomepageFlagships returns areas with at least one eligible entry', () => {
    const flagships = getHomepageFlagships();
    expect(flagships.length).toBeGreaterThan(0);
    expect(flagships.length).toBeLessThanOrEqual(4);
    for (const area of flagships) {
      const entries = getPortfolioEntriesByArea(area.id);
      expect(entries.some((e) => e.homepageEligible)).toBe(true);
    }
  });

  it('getSelectedWork includes Recoil DevTools as actively maintained independent tooling', () => {
    const selected = getSelectedWork();
    const recoil = selected.find((e) => e.id === 'recoil-devtools');
    expect(recoil).toBeDefined();
    expect(recoil?.canonicalStatus).toBe('own-website');
    expect(recoil?.websiteUrl).toBe('https://ulises-jeremias.github.io/recoil-devtools/');
    expect(recoil?.homepageEligible).toBe(false);
  });

  it('getLabAndDemo includes active Vlang Science supporting modules', () => {
    const labs = getLabAndDemo();
    expect(labs.some((e) => e.id === 'vlang-science-studio')).toBe(true);
    expect(labs.some((e) => e.id === 'vql')).toBe(true);
  });

  it('getPortfolioEntriesByTier returns the correct subset', () => {
    const flagshipComponents = getPortfolioEntriesByTier('flagship-component');
    expect(flagshipComponents.length).toBeGreaterThan(0);
    for (const entry of flagshipComponents) {
      expect(entry.tier).toBe('flagship-component');
    }
  });

  describe('contextual proof lines (#399)', () => {
    it('volatile proof kinds always carry verifiedAt', () => {
      const volatileKinds = new Set(['release', 'maintenance', 'channel-freshness']);
      for (const entry of portfolioEntries) {
        for (const [index, line] of entry.proofLines.entries()) {
          if (volatileKinds.has(line.kind)) {
            expect(
              line.verifiedAt,
              `${entry.id} proofLines[${index}] "${line.kind}" requires verifiedAt`,
            ).toBeDefined();
          }
        }
      }
    });

    it('ecosystem-scale proof only appears on externally owned entries', () => {
      for (const entry of portfolioEntries) {
        for (const line of entry.proofLines) {
          if (line.kind === 'ecosystem-scale') {
            expect(entry.repositoryOwner, `${entry.id} ecosystem-scale requires external owner`).not.toBe(
              'ulises-jeremias',
            );
          }
        }
      }
    });

    it('proof text never presents raw popularity metrics as value scores', () => {
      const forbiddenPatterns = [/\d+\s+stars\b/i, /\d+\s+forks\b/i, /\d+\s+downloads?\b/i, /\d+\s+users\b/i];
      for (const entry of portfolioEntries) {
        for (const line of entry.proofLines) {
          for (const pattern of forbiddenPatterns) {
            expect(line.text, `${entry.id} proof line must not contain popularity metrics: ${line.text}`).not.toMatch(
              pattern,
            );
          }
        }
      }
    });

    it('flagship entries carry at least one proof line for adoption context', () => {
      const proofEntryIds = [
        'veasel',
        'horneroconfig',
        'hornero-os',
        'agent-toolkit',
        'recoil-devtools',
        'create-node-app',
      ];
      for (const id of proofEntryIds) {
        const entry = portfolioEntries.find((e) => e.id === id);
        expect(entry, `${id} exists`).toBeDefined();
        expect(entry!.proofLines.length, `${id} has contextual proof lines`).toBeGreaterThan(0);
      }
    });
  });

  describe('bilingual selectors & homepage currentFocus', () => {
    it('surfaces real 2026-12 active focus entries (Veasel, HorneroOS, Vlang Science, Vulpi)', () => {
      const focusEn = getHomepageCurrentFocus();
      expect(focusEn.map((f) => f.id)).toEqual(['veasel', 'hornero-os', 'vlang-science', 'vulpi']);

      const focusEs = getLocalizedHomepageCurrentFocus('es');
      expect(focusEs.map((f) => f.id)).toEqual(['veasel', 'hornero-os', 'vlang-science', 'vulpi']);
      expect(focusEs[0]!.text).not.toBe(focusEn[0]!.text);
    });

    it('getLocalizedPortfolioAreas and getLocalizedPortfolioEntries translate into Spanish cleanly', () => {
      const areasEs = getLocalizedPortfolioAreas('es');
      expect(areasEs).toHaveLength(4);
      expect(areasEs[0]!.title).toBe('Ingeniería Agéntica');

      const entriesEs = getLocalizedPortfolioEntries('es');
      expect(entriesEs).toHaveLength(portfolioEntries.length);
      for (const entry of entriesEs) {
        const enEntry = portfolioEntries.find((e) => e.id === entry.id)!;
        expect(entry.description).not.toBe(enEntry.description);
        expect(entry.proofLines).toHaveLength(enEntry.proofLines.length);
        for (const [index, lineEs] of entry.proofLines.entries()) {
          expect(lineEs.text, `${entry.id} proofLines[${index}] should be translated`).not.toBe(
            enEntry.proofLines[index]!.text,
          );
        }
      }

      const homepageEs = getLocalizedHomepagePortfolioAreas('es');
      expect(homepageEs.find((a) => a.id === 'agentic')!.lens).toBe('En desarrollo');
    });

    it('getHomepagePortfolioAreas derives facts from the taxonomy without retyping', () => {
      const areas = getHomepagePortfolioAreas();
      expect(areas).toHaveLength(4);
      for (const [index, area] of areas.entries()) {
        expect(area.id).toBe(portfolioAreas[index]!.id);
        expect(area.title).toBe(portfolioAreas[index]!.title);
        expect(area.proposition).toBe(portfolioAreas[index]!.proposition);
      }
      expect(areas.find((a) => a.id === 'agentic')!.members).toBe('Veasel Code · Agent Toolkit');
      expect(areas.find((a) => a.id === 'hornero')!.members).toBe('HorneroConfig · HorneroOS');
      expect(areas.find((a) => a.id === 'agentic')!.path).toBe('/agentic');
      expect(areas.find((a) => a.id === 'hornero')!.path).toBe('/hornero-os');
    });
  });
});

import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getPortfolioEntryById } from '@/data/portfolio';

/**
 * Semantic editorial-contract tests (#394, updated for Dec 2026 audit & bilingual views).
 *
 * These read the actual flagship view component/data sources and assert DOM
 * narrative order and data flow.
 */
const root = process.cwd();

function readSource(path: string): string {
  return readFileSync(resolve(root, path), 'utf8');
}

interface RouteSpec {
  route: string;
  source: string;
  /** Portfolio entry the provenance block must consume. */
  entryId: string;
}

const routes: RouteSpec[] = [
  {
    route: '/agent-toolkit',
    source: 'src/features/agent-toolkit/components/CapabilityNexus.astro',
    entryId: 'agent-toolkit',
  },
  {
    route: '/agentic-workstation',
    source: 'src/features/workstation/components/WorkstationSystemMap.astro',
    entryId: 'agentic-workstation',
  },
  {
    route: '/agentic-harness',
    source: 'src/features/agentic-harness/components/AgenticHarnessView.astro',
    entryId: 'agentic-harness',
  },
  {
    route: '/dotfiles',
    source: 'src/features/dotfiles/components/DotfilesWorld.astro',
    entryId: 'horneroconfig',
  },
  {
    route: '/hornero-os',
    source: 'src/features/hornero-os/components/HorneroOsPage.astro',
    entryId: 'hornero-os',
  },
  {
    route: '/v',
    source: 'src/features/v/components/VComputationalLab.astro',
    entryId: 'v',
  },
  {
    route: '/create-awesome',
    source: 'src/features/create-awesome/components/CreateAwesomeWorld.astro',
    entryId: 'create-node-app',
  },
];

describe('flagship editorial contract — route implementation (#394)', () => {
  it('every flagship route consumes the portfolio taxonomy for role/ownership', () => {
    for (const { route, source, entryId } of routes) {
      const code = readSource(source);
      expect(code, `${route} must import FlagshipProvenance`).toContain('FlagshipProvenance');
      expect(code, `${route} must pass entryId="${entryId}"`).toContain(`entryId="${entryId}"`);
    }
  });

  it('every flagship route states the problem before inventory content', () => {
    for (const { route, source } of routes) {
      const code = readSource(source);
      const problemIndex = Math.min(
        ...[
          code.indexOf('__problem'),
          code.indexOf('ah-hero__lead'),
          code.indexOf('v-lab__lede'),
          code.indexOf('hos-hero__problem'),
        ].filter((i) => i >= 0),
      );
      const inventoryIndex = Math.min(
        ...[
          code.indexOf('fact-line'),
          code.indexOf('atk-nexus__stage'),
          code.indexOf('ws-map__diagram-card'),
          code.indexOf('v-lab__science-grid'),
          code.indexOf('ca-world__hero-ledger'),
        ].filter((i) => i >= 0),
      );
      expect(problemIndex, `${route} problem/proposition present`).toBeGreaterThanOrEqual(0);
      if (Number.isFinite(inventoryIndex)) {
        expect(problemIndex, `${route} problem must precede inventory in DOM source order`).toBeLessThan(
          inventoryIndex,
        );
      }
    }
  });

  it('role and ownership come from the portfolio entry — never retyped', () => {
    for (const { entryId } of routes) {
      const entry = getPortfolioEntryById(entryId)!;
      expect(entry.roleLabel ?? entry.responsibility).toBeTruthy();
      expect(entry.repositoryOwner).toBeTruthy();
      expect(entry.repositorySlug).toBeTruthy();
    }
    const provenance = readSource('src/shared/components/FlagshipProvenance.astro');
    expect(provenance).toContain('entry.roleLabel ?? entry.responsibility');
    expect(provenance).toContain('entry.repositoryOwner');
    expect(provenance).not.toMatch(/role: '|roleLabel: '/);
  });

  it('external organization ownership stays explicit on the V route', () => {
    const v = getPortfolioEntryById('v')!;
    expect(v.repositoryOwner).toBe('vlang');
    expect(v.responsibility).toBe('org-member-work');
    expect(v.roleLabel).toBe('Organization member and compiler contributor');
    expect(v.roleLabel).not.toMatch(/core team/i);

    const vData = readSource('src/features/v/data/index.ts');
    const lab = readSource('src/features/v/components/VComputationalLab.astro');
    expect(lab).toContain('note={copy.provenanceNote}');
    expect(vData).toContain('maintained by Ulises, not owned personally');
    expect(vData).toContain('scale belongs to the ecosystem');
  });

  it('proof lines render through ProofStrip with verified dates where volatile', () => {
    const provenance = readSource('src/shared/components/FlagshipProvenance.astro');
    expect(provenance).toContain('<ProofStrip');
    for (const { entryId } of routes) {
      const entry = getPortfolioEntryById(entryId)!;
      for (const line of entry.proofLines) {
        if (['release', 'maintenance', 'channel-freshness'].includes(line.kind)) {
          expect(line.verifiedAt, `${entryId} volatile proof "${line.kind}" is dated`).toBeDefined();
        }
      }
    }
  });

  it('getting-started, canonical website, and related-work paths remain available on every route', () => {
    // Toolkit: AgentToolkitView + CapabilityNexus + CommunityWorkshopLink + canonical site link
    const toolkitView = readSource('src/features/agent-toolkit/components/AgentToolkitView.astro');
    const toolkitNexus = readSource('src/features/agent-toolkit/components/CapabilityNexus.astro');
    expect(toolkitView).toContain('<CapabilityNexus');
    expect(toolkitView).toContain('<CommunityWorkshopLink');
    expect(toolkitNexus).toContain('toolkitMeta.websiteUrl');

    // Workstation: archived/absorbed retrospective + WorldDock successor links
    const workstation = readSource('src/features/workstation/components/WorkstationSystemMap.astro');
    expect(workstation).toContain('WorldDock');
    expect(workstation).toContain('workstationUrls.agentToolkitSite');

    // Harness: AgenticHarnessView + Veasel / Toolkit CTAs + crossLinks
    const harnessView = readSource('src/features/agentic-harness/components/AgenticHarnessView.astro');
    expect(harnessView).toContain('harnessMeta.veaselUrl');
    expect(harnessView).toContain('harnessMeta.toolkitUrl');
    expect(harnessView).toContain('copy.crossLinks');

    // Dotfiles: review command + HorneroOS live site + community
    const dotfiles = readSource('src/features/dotfiles/components/DotfilesWorld.astro');
    expect(dotfiles).toContain('reviewCommand');
    expect(dotfiles).toContain('horneroOsUrl');
    expect(dotfiles).toContain('/community');

    // HorneroOS: canonical website + playground + editions
    const horneroOs = readSource('src/features/hornero-os/components/HorneroOsPage.astro');
    expect(horneroOs).toContain('horneroFacts.websiteUrl');
    expect(horneroOs).toContain('horneroFacts.playgroundUrl');
    expect(horneroOs).toContain('horneroFacts.editionsUrl');

    // V: WorldDock + Vlang Science + Vulpi + RxV + community
    const v = readSource('src/features/v/components/VComputationalLab.astro');
    expect(v).toContain('WorldDock');
    expect(v).toContain('vEcosystemUrls.vlangScienceSite');
    expect(v).toContain('vEcosystemUrls.vulpiSite');
    expect(v).toContain('/community');

    // Create Awesome: distribution + contribution steps + canonical links
    const ca = readSource('src/features/create-awesome/components/CreateAwesomeWorld.astro');
    expect(ca).toContain('getLocalizedDistributionChannels');
    expect(ca).toContain('getLocalizedContributionSteps');
  });

  it('bespoke visual compositions are preserved (no template homogenization)', () => {
    expect(readSource('src/features/agent-toolkit/components/CapabilityNexus.astro')).toContain('atk-nexus__svg');
    expect(readSource('src/features/workstation/components/WorkstationSystemMap.astro')).toContain('ws-map__svg');
    expect(readSource('src/features/agentic-harness/components/PersistenceCore.astro')).toBeTruthy();
    expect(readSource('src/features/dotfiles/components/LayersDiagram.astro')).toBeTruthy();
    expect(readSource('src/features/v/components/VComputationalLab.astro')).toContain('v-lab__header');
    expect(readSource('src/features/create-awesome/components/CreateAwesomeWorld.astro')).toContain(
      'ca-world__hero-ledger',
    );
  });

  it('Harness problem-first proposition & Dec 2026 .veasel/ starter evolution are preserved', () => {
    const harnessData = readSource('src/features/agentic-harness/data/index.ts');
    expect(harnessData).toContain('Your coding agent sessions are temporary');
    expect(harnessData).toContain('.veasel/ starter');
    expect(harnessData).toContain('https://www.veasel.dev');
  });

  it('HorneroConfig public name is preserved with /dotfiles canonical', () => {
    const dotfiles = readSource('src/features/dotfiles/components/DotfilesWorld.astro');
    expect(dotfiles).toContain('>HorneroConfig<');
    expect(dotfiles).toContain('personal chezmoi source for an Arch Linux workstation');
  });

  it('HorneroConfig security and validation statements match its current policy docs', () => {
    const dotfiles = readSource('src/features/dotfiles/data/index.ts');
    expect(dotfiles).toContain('Templates do not run remote scripts');
    expect(dotfiles).toContain('signed package sources');
    expect(dotfiles).toContain('temporary HOME and isolated XDG directories');
    expect(dotfiles).toContain('Installed behavior is accepted in HorneroOS/qa');
    expect(dotfiles).toContain('do not validate a full desktop');
    const dotfilesWorld = readSource('src/features/dotfiles/components/DotfilesWorld.astro');
    expect(dotfilesWorld).toContain('verifiedFacts.securityGuidelinesUrl');
    expect(dotfilesWorld).toContain('verifiedFacts.securityPolicyUrl');
    expect(dotfilesWorld).toContain('verifiedFacts.testingStrategyUrl');
    expect(dotfilesWorld).toContain('verifiedFacts.productAcceptanceUrl');
  });

  it('Create Awesome maturity distinction is in the proof data', () => {
    const node = getPortfolioEntryById('create-node-app')!;
    const py = getPortfolioEntryById('create-python-app')!;
    const cv = getPortfolioEntryById('create-vlang-app')!;
    expect(node.proofLines.some((l) => l.text.includes('mature family member'))).toBe(true);
    expect(py.proofLines.some((l) => l.text.toLowerCase().includes('newer'))).toBe(true);
    expect(
      cv.proofLines.some((l) => l.text.toLowerCase().includes('newer') || l.text.toLowerCase().includes('early')),
    ).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { editorialOverrides } from './overrides.js';
import { githubEvidenceCacheSchema } from './schema.js';
import {
  evidenceItems,
  formatEvidenceDate,
  getConstellationNodes,
  getEvidenceKindLabel,
  getEvidenceLastUpdated,
  getEvidenceProvenanceLabel,
  getLocalizedEvidenceItems,
  githubEvidenceCache,
} from './index.js';

describe('open-source evidence pipeline (2026-12 audit)', () => {
  it('parses the committed GitHub evidence cache', () => {
    expect(githubEvidenceCacheSchema.safeParse(githubEvidenceCache).success).toBe(true);
    expect(githubEvidenceCache.schemaVersion).toBe(1);
    expect(githubEvidenceCache.evidence.length).toBeGreaterThan(0);
  });

  it('exposes owned / maintained / org / external kinds without inventing vanity counts', () => {
    const kinds = new Set(evidenceItems.map((item) => item.kind));
    expect(kinds.has('owned')).toBe(true);
    expect(kinds.has('maintained')).toBe(true);
    expect(kinds.has('org')).toBe(true);
    expect(kinds.has('external')).toBe(true);
    expect(githubEvidenceCache.volatile).toEqual({});
  });

  it('reflects active canonical 2026-12 repos & organizations without archived or old entries', () => {
    const byId = new Map(evidenceItems.map((item) => [item.id, item]));
    expect(byId.get('veasel-owned')?.subject).toBe('veasel-labs/veasel');
    expect(byId.get('vulpi-owned')?.subject).toBe('vulpi-apps/vulpi');
    expect(byId.get('vlang-science-org')?.subject).toBe('vlang-science');
    expect(byId.get('vsl-maintained')?.subject).toBe('vlang-science/vsl');
    expect(byId.get('vtl-maintained')?.subject).toBe('vlang-science/vtl');
    expect(byId.get('create-rust-app-org')?.subject).toBe('Create-Rust-App/create-rust-app');
    expect(byId.get('recoil-devtools-owned')?.subject).toBe('ulises-jeremias/recoil-devtools');
    expect(byId.get('agentic-workstation-owned')).toBeUndefined();
    expect(byId.get('agentic-harness-owned')).toBeUndefined();
    expect(byId.get('gura-maintained')).toBeUndefined();
    expect(byId.get('cmathl-archived')).toBeUndefined();
    expect(byId.get('readme2demo-external')).toBeUndefined();
  });

  it('applies editorial overrides by id', () => {
    for (const override of editorialOverrides) {
      const row = evidenceItems.find((item) => item.id === override.id);
      if (override.hidden) {
        expect(row).toBeUndefined();
        continue;
      }
      expect(row).toBeTruthy();
      if (override.featured != null) expect(row?.featured).toBe(override.featured);
      if (override.role) expect(row?.role).toBe(override.role);
    }
  });

  it('builds constellation nodes from evidence subjects', () => {
    const nodes = getConstellationNodes();
    expect(nodes.length).toBe(evidenceItems.length);
    expect(getEvidenceLastUpdated()).toBeTruthy();
  });

  it('maps internal evidence values to public EN and ES labels', () => {
    expect((['owned', 'maintained', 'org', 'external'] as const).map((k) => getEvidenceKindLabel(k, 'en'))).toEqual([
      'Owned project',
      'Maintained project',
      'Organization work',
      'External contribution',
    ]);
    expect((['owned', 'maintained', 'org', 'external'] as const).map((k) => getEvidenceKindLabel(k, 'es'))).toEqual([
      'Proyecto propio',
      'Proyecto mantenido',
      'Trabajo en organización',
      'Contribución externa',
    ]);
    expect(
      ['GENERATED_GITHUB_SOURCE', 'EDITORIAL_USER_APPROVED', 'CANONICAL_PROJECT_SOURCE', 'DERIVED_BUILD_TIME'].map(
        (value) => getEvidenceProvenanceLabel(value as (typeof evidenceItems)[number]['provenance'], 'en'),
      ),
    ).toEqual(['GitHub source', 'Reviewed evidence', 'Canonical project source', 'Derived from source']);
    expect(getLocalizedEvidenceItems('es')).toHaveLength(evidenceItems.length);
  });

  it('formats source dates without exposing raw timestamps in EN and ES', () => {
    expect(formatEvidenceDate('2026-08-21T12:34:56.000Z', 'en')).toBe('Aug 21, 2026');
    expect(formatEvidenceDate('2026-08-21T12:34:56.000Z', 'es')).toContain('2026');
    expect(formatEvidenceDate('not-a-date', 'en')).toBe('Date unavailable');
    expect(formatEvidenceDate('not-a-date', 'es')).toBe('Fecha no disponible');
  });
});

import { describe, expect, it } from 'vitest';
import { githubEvidenceCache } from '@/data/open-source/index.js';
import { toolkitOverview } from '@/features/agent-toolkit/data/index.js';
import {
  getLocalizedPersonalDxRelationships,
  personalDxRelationships,
  personalDxRelationshipSchema,
  validatePersonalDxRelationships,
} from './personal-dx-relationships.js';

describe('personal DX factual relationship registry', () => {
  it('validates source-backed active relationships without presentation taxonomy', () => {
    expect(validatePersonalDxRelationships()).toHaveLength(2);
    for (const relation of personalDxRelationships) {
      expect(relation.verb).not.toMatch(/layer|level|step|phase/i);
      expect(relation).not.toHaveProperty('coordinates');
      expect(relation).not.toHaveProperty('rank');
      expect(relation).not.toHaveProperty('parentLayer');
      expect(relation.sources.length).toBeGreaterThan(0);
      for (const source of relation.sources) {
        expect(source.url).not.toMatch(/\/(?:blob|tree)\/main\//);
        expect(source.url).toContain(source.commit);
      }
    }
  });

  it('keeps the active responsibility verbs explicit', () => {
    expect(personalDxRelationships.map(({ source, target, verb }) => `${source} ${verb} ${target}`)).toEqual([
      'hornero-config adds personal overrides to hornero-os',
      'agent-toolkit provides portable capabilities alongside veasel',
    ]);
  });

  it('does not reintroduce numeric Personal DX taxonomy into public data copy', () => {
    const publicCopy = JSON.stringify({
      overview: toolkitOverview,
      evidence: githubEvidenceCache.evidence,
    });
    expect(publicCopy).not.toMatch(/\bL(?:0|1|1\.5|2)\b/i);
  });

  it('rejects impossible verification dates', () => {
    expect(() =>
      personalDxRelationshipSchema.parse({ ...personalDxRelationships[0], verifiedAt: '2026-02-31' }),
    ).toThrow();
  });

  it('localizes relationship verbs to Spanish', () => {
    const esRelationships = getLocalizedPersonalDxRelationships('es');
    expect(esRelationships).toHaveLength(2);
    expect(esRelationships[0]!.verb).not.toBe(personalDxRelationships[0]!.verb);
  });
});

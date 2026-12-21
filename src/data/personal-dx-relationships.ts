import { z } from 'zod';
import type { Locale } from '../i18n/types.js';

const verifiedDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }, 'Expected a valid calendar date');

/**
 * Source-backed project relationships. Presentation taxonomy, coordinates, and
 * ordering intentionally do not belong in this registry.
 */
export const personalDxRelationshipSchema = z.object({
  source: z.string().min(1),
  target: z.string().min(1),
  verb: z.string().min(1),
  optional: z.boolean(),
  sources: z
    .array(
      z.object({
        url: z
          .string()
          .url()
          .refine((url) => !url.includes('/blob/main/') && !url.includes('/tree/main/')),
        commit: z.string().regex(/^[a-f0-9]{7,40}$/),
      }),
    )
    .min(1),
  verifiedAt: verifiedDateSchema,
});

export type PersonalDxRelationship = z.infer<typeof personalDxRelationshipSchema>;

export const personalDxRelationships: PersonalDxRelationship[] = [
  {
    source: 'hornero-config',
    target: 'hornero-os',
    verb: 'adds personal overrides to',
    optional: true,
    sources: [
      {
        url: 'https://github.com/ulises-jeremias/dotfiles/tree/677daaba8619e2ddfd49e31b4869ddb724dfa388',
        commit: '677daaba8619e2ddfd49e31b4869ddb724dfa388',
      },
    ],
    verifiedAt: '2026-12-21',
  },
  {
    source: 'agent-toolkit',
    target: 'veasel',
    verb: 'provides portable capabilities alongside',
    optional: true,
    sources: [
      {
        url: 'https://github.com/ulises-jeremias/agent-toolkit/blob/5a6e12f53f0ca0a54b469d081220053b0d1401c8/docs/CONCEPTS.md',
        commit: '5a6e12f53f0ca0a54b469d081220053b0d1401c8',
      },
    ],
    verifiedAt: '2026-12-21',
  },
];

export function validatePersonalDxRelationships(
  relationships: PersonalDxRelationship[] = personalDxRelationships,
): PersonalDxRelationship[] {
  return relationships.map((relationship) => personalDxRelationshipSchema.parse(relationship));
}

const verbTranslationsEs: Record<string, string> = {
  'adds personal overrides to': 'agrega ajustes personales sobre',
  'provides portable capabilities alongside': 'aporta capacidades portables junto a',
};

export function getLocalizedPersonalDxRelationships(locale: Locale = 'en'): PersonalDxRelationship[] {
  if (locale === 'en') return personalDxRelationships;
  return personalDxRelationships.map((rel) => ({
    ...rel,
    verb: verbTranslationsEs[rel.verb] ?? rel.verb,
  }));
}

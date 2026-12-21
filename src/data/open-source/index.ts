import { overridesById } from './overrides.js';
import { type EvidenceItem, type EvidenceKind, type GithubEvidenceCache, githubEvidenceCacheSchema } from './schema.js';
import type { Locale } from '../../i18n/types.js';
import { t } from '../../i18n/utils.js';
import cacheJson from '../generated/github-evidence.json';

const parsedCache = githubEvidenceCacheSchema.parse(cacheJson);

function applyOverrides(items: EvidenceItem[]): EvidenceItem[] {
  return items
    .map((item) => {
      const override = overridesById.get(item.id);
      if (!override) return item;
      return {
        ...item,
        featured: override.featured ?? item.featured,
        hidden: override.hidden ?? item.hidden,
        role: override.role ?? item.role,
        summary: override.summary ?? item.summary,
        evidence: override.evidence ?? item.evidence,
      };
    })
    .filter((item) => !item.hidden);
}

export const githubEvidenceCache: GithubEvidenceCache = parsedCache;

/** Visible evidence rows after editorial overrides. */
export const evidenceItems: EvidenceItem[] = applyOverrides(parsedCache.evidence);

export const featuredEvidence: EvidenceItem[] = evidenceItems.filter((item) => item.featured);

export const evidenceByKind: Record<EvidenceKind, EvidenceItem[]> = {
  owned: evidenceItems.filter((i) => i.kind === 'owned'),
  maintained: evidenceItems.filter((i) => i.kind === 'maintained'),
  org: evidenceItems.filter((i) => i.kind === 'org'),
  external: evidenceItems.filter((i) => i.kind === 'external'),
};

const evidenceTranslationsEs: Record<string, { evidence: string; summary?: string }> = {
  'veasel-owned': {
    evidence: 'Creador y arquitecto — runtime local-first de agentes IA en V (v0.93.1-next.0, veasel.dev)',
    summary: 'Creador y arquitecto principal de Veasel Code (veasel.dev)',
  },
  'vulpi-owned': {
    evidence: 'Creador y mantenedor — framework nativo WebView de escritorio en V (v0.20.1, vulpi-apps.github.io)',
    summary: 'Creador y mantenedor de Vulpi (vulpi-apps.github.io)',
  },
  'rxv-owned': {
    evidence: 'Autoría del repositorio — observables ReactiveX para V',
  },
  'dotfiles-owned': {
    evidence: 'Autoría del repositorio — overlay personal HorneroConfig con chezmoi (absorbió agentic-workstation)',
  },
  'agent-toolkit-owned': {
    evidence: 'Catálogo portable de habilidades, agentes, bucles y MCP (v1.51.1, agent-toolkit.io)',
  },
  'agentic-workstation-owned': {
    evidence:
      'Archivado y absorbido (2026-12-03) — aprovisionamiento integrado en dotfiles y capacidades en agent-toolkit',
    summary: 'Archivado y absorbido por HorneroConfig (dotfiles) y Agent Toolkit',
  },
  'agentic-harness-owned': {
    evidence: 'Absorbido / evolucionado (2026-12-17) — starter mínimo .veasel/ por repositorio para Veasel Code',
    summary: 'Evolucionó a starter mínimo .veasel/ por repositorio para Veasel Code',
  },
  'recoil-devtools-owned': {
    evidence: 'Autoría del repositorio — DevTools mantenidas para aplicaciones Recoil',
  },
  'setup-v-maintained': {
    evidence: 'Rol de mantenedor · GitHub Action @v1.7',
    summary: 'Mantenedor de la GitHub Action — setup-v @v1.7',
  },
  'vtl-maintained': {
    evidence: 'Mantenedor de V Tensor Library (transferida desde vlang/vtl)',
    summary: 'Mantenedor de V Tensor Library (vlang-science/vtl)',
  },
  'vsl-maintained': {
    evidence: 'Mantenedor de V Scientific Library (transferida desde vlang/vsl)',
    summary: 'Mantenedor de V Scientific Library (vlang-science/vsl)',
  },
  'gura-maintained': {
    evidence: 'Coautor y mantenedor — formato de configuración Gura y parsers multilenguaje',
    summary: 'Coautor y mantenedor de Gura (gura.netlify.app)',
  },
  'cmathl-archived': {
    evidence: 'Biblioteca matemática portable en C puro (C89/C90) archivada que precedió a VSL',
  },
  'v-external-prs': {
    evidence: '34 pull requests propios integrados (2019–2026), verificados vía búsqueda en GitHub',
    summary: 'PRs integrados en vlang/v como miembro de la organización vlang',
  },
  'vlang-science-org': {
    evidence:
      'Creador de organización — 14 repositorios públicos (VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, LangChainV, Science MCP)',
    summary: 'Organización de cómputo científico en V (14 repositorios públicos)',
  },
  'create-awesome-orgs': {
    evidence: 'Mantenedor de organizaciones Create-Node-App / Create-Python-App / Create-Vlang-App',
  },
  'create-rust-app-org': {
    evidence: 'Mantenedor de organización — CLI de scaffolding para Rust',
  },
  'hornero-os-org': {
    evidence: 'Creador de organización — 12 repositorios públicos publicando HorneroOS v0.3.0',
  },
  'readme2demo-external': {
    evidence: '10 pull requests propios integrados en el proyecto upstream (el fork personal es solo copia de trabajo)',
  },
};

export function getLocalizedEvidenceItems(locale: Locale = 'en'): EvidenceItem[] {
  if (locale === 'en') return evidenceItems;
  return evidenceItems.map((item) => {
    const tr = evidenceTranslationsEs[item.id];
    if (!tr) return item;
    return {
      ...item,
      evidence: tr.evidence,
      summary: tr.summary ?? item.summary,
    };
  });
}

export function getEvidenceLastUpdated(): string {
  return parsedCache.generatedAt;
}

export function getEvidenceKindLabel(kind: EvidenceKind, locale: Locale = 'en'): string {
  return t(locale).openSource.kindLabels[kind];
}

export function getEvidenceProvenanceLabel(provenance: EvidenceItem['provenance'], locale: Locale = 'en'): string {
  return t(locale).openSource.provenanceLabels[provenance];
}

export function formatEvidenceDate(value: string, locale: Locale = 'en'): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return t(locale).openSource.dateUnavailable;

  return new Intl.DateTimeFormat(locale === 'es' ? 'es-AR' : 'en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(date);
}

export function getEvidenceNotes(): string[] {
  return parsedCache.notes;
}

export type ConstellationNode = {
  id: string;
  label: string;
  kind: EvidenceKind;
  href: string;
  featured: boolean;
};

export function getConstellationNodes(items: EvidenceItem[] = evidenceItems): ConstellationNode[] {
  return items.map((item) => ({
    id: item.id,
    label: item.subject.split('/')[1] ?? item.subject,
    kind: item.kind,
    href: item.href,
    featured: item.featured,
  }));
}

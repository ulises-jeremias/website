import type { Locale } from '@/i18n/types.js';

export const harnessMeta = {
  title: 'Agentic Harness — Evolved .veasel/ Starter Case Study',
  description:
    'Retrospective on Agentic Harness: evolved from a global workspace monolith into a minimal per-repo .veasel/ starter paired with Veasel Code (veasel.dev).',
  repo: 'https://github.com/ulises-jeremias/agentic-harness',
  veaselUrl: 'https://www.veasel.dev',
  toolkitUrl: 'https://www.agent-toolkit.io',
} as const;

export interface StarterFile {
  id: string;
  path: string;
  role: string;
  detail: string;
}

export interface HarnessLocalizedCopy {
  bannerHeading: string;
  bannerBody: string;
  eyebrow: string;
  title: string;
  problem: string;
  lede: string;
  provenanceNote: string;
  veaselCta: string;
  toolkitCta: string;
  repoCta: string;
  evolutionEyebrow: string;
  evolutionHeading: string;
  evolutionLead: string;
  retiredLabel: string;
  retiredItems: readonly string[];
  currentLabel: string;
  starterFiles: readonly StarterFile[];
  crossLinksHeading: string;
  crossLinks: readonly { lead: string; title: string; detail: string; href: string; external: boolean }[];
}

const en: HarnessLocalizedCopy = {
  bannerHeading: 'Absorbed into Veasel Code + minimal .veasel/ starter',
  bannerBody:
    'The earlier global workspace monolith (packs/, personas/, workspace context) was retired. Today ulises-jeremias/agentic-harness is a minimal per-repo .veasel/ starter template paired with Veasel Code (veasel.dev) and Agent Toolkit (agent-toolkit.io).',
  eyebrow: 'Evolved Architecture · Minimal Per-Repo Starter',
  title: 'Agentic Harness',
  problem:
    'Your coding agent sessions are temporary, so I originally built a global workspace directory to hold shared knowledge, packs, and personas across repositories.',
  lede: 'In practice, maintaining a global workspace monolith fought per-repo ownership. I retired the monolith and moved runtime state into Veasel Code SQLite databases, reducing Agentic Harness to a lightweight .veasel/ starter you keep inside each repository.',
  provenanceNote:
    'Evolved from a global workspace monolith into a minimal per-repo .veasel/ starter backed by Veasel Code.',
  veaselCta: 'Open Veasel Code (veasel.dev)',
  toolkitCta: 'Visit Agent Toolkit (agent-toolkit.io)',
  repoCta: 'Inspect agentic-harness on GitHub',
  evolutionEyebrow: 'Architectural shift',
  evolutionHeading: 'From global monolith to per-repo .veasel/ starter',
  evolutionLead:
    'Instead of syncing a separate global workspace tree, each repository carries only its local intent and lightweight .veasel/ pointers while Veasel Code owns execution state.',
  retiredLabel: 'Retired global monolith',
  retiredItems: [
    'Global ~/.agentic-harness clone with workspace-init.sh',
    'Centralized packs/*.yaml & personas/*.md overlay tree',
    'Manual agent-toolkit workspace load / context rehydration',
  ],
  currentLabel: 'Current per-repo .veasel/ starter',
  starterFiles: [
    {
      id: 'agents',
      path: 'AGENTS.md',
      role: 'Repository intent & invariants',
      detail: 'Defines repo-specific boundaries, commands, and engineering rules directly beside the code.',
    },
    {
      id: 'project',
      path: '.veasel/project.json',
      role: 'Project metadata & routing',
      detail: 'Lightweight project manifest discovered automatically by Veasel Code.',
    },
    {
      id: 'memory',
      path: '.veasel/memory.md',
      role: 'Compact repo memory',
      detail: 'Local durable notes while SQLite run history, queues, and telemetry live inside Veasel Code.',
    },
  ],
  crossLinksHeading: 'Continue to active platforms',
  crossLinks: [
    {
      lead: 'Local-first runtime & SQLite state',
      title: 'Veasel Code (veasel.dev)',
      detail: 'Desktop ops board, TUI, and SQLite state engine that absorbed the harness runtime.',
      href: 'https://www.veasel.dev',
      external: true,
    },
    {
      lead: 'Portable skills, agents & MCP',
      title: 'Agent Toolkit (agent-toolkit.io)',
      detail: 'Supplies portable SKILL.md capabilities and loops across coding assistants.',
      href: 'https://www.agent-toolkit.io',
      external: true,
    },
    {
      lead: 'Full architecture overview',
      title: 'Agentic Engineering Map',
      detail: 'See how Veasel Code, Agent Toolkit, and the .veasel/ starter fit together.',
      href: '/agentic',
      external: false,
    },
  ],
};

const es: HarnessLocalizedCopy = {
  bannerHeading: 'Absorbido en Veasel Code + starter mínimo .veasel/',
  bannerBody:
    'El antiguo monolito global de workspace (packs/, personas/, workspace context) fue retirado. Hoy ulises-jeremias/agentic-harness es un starter mínimo .veasel/ por repositorio integrado con Veasel Code (veasel.dev) y Agent Toolkit (agent-toolkit.io).',
  eyebrow: 'Arquitectura Evolucionada · Starter Mínimo por Repositorio',
  title: 'Agentic Harness',
  problem:
    'Las sesiones de los agentes de código son temporales, por lo que al principio construí un directorio global para guardar conocimiento, packs y personas entre repositorios.',
  lede: 'En la práctica, mantener un monolito global chocaba con la propiedad de cada repositorio. Retiré ese monolito, llevé el estado de ejecución a bases SQLite en Veasel Code y reduje Agentic Harness a un starter liviano .veasel/ dentro de cada repo.',
  provenanceNote:
    'Evolucionó de un monolito global hacia un starter mínimo .veasel/ por repositorio respaldado por Veasel Code.',
  veaselCta: 'Abrir Veasel Code (veasel.dev)',
  toolkitCta: 'Visitar Agent Toolkit (agent-toolkit.io)',
  repoCta: 'Ver agentic-harness en GitHub',
  evolutionEyebrow: 'Cambio de arquitectura',
  evolutionHeading: 'De monolito global a starter .veasel/ por repositorio',
  evolutionLead:
    'En lugar de sincronizar un árbol global separado, cada repositorio conserva solo su intención local y punteros livianos en .veasel/ mientras Veasel Code gestiona el estado.',
  retiredLabel: 'Monolito global retirado',
  retiredItems: [
    'Clon global ~/.agentic-harness con workspace-init.sh',
    'Árbol centralizado de packs/*.yaml y personas/*.md',
    'Carga manual con agent-toolkit workspace load',
  ],
  currentLabel: 'Starter actual .veasel/ por repositorio',
  starterFiles: [
    {
      id: 'agents',
      path: 'AGENTS.md',
      role: 'Intención e invariantes del repositorio',
      detail: 'Define límites, comandos y reglas técnicas junto al código fuente.',
    },
    {
      id: 'project',
      path: '.veasel/project.json',
      role: 'Metadatos y enrutamiento del proyecto',
      detail: 'Manifiesto liviano detectado automáticamente por Veasel Code.',
    },
    {
      id: 'memory',
      path: '.veasel/memory.md',
      role: 'Memoria compacta del repositorio',
      detail: 'Notas locales duraderas mientras el historial SQLite y las colas viven en Veasel Code.',
    },
  ],
  crossLinksHeading: 'Continuar hacia las plataformas activas',
  crossLinks: [
    {
      lead: 'Runtime local-first y estado SQLite',
      title: 'Veasel Code (veasel.dev)',
      detail: 'Superficie desktop, TUI y motor SQLite que absorbió el estado operativo del harness.',
      href: 'https://www.veasel.dev',
      external: true,
    },
    {
      lead: 'Habilidades, agentes y MCP portables',
      title: 'Agent Toolkit (agent-toolkit.io)',
      detail: 'Provee capacidades SKILL.md y bucles portables para distintos asistentes.',
      href: 'https://www.agent-toolkit.io',
      external: true,
    },
    {
      lead: 'Mapa completo de arquitectura',
      title: 'Mapa de Ingeniería Agéntica',
      detail: 'Mirá cómo encajan Veasel Code, Agent Toolkit y el starter .veasel/.',
      href: '/agentic',
      external: false,
    },
  ],
};

export function getLocalizedHarnessCopy(locale: Locale = 'en'): HarnessLocalizedCopy {
  return locale === 'es' ? es : en;
}

import { z } from 'astro/zod';
import type { CanonicalStatus, Locale } from '../i18n/types.js';

/**
 * Canonical Personal DX stack model — updated for the 2026-12-21 audit:
 * - HorneroOS (https://www.horneroos.com) + HorneroConfig (ulises-jeremias/dotfiles)
 *   now own the Linux desktop & personal chezmoi overlay (absorbing agentic-workstation).
 * - Agent Toolkit (https://www.agent-toolkit.io) owns portable skills, agents, loops,
 *   and MCP plugins, decoupled from Veasel Code.
 * - Veasel Code (https://www.veasel.dev) owns local-first SQLite agent runtime,
 *   desktop/TUI surfaces, and execution state.
 * - Agentic Harness (ulises-jeremias/agentic-harness) evolved from the global workspace
 *   monolith into a minimal per-repo `.veasel/` starter template.
 */

export const stackRoleSchema = z.enum(['environment', 'machine', 'platform', 'workspace']);
export type StackRole = z.infer<typeof stackRoleSchema>;

export const stackProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  /** Site route when the project has a first-class page, else undefined. */
  path: z.string().startsWith('/').optional(),
  repo: z.string().min(1),
  websiteUrl: z.string().url().optional(),
  canonicalStatus: z.enum(['own-website', 'archived', 'absorbed']).default('own-website'),
  isArchived: z.boolean().default(false),
  successorLabel: z.string().optional(),
  successorUrl: z.string().optional(),
  role: stackRoleSchema,
  /** One sentence, responsibility-first. */
  responsibility: z.string().min(1),
  /** Concepts this project owns outright. */
  owns: z.array(z.string()).min(1),
  /** What it deliberately does NOT own — boundaries are the point. */
  doesNotOwn: z.array(z.string()).default([]),
  verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type StackProject = z.infer<typeof stackProjectSchema>;

export const stackProjectIdsSchema = z.enum(['dotfiles', 'agentic-workstation', 'agent-toolkit', 'agentic-harness']);
export type StackProjectId = z.infer<typeof stackProjectIdsSchema>;

export interface CurrentStackNode {
  id: 'veasel' | 'agent-toolkit' | 'hornero' | 'veasel-starter';
  title: string;
  subtitle: string;
  path: string;
  websiteUrl?: string;
  repoUrl: string;
  canonicalStatus: CanonicalStatus;
  repoOnly?: boolean;
  responsibility: string;
  replaces?: string;
}

export const STACK_PROJECTS: StackProject[] = [
  {
    id: 'dotfiles',
    title: 'HorneroConfig',
    path: '/dotfiles',
    repo: 'ulises-jeremias/dotfiles',
    canonicalStatus: 'own-website',
    isArchived: false,
    role: 'environment',
    responsibility:
      'Personal chezmoi overlay on top of HorneroOS — absorbed agentic-workstation provisioning while keeping personal overrides isolated.',
    owns: ['Personal user-level configuration and chezmoi setup', 'Personal machine provisioning overlay'],
    doesNotOwn: ['Portable AI skills catalog', 'Veasel SQLite runtime state', 'HorneroOS system defaults & ISO'],
    verifiedAt: '2026-12-21',
  },
  {
    id: 'agentic-workstation',
    title: 'Agentic Workstation',
    path: '/agentic-workstation',
    repo: 'ulises-jeremias/agentic-workstation',
    canonicalStatus: 'absorbed',
    isArchived: true,
    successorLabel: 'HorneroConfig & Agent Toolkit',
    successorUrl: 'https://www.agent-toolkit.io',
    role: 'machine',
    responsibility:
      'Archived machine-provisioning repo; chezmoi host setup merged back into HorneroConfig (dotfiles) and capabilities moved to Agent Toolkit.',
    owns: ['Historical chezmoi profile experiment (archived 2026-12-03)'],
    doesNotOwn: ['Active skills or agents', 'Active runtime execution', 'Current machine provisioning'],
    verifiedAt: '2026-12-21',
  },
  {
    id: 'agent-toolkit',
    title: 'Agent Toolkit',
    path: '/agent-toolkit',
    repo: 'ulises-jeremias/agent-toolkit',
    websiteUrl: 'https://www.agent-toolkit.io',
    canonicalStatus: 'own-website',
    isArchived: false,
    role: 'platform',
    responsibility:
      'Portable agentic capabilities (skills, agents, loops, MCP templates) distributed to coding assistants, decoupled from Veasel Code.',
    owns: [
      'Skills, agents, MCP templates, and Agent Plugins bundles',
      'Loop definitions and portable CLI installers',
      'Cross-assistant distribution (Claude Code, Cursor, OpenCode, Codex, Gemini CLI, etc.)',
    ],
    doesNotOwn: ['Veasel Code SQLite runtime state', 'Machine provisioning'],
    verifiedAt: '2026-12-21',
  },
  {
    id: 'agentic-harness',
    title: 'Agentic Harness',
    path: '/agentic-harness',
    repo: 'ulises-jeremias/agentic-harness',
    websiteUrl: 'https://www.veasel.dev',
    canonicalStatus: 'absorbed',
    isArchived: false,
    successorLabel: 'Veasel Code (.veasel/ starter)',
    successorUrl: 'https://www.veasel.dev',
    role: 'workspace',
    responsibility:
      'Evolved from a global workspace monolith into a minimal per-repo .veasel/ starter template paired with Veasel Code.',
    owns: ['Minimal per-repo .veasel/project.json, .veasel/memory.md, and AGENTS.md starter'],
    doesNotOwn: ['Retired global packs/personas monolith', 'SQLite runtime engine (owned by Veasel Code)'],
    verifiedAt: '2026-12-21',
  },
];

export const CURRENT_AGENTIC_STACK: CurrentStackNode[] = [
  {
    id: 'veasel',
    title: 'Veasel Code',
    subtitle: 'Local-first runtime & ops surface',
    path: '/agentic',
    websiteUrl: 'https://www.veasel.dev',
    repoUrl: 'https://github.com/veasel-labs/veasel',
    canonicalStatus: 'own-website',
    responsibility:
      'Owns local-first SQLite workspace state, agent orchestration, desktop ops board, and TUI execution.',
    replaces: 'Retired Agentic Harness global monolith runtime',
  },
  {
    id: 'agent-toolkit',
    title: 'Agent Toolkit',
    subtitle: 'Portable capabilities catalog',
    path: '/agent-toolkit',
    websiteUrl: 'https://www.agent-toolkit.io',
    repoUrl: 'https://github.com/ulises-jeremias/agent-toolkit',
    canonicalStatus: 'own-website',
    responsibility:
      'Owns portable SKILL.md catalogs, agent definitions, loops, and MCP templates across all major coding assistants.',
  },
  {
    id: 'veasel-starter',
    title: 'Agentic Harness (.veasel/)',
    subtitle: 'Minimal per-repo starter',
    path: '/agentic-harness',
    websiteUrl: 'https://www.veasel.dev',
    repoUrl: 'https://github.com/ulises-jeremias/agentic-harness',
    canonicalStatus: 'absorbed',
    responsibility:
      'Provides a lightweight per-repo .veasel/ starter that routes runtime state and execution to Veasel Code.',
    replaces: 'Global packs/personas workspace directory',
  },
  {
    id: 'hornero',
    title: 'HorneroOS & HorneroConfig',
    subtitle: 'Linux desktop & personal overlay',
    path: '/hornero-os',
    websiteUrl: 'https://www.horneroos.com',
    repoUrl: 'https://github.com/ulises-jeremias/dotfiles',
    canonicalStatus: 'own-website',
    responsibility:
      'HorneroOS ships the Wayland desktop OS; HorneroConfig (dotfiles) layers personal chezmoi config and absorbed machine setup.',
    replaces: 'Archived Agentic Workstation host provisioning',
  },
];

const currentStackEs: Record<CurrentStackNode['id'], { subtitle: string; responsibility: string; replaces?: string }> =
  {
    veasel: {
      subtitle: 'Runtime local-first y superficie operativa',
      responsibility:
        'Gestiona el estado SQLite local-first, orquestación de agentes, tablero desktop y ejecución en TUI.',
      replaces: 'Reemplaza el antiguo monolito global de Agentic Harness',
    },
    'agent-toolkit': {
      subtitle: 'Catálogo portable de capacidades',
      responsibility:
        'Define habilidades SKILL.md, agentes, bucles y plantillas MCP portables para todos los asistentes de código.',
    },
    'veasel-starter': {
      subtitle: 'Starter mínimo por repositorio',
      responsibility:
        'Provee un starter liviano .veasel/ por repositorio que delega el estado de ejecución en Veasel Code.',
      replaces: 'Reemplaza la estructura global de packs y personas',
    },
    hornero: {
      subtitle: 'Escritorio Linux y overlay personal',
      responsibility:
        'HorneroOS provee el sistema Wayland; HorneroConfig (dotfiles) suma la configuración personal con chezmoi.',
      replaces: 'Absorbió el aprovisionamiento archivado de Agentic Workstation',
    },
  };

export function getLocalizedCurrentAgenticStack(locale: Locale = 'en'): CurrentStackNode[] {
  if (locale === 'en') return CURRENT_AGENTIC_STACK;
  return CURRENT_AGENTIC_STACK.map((node) => ({
    ...node,
    subtitle: currentStackEs[node.id].subtitle,
    responsibility: currentStackEs[node.id].responsibility,
    replaces: currentStackEs[node.id].replaces,
  }));
}

/** Lookup by registry id. */
export function getStackProject(id: StackProjectId, locale: Locale = 'en'): StackProject | undefined {
  return getLocalizedStackProjects(locale).find((project) => project.id === id);
}

export function getLocalizedStackProjects(locale: Locale = 'en'): StackProject[] {
  if (locale === 'en') return STACK_PROJECTS;
  const esResponsibilities: Record<StackProjectId, string> = {
    dotfiles: 'Overlay personal con chezmoi sobre HorneroOS — absorbió el aprovisionamiento de agentic-workstation.',
    'agentic-workstation':
      'Repositorio archivado de aprovisionamiento; la configuración chezmoi volvió a HorneroConfig y las capacidades pasaron a Agent Toolkit.',
    'agent-toolkit': 'Capacidades agénticas portables (skills, agentes, bucles, MCP) desacopladas de Veasel Code.',
    'agentic-harness':
      'Evolucionó de un monolito global hacia un starter mínimo .veasel/ por repositorio conectado a Veasel Code.',
  };
  return STACK_PROJECTS.map((project) => ({
    ...project,
    responsibility: esResponsibilities[project.id as StackProjectId] ?? project.responsibility,
  }));
}

/** Projects in canonical narrative order: environment → machine → platform → workspace. */
export function stackByNarrative(locale: Locale = 'en'): StackProject[] {
  const order: StackRole[] = ['environment', 'machine', 'platform', 'workspace'];
  const list = getLocalizedStackProjects(locale);
  return order
    .map((role) => list.find((project) => project.role === role))
    .filter((project): project is StackProject => Boolean(project));
}

export interface AdoptionPath {
  id: string;
  need: string;
  projectId: StackProjectId;
  detail: string;
}

export const ADOPTION_PATHS: AdoptionPath[] = [
  {
    id: 'capabilities-only',
    need: 'I want portable AI skills, agents, and MCP tooling across coding assistants',
    projectId: 'agent-toolkit',
    detail:
      'Install from agent-toolkit.io: deploys to Claude Code, Cursor, OpenCode, Copilot, Codex, Gemini CLI, Windsurf, Pi, and Muse Code.',
  },
  {
    id: 'reproducible-machine',
    need: 'I want a reproducible Arch Wayland desktop and personal chezmoi overlay',
    projectId: 'dotfiles',
    detail:
      'Install HorneroOS v0.3.0 from horneroos.com and layer HorneroConfig (dotfiles), which absorbed the archived agentic-workstation setup.',
  },
  {
    id: 'persistent-context',
    need: 'I want local-first agent orchestration with per-repo .veasel/ starters',
    projectId: 'agentic-harness',
    detail:
      'Use Veasel Code (veasel.dev) with the minimal .veasel/ starter from agentic-harness — no global workspace monolith needed.',
  },
  {
    id: 'full-stack',
    need: 'I want Veasel Code, Agent Toolkit, and HorneroOS working together',
    projectId: 'agent-toolkit',
    detail:
      'HorneroOS runs the desktop, Agent Toolkit supplies portable skills, and Veasel Code drives local-first execution.',
  },
];

export function getLocalizedAdoptionPaths(locale: Locale = 'en'): AdoptionPath[] {
  if (locale === 'en') return ADOPTION_PATHS;
  const esMap: Record<string, { need: string; detail: string }> = {
    'capabilities-only': {
      need: 'Quiero habilidades, agentes y MCP portables para distintos asistentes',
      detail:
        'Instalalo desde agent-toolkit.io: funciona en Claude Code, Cursor, OpenCode, Copilot, Codex, Gemini CLI, Windsurf, Pi y Muse Code.',
    },
    'reproducible-machine': {
      need: 'Quiero un escritorio Wayland reproducible sobre Arch y un overlay personal con chezmoi',
      detail:
        'Instalá HorneroOS v0.3.0 desde horneroos.com y sumá HorneroConfig (dotfiles), que absorbió la configuración de agentic-workstation.',
    },
    'persistent-context': {
      need: 'Quiero orquestación local-first de agentes con starters .veasel/ por repositorio',
      detail:
        'Usá Veasel Code (veasel.dev) junto al starter mínimo .veasel/ de agentic-harness — sin monolitos globales.',
    },
    'full-stack': {
      need: 'Quiero combinar Veasel Code, Agent Toolkit y HorneroOS',
      detail:
        'HorneroOS sostiene el escritorio, Agent Toolkit aporta las habilidades portables y Veasel Code ejecuta el flujo local-first.',
    },
  };
  return ADOPTION_PATHS.map((item) => ({
    ...item,
    need: esMap[item.id]?.need ?? item.need,
    detail: esMap[item.id]?.detail ?? item.detail,
  }));
}

export type OwnershipMark =
  'owns' | 'installs' | 'uses' | 'executes' | 'reads' | 'respects' | 'collects' | 'state' | 'no';

export interface OwnershipRow {
  concept: string;
  workstation: OwnershipMark;
  toolkit: OwnershipMark;
  harness: OwnershipMark;
  project: OwnershipMark;
}

export const OWNERSHIP_MATRIX: OwnershipRow[] = [
  {
    concept: 'Machine provisioning (absorbed into dotfiles)',
    workstation: 'owns',
    toolkit: 'no',
    harness: 'no',
    project: 'no',
  },
  { concept: 'Skill / agent definitions', workstation: 'installs', toolkit: 'owns', harness: 'uses', project: 'no' },
  { concept: 'Loop definitions', workstation: 'installs', toolkit: 'owns', harness: 'uses', project: 'no' },
  { concept: 'SQLite runtime & history (Veasel)', workstation: 'no', toolkit: 'no', harness: 'state', project: 'no' },
  { concept: 'Per-repo .veasel/ starter', workstation: 'no', toolkit: 'reads', harness: 'owns', project: 'owns' },
  { concept: 'Local intent (AGENTS.md)', workstation: 'no', toolkit: 'respects', harness: 'collects', project: 'owns' },
];

export const PRECEDENCE_CHAIN = [
  { level: 'Project intent', example: 'AGENTS.md, .veasel/project.json, local specs' },
  { level: 'Veasel Code runtime', example: 'Local-first SQLite sessions and ops state' },
  { level: 'Agent Toolkit defaults', example: 'Portable skills, agents, profiles' },
  { level: 'AI tool defaults', example: 'Native behavior of your assistant' },
] as const;

export function getLocalizedPrecedenceChain(locale: Locale = 'en') {
  if (locale === 'en') return PRECEDENCE_CHAIN;
  return [
    { level: 'Intención del proyecto', example: 'AGENTS.md, .veasel/project.json, especificaciones locales' },
    { level: 'Runtime de Veasel Code', example: 'Sesiones SQLite local-first y estado operativo' },
    { level: 'Catálogo de Agent Toolkit', example: 'Habilidades, agentes y perfiles portables' },
    { level: 'Valores nativos del asistente', example: 'Comportamiento base de tu herramienta de IA' },
  ] as const;
}

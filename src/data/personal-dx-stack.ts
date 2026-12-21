import { z } from 'astro/zod';
import type { CanonicalStatus, Locale } from '../i18n/types.js';

/**
 * Canonical Personal DX & Agentic stack model — active systems only:
 * - HorneroOS (https://www.horneroos.com) + HorneroConfig (ulises-jeremias/dotfiles)
 *   own the Arch-based Wayland desktop and personal chezmoi overlay.
 * - Agent Toolkit (https://www.agent-toolkit.io) owns portable skills, agents, loops,
 *   and MCP plugins across assistants.
 * - Veasel Code (https://www.veasel.dev) owns local-first SQLite agent runtime,
 *   desktop/TUI surfaces, and execution state.
 */

export const stackRoleSchema = z.enum(['environment', 'platform', 'runtime']);
export type StackRole = z.infer<typeof stackRoleSchema>;

export const stackProjectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  path: z.string().startsWith('/').optional(),
  repo: z.string().min(1),
  websiteUrl: z.string().url().optional(),
  canonicalStatus: z.enum(['own-website', 'archived', 'absorbed']).default('own-website'),
  isArchived: z.boolean().default(false),
  role: stackRoleSchema,
  responsibility: z.string().min(1),
  owns: z.array(z.string()).min(1),
  doesNotOwn: z.array(z.string()).default([]),
  verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type StackProject = z.infer<typeof stackProjectSchema>;

export const stackProjectIdsSchema = z.enum(['dotfiles', 'agent-toolkit', 'veasel', 'hornero-os']);
export type StackProjectId = z.infer<typeof stackProjectIdsSchema>;

export interface CurrentStackNode {
  id: 'veasel' | 'agent-toolkit' | 'hornero';
  title: string;
  subtitle: string;
  path: string;
  websiteUrl?: string;
  repoUrl: string;
  canonicalStatus: CanonicalStatus;
  repoOnly?: boolean;
  responsibility: string;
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
      'Personal chezmoi overlay on top of HorneroOS — keeping personal overrides and machine configuration clean and isolated.',
    owns: ['Personal user-level configuration and chezmoi setup', 'Personal machine overrides'],
    doesNotOwn: ['Portable AI skills catalog', 'Veasel SQLite runtime state', 'HorneroOS system defaults & ISO'],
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
    id: 'veasel',
    title: 'Veasel Code',
    path: '/agentic',
    repo: 'veasel-labs/veasel',
    websiteUrl: 'https://www.veasel.dev',
    canonicalStatus: 'own-website',
    isArchived: false,
    role: 'runtime',
    responsibility:
      'Local-first AI agent orchestration runtime written in V with SQLite state, desktop ops board, and Obsidian TUI.',
    owns: ['Local-first SQLite workspace state', 'Agent orchestration, Focus Session & Ops Board', 'TUI execution'],
    doesNotOwn: ['Portable cross-IDE skills catalog', 'Linux desktop defaults'],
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
    id: 'hornero',
    title: 'HorneroOS & HorneroConfig',
    subtitle: 'Linux desktop & personal overlay',
    path: '/hornero-os',
    websiteUrl: 'https://www.horneroos.com',
    repoUrl: 'https://github.com/ulises-jeremias/dotfiles',
    canonicalStatus: 'own-website',
    responsibility:
      'HorneroOS ships the Wayland desktop OS; HorneroConfig (dotfiles) layers personal chezmoi configuration on top.',
  },
];

const currentStackEs: Record<CurrentStackNode['id'], { subtitle: string; responsibility: string }> = {
  veasel: {
    subtitle: 'Runtime local-first y superficie operativa',
    responsibility:
      'Gestiona el estado SQLite local-first, orquestación de agentes, tablero desktop y ejecución en TUI.',
  },
  'agent-toolkit': {
    subtitle: 'Catálogo portable de capacidades',
    responsibility:
      'Define habilidades SKILL.md, agentes, bucles y plantillas MCP portables para todos los asistentes de código.',
  },
  hornero: {
    subtitle: 'Escritorio Linux y overlay personal',
    responsibility:
      'HorneroOS provee el sistema Wayland; HorneroConfig (dotfiles) suma la configuración personal con chezmoi.',
  },
};

export function getLocalizedCurrentAgenticStack(locale: Locale = 'en'): CurrentStackNode[] {
  if (locale === 'en') return CURRENT_AGENTIC_STACK;
  return CURRENT_AGENTIC_STACK.map((node) => ({
    ...node,
    subtitle: currentStackEs[node.id].subtitle,
    responsibility: currentStackEs[node.id].responsibility,
  }));
}

export function getStackProject(id: StackProjectId, locale: Locale = 'en'): StackProject | undefined {
  return getLocalizedStackProjects(locale).find((project) => project.id === id);
}

export function getLocalizedStackProjects(locale: Locale = 'en'): StackProject[] {
  if (locale === 'en') return STACK_PROJECTS;
  const esResponsibilities: Partial<Record<StackProjectId, string>> = {
    dotfiles: 'Overlay personal con chezmoi sobre HorneroOS manteniendo preferencias aisladas.',
    'agent-toolkit': 'Capacidades agénticas portables (skills, agentes, bucles, MCP) desacopladas de Veasel Code.',
    veasel: 'Runtime local-first de orquestación de agentes en V con estado SQLite, escritorio y TUI.',
  };
  return STACK_PROJECTS.map((project) => ({
    ...project,
    responsibility: esResponsibilities[project.id as StackProjectId] ?? project.responsibility,
  }));
}

export function stackByNarrative(locale: Locale = 'en'): StackProject[] {
  const order: StackRole[] = ['environment', 'platform', 'runtime'];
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
    id: 'local-runtime',
    need: 'I want local-first AI agent orchestration with SQLite state and desktop/TUI surfaces',
    projectId: 'veasel',
    detail:
      'Use Veasel Code (veasel.dev) for focused sessions, ops boards, and self-hosted local-first agent workflows.',
  },
  {
    id: 'reproducible-machine',
    need: 'I want a reproducible Arch Wayland desktop and personal chezmoi overlay',
    projectId: 'dotfiles',
    detail:
      'Install HorneroOS v0.3.0 from horneroos.com and layer HorneroConfig (dotfiles) for personal user-level overrides.',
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
    'local-runtime': {
      need: 'Quiero orquestación local-first de agentes con estado SQLite e interfaz desktop/TUI',
      detail:
        'Usá Veasel Code (veasel.dev) para sesiones enfocadas, tableros operativos y flujos agénticos self-hosted.',
    },
    'reproducible-machine': {
      need: 'Quiero un escritorio Wayland reproducible sobre Arch y un overlay personal con chezmoi',
      detail:
        'Instalá HorneroOS v0.3.0 desde horneroos.com y sumá HorneroConfig (dotfiles) para tus ajustes personales.',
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
  hornero: OwnershipMark;
  toolkit: OwnershipMark;
  veasel: OwnershipMark;
  project: OwnershipMark;
}

export const OWNERSHIP_MATRIX: OwnershipRow[] = [
  { concept: 'Wayland desktop & chezmoi overlay', hornero: 'owns', toolkit: 'no', veasel: 'no', project: 'no' },
  { concept: 'Skill / agent definitions', hornero: 'no', toolkit: 'owns', veasel: 'uses', project: 'no' },
  { concept: 'Loop definitions', hornero: 'no', toolkit: 'owns', veasel: 'uses', project: 'no' },
  { concept: 'SQLite runtime & session state', hornero: 'no', toolkit: 'no', veasel: 'owns', project: 'no' },
  { concept: 'Local intent (AGENTS.md)', hornero: 'no', toolkit: 'respects', veasel: 'reads', project: 'owns' },
];

export const PRECEDENCE_CHAIN = [
  { level: 'Project intent', example: 'AGENTS.md, local specs, repository rules' },
  { level: 'Veasel Code runtime', example: 'Local-first SQLite sessions and ops state' },
  { level: 'Agent Toolkit defaults', example: 'Portable skills, agents, profiles' },
  { level: 'AI tool defaults', example: 'Native behavior of your assistant' },
] as const;

export function getLocalizedPrecedenceChain(locale: Locale = 'en') {
  if (locale === 'en') return PRECEDENCE_CHAIN;
  return [
    { level: 'Intención del proyecto', example: 'AGENTS.md, especificaciones locales y reglas del repo' },
    { level: 'Runtime de Veasel Code', example: 'Sesiones SQLite local-first y estado operativo' },
    { level: 'Catálogo de Agent Toolkit', example: 'Habilidades, agentes y perfiles portables' },
    { level: 'Valores nativos del asistente', example: 'Comportamiento base de tu herramienta de IA' },
  ] as const;
}

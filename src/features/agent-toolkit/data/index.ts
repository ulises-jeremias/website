import type { Locale } from '@/i18n/types.js';
import {
  countString,
  inventory,
  inventoryCounts,
  inventoryProvenance,
  inventoryStrip,
  inventoryVersionLabel,
  skillDomainDetail,
} from './inventory.js';
import type {
  BudgetItem,
  CapabilityNode,
  CommunityCrossLink,
  DistributionTarget,
  InstallSnippet,
  QueueVsSwarmItem,
  RuntimeSurface,
  SkillDomain,
  SwarmRecipe,
  SwarmStage,
  ToolkitOverviewSection,
  ToolkitStat,
  UiBackend,
} from '../types/index.js';

export {
  inventory,
  inventoryCounts,
  inventoryProvenance,
  inventoryStrip,
  inventoryVersionLabel,
  countString,
  skillDomainDetail,
} from './inventory.js';

/** Provenance — do not duplicate these literals elsewhere */
export const inventoryVerifiedAt = inventory.verifiedAt;
export const inventoryCommit = inventory.commit;
export const inventoryCommitFull = inventory.commitFull;
export const inventoryVersion = inventory.version;

const GH = 'https://github.com/ulises-jeremias/agent-toolkit';

export const toolkitStats: ToolkitStat[] = [
  {
    label: 'skills',
    value: countString('skills'),
    hint: `${inventoryCounts.skillDomains} domains · core ${inventory.skillDomains.find((d) => d.id === 'core')?.count ?? 0}`,
  },
  { label: 'agents', value: countString('agents'), hint: 'persona constraints' },
  { label: 'loops', value: countString('loops'), hint: 'L1 / L2 / L3' },
  { label: 'profiles', value: countString('profiles'), hint: 'native tool targets' },
  { label: 'MCP', value: countString('mcp'), hint: 'registry templates' },
];

export const skillDomains: SkillDomain[] = inventory.skillDomains;

export const capabilityNodes: CapabilityNode[] = [
  {
    id: 'skills',
    title: 'Skills',
    count: countString('skills'),
    summary: 'Reusable capability units — one SKILL.md directory each.',
    detail: skillDomainDetail(),
    href: `${GH}/tree/main/skills`,
    color: '#a05cff',
    examples: inventory.examples.skills,
  },
  {
    id: 'agents',
    title: 'Agents',
    count: countString('agents'),
    summary: 'Persona constraints that scope allow/deny actions and handoffs.',
    detail: inventory.agentIds.slice(0, 6).join(' · ') + ' · …',
    href: `${GH}/tree/main/agents`,
    color: '#ff84f1',
    examples: inventory.examples.agents,
  },
  {
    id: 'loops',
    title: 'Loops',
    count: countString('loops'),
    summary: 'Recurring workflows declared as loops/<name>/loop.yaml.',
    detail: 'L1 report-only · L2 controlled · L3 high-autonomy · resumable budgets',
    href: `${GH}/blob/main/docs/LOOPS.md`,
    color: '#ff9a4d',
    examples: inventory.examples.loops,
  },
  {
    id: 'packs',
    title: 'Packs',
    count: countString('packs'),
    summary: 'Client/project context bundles loaded into the runtime overlay.',
    detail: inventory.packs.join(' · '),
    href: `${GH}/tree/main/packs`,
    color: '#1cefff',
    examples: inventory.examples.packs,
  },
  {
    id: 'plugins',
    title: 'Plugins',
    count: countString('plugins'),
    summary: 'Native marketplace products compiled from the same catalog.',
    detail: inventory.plugins.map((p) => p.replace(/^agent-toolkit-/, '')).join(' · '),
    href: `${GH}/tree/main/plugins`,
    color: '#55b9ff',
    examples: inventory.examples.plugins,
  },
  {
    id: 'mcp',
    title: 'MCP',
    count: countString('mcp'),
    summary: 'Registry + installable templates for external tool servers.',
    detail: inventory.mcp.join(' · '),
    href: `${GH}/tree/main/mcp`,
    color: '#7358ff',
    examples: inventory.examples.mcp,
  },
];

export function getLocalizedCapabilityNodes(locale: Locale = 'en'): CapabilityNode[] {
  if (locale === 'en') return capabilityNodes;
  const esCopy: Record<string, { title?: string; summary: string; detail?: string }> = {
    skills: {
      summary: 'Unidades de capacidad reutilizables — un directorio SKILL.md cada una.',
    },
    agents: {
      title: 'Agentes',
      summary: 'Restricciones de persona que delimitan acciones permitidas/denegadas y handoffs.',
    },
    loops: {
      title: 'Bucles',
      summary: 'Flujos recurrentes declarados como loops/<nombre>/loop.yaml.',
      detail: 'L1 solo reporte · L2 controlado · L3 alta autonomía · presupuestos reanudables',
    },
    packs: {
      title: 'Packs',
      summary: 'Paquetes de contexto por cliente/proyecto cargados en el overlay de ejecución.',
    },
    plugins: {
      title: 'Plugins',
      summary: 'Productos nativos de marketplace compilados desde el mismo catálogo.',
    },
    mcp: {
      title: 'MCP',
      summary: 'Registro + plantillas instalables para servidores de herramientas externos.',
    },
  };
  return capabilityNodes.map((node) => ({
    ...node,
    title: esCopy[node.id]?.title ?? node.title,
    summary: esCopy[node.id]?.summary ?? node.summary,
    detail: esCopy[node.id]?.detail ?? node.detail,
  }));
}

const PROFILE_LABELS: Record<string, { label: string; path: string }> = {
  'claude-code': { label: 'Claude Code', path: '~/.claude/skills + marketplace plugins' },
  codex: { label: 'Codex CLI', path: 'compiled plugin skills (Agent Plugins 1.0)' },
  copilot: { label: 'GitHub Copilot', path: '.github/copilot-instructions.md' },
  cursor: { label: 'Cursor', path: 'marketplace plugins + .cursor/rules/*.mdc' },
  'gemini-cli': { label: 'Gemini CLI', path: 'GEMINI.md context + skills' },
  opencode: { label: 'OpenCode', path: 'profiles/opencode/agents + opencode.json' },
  windsurf: { label: 'Windsurf', path: '~/.codeium/windsurf rules + memories' },
  pi: { label: 'Pi Agent', path: '~/.pi/agent/skills' },
  'muse-code': { label: 'Muse Code', path: '~/.config/muse/skills' },
};

export const distributionTargets: DistributionTarget[] = inventory.profiles.map((id) => ({
  id,
  label: PROFILE_LABELS[id]?.label ?? id,
  path: PROFILE_LABELS[id]?.path ?? `profiles/${id}`,
}));

/** Catalog family counts for distribution map — derived, not retyped */
export const sourceCatalogLines = [
  { label: 'skills/', count: inventoryCounts.skills },
  { label: 'agents/', count: inventoryCounts.agents },
  { label: 'loops/', count: inventoryCounts.loops },
  { label: 'packs/', count: inventoryCounts.packs },
  { label: 'plugins/', count: inventoryCounts.plugins },
  { label: 'mcp/', count: inventoryCounts.mcp },
] as const;

export const toolkitOverview: ToolkitOverviewSection[] = [
  {
    id: 'principle',
    title: 'One source → many assistants',
    paragraphs: [
      'Agent Toolkit is the canonical capability catalog for the Personal DX graph.',
      'Write a skill, agent, or loop once; compile it into every supported tool target.',
    ],
  },
  {
    id: 'layers',
    title: 'Veasel Code · Agent Toolkit · HorneroOS',
    paragraphs: [
      'Agent Toolkit distributes portable capabilities across assistants, while Veasel Code owns local-first SQLite execution and ops boards.',
      'HorneroOS and HorneroConfig provide the Wayland desktop foundation independently — zero hard coupling between layers.',
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery, not demo',
    paragraphs: [
      'Capabilities ship for agentic runtimes: budgets, handoffs, inventories, and doctor checks.',
      'Install is one command; verification is inventory + doctor — not marketing counters.',
    ],
  },
];

export const queueVsSwarm: QueueVsSwarmItem[] = [
  {
    id: 'devcompanion',
    title: 'DevCompanion — durable KEEP queue',
    summary:
      'Background job queue for heavy work: review, PR, CI fix, investigate, refactor. Not a multi-agent runtime.',
    bullets: [
      'queue → outbox → run-once → status / done / log',
      'Templates: code-review, create-pr, fix-ci, investigate, refactor',
      'LLM policy gate before client jobs (llm-status)',
    ],
    command: 'agent-toolkit devcompanion queue <project> --template code-review',
  },
  {
    id: 'swarm',
    title: 'Swarm — multi-role orchestration',
    summary:
      'Recipe-driven role topology with isolated worktrees, SHA handoffs, budgets, and governance. Separate from the queue.',
    bullets: [
      'REQUEST → recipe → roles → worktrees → handoffs → state → governance → artifact',
      'pair / team / full recipes with promote without losing run ID',
      'Herdr and tmux are UI backends over the same run state',
    ],
    command: 'agent-toolkit swarm plan --recipe pair --ui tmux --runner skeleton "…" --json',
  },
];

export const swarmStages: SwarmStage[] = [
  {
    id: 'request',
    index: 1,
    title: 'Request',
    summary: 'A concrete task enters the swarm planner.',
    detail: 'swarm plan --recipe <pair|team|full>',
  },
  {
    id: 'recipe',
    index: 2,
    title: 'Recipe',
    summary: 'Topology is selected by risk; roles stay inactive until inputs are ready.',
    detail: 'pair · team · full — promote preserves run ID',
  },
  {
    id: 'roles',
    index: 3,
    title: 'Roles',
    summary: 'Each role maps to a persona, policy, and model profile.',
    detail: 'policies: read-only · writer · reviewer-writer · integrator',
  },
  {
    id: 'worktrees',
    index: 4,
    title: 'Worktrees',
    summary: 'Isolated git worktrees per active role — no shared dirty trees.',
    detail: 'one worktree per role · runner skeleton or live',
  },
  {
    id: 'handoffs',
    index: 5,
    title: 'Handoffs',
    summary: 'Code moves only via validated 40-char commit SHAs.',
    detail: 'never uncommitted code · receive_mode task|batch',
  },
  {
    id: 'state',
    index: 6,
    title: 'State',
    summary: 'run.yaml, state.json, trace.jsonl, budget.json, ownership, approvals.',
    detail: 'atomic writes · fail closed on unclear ownership',
  },
  {
    id: 'governance',
    index: 7,
    title: 'Governance',
    summary: 'Budgets, permissions, and human approval gates.',
    detail: 'push/release/base-merge denied by default',
  },
  {
    id: 'artifact',
    index: 8,
    title: 'Artifact',
    summary: 'Reviewable outputs: diffs, plans, reports, and logs.',
    detail: 'swarm status / logs / artifacts for the run',
  },
];

/**
 * Built-in recipes from agent-toolkit `modules/agent_toolkit_core/swarm_recipes.v`
 * (verified 2026-09-30 at the inventory commit).
 * pair = implementer → reviewer → integrator.
 */
export const swarmRecipes: SwarmRecipe[] = [
  {
    id: 'pair',
    label: 'pair',
    useWhen: 'Bugs, features, refactors — default risk.',
    roles: [
      { id: 'implementer', policy: 'writer', persona: 'implementer' },
      { id: 'reviewer', policy: 'reviewer-writer', persona: 'code-reviewer' },
      { id: 'integrator', policy: 'integrator', persona: 'architect' },
    ],
  },
  {
    id: 'team',
    label: 'team',
    useWhen: 'Medium features, schema or API changes — plan approval required.',
    roles: [
      { id: 'planner', policy: 'read-only', persona: 'planner' },
      { id: 'implementer', policy: 'writer', persona: 'implementer' },
      { id: 'reviewer', policy: 'reviewer-writer', persona: 'code-reviewer' },
      { id: 'architect', policy: 'integrator', persona: 'architect' },
    ],
  },
  {
    id: 'full',
    label: 'full',
    useWhen: 'Security-sensitive work, releases, migrations.',
    roles: [
      { id: 'planner', policy: 'read-only', persona: 'planner' },
      { id: 'implementer', policy: 'writer', persona: 'implementer' },
      { id: 'refactorer', policy: 'writer', persona: 'refactor-cleaner' },
      { id: 'architect', policy: 'integrator', persona: 'architect' },
      { id: 'hardener', policy: 'reviewer-writer', persona: 'security-reviewer' },
      { id: 'qa', policy: 'reviewer-writer', persona: 'e2e-runner' },
    ],
  },
];

export const sharedRunStateFiles = [
  'run.yaml',
  'state.json',
  'trace.jsonl',
  'budget.json',
  'ownership.json',
  'approvals.json',
  'artifacts/',
  'handoffs/',
] as const;

export const uiBackends: UiBackend[] = [
  {
    id: 'herdr',
    title: 'Herdr',
    summary: 'Preferred orchestration UI over the same run state, approvals, and artifacts.',
    commands: [
      'agent-toolkit swarm start --recipe pair --ui herdr --runner opencode "…"',
      'agent-toolkit swarm attach RUN_ID',
      'herdr workspace open swarm-RUN_ID',
    ],
  },
  {
    id: 'tmux',
    title: 'tmux',
    summary: 'Terminal panes on an isolated socket — parity view, not a fork of the product.',
    commands: [
      'agent-toolkit swarm start --recipe pair --ui tmux --runner opencode "Fix bug"',
      'tmux -L agent-toolkit-swarm-RUN_ID attach -t swarm-RUN_ID',
      'agent-toolkit swarm plan --recipe pair --ui tmux --runner skeleton "Demo" --json',
    ],
  },
];

export const installSnippets: InstallSnippet[] = [
  {
    id: 'release',
    label: 'GitHub Release',
    command:
      '# Native V binary + SHA256SUMS — https://github.com/ulises-jeremias/agent-toolkit/releases/latest\nagent-toolkit install && agent-toolkit doctor',
    note: 'Primary channel: the product CLI is a native V binary with SHA256SUMS and a CycloneDX SBOM (v1.30.1+).',
  },
  {
    id: 'brew',
    label: 'Homebrew',
    command: 'brew tap ulises-jeremias/homebrew-tap && brew install agent-toolkit\nagent-toolkit install',
    note: 'macOS and Linuxbrew.',
  },
  {
    id: 'aur',
    label: 'AUR (Arch)',
    command: 'yay -S agent-toolkit-bin && agent-toolkit install',
    note: 'Native V binary package; not the Python AUR package.',
  },
  {
    id: 'uvx',
    label: 'uv / PyPI launcher',
    command: "uv tool install 'agent-toolkit-cli>=1.30.1'\nagent-toolkit install",
    note: 'Thin launcher that execs the bundled V binary (ADR-021) — not the implementation.',
  },
  {
    id: 'npm',
    label: 'npm',
    command: 'npm i -g agent-toolkit-cli\nagent-toolkit install',
    note: 'Installs platform packages via optionalDependencies.',
  },
  {
    id: 'skills',
    label: 'Agent Skills',
    command: 'npx skills add ulises-jeremias/agent-toolkit -g',
    note: 'Skills only, through the open Agent Skills installer — no toolkit binary required.',
  },
  {
    id: 'marketplace',
    label: 'Plugin marketplaces',
    command: '/plugin marketplace add ulises-jeremias/agent-toolkit\n/plugin install agent-toolkit-core@agent-toolkit',
    note: 'Claude Code marketplace; Cursor ships the same plugins natively.',
  },
];

/**
 * Ways to run the toolkit (verified 2026-10-04 against upstream README,
 * CHANGELOG, docs/desktop, and docs/SERVE_API.md at 524918d5). Unreleased
 * work on `main` is labelled in progress — never presented as shipped.
 */
const runtimeSurfaces: RuntimeSurface[] = [
  {
    id: 'cli',
    title: 'CLI',
    status: 'shipped',
    statusNote: `Released · ${inventoryVersionLabel}`,
    summary:
      'A native V binary that installs the catalog into each detected assistant and runs loops, swarms, workspace, and memory commands.',
    command: 'agent-toolkit install && agent-toolkit doctor',
    docsHref: `${GH}/blob/main/docs/INSTALLATION.md`,
  },
  {
    id: 'serve',
    title: 'Local API',
    status: 'shipped',
    statusNote: 'Released · job events and typed provider routes are on main, not yet released',
    summary:
      'agent-toolkit serve exposes the same capabilities over a localhost HTTP API with an OpenAPI 3.1 contract, for editors and dashboards.',
    command: 'agent-toolkit serve',
    docsHref: `${GH}/blob/main/docs/SERVE_API.md`,
  },
  {
    id: 'desktop',
    title: 'Desktop',
    status: 'shipped',
    statusNote: 'Flagship Electron app released for Linux, macOS, and Windows',
    summary:
      'The app bundles its V backend and brings the capability Library, Operations, People, workspaces, a real terminal, and guided onboarding into one desktop surface.',
    installHref: `${GH}/releases/latest`,
    docsHref: `${GH}/tree/main/docs/desktop`,
  },
];

export function getLocalizedRuntimeSurfaces(locale: Locale = 'en'): RuntimeSurface[] {
  if (locale === 'en') return runtimeSurfaces;
  const esSurfaces: Record<string, { title?: string; statusNote: string; summary: string }> = {
    cli: {
      statusNote: `Publicado · ${inventoryVersionLabel}`,
      summary:
        'Un binario nativo en V que instala el catálogo en cada asistente detectado y ejecuta bucles, swarms, workspaces y comandos de memoria.',
    },
    serve: {
      title: 'API Local',
      statusNote: 'Publicado · eventos de ejecución y rutas tipadas de proveedores están en main, aún sin publicar',
      summary:
        'agent-toolkit serve expone las mismas capacidades por una API HTTP local con contrato OpenAPI 3.1 para editores y tableros.',
    },
    desktop: {
      title: 'Escritorio',
      statusNote: 'Aplicación insignia en Electron publicada para Linux, macOS y Windows',
      summary:
        'La aplicación empaqueta su backend en V y reúne en una sola interfaz de escritorio la biblioteca de capacidades, Operaciones, Personas, workspaces, una terminal real y onboarding guiado.',
    },
  };
  return runtimeSurfaces.map((surface) => ({
    ...surface,
    title: esSurfaces[surface.id]?.title ?? surface.title,
    statusNote: esSurfaces[surface.id]?.statusNote ?? surface.statusNote,
    summary: esSurfaces[surface.id]?.summary ?? surface.summary,
  }));
}

export const budgetItems: BudgetItem[] = [
  { label: 'tokens', value: 'max_total_tokens / max_role_tokens', description: 'cap per run' },
  { label: 'cost', value: 'max_cost_usd', description: 'spend gate' },
  { label: 'time', value: 'max_wall_seconds', description: 'wall-clock limit' },
  { label: 'concurrency', value: 'max_concurrency 2', description: 'parallel roles' },
  { label: 'round-trips', value: 'max_role_round_trips 2', description: 'pair default' },
  { label: 'artifacts', value: 'artifact_size + handoffs', description: 'size gates' },
];

export const communityCrossLink: CommunityCrossLink = {
  href: '/community',
  title: 'Community — Digital Nest workshop',
  summary:
    'One station in the Digital Nest workshop — Discord + GitHub across Veasel, Agent Toolkit, HorneroOS, Create Awesome, and V.',
  cta: 'Open the workshop',
};

/** Canonical docs deep-links (manual lives in the repo, not on this page). */
export const toolkitDocs = {
  repo: GH,
  swarm: `${GH}/blob/main/docs/SWARMS.md`,
  loops: `${GH}/blob/main/docs/LOOPS.md`,
  install: `${GH}/blob/main/docs/INSTALLATION.md`,
  skills: `${GH}/tree/main/skills`,
  agents: `${GH}/tree/main/agents`,
} as const;

/**
 * Visual archetypes for swarm role stations and agent explorer.
 * Maps recipe role ids / persona ids onto original synthwave operator props — not real people.
 */
const personaVisuals: Record<
  string,
  {
    label: string;
    prop: string;
    glyph: 'plan' | 'code' | 'review' | 'merge' | 'shield' | 'test' | 'refactor' | 'agent';
  }
> = {
  planner: { label: 'Planner', prop: 'holographic blueprint', glyph: 'plan' },
  implementer: { label: 'Implementer', prop: 'active terminal', glyph: 'code' },
  reviewer: { label: 'Reviewer', prop: 'diff magnifier', glyph: 'review' },
  integrator: { label: 'Integrator', prop: 'merge junction', glyph: 'merge' },
  architect: { label: 'Architect', prop: 'system topology', glyph: 'merge' },
  hardener: { label: 'Hardener', prop: 'security shield', glyph: 'shield' },
  qa: { label: 'QA', prop: 'test console', glyph: 'test' },
  refactorer: { label: 'Refactorer', prop: 'cleanup tools', glyph: 'refactor' },
  'tdd-guide': { label: 'TDD Guide', prop: 'active terminal', glyph: 'code' },
  'code-reviewer': { label: 'Code Reviewer', prop: 'diff magnifier', glyph: 'review' },
  'security-reviewer': { label: 'Security Reviewer', prop: 'security shield', glyph: 'shield' },
  'e2e-runner': { label: 'E2E Runner', prop: 'test console', glyph: 'test' },
  'refactor-cleaner': { label: 'Refactor Cleaner', prop: 'cleanup tools', glyph: 'refactor' },
  'build-error-resolver': { label: 'Build Resolver', prop: 'error beacon', glyph: 'code' },
  assistant: { label: 'Assistant', prop: 'ops headset', glyph: 'agent' },
};

const personaVisualsEs: Record<string, { label: string; prop: string }> = {
  planner: { label: 'Planificador', prop: 'plano holográfico' },
  implementer: { label: 'Implementador', prop: 'terminal activa' },
  reviewer: { label: 'Revisor', prop: 'lupa de diffs' },
  integrator: { label: 'Integrador', prop: 'nodo de fusión' },
  architect: { label: 'Arquitecto', prop: 'topología del sistema' },
  hardener: { label: 'Endurecedor', prop: 'escudo de seguridad' },
  qa: { label: 'QA', prop: 'consola de pruebas' },
  refactorer: { label: 'Refactorizador', prop: 'herramientas de limpieza' },
  'tdd-guide': { label: 'Guía TDD', prop: 'terminal activa' },
  'code-reviewer': { label: 'Revisor de Código', prop: 'lupa de diffs' },
  'security-reviewer': { label: 'Revisor de Seguridad', prop: 'escudo de seguridad' },
  'e2e-runner': { label: 'Ejecutor E2E', prop: 'consola de pruebas' },
  'refactor-cleaner': { label: 'Limpieza de Código', prop: 'herramientas de limpieza' },
  'build-error-resolver': { label: 'Resolutor de Build', prop: 'baliza de errores' },
  assistant: { label: 'Asistente', prop: 'auricular operativo' },
};

export function getLocalizedPersonaVisuals(locale: Locale = 'en') {
  if (locale === 'en') return personaVisuals;
  return Object.fromEntries(
    Object.entries(personaVisuals).map(([id, visual]) => [
      id,
      {
        ...visual,
        label: personaVisualsEs[id]?.label ?? visual.label,
        prop: personaVisualsEs[id]?.prop ?? visual.prop,
      },
    ]),
  );
}

export const toolkitMeta = {
  title: 'Agent Toolkit — Portable Agent Capabilities Case Study',
  description: `Portable skills, agents, loops, and MCP templates (${inventoryStrip()}) compiled once and installed across coding assistants — paired with Veasel Code.`,
  websiteUrl: 'https://www.agent-toolkit.io',
  veaselUrl: 'https://www.veasel.dev',
  repoUrl: GH,
  accent: '#38bdf8',
  accentStrong: '#f59e0b',
  violet: '#a05cff',
  cyan: '#38bdf8',
  orange: '#f59e0b',
  slate: '#8f88b4',
  version: inventoryVersionLabel,
  provenance: inventoryProvenance,
};

export const toolkitAssets = {
  ogPortable: {
    src: '/media/projects/agent-toolkit/og-portable.webp',
    width: 1200,
    height: 630,
    credit: 'agent-toolkit.io · og-portable.png · MIT',
  },
} as const;

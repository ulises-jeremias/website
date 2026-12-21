import type {
  CommunityMeta,
  CommunityProject,
  ContributionOpportunity,
  IncubatingProject,
  InterestFilter,
  ModerationItem,
  SupportChannel,
  WorkshopSection,
} from '../types/index.js';
import {
  communityProjectSchema,
  contributionOpportunitySchema,
  incubatingProjectSchema,
  interestFilterSchema,
} from '../types/index.js';

export const communityMeta: CommunityMeta = {
  discordInviteUrl: 'https://discord.gg/bR5VyATgka',
  discordBlurple: '#5865F2',
  discordBlurpleHover: '#4752C4',
  exampleCodeOfConductUrl: 'https://github.com/Create-Node-App/.github/blob/main/CODE_OF_CONDUCT.md',
  communityDistinctNote:
    'This Discord is a personal open-source workshop — not a NaNLABS or employer channel. Participation is voluntary.',
  metricsPolicy:
    'No member counts or vanity metrics without an authoritative, refreshable source. Counts are omitted by design.',
};

/**
 * Verified GitHub search spanning community-enabled repos + Create Awesome orgs.
 * EDITORIAL: keep in sync with communityProjects[].repo / org fields.
 */
export const COMMUNITY_ISSUE_SEARCH_BASE =
  'org:veasel-labs OR repo:ulises-jeremias/dotfiles OR org:HorneroOS OR repo:ulises-jeremias/agentic-workstation OR repo:ulises-jeremias/agentic-harness OR repo:ulises-jeremias/agent-toolkit OR org:Create-Node-App OR org:Create-Python-App OR org:Create-Vlang-App OR org:Create-Rust-App OR org:vlang-science OR org:vulpi-apps';

export function communityIssueSearch(extraQuery: string): string {
  const q = `${COMMUNITY_ISSUE_SEARCH_BASE} ${extraQuery} is:open type:issue`;
  return `https://github.com/search?q=${encodeURIComponent(q)}&type=issues`;
}

export const workshopSections: WorkshopSection[] = [
  {
    id: 'one-discord-many-projects',
    title: 'One Discord. Many projects.',
    paragraphs: [
      "Digital Nest Community is the shared workshop behind Ulises' open-source work — agentic tooling, HorneroConfig and Hornero OS, Create Awesome, V ecosystem contributions, and whatever ships next. Join for a rice, a skill, a template, a tensor bug, or just to follow experiments.",
      'The Discord server began around Create Awesome and still carries that name. Today it is one workshop for every project on this site, not a support desk for a single tool.',
    ],
  },
  {
    id: 'cross-pollination',
    title: 'Cross-pollination is the point',
    paragraphs: [
      'Someone can arrive for Create Awesome Python and later ship a docs fix in Agent Toolkit, or help with HorneroConfig Smart Colors. Ecosystems overlap on purpose — Linux, CLIs, agents, and scientific tooling share the same bench.',
      'You do not need a contribution plan to join. Ask questions, review drafts, learn, or pick an issue when something clicks.',
    ],
  },
  {
    id: 'how-we-work',
    title: 'Discord for talk. GitHub for the trail.',
    paragraphs: [
      'Use Discord for quick questions and coordination. Prefer GitHub issues, PRs, and docs for durable decisions so the next person can follow the evidence.',
      'Opportunities range from documentation and tests to CLI work, templates, architecture, and research spikes. Some are excellent first PRs; others are deep. New contribution opportunities are shared regularly across the ecosystem — no invented weekly schedule.',
      'Contribute with AI, without AI, or with a deliberate mix. The workshop is also a place to keep practicing real engineering judgment.',
    ],
  },
];

const _projects: CommunityProject[] = [
  {
    id: 'horneroconfig',
    name: 'HorneroConfig',
    summary: 'Declarative Linux desktop overlay — chezmoi, Hyprland, Wayland, Quickshell, Smart Colors.',
    ecosystem: 'personal-dx',
    alsoIn: [],
    repo: 'ulises-jeremias/dotfiles',
    worldPath: '/dotfiles',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['rices/themes', 'Smart Colors', 'shell tooling', 'docs'],
    interests: ['linux-desktop', 'documentation', 'beginner'],
    beginnerFriendly: true,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'hornero-os',
    name: 'HorneroOS',
    summary:
      'HorneroOS v0.3.0 — Arch-based Wayland Linux OS with Desktop, Studio & Gaming variants, Calamares installer, and live ISOs.',
    ecosystem: 'personal-dx',
    alsoIn: [],
    repo: 'HorneroOS/hornero',
    website: 'https://www.horneroos.com',
    worldPath: '/hornero-os',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['Quickshell/QML shell', 'desktop variants', 'Calamares installer', 'hardware reports'],
    interests: ['linux-desktop', 'design', 'documentation', 'testing'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'veasel-code',
    name: 'Veasel Code',
    summary: 'Flagship agentic coding harness — portable context, multi-agent workflows, and developer control.',
    ecosystem: 'agentic',
    alsoIn: [],
    org: 'veasel-labs',
    repo: 'veasel-labs/veasel',
    website: 'https://veasel.dev',
    worldPath: '/agentic',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['agent harness', 'CLI/UX', 'workflows', 'docs'],
    interests: ['ai-agents', 'documentation', 'testing'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'agentic-workstation',
    name: 'Agentic Workstation',
    summary: 'Archived / absorbed setup layer — OS and WM setup now live in HorneroOS & HorneroConfig.',
    ecosystem: 'personal-dx',
    alsoIn: [],
    repo: 'ulises-jeremias/agentic-workstation',
    worldPath: '/agentic-workstation',
    state: 'maintained',
    communityEnabled: true,
    contributionAreas: ['migration notes', 'profiles', 'docs'],
    interests: ['linux-desktop', 'ai-agents', 'devops-infra', 'documentation'],
    beginnerFriendly: true,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'agentic-harness',
    name: 'Agentic Harness',
    summary: 'Minimal .veasel/ per-repo starter evolving alongside Veasel Code SQLite workspace state (veasel.dev).',
    ecosystem: 'agentic',
    alsoIn: ['personal-dx'],
    repo: 'ulises-jeremias/agentic-harness',
    website: 'https://veasel.dev',
    worldPath: '/agentic-harness',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['.veasel/ starter', 'workspace context', 'docs', 'loops'],
    interests: ['ai-agents', 'documentation', 'testing'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'agent-toolkit',
    name: 'Agent Toolkit',
    summary: 'Composable capabilities — skills, agents, loops, MCP, swarm recipes, Herdr/tmux surfaces.',
    ecosystem: 'agentic',
    alsoIn: [],
    repo: 'ulises-jeremias/agent-toolkit',
    website: 'https://agent-toolkit.io',
    worldPath: '/agent-toolkit',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['skills', 'agents', 'loops', 'MCP', 'docs', 'plugins'],
    interests: ['ai-agents', 'documentation', 'testing', 'beginner'],
    beginnerFriendly: true,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'create-awesome-node',
    name: 'Create Awesome — Node',
    summary: 'Composable Node scaffolds — templates + extensions you own.',
    ecosystem: 'create-awesome',
    alsoIn: [],
    org: 'Create-Node-App',
    repo: 'Create-Node-App/create-node-app',
    website: 'https://create-awesome-node-app.vercel.app',
    worldPath: '/create-awesome#node',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['CLI', 'templates', 'extensions', 'docs', 'CI'],
    interests: ['node', 'documentation', 'testing', 'beginner'],
    beginnerFriendly: true,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'create-awesome-python',
    name: 'Create Awesome — Python',
    summary: 'Composable Python scaffolds with uv — FastAPI, Django, CLI, workers.',
    ecosystem: 'create-awesome',
    alsoIn: [],
    org: 'Create-Python-App',
    repo: 'Create-Python-App/create-python-app',
    website: 'https://create-awesome-python-app.vercel.app',
    worldPath: '/create-awesome#python',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['CLI', 'templates', 'addons', 'docs', 'CI'],
    interests: ['python', 'documentation', 'testing', 'beginner'],
    beginnerFriendly: true,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'create-awesome-v',
    name: 'Create Awesome — V',
    summary: 'Native V scaffolds — web, CLI, systems, plus VSL/VTL/RxV starters.',
    ecosystem: 'create-awesome',
    alsoIn: ['v-ecosystem'],
    org: 'Create-Vlang-App',
    repo: 'Create-Vlang-App/create-vlang-app',
    website: 'https://create-awesome-vlang-app.vercel.app',
    worldPath: '/create-awesome#v',
    state: 'experimental',
    communityEnabled: true,
    contributionAreas: ['CLI', 'templates', 'addons', 'docs'],
    interests: ['v', 'documentation', 'testing'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'create-awesome-rust',
    name: 'Create Awesome — Rust',
    summary: 'Native Rust scaffolds — Axum, Tonic, CLI, Leptos starters.',
    ecosystem: 'create-awesome',
    alsoIn: [],
    org: 'Create-Rust-App',
    repo: 'Create-Rust-App/create-rust-app',
    website: 'https://crates.io/crates/create-awesome-rust-app',
    worldPath: '/create-awesome#rust',
    state: 'experimental',
    communityEnabled: true,
    contributionAreas: ['CLI', 'templates', 'extensions', 'docs'],
    interests: ['rust', 'documentation', 'testing'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'vsl',
    name: 'VSL & Vlang Science',
    summary: 'V Scientific Library and 14-repo ecosystem (VTL, Studio, VDL, VQL, VPQC) for numerics and science in V.',
    ecosystem: 'v-ecosystem',
    alsoIn: [],
    org: 'vlang-science',
    repo: 'vlang-science/vsl',
    website: 'https://vlang-science.github.io',
    worldPath: '/v#vsl',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['numerics', 'docs', 'tests', 'backends'],
    interests: ['v', 'testing', 'documentation'],
    beginnerFriendly: false,
    role: 'Maintainer',
    source: 'github',
  },
  {
    id: 'vtl',
    name: 'VTL',
    summary: 'V Tensor Library — tensors, autograd, and scientific array ops inside Vlang Science.',
    ecosystem: 'v-ecosystem',
    alsoIn: [],
    org: 'vlang-science',
    repo: 'vlang-science/vtl',
    website: 'https://vlang-science.github.io/vtl',
    worldPath: '/v#vtl',
    state: 'experimental',
    communityEnabled: true,
    contributionAreas: ['tensors', 'autograd', 'docs', 'tests'],
    interests: ['v', 'testing', 'documentation'],
    beginnerFriendly: false,
    role: 'Maintainer',
    source: 'github',
  },
  {
    id: 'vulpi',
    name: 'Vulpi',
    summary: 'Desktop and cross-platform UI application framework in V.',
    ecosystem: 'v-ecosystem',
    alsoIn: [],
    org: 'vulpi-apps',
    repo: 'vulpi-apps/vulpi',
    website: 'https://vulpi-apps.github.io',
    worldPath: '/v',
    state: 'active',
    communityEnabled: true,
    contributionAreas: ['UI primitives', 'docs', 'examples'],
    interests: ['v', 'design', 'documentation'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'gura',
    name: 'Gura',
    summary: 'Human-readable configuration format & parser specification.',
    ecosystem: 'lab',
    alsoIn: [],
    org: 'gura-conf',
    repo: 'gura-conf/gura',
    website: 'https://gura.netlify.app',
    worldPath: '/projects',
    state: 'maintained',
    communityEnabled: true,
    contributionAreas: ['parsers', 'spec', 'docs'],
    interests: ['rust', 'python', 'documentation'],
    beginnerFriendly: true,
    role: 'Maintainer',
    source: 'github',
  },
  {
    id: 'rxv',
    name: 'RxV',
    summary: 'ReactiveX for V — observables and channel pipelines.',
    ecosystem: 'v-ecosystem',
    alsoIn: [],
    repo: 'ulises-jeremias/rxv',
    worldPath: '/v#rxv',
    state: 'experimental',
    communityEnabled: true,
    contributionAreas: ['operators', 'docs', 'tests'],
    interests: ['v', 'testing', 'documentation'],
    beginnerFriendly: false,
    role: 'Creator',
    source: 'github',
  },
  {
    id: 'setup-v',
    name: 'setup-v',
    summary: 'GitHub Action to install and cache V across OSes.',
    ecosystem: 'v-ecosystem',
    alsoIn: [],
    repo: 'vlang/setup-v',
    worldPath: '/v#setup-v',
    state: 'maintained',
    communityEnabled: true,
    contributionAreas: ['CI action', 'docs', 'caching'],
    interests: ['v', 'devops-infra', 'documentation'],
    beginnerFriendly: true,
    role: 'Maintainer',
    source: 'github',
  },
];

export const communityProjects: CommunityProject[] = _projects.map((p) => communityProjectSchema.parse(p));

export const incubatingProjects: IncubatingProject[] = [
  incubatingProjectSchema.parse({
    id: 'skypiea-home',
    workingTitle: 'Skypiea-Home',
    summary: 'HomeLab tooling and automation — incubating with a partner. Public details stay high-level on purpose.',
    themes: ['HomeLab', 'Proxmox', 'Home Assistant', 'infrastructure automation'],
    public: true,
    ecosystem: 'lab',
  }),
  incubatingProjectSchema.parse({
    id: 'agent-workspace-experiment',
    workingTitle: 'New agent workspace',
    summary: 'Unnamed experiment exploring desktop / AI-agent tooling. No public name or repo yet.',
    themes: ['agent interfaces', 'developer tooling', 'desktop'],
    public: true,
    ecosystem: 'agentic',
  }),
];

export const interestFilters: InterestFilter[] = [
  interestFilterSchema.parse({ id: 'beginner', label: 'Easy first PR', hint: 'Docs, labels, small fixes' }),
  interestFilterSchema.parse({ id: 'linux-desktop', label: 'Linux / DevEx', hint: 'HorneroConfig & workstation' }),
  interestFilterSchema.parse({ id: 'ai-agents', label: 'AI / agents', hint: 'Toolkit, harness, workflows' }),
  interestFilterSchema.parse({ id: 'node', label: 'Node', hint: 'Create Awesome Node' }),
  interestFilterSchema.parse({ id: 'python', label: 'Python', hint: 'Create Awesome Python' }),
  interestFilterSchema.parse({ id: 'v', label: 'V / scientific', hint: 'VSL, VTL, RxV, CVA' }),
  interestFilterSchema.parse({ id: 'rust', label: 'Rust', hint: 'Create Awesome Rust' }),
  interestFilterSchema.parse({
    id: 'devops-infra',
    label: 'DevOps / infra',
    hint: 'CI, provisioning, HomeLab themes',
  }),
  interestFilterSchema.parse({ id: 'documentation', label: 'Docs', hint: 'Guides, ADRs, clarity' }),
  interestFilterSchema.parse({ id: 'design', label: 'Design', hint: 'Visual & UX contributions' }),
  interestFilterSchema.parse({ id: 'testing', label: 'Testing', hint: 'Coverage, CI, repros' }),
];

export const contributionOpportunities: ContributionOpportunity[] = [
  contributionOpportunitySchema.parse({
    id: 'good-first-issue',
    title: 'Good first issues',
    description: 'Labeled starter work across Personal DX, agentic tooling, and Create Awesome.',
    interests: ['beginner', 'documentation'],
    labels: ['good first issue'],
    href: communityIssueSearch('label:"good first issue"'),
  }),
  contributionOpportunitySchema.parse({
    id: 'documentation',
    title: 'Documentation',
    description: 'Clarify guides, READMEs, and contribution docs across the ecosystem.',
    interests: ['documentation', 'beginner'],
    labels: ['documentation'],
    href: communityIssueSearch('label:documentation'),
  }),
  contributionOpportunitySchema.parse({
    id: 'agent-toolkit',
    title: 'Agent Toolkit',
    description: 'Skills, agents, loops, MCP templates, and swarm docs.',
    interests: ['ai-agents', 'testing'],
    labels: [],
    href: 'https://github.com/ulises-jeremias/agent-toolkit/issues',
  }),
  contributionOpportunitySchema.parse({
    id: 'personal-dx',
    title: 'Linux desktop & workstation',
    description: 'HorneroConfig, Hornero OS, workstation provisioning, and harness workspace issues.',
    interests: ['linux-desktop', 'devops-infra'],
    labels: [],
    href: communityIssueSearch(
      '(repo:ulises-jeremias/dotfiles OR org:HorneroOS OR repo:ulises-jeremias/agentic-workstation OR repo:ulises-jeremias/agentic-harness)',
    ),
  }),
  contributionOpportunitySchema.parse({
    id: 'create-awesome',
    title: 'Create Awesome family',
    description: 'CLIs, templates, addons/extensions across Node, Python, V, and Rust.',
    interests: ['node', 'python', 'v', 'rust'],
    labels: ['templates', 'addons'],
    href: communityIssueSearch(
      '(org:Create-Node-App OR org:Create-Python-App OR org:Create-Vlang-App OR org:Create-Rust-App)',
    ),
  }),
  contributionOpportunitySchema.parse({
    id: 'v-ecosystem',
    title: 'V ecosystem',
    description: 'Scientific, tensor, reactive, and CI work where Ulises maintains or creates.',
    interests: ['v', 'testing'],
    labels: [],
    href: communityIssueSearch(
      '(org:vlang-science OR org:vulpi-apps OR repo:ulises-jeremias/rxv OR repo:vlang/setup-v)',
    ),
  }),
];

export const supportChannels: SupportChannel[] = [
  {
    label: 'Join Discord',
    href: communityMeta.discordInviteUrl,
    description: 'Live questions and coordination across Digital Nest projects.',
    external: true,
  },
  {
    label: 'Browse ecosystem issues',
    href: communityIssueSearch(''),
    description: 'GitHub remains the durable trail for issues, PRs, and decisions.',
    external: true,
  },
  {
    label: 'Open Source evidence',
    href: '/open-source',
    description: 'Contribution evidence and project surface on this site.',
    external: false,
  },
  {
    label: 'Projects ledger',
    href: '/projects',
    description: 'Curated project catalog — distinct from this workshop page.',
    external: false,
  },
  {
    label: 'Create Node App Code of Conduct',
    href: communityMeta.exampleCodeOfConductUrl,
    description: 'Example project-org CoC — not automatically universal for every Digital Nest space.',
    external: true,
  },
];

export const moderationItems: ModerationItem[] = [
  {
    title: 'Scope',
    description:
      'This is a personal open-source workshop, not an employer community. Be respectful; follow GitHub and Discord platform rules plus any Code of Conduct published by the specific project you contribute to.',
  },
  {
    title: 'Privacy',
    description:
      'Discord handles and GitHub profiles are public by participation. This site does not add private analytics or fabricated member counts. Discord and GitHub retain data under their own policies.',
  },
  {
    title: 'Codes of Conduct',
    description:
      'There is not yet a single Digital Nest–wide Code of Conduct. Create Node App publishes one for that organization; other projects may differ. A shared community CoC is a recommended future improvement — not something we invent here.',
  },
  {
    title: 'Discord is optional',
    description:
      'You can follow and contribute entirely through GitHub. Discord is for conversation; it is not a gate.',
  },
];

export const ecosystemLabels: Record<CommunityProject['ecosystem'], string> = {
  'personal-dx': 'Linux desktop & workstation',
  agentic: 'Agentic tooling',
  'create-awesome': 'Create Awesome',
  'v-ecosystem': 'V ecosystem',
  lab: 'Lab / experiments',
};

export const activeWorkshopProjects = communityProjects.filter((p) => p.communityEnabled);

export function projectsForInterest(interest: CommunityProject['interests'][number]): CommunityProject[] {
  return activeWorkshopProjects.filter((p) => p.interests.includes(interest));
}

export function validateCommunityRegistry(
  projects: CommunityProject[] = communityProjects,
  incubating: IncubatingProject[] = incubatingProjects,
): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const p of projects) {
    const parsed = communityProjectSchema.safeParse(p);
    if (!parsed.success) errors.push(`[${p.id}] ${parsed.error.message}`);
    if (ids.has(p.id)) errors.push(`Duplicate project id: ${p.id}`);
    ids.add(p.id);
    if (!p.communityEnabled) errors.push(`[${p.id}] communityEnabled must be true in registry export`);
  }
  for (const i of incubating) {
    const parsed = incubatingProjectSchema.safeParse(i);
    if (!parsed.success) errors.push(`[incubating:${i.id}] ${parsed.error.message}`);
    if (ids.has(i.id)) errors.push(`Incubating id collides with project: ${i.id}`);
  }
  return errors;
}

const projectSummaryEs: Record<string, string> = {
  horneroconfig: 'Overlay declarativo de escritorio Linux — chezmoi, Hyprland, Wayland, Quickshell y Smart Colors.',
  'hornero-os':
    'HorneroOS v0.3.0 — SO Linux Wayland basado en Arch con variantes Desktop, Studio y Gaming, instalador Calamares e ISOs en vivo.',
  'veasel-code':
    'Harness agéntico principal de programación — contexto portátil, flujos multi-agente y control del desarrollador.',
  'agentic-workstation':
    'Capa de provisión archivada / absorbida — el sistema y gestor viven hoy en HorneroOS y HorneroConfig.',
  'agentic-harness':
    'Starter mínimo .veasel/ por repositorio que evoluciona junto al estado SQLite local-first de Veasel Code (veasel.dev).',
  'agent-toolkit': 'Capacidades componibles — skills, agentes, loops, MCP, recetas de swarm y superficies Herdr/tmux.',
  'create-awesome-node': 'Scaffolds componibles para Node — plantillas y extensiones bajo tu control.',
  'create-awesome-python': 'Scaffolds componibles para Python con uv — FastAPI, Django, CLI y workers.',
  'create-awesome-v': 'Scaffolds nativos en V — web, CLI, sistemas y starters VSL/VTL/RxV.',
  'create-awesome-rust': 'Scaffolds nativos en Rust — Axum, Tonic, CLI y Leptos.',
  vsl: 'V Scientific Library y ecosistema de 14 repositorios (VTL, Studio, VDL, VQL, VPQC) en V.',
  vtl: 'V Tensor Library — tensores, autograd y arreglos científicos dentro de Vlang Science.',
  vulpi: 'Framework multiplataforma de interfaces y apps de escritorio en V.',
  rxv: 'ReactiveX para V — observables y pipelines sobre canales.',
  'setup-v': 'GitHub Action para instalar y cachear V entre sistemas operativos.',
  gura: 'Formato de configuración legible para humanos y especificación de parsers.',
};

export function getLocalizedCommunityData(locale: 'en' | 'es') {
  if (locale === 'en') {
    return {
      meta: communityMeta,
      ecosystemLabels,
      projects: activeWorkshopProjects,
      incubating: incubatingProjects,
      interestFilters,
      contributionOpportunities,
      supportChannels,
      moderationItems,
    };
  }
  return {
    meta: {
      ...communityMeta,
      communityDistinctNote:
        'Este Discord es un taller personal de código abierto, no un canal empresarial. La participación es voluntaria.',
      metricsPolicy:
        'Sin contadores de miembros ni métricas infladas sin una fuente verificable. Los números se omiten por diseño.',
    },
    ecosystemLabels: {
      'personal-dx': 'Escritorio Linux y sistema',
      agentic: 'Herramientas agénticas',
      'create-awesome': 'Create Awesome',
      'v-ecosystem': 'Ecosistema V',
      lab: 'Laboratorio / experimentos',
    } as Record<CommunityProject['ecosystem'], string>,
    projects: activeWorkshopProjects.map((project) => ({
      ...project,
      summary: projectSummaryEs[project.id] ?? project.summary,
    })),
    incubating: [
      {
        ...incubatingProjects[0]!,
        summary:
          'Herramientas y automatización HomeLab — incubando en colaboración. Los detalles se mantienen de alto nivel a propósito.',
      },
      {
        ...incubatingProjects[1]!,
        workingTitle: 'Nuevo espacio agéntico',
        summary: 'Experimento explorando interfaces de escritorio y agentes AI. Sin nombre público ni repo aún.',
      },
    ],
    interestFilters: interestFilters.map((f) => ({
      ...f,
      label:
        f.id === 'beginner'
          ? 'Primer PR fácil'
          : f.id === 'linux-desktop'
            ? 'Linux / DX'
            : f.id === 'ai-agents'
              ? 'AI / agentes'
              : f.id === 'v'
                ? 'V / científico'
                : f.id === 'devops-infra'
                  ? 'DevOps / infra'
                  : f.id === 'documentation'
                    ? 'Documentación'
                    : f.id === 'design'
                      ? 'Diseño'
                      : f.id === 'testing'
                        ? 'Pruebas'
                        : f.label,
    })),
    contributionOpportunities: [
      {
        ...contributionOpportunities[0]!,
        title: 'Primeros issues accesibles',
        description: 'Tareas etiquetadas para empezar en DX personal, herramientas agénticas y Create Awesome.',
      },
      {
        ...contributionOpportunities[1]!,
        title: 'Documentación',
        description: 'Mejorar guías, READMEs y documentación de contribución en todo el ecosistema.',
      },
      {
        ...contributionOpportunities[2]!,
        title: 'Agent Toolkit',
        description: 'Skills, agentes, loops, plantillas MCP y documentación de swarms.',
      },
      {
        ...contributionOpportunities[3]!,
        title: 'Escritorio Linux y sistema',
        description: 'Issues de HorneroConfig, HorneroOS, Veasel Code y entorno declarativo.',
      },
      {
        ...contributionOpportunities[4]!,
        title: 'Familia Create Awesome',
        description: 'CLIs, plantillas y extensiones en Node, Python, V y Rust.',
      },
      {
        ...contributionOpportunities[5]!,
        title: 'Ecosistema V',
        description: 'Cómputo científico, tensores, apps Vulpi, programación reactiva y CI en V.',
      },
    ],
    supportChannels: [
      {
        ...supportChannels[0]!,
        label: 'Unirse a Discord',
        description: 'Preguntas en vivo y coordinación entre proyectos de Digital Nest.',
      },
      {
        ...supportChannels[1]!,
        label: 'Explorar issues del ecosistema',
        description: 'GitHub sigue siendo el registro duradero para issues, PRs y decisiones.',
      },
      {
        ...supportChannels[2]!,
        label: 'Evidencia Open Source',
        href: '/es/open-source',
        description: 'Evidencia de contribuciones y autoría verificable en este sitio.',
      },
      {
        ...supportChannels[3]!,
        label: 'Catálogo de proyectos',
        href: '/es/projects',
        description: 'Índice curado de proyectos — distinto de este taller comunitario.',
      },
      {
        ...supportChannels[4]!,
        label: 'Código de Conducta de Create Node App',
        description: 'Ejemplo de CoC de organización — no es automáticamente universal para todo espacio.',
      },
    ],
    moderationItems: [
      {
        title: 'Alcance',
        description:
          'Este es un taller personal de código abierto, no una comunidad corporativa. Mantén el respeto; sigue las reglas de GitHub y Discord además del Código de Conducta de cada proyecto.',
      },
      {
        title: 'Privacidad',
        description:
          'Los usuarios de Discord y perfiles de GitHub son públicos por participación. Este sitio no agrega analíticas privadas ni conteos inventados.',
      },
      {
        title: 'Códigos de Conducta',
        description:
          'Aún no existe un único CoC global de Digital Nest. Create Node App publica el suyo; otros proyectos pueden variar.',
      },
      {
        title: 'Discord es opcional',
        description:
          'Puedes seguir y contribuir íntegramente a través de GitHub. Discord es para conversar, no una barrera.',
      },
    ],
  };
}

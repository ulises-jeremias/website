import type { Locale } from '@/i18n/types.js';
import type { LayerMeta, WorkstationIdentity } from '../types/index.js';

export const workstationUrls = {
  archivedRepo: 'https://github.com/ulises-jeremias/agentic-workstation',
  archivedDemoRepo: 'https://github.com/ulises-jeremias/agentic-workstation-demo',
  dotfilesRepo: 'https://github.com/ulises-jeremias/dotfiles',
  agentToolkitSite: 'https://www.agent-toolkit.io',
  agentToolkitRepo: 'https://github.com/ulises-jeremias/agent-toolkit',
} as const;

export const workstationIdentity: WorkstationIdentity = {
  midnight: '#020617',
  cyan: '#22D3EE',
  violet: '#A78BFA',
  lime: '#84CC16',
};

/** Consumed by personal-dx-relationships.test.ts and the historical lineage diagram. */
export const workstationLayers: LayerMeta[] = [
  {
    id: 'hornero',
    index: 0,
    label: 'DESKTOP · SUCCESSOR',
    title: 'HorneroConfig',
    subtitle: 'dotfiles · active overlay',
    mapping: 'HorneroConfig / desktop (absorbed machine provisioning)',
    accent: '#22D3EE',
    description:
      'Active chezmoi overlay on HorneroOS (ulises-jeremias/dotfiles) that absorbed agentic-workstation host provisioning.',
    responsibilities: [
      'Personal Arch Linux configuration managed with chezmoi',
      'Absorbed machine provisioning & host setup scripts',
    ],
    delivers: ['ulises-jeremias/dotfiles', 'HorneroOS personal overlay'],
    repo: 'ulises-jeremias/dotfiles',
  },
  {
    id: 'workstation',
    index: 1,
    label: 'MACHINE · ARCHIVED (2026-12-03)',
    title: 'Agentic Workstation',
    subtitle: 'archived · absorbed',
    mapping: 'Workstation / archived machine layer',
    accent: '#A78BFA',
    description:
      'Archived thin agentic-workstation experiment. Provisioning merged back into HorneroConfig (dotfiles) and capabilities moved to Agent Toolkit.',
    responsibilities: [
      'Historical chezmoi machine profiles (archived 2026-12-03)',
      'Thin dots-* delegation experiment',
    ],
    delivers: ['Archived read-only reference', 'Succeeded by dotfiles + Agent Toolkit'],
    repo: 'ulises-jeremias/agentic-workstation',
  },
  {
    id: 'toolkit',
    index: 2,
    label: 'CAPABILITIES · SUCCESSOR',
    title: 'Agent Toolkit',
    subtitle: 'portable capabilities · active',
    mapping: 'Toolkit / capabilities + distribution',
    accent: '#84CC16',
    description:
      'Active canonical platform (agent-toolkit.io) for portable skills, agents, loops, and MCP plugins across assistants.',
    responsibilities: [
      'Portable SKILL.md catalog & agent personas',
      'Cross-assistant installation without host-specific provisioning',
    ],
    delivers: ['https://www.agent-toolkit.io', 'ulises-jeremias/agent-toolkit'],
    repo: 'ulises-jeremias/agent-toolkit',
  },
  {
    id: 'harness',
    index: 3,
    label: 'WORKSPACE · EVOLVED',
    title: 'Agentic Harness',
    subtitle: '.veasel/ starter · Veasel Code',
    mapping: 'Harness / minimal .veasel/ starter',
    accent: '#22D3EE',
    description:
      'Evolved into a minimal per-repo .veasel/ starter template routing execution state to Veasel Code (veasel.dev).',
    responsibilities: ['Per-repo AGENTS.md and .veasel/ starter'],
    delivers: ['https://www.veasel.dev', 'ulises-jeremias/agentic-harness'],
    repo: 'ulises-jeremias/agentic-harness',
  },
];

export interface WorkstationRetrospectiveCopy {
  bannerHeading: string;
  bannerBody: string;
  eyebrow: string;
  title: string;
  problem: string;
  lede: string;
  provenanceNote: string;
  whatHappenedHeading: string;
  lessons: readonly { title: string; detail: string }[];
  successorsHeading: string;
  successors: readonly { title: string; role: string; href: string; external: boolean; cta: string }[];
  demoNote: string;
  dockLabel: string;
  dockPrimary: string;
  dockToolkit: string;
  dockArchived: string;
}

const en: WorkstationRetrospectiveCopy = {
  bannerHeading: 'Archived · Absorbed into HorneroConfig & Agent Toolkit',
  bannerBody:
    'ulises-jeremias/agentic-workstation was archived on 2026-12-03. Host provisioning merged back into HorneroConfig (ulises-jeremias/dotfiles) and agent capabilities live in Agent Toolkit (agent-toolkit.io).',
  eyebrow: 'Retrospective · Archived Experiment',
  title: 'Agentic Workstation',
  problem:
    'I originally split thin machine provisioning away from my personal dotfiles to test whether a standalone chezmoi repo should bootstrap AI tools and host policy separately.',
  lede: 'Maintaining two separate chezmoi repositories created unnecessary friction. Folding host setup back into HorneroConfig while keeping all portable AI capabilities in Agent Toolkit gave each repository one clear boundary.',
  provenanceNote:
    'Archived repository (2026-12-03) — retained as a portfolio case study with direct links to its active successors.',
  whatHappenedHeading: 'Why it was archived & absorbed',
  lessons: [
    {
      title: 'One personal chezmoi source beats two',
      detail:
        'Splitting host packages and desktop config across dotfiles and agentic-workstation duplicated bootstrap logic. Consolidating into ulises-jeremias/dotfiles over HorneroOS removed the split.',
    },
    {
      title: 'Capabilities belong in Agent Toolkit',
      detail:
        'Skills, agent personas, loops, and MCP plugins should install anywhere via agent-toolkit.io without depending on a specific machine-provisioning repository.',
    },
    {
      title: 'Demo repository also archived',
      detail:
        'The companion example repo agentic-workstation-demo (archived 2026-12-03) remains preserved read-only alongside this retrospective.',
    },
  ],
  successorsHeading: 'Where the work lives today',
  successors: [
    {
      title: 'HorneroConfig (dotfiles)',
      role: 'Absorbed host provisioning & personal Arch/HorneroOS chezmoi overlay',
      href: 'https://github.com/ulises-jeremias/dotfiles',
      external: true,
      cta: 'Open dotfiles on GitHub',
    },
    {
      title: 'HorneroConfig Case Study',
      role: 'Portfolio portal for ulises-jeremias/dotfiles and its HorneroOS integration',
      href: '/dotfiles',
      external: false,
      cta: 'Read HorneroConfig portal',
    },
    {
      title: 'Agent Toolkit',
      role: 'Active home for portable skills, agents, loops, and MCP tooling',
      href: 'https://www.agent-toolkit.io',
      external: true,
      cta: 'Visit agent-toolkit.io',
    },
  ],
  demoNote: 'Companion repository agentic-workstation-demo is also archived and preserved read-only on GitHub.',
  dockLabel: 'Get started with active successors',
  dockPrimary: 'dotfiles (GitHub)',
  dockToolkit: 'agent-toolkit.io',
  dockArchived: 'Archived repo',
};

const es: WorkstationRetrospectiveCopy = {
  bannerHeading: 'Archivado · Absorbido en HorneroConfig y Agent Toolkit',
  bannerBody:
    'ulises-jeremias/agentic-workstation fue archivado el 2026-12-03. El aprovisionamiento del equipo volvió a HorneroConfig (ulises-jeremias/dotfiles) y las capacidades agénticas viven en Agent Toolkit (agent-toolkit.io).',
  eyebrow: 'Retrospectiva · Experimento Archivado',
  title: 'Agentic Workstation',
  problem:
    'Originalmente separé el aprovisionamiento del equipo respecto de mis dotfiles personales para probar si un repositorio chezmoi independiente debía configurar herramientas de IA y políticas del host.',
  lede: 'Mantener dos repositorios chezmoi separados generaba fricción innecesaria. Devolver la configuración del equipo a HorneroConfig y dejar todas las capacidades portables en Agent Toolkit definió límites mucho más claros.',
  provenanceNote:
    'Repositorio archivado (2026-12-03) — preservado como caso de estudio del portafolio con enlaces directos a sus sucesores activos.',
  whatHappenedHeading: 'Por qué se archivó y absorbió',
  lessons: [
    {
      title: 'Una sola fuente chezmoi supera a dos',
      detail:
        'Dividir paquetes del host y configuración de escritorio entre dotfiles y agentic-workstation duplicaba el arranque. Unificar todo en ulises-jeremias/dotfiles sobre HorneroOS eliminó esa duplicación.',
    },
    {
      title: 'Las capacidades viven en Agent Toolkit',
      detail:
        'Las habilidades, personas, bucles y plantillas MCP deben instalarse en cualquier entorno desde agent-toolkit.io sin depender de un repositorio específico de aprovisionamiento.',
    },
    {
      title: 'Repositorio demo también archivado',
      detail:
        'El repositorio de ejemplo agentic-workstation-demo (archivado el 2026-12-03) permanece en solo lectura junto a esta retrospectiva.',
    },
  ],
  successorsHeading: 'Dónde vive este trabajo hoy',
  successors: [
    {
      title: 'HorneroConfig (dotfiles)',
      role: 'Absorbió el aprovisionamiento del equipo y el overlay personal sobre HorneroOS',
      href: 'https://github.com/ulises-jeremias/dotfiles',
      external: true,
      cta: 'Abrir dotfiles en GitHub',
    },
    {
      title: 'Caso de estudio HorneroConfig',
      role: 'Portal del portafolio para ulises-jeremias/dotfiles y su relación con HorneroOS',
      href: '/dotfiles',
      external: false,
      cta: 'Ver portal HorneroConfig',
    },
    {
      title: 'Agent Toolkit',
      role: 'Hogar activo de habilidades, agentes, bucles y MCP portables',
      href: 'https://www.agent-toolkit.io',
      external: true,
      cta: 'Visitar agent-toolkit.io',
    },
  ],
  demoNote: 'El repositorio complementario agentic-workstation-demo también fue archivado en solo lectura en GitHub.',
  dockLabel: 'Continuar hacia los sucesores activos',
  dockPrimary: 'dotfiles (GitHub)',
  dockToolkit: 'agent-toolkit.io',
  dockArchived: 'Repo archivado',
};

export function getLocalizedWorkstationCopy(locale: Locale = 'en'): WorkstationRetrospectiveCopy {
  return locale === 'es' ? es : en;
}

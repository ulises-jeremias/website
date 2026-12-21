import { getWorldById } from '@/data/project-worlds.js';
import type { Locale } from '@/i18n/types.js';
import { getGroupLabel, groupOrder, type Project, type ProjectGroup, projectSchema } from '../types/index.js';

/**
 * Curated audited projects ledger (2026-12-21 audit).
 *
 * Every project referenced on the website, all 7 named orgs/repos, and notable
 * public `ulises-jeremias` repositories are represented with truthful canonical
 * status (`own-website` | `archived` | `absorbed`), repository links, and
 * successor pointers.
 */

const RAW_PROJECTS = [
  // --- Agentic Engineering ---
  {
    slug: 'veasel',
    title: 'Veasel Code',
    summary:
      'Local-first AI agent orchestration runtime written in V with SQLite state, desktop ops board, and TUI surfaces.',
    summaryEs: 'Runtime local-first de orquestación de agentes IA en V con estado SQLite, tablero desktop y TUI.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://www.veasel.dev',
    aestheticId: 'veasel',
    media: {
      src: '/media/projects/veasel/desktop-focus-session.webp',
      width: 1200,
      height: 750,
      altEn: 'Veasel Code desktop focus session interface',
      altEs: 'Interfaz de sesión enfocada de Veasel Code',
      credit: 'veasel-labs/website · MIT',
    },
    visibility: 'public',
    featured: true,
    tags: ['v', 'agents', 'sqlite', 'tui'],
    kind: 'app',
    role: 'org-maintainer',
    group: 'agentic',
    links: [
      { label: 'Website', href: 'https://www.veasel.dev', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/veasel-labs/veasel', kind: 'repo' },
      { label: 'Case study', href: '/agentic', kind: 'world' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'agent-toolkit',
    title: 'Agent Toolkit',
    summary:
      'Portable skills, agents, loops, and MCP templates decoupled from any single runtime — v1.51.1 at agent-toolkit.io.',
    summaryEs:
      'Habilidades, agentes, bucles y plantillas MCP portables desacopladas de cualquier runtime — v1.51.1 en agent-toolkit.io.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://www.agent-toolkit.io',
    aestheticId: 'agent-toolkit',
    media: {
      src: '/media/projects/agent-toolkit/og-portable.webp',
      width: 1200,
      height: 630,
      altEn: 'Agent Toolkit portable skills and MCP showcase',
      altEs: 'Tarjeta de capacidades portables de Agent Toolkit',
      credit: 'ulises-jeremias/agent-toolkit · MIT',
    },
    visibility: 'world',
    worldId: 'toolkit',
    featured: true,
    tags: ['skills', 'agents', 'mcp', 'cli'],
    kind: 'world',
    role: 'author',
    group: 'agentic',
    links: [
      { label: 'Website', href: 'https://www.agent-toolkit.io', kind: 'site' },
      { label: 'Case study', href: '/agent-toolkit', kind: 'world' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/agent-toolkit', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'agentic-harness',
    title: 'Agentic Harness',
    summary:
      'Retired global workspace monolith; evolved into a minimal per-repo .veasel/ starter template routing runtime state to Veasel Code.',
    summaryEs:
      'Monolito global retirado; evolucionó a un starter mínimo .veasel/ por repositorio conectado a Veasel Code.',
    status: 'maintained',
    canonicalStatus: 'absorbed',
    isArchived: false,
    absorbedInto: { label: 'Veasel Code (.veasel/)', href: 'https://www.veasel.dev' },
    aestheticId: 'archived',
    visibility: 'public',
    featured: false,
    tags: ['veasel', 'starter', 'agents-md'],
    kind: 'template',
    role: 'author',
    group: 'agentic',
    links: [
      { label: 'Case study', href: '/agentic-harness', kind: 'world' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/agentic-harness', kind: 'repo' },
      { label: 'Successor', href: 'https://www.veasel.dev', kind: 'site' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'agentic-workstation',
    title: 'Agentic Workstation',
    summary:
      'Archived machine-provisioning experiment; host setup merged back into HorneroConfig (dotfiles) and capabilities moved to Agent Toolkit.',
    summaryEs:
      'Experimento archivado de aprovisionamiento; la configuración volvió a HorneroConfig y las capacidades pasaron a Agent Toolkit.',
    status: 'archived',
    canonicalStatus: 'absorbed',
    isArchived: true,
    absorbedInto: { label: 'HorneroConfig & Agent Toolkit', href: 'https://www.agent-toolkit.io' },
    aestheticId: 'archived',
    visibility: 'public',
    featured: false,
    tags: ['chezmoi', 'archived', 'provisioning'],
    kind: 'tool',
    role: 'author',
    group: 'agentic',
    archivedNote:
      'Archived on 2026-12-03; provisioning absorbed into dotfiles and agent capabilities into agent-toolkit.',
    archivedNoteEs:
      'Archivado el 2026-12-03; aprovisionamiento absorbido por dotfiles y capacidades por agent-toolkit.',
    links: [
      { label: 'Case study', href: '/agentic-workstation', kind: 'world' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/agentic-workstation', kind: 'repo' },
      { label: 'Successor', href: 'https://www.agent-toolkit.io', kind: 'site' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'agentic-workstation-demo',
    title: 'Agentic Workstation Demo',
    summary: 'Archived AGENTS.md routing reference repository; superseded by Agent Toolkit and HorneroConfig.',
    summaryEs:
      'Repositorio de referencia archivado de enrutamiento AGENTS.md; reemplazado por Agent Toolkit y HorneroConfig.',
    status: 'archived',
    canonicalStatus: 'absorbed',
    isArchived: true,
    absorbedInto: { label: 'HorneroConfig & Agent Toolkit', href: 'https://www.agent-toolkit.io' },
    aestheticId: 'archived',
    visibility: 'public',
    featured: false,
    tags: ['python', 'archived', 'demo'],
    kind: 'resource',
    role: 'author',
    group: 'agentic',
    links: [{ label: 'Repo', href: 'https://github.com/ulises-jeremias/agentic-workstation-demo', kind: 'repo' }],
    lastVerified: '2026-12-21',
  },

  // --- Hornero Linux Desktop ---
  {
    slug: 'hornero-os',
    title: 'HorneroOS',
    summary:
      'Arch-based Wayland desktop OS (v0.3.0) with Hyprland & Niri, Desktop/Studio/Gaming editions, Calamares installer, live ISO, and browser playground.',
    summaryEs:
      'Sistema operativo Wayland basado en Arch (v0.3.0) con Hyprland y Niri, ediciones Desktop/Studio/Gaming, instalador Calamares, ISO en vivo y playground web.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://www.horneroos.com',
    aestheticId: 'hornero-os',
    media: {
      src: '/media/projects/hornero-os/cap-signal-01.webp',
      width: 1200,
      height: 675,
      altEn: 'HorneroOS v0.3.0 Wayland desktop capture',
      altEs: 'Captura del escritorio Wayland HorneroOS v0.3.0',
      credit: 'HorneroOS/website · MIT',
    },
    visibility: 'public',
    featured: true,
    tags: ['arch', 'wayland', 'hyprland', 'niri'],
    kind: 'app',
    role: 'org-maintainer',
    group: 'personal-dx',
    links: [
      { label: 'Website', href: 'https://www.horneroos.com', kind: 'site' },
      { label: 'Case study', href: '/hornero-os', kind: 'world' },
      { label: 'Repo', href: 'https://github.com/HorneroOS/hornero', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'dotfiles',
    title: 'HorneroConfig',
    summary: 'Personal Arch Linux chezmoi overlay built on HorneroOS — absorbed agentic-workstation provisioning.',
    summaryEs:
      'Overlay personal en Arch Linux con chezmoi sobre HorneroOS — absorbió el aprovisionamiento de agentic-workstation.',
    status: 'active',
    canonicalStatus: 'own-website',
    repoOnly: true,
    aestheticId: 'dotfiles',
    media: {
      src: '/media/projects/dotfiles/header.webp',
      width: 1200,
      height: 400,
      altEn: 'HorneroConfig dotfiles banner',
      altEs: 'Banner de HorneroConfig dotfiles',
      credit: 'ulises-jeremias/dotfiles · MIT',
    },
    visibility: 'world',
    worldId: 'dotfiles',
    featured: true,
    tags: ['hyprland', 'chezmoi', 'linux'],
    kind: 'world',
    role: 'author',
    group: 'personal-dx',
    links: [
      { label: 'Case study', href: '/dotfiles', kind: 'world' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/dotfiles', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'royal-linux-hornero',
    title: 'Royal Linux / Hornero v1',
    summary: 'Archived 2020–2021 Arch Linux TUI installer predecessor that evolved into HorneroOS.',
    summaryEs: 'Predecesor archivado (2020–2021) con instalador TUI para Arch Linux que evolucionó en HorneroOS.',
    status: 'archived',
    canonicalStatus: 'absorbed',
    isArchived: true,
    absorbedInto: { label: 'HorneroOS', href: 'https://www.horneroos.com' },
    aestheticId: 'archived',
    visibility: 'public',
    featured: false,
    tags: ['arch', 'installer', 'archived'],
    kind: 'tool',
    role: 'author',
    group: 'personal-dx',
    links: [
      { label: 'Repo', href: 'https://github.com/Royal-Linux/hornero', kind: 'repo' },
      { label: 'Successor', href: 'https://www.horneroos.com', kind: 'site' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'rofi-themes',
    title: 'rofi-themes & legacy dotfiles',
    summary: 'Archived X11 theming and template experiments folded into HorneroConfig and HorneroOS.',
    summaryEs: 'Experimentos archivados de temas y plantillas X11 integrados en HorneroConfig y HorneroOS.',
    status: 'archived',
    canonicalStatus: 'absorbed',
    isArchived: true,
    absorbedInto: { label: 'HorneroConfig', href: 'https://github.com/ulises-jeremias/dotfiles' },
    aestheticId: 'archived',
    visibility: 'public',
    featured: false,
    tags: ['x11', 'rofi', 'archived'],
    kind: 'resource',
    role: 'author',
    group: 'personal-dx',
    links: [{ label: 'Repo', href: 'https://github.com/ulises-jeremias/rofi-themes', kind: 'repo' }],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'github-actions-aur-publish',
    title: 'github-actions-aur-publish',
    summary:
      'Reusable GitHub Action automating Arch User Repository (AUR) package publishing across HorneroOS, Vulpi, Veasel, and Create Awesome.',
    summaryEs:
      'GitHub Action reutilizable que automatiza la publicación de paquetes en AUR para HorneroOS, Vulpi, Veasel y Create Awesome.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    featured: false,
    tags: ['aur', 'github-actions', 'arch'],
    kind: 'tool',
    role: 'author',
    group: 'personal-dx',
    links: [{ label: 'Repo', href: 'https://github.com/ulises-jeremias/github-actions-aur-publish', kind: 'repo' }],
    lastVerified: '2026-12-21',
  },

  // --- V & Native Systems ---
  {
    slug: 'v-ecosystem',
    title: 'Vlang Science',
    summary:
      '14-repository scientific computing organization in V — VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, LangChainV, and Science MCP.',
    summaryEs:
      'Organización de cómputo científico en V con 14 repositorios — VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, LangChainV y Science MCP.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/',
    aestheticId: 'vlang-science',
    media: {
      src: '/media/projects/vlang-science/vsl-logo.svg',
      width: 512,
      height: 512,
      altEn: 'Vlang Science ecosystem mark',
      altEs: 'Emblema del ecosistema Vlang Science',
      credit: 'vlang-science · MIT',
    },
    visibility: 'world',
    worldId: 'v',
    featured: true,
    tags: ['v', 'scientific', 'tensors', 'quantum'],
    kind: 'world',
    role: 'org-maintainer',
    group: 'v',
    links: [
      { label: 'Website', href: 'https://vlang-science.github.io/', kind: 'site' },
      { label: 'Case study', href: '/v', kind: 'world' },
      { label: 'Org', href: 'https://github.com/vlang-science', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'vulpi',
    title: 'Vulpi',
    summary:
      'Native WebView desktop application framework written in V (v0.20.1) across 12 public vulpi-apps repositories.',
    summaryEs:
      'Framework nativo de escritorio WebView escrito en V (v0.20.1) con 12 repositorios públicos bajo vulpi-apps.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vulpi-apps.github.io/',
    aestheticId: 'vulpi',
    media: {
      src: '/media/projects/vulpi/vulpi-3d-hero.webp',
      width: 1200,
      height: 675,
      altEn: 'Vulpi 3D desktop framework artwork',
      altEs: 'Arte 3D del framework nativo Vulpi',
      credit: 'vulpi-apps/website · MIT',
    },
    visibility: 'public',
    featured: true,
    tags: ['v', 'webview', 'desktop'],
    kind: 'app',
    role: 'org-maintainer',
    group: 'v',
    links: [
      { label: 'Website', href: 'https://vulpi-apps.github.io/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/vulpi-apps/vulpi', kind: 'repo' },
      { label: 'Case study', href: '/v#vulpi', kind: 'world' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'vsl',
    title: 'VSL',
    summary: 'V Scientific Library — linear algebra, BLAS/LAPACK, FFT, ML, and MPI under vlang-science/vsl.',
    summaryEs: 'V Scientific Library — álgebra lineal, BLAS/LAPACK, FFT, ML y MPI bajo vlang-science/vsl.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vsl/',
    aestheticId: 'vlang-science',
    visibility: 'public',
    tags: ['v', 'linear-algebra', 'scientific'],
    kind: 'library',
    role: 'maintainer',
    group: 'v',
    links: [
      { label: 'Docs', href: 'https://vlang-science.github.io/vsl/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/vlang-science/vsl', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'vtl',
    title: 'VTL',
    summary: 'V Tensor Library — tensors, reverse-mode autograd, and neural modules under vlang-science/vtl.',
    summaryEs: 'V Tensor Library — tensores, autograd inverso y módulos neuronales bajo vlang-science/vtl.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vtl/',
    aestheticId: 'vlang-science',
    visibility: 'public',
    tags: ['v', 'tensors', 'autograd'],
    kind: 'library',
    role: 'maintainer',
    group: 'v',
    links: [
      { label: 'Docs', href: 'https://vlang-science.github.io/vtl/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/vlang-science/vtl', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'vlang-science-subprojects',
    title: 'Vlang Science Modules (Studio · VDL · VQL · VPQC · VSciML · VSim)',
    summary:
      'Specialized scientific, deep learning, quantum, post-quantum crypto, SciML, and simulation modules under vlang-science.',
    summaryEs:
      'Módulos de estudio interactivo, deep learning, computación cuántica, criptografía poscuántica, SciML y simulación bajo vlang-science.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/',
    aestheticId: 'vlang-science',
    visibility: 'public',
    tags: ['v', 'quantum', 'pqc', 'sciml'],
    kind: 'library',
    role: 'org-maintainer',
    group: 'v',
    links: [
      { label: 'Studio', href: 'https://vlang-science.github.io/studio/', kind: 'site' },
      { label: 'VQL', href: 'https://vlang-science.github.io/vql/', kind: 'site' },
      { label: 'VPQC', href: 'https://vlang-science.github.io/vpqc/', kind: 'site' },
      { label: 'Org', href: 'https://github.com/vlang-science', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'rxv',
    title: 'rxv',
    summary: 'ReactiveX implementation for V with generic observables and channel-based operator pipelines.',
    summaryEs: 'Implementación de ReactiveX para V con observables genéricos y pipelines sobre canales.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://ulises-jeremias.github.io/rxv/',
    aestheticId: 'rxv',
    visibility: 'public',
    worldId: 'v',
    tags: ['v', 'rx', 'reactive'],
    kind: 'library',
    role: 'author',
    group: 'v',
    links: [
      { label: 'Docs', href: 'https://ulises-jeremias.github.io/rxv/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/rxv', kind: 'repo' },
      { label: 'World', href: '/v#rxv', kind: 'world' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'setup-v',
    title: 'setup-v',
    summary: 'GitHub Action to install V — maintained under the V org (@v1.7).',
    summaryEs: 'GitHub Action para instalar V en CI — mantenida bajo la organización vlang (@v1.7).',
    status: 'active',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    worldId: 'v',
    featured: true,
    tags: ['v', 'github-actions', 'ci'],
    kind: 'tool',
    role: 'maintainer',
    group: 'v',
    links: [
      { label: 'Repo', href: 'https://github.com/vlang/setup-v', kind: 'repo' },
      { label: 'World', href: '/v#setup-v', kind: 'world' },
    ],
    lastVerified: '2026-09-30',
  },
  {
    slug: 'awesome-v',
    title: 'awesome-v',
    summary: 'Community-curated list of V frameworks, libraries, software, and resources (CC0).',
    summaryEs: 'Catálogo curado por la comunidad de frameworks, bibliotecas y recursos para V (CC0).',
    status: 'maintained',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    worldId: 'v',
    featured: true,
    tags: ['v', 'awesome', 'curated'],
    kind: 'resource',
    role: 'contributor',
    group: 'v',
    links: [
      { label: 'Repo', href: 'https://github.com/vlang/awesome-v', kind: 'repo' },
      { label: 'World', href: '/v#awesome-v', kind: 'world' },
    ],
    lastVerified: '2026-08-10',
  },
  {
    slug: 'hello-vsl',
    title: 'hello-vsl',
    summary: 'Containerized VSL starter targeting vlang-science/vsl.',
    summaryEs: 'Ejemplo inicial containerizado de VSL orientado a vlang-science/vsl.',
    status: 'experimental',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    worldId: 'v',
    tags: ['v', 'vsl', 'example'],
    kind: 'template',
    role: 'author',
    group: 'v',
    links: [
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/hello-vsl', kind: 'repo' },
      { label: 'World', href: '/v#vsl', kind: 'world' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'vlang-v-mascot',
    title: 'vlang/v-mascot',
    summary: 'Veasel mascot asset contributions — not a Digital Nest product surface.',
    summaryEs: 'Contribuciones al repositorio oficial de la mascota Veasel — no es un producto de Digital Nest.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    worldId: 'v',
    featured: false,
    tags: ['v', 'branding', 'mascot'],
    kind: 'resource',
    role: 'contributor',
    group: 'v',
    links: [{ label: 'Repo', href: 'https://github.com/vlang/v-mascot', kind: 'repo' }],
    lastVerified: '2026-08-07',
    licenseNote: 'CC BY-NC 4.0 — non-commercial use only; do not embed commercially.',
    licenseNoteEs: 'CC BY-NC 4.0 — solo uso no comercial; no se embebe comercialmente.',
  },
  {
    slug: 'cmathl',
    title: 'cmathl',
    summary: 'Archived pure-C (C89/C90) portable math library that preceded and informed VSL.',
    summaryEs: 'Biblioteca matemática portable en C puro (C89/C90) archivada que precedió e inspiró a VSL.',
    status: 'archived',
    canonicalStatus: 'archived',
    isArchived: true,
    websiteUrl: 'https://scientificc.github.io/cmathl/',
    absorbedInto: { label: 'VSL (Vlang Science)', href: 'https://vlang-science.github.io/vsl/' },
    aestheticId: 'archived',
    visibility: 'public',
    featured: false,
    tags: ['c', 'math', 'archived'],
    kind: 'library',
    role: 'author',
    group: 'v',
    links: [
      { label: 'Docs', href: 'https://scientificc.github.io/cmathl/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/ScientificC/cmathl', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'v-pendulum-simulation',
    title: 'v-pendulum-simulation',
    summary: 'Interactive pendulum physics simulation written in V with live browser demo.',
    summaryEs: 'Simulación física interactiva de péndulo escrita en V con demostración web.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://ulises-jeremias.github.io/v-pendulum-simulation/',
    visibility: 'public',
    tags: ['v', 'physics', 'simulation'],
    kind: 'app',
    role: 'author',
    group: 'v',
    links: [
      { label: 'Demo', href: 'https://ulises-jeremias.github.io/v-pendulum-simulation/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/v-pendulum-simulation', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'onecontext',
    title: 'onecontext',
    summary: 'Archived V utility for merging V contexts into single units.',
    summaryEs: 'Utilidad archivada en V para combinar contextos en una sola unidad.',
    status: 'archived',
    canonicalStatus: 'archived',
    isArchived: true,
    websiteUrl: 'https://ulises-jeremias.github.io/onecontext/',
    aestheticId: 'archived',
    visibility: 'public',
    tags: ['v', 'archived'],
    kind: 'library',
    role: 'author',
    group: 'v',
    links: [
      { label: 'Docs', href: 'https://ulises-jeremias.github.io/onecontext/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/onecontext', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },

  // --- Create Awesome ---
  {
    slug: 'create-awesome',
    title: 'Create Awesome',
    summary: 'Composable application scaffolding family across Node.js, Python, V, and Rust CLIs.',
    summaryEs: 'Familia de CLIs de scaffolding composable para Node.js, Python, V y Rust.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-node-app.vercel.app',
    aestheticId: 'create-awesome',
    media: {
      src: '/media/projects/create-awesome/cva-logo.svg',
      width: 512,
      height: 512,
      altEn: 'Create Awesome family mark',
      altEs: 'Emblema de la familia Create Awesome',
      credit: 'Create Awesome · MIT',
    },
    visibility: 'world',
    worldId: 'create-awesome',
    featured: true,
    tags: ['scaffolding', 'templates', 'cli'],
    kind: 'world',
    role: 'org-maintainer',
    group: 'create-awesome',
    links: [
      { label: 'Case study', href: '/create-awesome', kind: 'world' },
      { label: 'Node site', href: 'https://create-awesome-node-app.vercel.app', kind: 'site' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'create-node-app',
    title: 'Create Awesome Node App',
    summary: 'Node.js scaffolding CLI — 10 templates and 56 extensions, successor to react-webpack-starter.',
    summaryEs: 'CLI de scaffolding para Node.js — 10 plantillas y 56 extensiones, sucesora de react-webpack-starter.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-node-app.vercel.app',
    aestheticId: 'create-node-app',
    media: {
      src: '/media/projects/create-awesome/cna-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome Node App social preview',
      altEs: 'Vista previa de Create Awesome Node App',
      credit: 'Create-Node-App/website · MIT',
    },
    visibility: 'public',
    tags: ['nodejs', 'typescript', 'cli'],
    kind: 'tool',
    role: 'org-maintainer',
    group: 'create-awesome',
    links: [
      { label: 'Website', href: 'https://create-awesome-node-app.vercel.app', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/Create-Node-App/create-node-app', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'create-python-app',
    title: 'Create Awesome Python App',
    summary: 'Python scaffolding CLI — 9 templates and 29 extensions on PyPI.',
    summaryEs: 'CLI de scaffolding para Python — 9 plantillas y 29 extensiones en PyPI.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-python-app.vercel.app',
    aestheticId: 'create-python-app',
    media: {
      src: '/media/projects/create-awesome/cpa-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome Python App social preview',
      altEs: 'Vista previa de Create Awesome Python App',
      credit: 'Create-Python-App/website · MIT',
    },
    visibility: 'public',
    tags: ['python', 'uv', 'cli'],
    kind: 'tool',
    role: 'org-maintainer',
    group: 'create-awesome',
    links: [
      { label: 'Website', href: 'https://create-awesome-python-app.vercel.app', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/Create-Python-App/create-python-app', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'create-vlang-app',
    title: 'Create Awesome V App',
    summary: 'V scaffolding CLI — 7 templates and 14 add-ons shipped as native binaries.',
    summaryEs: 'CLI de scaffolding para V — 7 plantillas y 14 extensiones en binarios nativos.',
    status: 'active',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-vlang-app.vercel.app',
    aestheticId: 'create-vlang-app',
    media: {
      src: '/media/projects/create-awesome/cva-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome V App social preview',
      altEs: 'Vista previa de Create Awesome V App',
      credit: 'Create-Vlang-App/website · MIT',
    },
    visibility: 'public',
    tags: ['v', 'cli', 'scaffolding'],
    kind: 'tool',
    role: 'org-maintainer',
    group: 'create-awesome',
    links: [
      { label: 'Website', href: 'https://create-awesome-vlang-app.vercel.app', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/Create-Vlang-App/create-vlang-app', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'create-rust-app',
    title: 'Create Awesome Rust App',
    summary: 'Rust scaffolding CLI — 6 templates and 18 extensions on crates.io and GitHub.',
    summaryEs: 'CLI de scaffolding para Rust — 6 plantillas y 18 extensiones en crates.io y GitHub.',
    status: 'active',
    canonicalStatus: 'own-website',
    repoOnly: true,
    aestheticId: 'create-rust-app',
    visibility: 'public',
    tags: ['rust', 'crates', 'cli'],
    kind: 'tool',
    role: 'org-maintainer',
    group: 'create-awesome',
    links: [
      { label: 'Repo', href: 'https://github.com/Create-Rust-App/create-rust-app', kind: 'repo' },
      { label: 'crates.io', href: 'https://crates.io/crates/create-awesome-rust-app', kind: 'site' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'react-webpack-starter',
    title: 'react-webpack-starter',
    summary: 'Archived React + Webpack CLI starter that grew into Create Awesome Node App.',
    summaryEs: 'Generador inicial archivado de React + Webpack que evolucionó en Create Awesome Node App.',
    status: 'archived',
    canonicalStatus: 'absorbed',
    isArchived: true,
    absorbedInto: { label: 'Create Awesome Node App', href: 'https://create-awesome-node-app.vercel.app' },
    aestheticId: 'archived',
    visibility: 'public',
    tags: ['react', 'webpack', 'archived'],
    kind: 'template',
    role: 'author',
    group: 'create-awesome',
    links: [
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/react-webpack-starter', kind: 'repo' },
      { label: 'Successor', href: 'https://create-awesome-node-app.vercel.app', kind: 'site' },
    ],
    lastVerified: '2026-12-21',
  },

  // --- Independent Dev Tools ---
  {
    slug: 'gura',
    title: 'Gura',
    summary:
      'Human-readable configuration format as readable as YAML and as simple as INI, with parsers across Rust, V, Python, JS, and PHP.',
    summaryEs:
      'Formato de configuración legible como YAML y simple como INI, con parsers para Rust, V, Python, JS y PHP.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://gura.netlify.app/',
    aestheticId: 'gura',
    media: {
      src: '/media/projects/gura/gura-logo.webp',
      width: 256,
      height: 256,
      altEn: 'Gura configuration format logo',
      altEs: 'Logotipo de Gura',
      credit: 'gura-conf · MIT',
    },
    visibility: 'public',
    featured: true,
    tags: ['config', 'parser', 'rust', 'v'],
    kind: 'library',
    role: 'org-maintainer',
    group: 'dev-tools',
    links: [
      { label: 'Website', href: 'https://gura.netlify.app/', kind: 'site' },
      { label: 'Repo', href: 'https://github.com/gura-conf/gura', kind: 'repo' },
    ],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'recoil-devtools',
    title: 'Recoil DevTools',
    summary:
      'Maintained DevTools for existing Recoil applications (log monitor, dock, logger). Upstream Recoil is archived; this tool stays maintained for compatibility — not a Nest world.',
    summaryEs:
      'DevTools mantenidas para aplicaciones Recoil existentes. El repositorio original de Recoil fue archivado; esta herramienta sigue mantenida por compatibilidad.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://ulises-jeremias.github.io/recoil-devtools/',
    aestheticId: 'recoil',
    visibility: 'public',
    featured: false,
    tags: ['recoil', 'devtools', 'react'],
    kind: 'tool',
    role: 'maintainer',
    group: 'dev-tools',
    links: [
      { label: 'Repo', href: 'https://github.com/ulises-jeremias/recoil-devtools', kind: 'repo' },
      { label: 'Demo', href: 'https://ulises-jeremias.github.io/recoil-devtools/', kind: 'site' },
      { label: 'npm', href: 'https://www.npmjs.com/package/recoil-devtools', kind: 'site' },
    ],
    lastVerified: '2026-09-30',
  },

  // --- Labs & Academic Archives ---
  {
    slug: 'informatica-unlp',
    title: 'informatica-unlp',
    summary: 'Open UNLP Computer Science coursework, notes, and TeX study archive.',
    summaryEs: 'Archivo abierto de cursadas, apuntes y trabajos en TeX de Informática en la UNLP.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    tags: ['unlp', 'tex', 'education'],
    kind: 'resource',
    role: 'author',
    group: 'experiments',
    links: [{ label: 'Repo', href: 'https://github.com/ulises-jeremias/informatica-unlp', kind: 'repo' }],
    lastVerified: '2026-12-21',
  },
  {
    slug: 'fft-parallel',
    title: 'fft-parallel',
    summary: 'Pure-C PThreads and OpenMP Fast Fourier Transform parallel benchmarks.',
    summaryEs: 'Benchmarks paralelos de FFT en C puro con PThreads y OpenMP.',
    status: 'maintained',
    canonicalStatus: 'own-website',
    repoOnly: true,
    visibility: 'public',
    tags: ['c', 'pthreads', 'openmp', 'fft'],
    kind: 'library',
    role: 'author',
    group: 'experiments',
    links: [{ label: 'Repo', href: 'https://github.com/ulises-jeremias/fft-parallel', kind: 'repo' }],
    lastVerified: '2026-12-21',
  },
] as const;

function parseProjects(raw: readonly unknown[]): Project[] {
  return raw.map((entry, index) => {
    const parsed = projectSchema.safeParse(entry);
    if (!parsed.success) {
      throw new Error(`Invalid project at index ${index}: ${parsed.error.message}`);
    }
    const project = parsed.data;
    if (project.worldId && !getWorldById(project.worldId) && project.visibility === 'world') {
      throw new Error(`Project ${project.slug} references unknown worldId: ${project.worldId}`);
    }
    return project;
  });
}

export const projects: Project[] = parseProjects(RAW_PROJECTS);

/** Entries shown in the dense searchable ledger (not hidden). */
export const ledgerProjects: Project[] = projects.filter((p) => p.visibility !== 'hidden');

/** World-pointer islands for the archipelago motif. */
export const worldPointerProjects: Project[] = projects.filter((p) => p.visibility === 'world');

/** Truly archived only. */
export const archivedProjects: Project[] = projects.filter((p) => p.status === 'archived' || p.isArchived);

export const featuredProjects: Project[] = projects.filter((p) => p.featured && p.visibility !== 'hidden');

export type ProjectGroupBucket = {
  id: ProjectGroup;
  label: string;
  projects: Project[];
};

export function getGroupedLedger(list: Project[] = ledgerProjects, locale: Locale = 'en'): ProjectGroupBucket[] {
  return groupOrder
    .map((id) => ({
      id,
      label: getGroupLabel(id, locale),
      projects: list.filter((p) => p.group === id),
    }))
    .filter((bucket) => bucket.projects.length > 0);
}

export function getProjectSummary(project: Project, locale: Locale = 'en'): string {
  return locale === 'es' ? (project.summaryEs ?? project.summary) : project.summary;
}

export function validateProjects(list: Project[] = projects): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  for (const p of list) {
    const result = projectSchema.safeParse(p);
    if (!result.success) {
      errors.push(`[${p.slug}] ${result.error.message}`);
    }
    if (slugs.has(p.slug)) errors.push(`Duplicate slug: ${p.slug}`);
    slugs.add(p.slug);
    if (p.metrics && !p.metrics.verifiedAt) {
      errors.push(`[${p.slug}] metrics missing verifiedAt`);
    }
    if (p.visibility === 'world' && p.status === 'archived') {
      errors.push(`[${p.slug}] world pointers must not be archived`);
    }
    if (p.slug === 'vlang-v-mascot' && p.featured) {
      errors.push('[vlang-v-mascot] must not be featured without explicit reason');
    }
  }
  return errors;
}

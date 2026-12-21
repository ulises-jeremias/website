import type { Locale } from '@/i18n/types.js';
import type { VLicenseEntry, VProject } from '../types/index.js';

/**
 * V Ecosystem & Native Systems Portfolio — audited 2026-12-21.
 *
 * Canonical URLs:
 * - Vlang Science: https://vlang-science.github.io/ (vsl & vtl transferred from vlang/ to vlang-science/)
 * - Vulpi: https://vulpi-apps.github.io/ (vulpi-apps/vulpi v0.20.1)
 * - RxV: https://ulises-jeremias.github.io/rxv/ (ulises-jeremias/rxv)
 * - V compiler & CI: https://vlang.io, https://github.com/vlang/v, https://github.com/vlang/setup-v, https://github.com/vlang/awesome-v
 * - Historical predecessor: https://scientificc.github.io/cmathl/ (ScientificC/cmathl, archived)
 */

export const SETUP_V_PIN = 'vlang/setup-v@v1.7';

export const vEcosystemUrls = {
  vlangSite: 'https://vlang.io',
  vlangScienceSite: 'https://vlang-science.github.io/',
  vlangScienceOrg: 'https://github.com/vlang-science',
  vulpiSite: 'https://vulpi-apps.github.io/',
  vulpiRepo: 'https://github.com/vulpi-apps/vulpi',
  rxvSite: 'https://ulises-jeremias.github.io/rxv/',
  rxvRepo: 'https://github.com/ulises-jeremias/rxv',
  cmathlSite: 'https://scientificc.github.io/cmathl/',
  cmathlRepo: 'https://github.com/ScientificC/cmathl',
} as const;

export const vSourceFacts = {
  verifiedAt: '2026-12-21',
  setupV: {
    recommendedPin: SETUP_V_PIN,
    outputs: ['bin-path', 'v-bin-path', 'version', 'architecture'],
  },
  licenses: {
    website: 'MIT',
    v: 'MIT',
    vlangScience: 'MIT',
    vulpi: 'MIT',
    rxv: 'MIT',
    setupV: 'MIT',
    awesomeV: 'CC0 1.0',
    cmathl: 'MIT',
  },
} as const;

/** Preserved 6-station registry aligned with src/data/project-worlds.ts (`v` subWorlds). */
export const vProjects: VProject[] = [
  {
    id: 'v',
    title: 'V',
    shortLabel: 'v',
    description: 'Simple, fast, safe compiled language with a self-hosted compiler and C as its primary backend.',
    href: 'https://github.com/vlang/v',
    contributingHref: 'https://github.com/vlang/v/blob/master/CONTRIBUTING.md',
    issuesHref: 'https://github.com/vlang/v/issues',
    repo: 'vlang/v',
    icon: 'v',
    role: 'Organization member and compiler contributor',
    highlights: ['Self-hosted compiler · primary C backend', 'Immutable bindings by default', 'v fmt · v test · v doc'],
    license: vSourceFacts.licenses.v,
  },
  {
    id: 'vsl',
    title: 'VSL',
    shortLabel: 'vsl',
    description:
      'Scientific computing library in Vlang Science with pure-V routines and optional BLAS/LAPACK/GPU backends.',
    href: 'https://github.com/vlang-science/vsl',
    contributingHref: 'https://github.com/vlang-science/vsl/blob/main/CONTRIBUTING.md',
    issuesHref: 'https://github.com/vlang-science/vsl/issues',
    repo: 'vlang-science/vsl',
    icon: 'vsl',
    role: 'Creator and lead maintainer — moved from vlang/vsl to vlang-science/vsl',
    highlights: ['Pure-V default path', 'Optional CBLAS / LAPACKE', 'Vlang Science flagship'],
    license: vSourceFacts.licenses.vlangScience,
  },
  {
    id: 'vtl',
    title: 'VTL',
    shortLabel: 'vtl',
    description: 'Tensor, reverse-mode autograd, and neural-network library in Vlang Science backed by VSL.',
    href: 'https://github.com/vlang-science/vtl',
    contributingHref: 'https://github.com/vlang-science/vtl/blob/main/CONTRIBUTING.md',
    issuesHref: 'https://github.com/vlang-science/vtl/issues',
    repo: 'vlang-science/vtl',
    icon: 'vtl',
    role: 'Creator and lead maintainer — moved from vlang/vtl to vlang-science/vtl',
    highlights: ['Tensors & reverse-mode autograd', 'Sequential NN modules', 'Vlang Science flagship'],
    license: vSourceFacts.licenses.vlangScience,
  },
  {
    id: 'rxv',
    title: 'RxV',
    shortLabel: 'rxv',
    description: 'ReactiveX implementation for V using typed channels and composable stream operators.',
    href: 'https://github.com/ulises-jeremias/rxv',
    contributingHref: 'https://github.com/ulises-jeremias/rxv/blob/main/CONTRIBUTING.md',
    issuesHref: 'https://github.com/ulises-jeremias/rxv/issues',
    repo: 'ulises-jeremias/rxv',
    icon: 'rxv',
    role: 'Author — channels, operators, vdoc API',
    highlights: ['Channel-backed observables', 'Zero dependencies', 'API docs at rxv site'],
    license: vSourceFacts.licenses.rxv,
  },
  {
    id: 'setup-v',
    title: 'setup-v',
    shortLabel: 'setup-v',
    description: 'Official GitHub Action installing V across Linux, macOS, and Windows CI runners.',
    href: 'https://github.com/vlang/setup-v',
    contributingHref: 'https://github.com/vlang/setup-v/blob/main/CONTRIBUTING.md',
    issuesHref: 'https://github.com/vlang/setup-v/issues',
    repo: 'vlang/setup-v',
    icon: 'ci',
    role: 'Creator and code owner — CI workflow & caching',
    highlights: [SETUP_V_PIN, 'Explicit-version caching', 'Prebuilt + source fallback'],
    license: vSourceFacts.licenses.setupV,
  },
  {
    id: 'awesome-v',
    title: 'Awesome V',
    shortLabel: 'awesome',
    description: 'Community-curated catalog of libraries, tools, and resources for the V ecosystem (CC0).',
    href: 'https://github.com/vlang/awesome-v',
    contributingHref: 'https://github.com/vlang/awesome-v/blob/master/CONTRIBUTING.md',
    issuesHref: 'https://github.com/vlang/awesome-v/issues',
    repo: 'vlang/awesome-v',
    icon: 'list',
    role: 'Contributor — scientific & template listings',
    highlights: ['Community curated', 'CC0 1.0 list license'],
    license: vSourceFacts.licenses.awesomeV,
  },
];

export interface VlangScienceModule {
  id: string;
  name: string;
  accent: string;
  logo?: string;
  repoUrl: string;
  docsUrl: string;
  summaryEn: string;
  summaryEs: string;
  credit?: string;
}

export const vlangScienceModules: readonly VlangScienceModule[] = [
  {
    id: 'vsl',
    name: 'VSL',
    accent: '#0d9488',
    logo: '/media/projects/vlang-science/vsl-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vsl',
    docsUrl: 'https://vlang-science.github.io/vsl/',
    summaryEn: 'Foundational scientific computing library in pure V with optional BLAS/LAPACK backends.',
    summaryEs: 'Biblioteca base de cómputo científico en V puro con backends opcionales BLAS/LAPACK.',
  },
  {
    id: 'vtl',
    name: 'VTL',
    accent: '#6d4ec7',
    logo: '/media/projects/vlang-science/vtl-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vtl',
    docsUrl: 'https://vlang-science.github.io/vtl/',
    summaryEn: 'Tensors, broadcasting, reverse-mode autograd, and neural-network layers backed by VSL.',
    summaryEs: 'Tensores, broadcasting, diferenciación automática y capas neuronales respaldadas por VSL.',
  },
  {
    id: 'studio',
    name: 'Studio',
    accent: '#2b5b99',
    logo: '/media/projects/vlang-science/studio-logo.svg',
    repoUrl: 'https://github.com/vlang-science/studio',
    docsUrl: 'https://vlang-science.github.io/studio/',
    summaryEn: 'Interactive scientific workbench and visual experimentation environment for V.',
    summaryEs: 'Entorno visual interactivo y mesa de experimentación científica en V.',
  },
  {
    id: 'vdl',
    name: 'VDL',
    accent: '#0369a1',
    logo: '/media/projects/vlang-science/vdl-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vdl',
    docsUrl: 'https://vlang-science.github.io/vdl/',
    summaryEn: 'Data loading, tabular pipelines, and scientific dataset utilities.',
    summaryEs: 'Carga de datos, tuberías tabulares y utilidades para conjuntos científicos.',
  },
  {
    id: 'vql',
    name: 'VQL',
    accent: '#0284c7',
    logo: '/media/projects/vlang-science/vql-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vql',
    docsUrl: 'https://vlang-science.github.io/vql/',
    summaryEn: 'Composable data query layer for analytical workflows in V.',
    summaryEs: 'Capa de consultas componible para flujos analíticos en V.',
  },
  {
    id: 'vpqc',
    name: 'VPQC',
    accent: '#b45309',
    logo: '/media/projects/vlang-science/vpqc-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vpqc',
    docsUrl: 'https://vlang-science.github.io/vpqc/',
    summaryEn: 'Post-quantum cryptography primitives and benchmarks written in V.',
    summaryEs: 'Primitivas y benchmarks de criptografía post-cuántica escritos en V.',
  },
  {
    id: 'vsciml',
    name: 'VSciML',
    accent: '#be185d',
    logo: '/media/projects/vlang-science/vsciml-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vsciml',
    docsUrl: 'https://vlang-science.github.io/vsciml/',
    summaryEn: 'Scientific machine learning and differential equation solvers.',
    summaryEs: 'Aprendizaje automático científico y resolvedores de ecuaciones diferenciales.',
  },
  {
    id: 'vsim',
    name: 'VSim',
    accent: '#15803d',
    logo: '/media/projects/vlang-science/vsim-logo.svg',
    repoUrl: 'https://github.com/vlang-science/vsim',
    docsUrl: 'https://vlang-science.github.io/vsim/',
    summaryEn: 'Numerical simulation kernels and physical modeling toolkit.',
    summaryEs: 'Núcleos de simulación numérica y modelado físico en V.',
  },
  {
    id: 'langchainv',
    name: 'langchainv',
    accent: '#0d9488',
    repoUrl: 'https://github.com/vlang-science/langchainv',
    docsUrl: 'https://vlang-science.github.io/langchainv/',
    summaryEn: 'LLM workflow orchestration and structured tool chains in V.',
    summaryEs: 'Orquestación de flujos LLM y cadenas de herramientas en V.',
  },
  {
    id: 'science-mcp',
    name: 'science-mcp',
    accent: '#38bdf8',
    repoUrl: 'https://github.com/vlang-science/science-mcp',
    docsUrl: 'https://vlang-science.github.io/science-mcp/',
    summaryEn: 'Model Context Protocol server exposing Vlang Science tooling to coding agents.',
    summaryEs: 'Servidor MCP que expone herramientas de Vlang Science a agentes.',
  },
  {
    id: 'jupyter-v-kernel',
    name: 'jupyter-v-kernel',
    accent: '#6d4ec7',
    repoUrl: 'https://github.com/vlang-science/jupyter-v-kernel',
    docsUrl: 'https://vlang-science.github.io/',
    summaryEn: 'Jupyter notebook kernel for interactive V scientific sessions.',
    summaryEs: 'Kernel de Jupyter para sesiones científicas interactivas en V.',
  },
  {
    id: 'llama-v',
    name: 'llama.v',
    accent: '#b45309',
    repoUrl: 'https://github.com/vlang-science/llama.v',
    docsUrl: 'https://vlang-science.github.io/llama.v/',
    summaryEn: 'Native LLM inference in V — built by @james-yusuke inside the Vlang Science org.',
    summaryEs: 'Inferencia nativa de LLM en V — creada por @james-yusuke dentro de Vlang Science.',
    credit: '@james-yusuke',
  },
];

export const vulpiMedia = {
  hero: {
    src: '/media/projects/vulpi/vulpi-3d-hero.webp',
    width: 1200,
    height: 675,
    credit: 'vulpi-apps/website · vulpi-3d-hero.jpg · MIT',
  },
  architecture: {
    src: '/media/projects/vulpi/vulpi-3d-architecture.webp',
    width: 1200,
    height: 675,
    credit: 'vulpi-apps/website · vulpi-3d-architecture.jpg · MIT',
  },
} as const;

export const licenseEntries: VLicenseEntry[] = [
  {
    component: 'Vlang Science (14 repos)',
    license: vSourceFacts.licenses.vlangScience,
    source: 'github.com/vlang-science',
    notes:
      'Includes VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, langchainv, science-mcp, jupyter-v-kernel, and llama.v (@james-yusuke).',
  },
  {
    component: 'Vulpi',
    license: vSourceFacts.licenses.vulpi,
    source: 'github.com/vulpi-apps/vulpi',
    notes: 'Native WebView desktop framework and official website assets under MIT.',
  },
  {
    component: 'RxV',
    license: vSourceFacts.licenses.rxv,
    source: 'github.com/ulises-jeremias/rxv',
    notes: 'ReactiveX for V by Ulises Jeremias under MIT.',
  },
  {
    component: 'V & setup-v',
    license: vSourceFacts.licenses.v,
    source: 'github.com/vlang/v · github.com/vlang/setup-v',
    notes: 'V compiler and official GitHub Action under MIT.',
  },
  {
    component: 'Awesome V',
    license: vSourceFacts.licenses.awesomeV,
    source: 'github.com/vlang/awesome-v',
    notes: 'Community-curated catalog under CC0 1.0 Universal.',
  },
  {
    component: 'cmathl (archived)',
    license: vSourceFacts.licenses.cmathl,
    source: 'github.com/ScientificC/cmathl',
    notes: 'Historical C89/C90 math library that preceded VSL.',
  },
];

export function getLocalizedVLicenseEntries(locale: Locale = 'en'): VLicenseEntry[] {
  if (locale === 'en') return licenseEntries;
  return [
    {
      component: 'Vlang Science (14 repositorios)',
      license: vSourceFacts.licenses.vlangScience,
      source: 'github.com/vlang-science',
      notes:
        'Incluye VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, langchainv, science-mcp, jupyter-v-kernel y llama.v (@james-yusuke).',
    },
    {
      component: 'Vulpi',
      license: vSourceFacts.licenses.vulpi,
      source: 'github.com/vulpi-apps/vulpi',
      notes: 'Framework de escritorio WebView nativo y recursos del sitio oficial bajo MIT.',
    },
    {
      component: 'RxV',
      license: vSourceFacts.licenses.rxv,
      source: 'github.com/ulises-jeremias/rxv',
      notes: 'ReactiveX para V por Ulises Jeremias bajo MIT.',
    },
    {
      component: 'V y setup-v',
      license: vSourceFacts.licenses.v,
      source: 'github.com/vlang/v · github.com/vlang/setup-v',
      notes: 'Compilador de V y GitHub Action oficial bajo MIT.',
    },
    {
      component: 'Awesome V',
      license: vSourceFacts.licenses.awesomeV,
      source: 'github.com/vlang/awesome-v',
      notes: 'Catálogo curado por la comunidad bajo CC0 1.0 Universal.',
    },
    {
      component: 'cmathl (archivado)',
      license: vSourceFacts.licenses.cmathl,
      source: 'github.com/ScientificC/cmathl',
      notes: 'Biblioteca matemática histórica en C89/C90 que precedió a VSL.',
    },
  ];
}

export const vMeta = {
  title: 'V & Native Systems — Vlang Science, Vulpi & RxV',
  description:
    'Ulises Jeremias in the V ecosystem: Vlang Science (14 repos), Vulpi desktop framework, RxV streams, setup-v, and archived cmathl.',
  accent: '#1e5a8a',
  accentStrong: '#16446a',
  accentLight: '#55b9ff',
  accentSubtle: 'var(--world-accent-subtle)',
};

export interface VLocalizedCopy {
  eyebrow: string;
  title: string;
  lede: string;
  provenanceNote: string;
  vlangScienceEyebrow: string;
  vlangScienceTitle: string;
  vlangScienceLead: string;
  vlangScienceSiteCta: string;
  vulpiEyebrow: string;
  vulpiTitle: string;
  vulpiLead: string;
  vulpiHeroAlt: string;
  vulpiArchAlt: string;
  vulpiSiteCta: string;
  vulpiRepoCta: string;
  rxvEyebrow: string;
  rxvTitle: string;
  rxvLead: string;
  rxvSiteCta: string;
  rxvRepoCta: string;
  upstreamEyebrow: string;
  upstreamTitle: string;
  upstreamLead: string;
  cmathlEyebrow: string;
  cmathlTitle: string;
  cmathlLead: string;
  cmathlDocsCta: string;
  cmathlSuccessorCta: string;
  dockLabel: string;
  licensesTitle: string;
  portalSummaryAria: string;
  cardSiteCta: string;
  communityLabel: string;
}

const en: VLocalizedCopy = {
  eyebrow: 'V Ecosystem & Native Systems · Portfolio Showcase',
  title: 'V & Native Systems',
  lede: 'My work across the V ecosystem spans scientific computing under Vlang Science (14 repositories), native WebView desktop apps with Vulpi, reactive channels with RxV, official CI tooling (setup-v), and compiler contributions.',
  provenanceNote:
    'Vlang projects are maintained by Ulises, not owned personally; scale belongs to the ecosystem, not to personal ownership.',
  vlangScienceEyebrow: 'Vlang Science · 14 repositories (absorbed vlang/vsl & vlang/vtl)',
  vlangScienceTitle: 'Vlang Science',
  vlangScienceLead:
    'What started as VSL and VTL inside vlang/ grew into an independent 14-repository scientific organization at vlang-science.github.io — covering numerical linear algebra, tensors, autograd, data loading, cryptography, simulation, and AI tooling (including llama.v by @james-yusuke).',
  vlangScienceSiteCta: 'Explore vlang-science.github.io',
  vulpiEyebrow: 'Vulpi Apps · v0.20.1 · Obsidian Forge & Foxfire',
  vulpiTitle: 'Vulpi Desktop Framework',
  vulpiLead:
    'A native WebView desktop application framework written in V with single-binary packaging, multi-language bindings, and a bilingual official site at vulpi-apps.github.io.',
  vulpiHeroAlt: 'Vulpi 3D foxfire and obsidian hero visual from vulpi-apps.github.io',
  vulpiArchAlt: 'Vulpi 3D architecture diagram illustrating native WebView host and V core',
  vulpiSiteCta: 'Visit vulpi-apps.github.io',
  vulpiRepoCta: 'vulpi-apps/vulpi on GitHub',
  rxvEyebrow: 'Reactive Streams in V · ulises-jeremias/rxv',
  rxvTitle: 'RxV',
  rxvLead:
    'A zero-dependency ReactiveX library for V built on typed Go-style channels (chan Item[T]). Rather than duplicating its operator manual here, full API signatures live in the generated vdoc reference.',
  rxvSiteCta: 'Read RxV API reference',
  rxvRepoCta: 'ulises-jeremias/rxv on GitHub',
  upstreamEyebrow: 'Compiler, CI & Community',
  upstreamTitle: 'Selected V ecosystem projects',
  upstreamLead:
    'Repositories where I contribute or maintain core tooling — links group ecosystem work and do not indicate dependencies.',
  cmathlEyebrow: 'Archived C Predecessor (2018–2020)',
  cmathlTitle: 'ScientificC/cmathl',
  cmathlLead:
    'Pure-C (C89/C90) portable mathematical library (808 commits, 56★) that preceded my V scientific libraries and directly informed VSL’s early design.',
  cmathlDocsCta: 'Read archived cmathl docs',
  cmathlSuccessorCta: 'See successor VSL',
  dockLabel: 'Explore canonical V sites & community',
  licensesTitle: 'Licenses',
  portalSummaryAria: 'Canonical V websites',
  cardSiteCta: 'Site',
  communityLabel: 'Community',
};

const es: VLocalizedCopy = {
  eyebrow: 'Ecosistema V y Sistemas Nativos · Portafolio',
  title: 'V y Sistemas Nativos',
  lede: 'Mi trabajo en el ecosistema V abarca cómputo científico bajo Vlang Science (14 repositorios), aplicaciones desktop nativas con WebView en Vulpi, flujos reactivos con RxV, integración continua oficial (setup-v) y aportes al compilador.',
  provenanceNote:
    'Los proyectos bajo vlang son mantenidos por Ulises, no de propiedad personal; la escala pertenece al ecosistema.',
  vlangScienceEyebrow: 'Vlang Science · 14 repositorios (absorbió vlang/vsl y vlang/vtl)',
  vlangScienceTitle: 'Vlang Science',
  vlangScienceLead:
    'Lo que comenzó con VSL y VTL dentro de vlang/ evolucionó a una organización científica independiente de 14 repositorios en vlang-science.github.io — abarcando álgebra lineal, tensores, diferenciación automática, datos, criptografía post-cuántica, simulación e IA (incluido llama.v por @james-yusuke).',
  vlangScienceSiteCta: 'Explorar vlang-science.github.io',
  vulpiEyebrow: 'Vulpi Apps · v0.20.1 · Forja Obsidiana y Foxfire',
  vulpiTitle: 'Framework Desktop Vulpi',
  vulpiLead:
    'Framework nativo de escritorio sobre WebView escrito en V, con empaquetado en binario único, bindings multilenguaje y sitio oficial bilingüe en vulpi-apps.github.io.',
  vulpiHeroAlt: 'Render 3D oficial de Vulpi en estética foxfire y obsidiana',
  vulpiArchAlt: 'Diagrama 3D de arquitectura de Vulpi mostrando host WebView nativo y núcleo en V',
  vulpiSiteCta: 'Visitar vulpi-apps.github.io',
  vulpiRepoCta: 'vulpi-apps/vulpi en GitHub',
  rxvEyebrow: 'Flujos Reactivos en V · ulises-jeremias/rxv',
  rxvTitle: 'RxV',
  rxvLead:
    'Implementación ReactiveX sin dependencias para V sobre canales tipados (chan Item[T]). En lugar de duplicar acá las tablas de operadores, la referencia completa vive en su documentación vdoc.',
  rxvSiteCta: 'Abrir referencia API de RxV',
  rxvRepoCta: 'ulises-jeremias/rxv en GitHub',
  upstreamEyebrow: 'Compilador, CI y Comunidad',
  upstreamTitle: 'Proyectos seleccionados del ecosistema V',
  upstreamLead: 'Repositorios donde contribuyo o mantengo herramientas centrales del ecosistema V.',
  cmathlEyebrow: 'Predecesor en C Archivado (2018–2020)',
  cmathlTitle: 'ScientificC/cmathl',
  cmathlLead:
    'Biblioteca matemática portable en C puro (C89/C90, 808 commits) que precedió a mis bibliotecas en V e inspiró el diseño inicial de VSL.',
  cmathlDocsCta: 'Ver documentación archivada',
  cmathlSuccessorCta: 'Continuar al sucesor VSL',
  dockLabel: 'Explorar sitios oficiales en V y comunidad',
  licensesTitle: 'Licencias',
  portalSummaryAria: 'Sitios oficiales en V',
  cardSiteCta: 'Sitio',
  communityLabel: 'Comunidad',
};

export function getLocalizedVContent(locale: Locale = 'en'): VLocalizedCopy {
  return locale === 'es' ? es : en;
}

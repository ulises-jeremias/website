import type { Locale } from '@/i18n/types.js';
import { familyCatalogs } from './catalogs.js';
import { buildCreateAwesomeCommand } from '../lib/buildCommand.js';
import type {
  ComparisonRow,
  CompositionExample,
  ContributionStep,
  CreateAwesomeVariant,
  DistributionChannel,
  FamilyIntro,
} from '../types/index.js';

export const familyIntro: FamilyIntro = {
  title: 'One command. Any stack.',
  lead: 'A family of CLIs built since 2020 around one composable model: templates + addons that write real source files you own, with zero hidden runtime.',
  principle: 'Real files. No hidden runtime. No lock-in.',
};

export const catalogTotals = {
  node: { templates: familyCatalogs.node.templateCount, addons: familyCatalogs.node.addonCount },
  python: { templates: familyCatalogs.python.templateCount, addons: familyCatalogs.python.addonCount },
  v: { templates: familyCatalogs.v.templateCount, addons: familyCatalogs.v.addonCount },
  rust: { templates: familyCatalogs.rust.templateCount, addons: familyCatalogs.rust.addonCount },
  sources: {
    node: familyCatalogs.node.source,
    python: familyCatalogs.python.source,
    v: familyCatalogs.v.source,
    rust: familyCatalogs.rust.source,
  },
} as const;

export const distributionChannels: DistributionChannel[] = [
  {
    id: 'npm',
    label: 'npm create',
    command: 'npm create awesome-node-app@latest my-app',
    note: 'Node — primary channel',
  },
  {
    id: 'uvx',
    label: 'uvx',
    command: 'uvx create-awesome-python-app@latest my-app',
    note: 'Python — uv native',
  },
  {
    id: 'cva-release',
    label: 'create-vlang-app',
    command: 'curl -fsSL https://create-awesome-vlang-app.vercel.app/install.sh | sh',
    note: 'V — release binary & AUR',
  },
  {
    id: 'cargo',
    label: 'cargo install',
    command: 'cargo install create-awesome-rust-app',
    note: 'Rust — crates.io (binary: create-rust-app)',
  },
];

export function getLocalizedDistributionChannels(locale: Locale = 'en'): DistributionChannel[] {
  if (locale === 'en') return distributionChannels;
  const esNotes: Record<string, string> = {
    npm: 'Node — canal principal',
    uvx: 'Python — nativo con uv',
    'cva-release': 'V — binario de release y AUR',
    cargo: 'Rust — crates.io (binario: create-rust-app)',
  };
  return distributionChannels.map((channel) => ({
    ...channel,
    note: esNotes[channel.id] ?? channel.note,
  }));
}

export const variants: CreateAwesomeVariant[] = [
  {
    id: 'node',
    label: 'Node',
    title: 'create-awesome-node-app',
    description: 'Frontend, backend, full-stack, monorepo, and AI starters — the most mature family member.',
    status: 'stable',
    accent: '#9a6200',
    accentLight: '#fbbf24',
    bg: '#FFFBEB',
    install: 'npm create awesome-node-app@latest my-app',
    href: 'https://create-awesome-node-app.vercel.app',
    repo: 'Create-Node-App/create-node-app',
    templates: familyCatalogs.node.templates,
    addons: familyCatalogs.node.addons,
  },
  {
    id: 'python',
    label: 'Python',
    title: 'create-awesome-python-app',
    description: 'FastAPI, Django, CLI, and worker templates distributed via uvx and PyPI.',
    status: 'beta',
    accent: '#1e5a8a',
    accentLight: '#3b82f6',
    bg: '#EFF6FF',
    install: 'uvx create-awesome-python-app@latest my-app',
    href: 'https://create-awesome-python-app.vercel.app',
    repo: 'Create-Python-App/create-python-app',
    templates: familyCatalogs.python.templates,
    addons: familyCatalogs.python.addons,
  },
  {
    id: 'v',
    label: 'V',
    title: 'create-vlang-app',
    description: 'V web, CLI, VSL, VTL, and RxV starters with native release binaries and AUR.',
    status: 'beta',
    accent: '#6b4a9c',
    accentLight: '#a78bfa',
    bg: '#F5F3FF',
    install: 'curl -fsSL https://create-awesome-vlang-app.vercel.app/install.sh | sh',
    href: 'https://create-awesome-vlang-app.vercel.app',
    repo: 'Create-Vlang-App/create-vlang-app',
    templates: familyCatalogs.v.templates,
    addons: familyCatalogs.v.addons,
  },
  {
    id: 'rust',
    label: 'Rust',
    title: 'create-awesome-rust-app',
    description: 'Axum, Tonic, CLI, and Leptos starters packaged on crates.io and GitHub.',
    status: 'beta',
    accent: '#b7410e',
    accentLight: '#fb923c',
    bg: '#FFF7ED',
    install: 'cargo install create-awesome-rust-app',
    href: 'https://crates.io/crates/create-awesome-rust-app',
    repo: 'Create-Rust-App/create-rust-app',
    templates: familyCatalogs.rust.templates,
    addons: familyCatalogs.rust.addons,
  },
];

/** Consumed by compatibility.test.ts */
export const compositionExamples: CompositionExample[] = [
  {
    id: 'node-fullstack',
    title: 'Node SaaS AI',
    variant: 'node',
    template: 'nextjs-starter',
    addons: ['nextjs-tailwindcss', 'nextjs-drizzle-postgres'],
    command: buildCreateAwesomeCommand({
      family: 'node',
      projectName: 'my-app',
      template: 'nextjs-starter',
      addons: ['nextjs-tailwindcss', 'nextjs-drizzle-postgres'],
    }),
  },
  {
    id: 'python-api',
    title: 'Python API',
    variant: 'python',
    template: 'fastapi-starter',
    addons: ['github-setup', 'fastapi-sqlalchemy', 'pre-commit'],
    command: buildCreateAwesomeCommand({
      family: 'python',
      projectName: 'my-api',
      template: 'fastapi-starter',
      addons: ['github-setup', 'fastapi-sqlalchemy', 'pre-commit'],
    }),
  },
  {
    id: 'v-web',
    title: 'V Web',
    variant: 'v',
    template: 'web-server',
    addons: ['v-sqlite', 'v-docker'],
    command: buildCreateAwesomeCommand({
      family: 'v',
      projectName: 'my-vapp',
      template: 'web-server',
      addons: ['v-sqlite', 'v-docker'],
    }),
  },
  {
    id: 'rust-api',
    title: 'Rust API',
    variant: 'rust',
    template: 'axum-starter',
    addons: ['all-github-setup', 'axum-sqlx'],
    command: buildCreateAwesomeCommand({
      family: 'rust',
      projectName: 'my-api',
      template: 'axum-starter',
      addons: ['all-github-setup', 'axum-sqlx'],
    }),
  },
];

export const contributionSteps: ContributionStep[] = [
  {
    step: 1,
    title: 'Pick a language CLI',
    description: 'Each family keeps its own template & addon repository (cna/cpa/cva/cra-templates).',
  },
  {
    step: 2,
    title: 'Add a template or addon slice',
    description: 'Submit a PR with schema metadata and verified defaults to the upstream template repo.',
    href: 'https://github.com/Create-Node-App/cna-templates',
  },
  {
    step: 3,
    title: 'Explore live catalogs',
    description: 'Interactive template pickers and full documentation live on each project website.',
  },
];

export function getLocalizedContributionSteps(locale: Locale = 'en'): ContributionStep[] {
  if (locale === 'en') return contributionSteps;
  return [
    {
      step: 1,
      title: 'Elegí un CLI por lenguaje',
      description: 'Cada familia mantiene su propio repositorio de plantillas y addons (cna/cpa/cva/cra-templates).',
    },
    {
      step: 2,
      title: 'Sumá una plantilla o módulo addon',
      description:
        'Enviá un PR con metadatos del esquema y valores por defecto verificados al repositorio correspondiente.',
      href: 'https://github.com/Create-Node-App/cna-templates',
    },
    {
      step: 3,
      title: 'Explorá los catálogos en vivo',
      description:
        'Los selectores interactivos de plantillas y la documentación completa viven en el sitio de cada proyecto.',
    },
  ];
}

export const comparisonRows: ComparisonRow[] = [
  {
    feature: 'Install',
    node: 'npm create',
    python: 'uvx / pipx',
    v: 'release binary / AUR / brew',
    rust: 'cargo / AUR / brew',
  },
  {
    feature: 'Templates',
    node: String(catalogTotals.node.templates),
    python: String(catalogTotals.python.templates),
    v: `${catalogTotals.v.templates} (beta)`,
    rust: `${catalogTotals.rust.templates} (beta)`,
  },
  {
    feature: 'Addons',
    node: `${catalogTotals.node.addons} extensions`,
    python: String(catalogTotals.python.addons),
    v: String(catalogTotals.v.addons),
    rust: `${catalogTotals.rust.addons} extensions`,
  },
];

export interface CreateAwesomeEchoCard {
  id: 'node' | 'python' | 'v' | 'rust';
  aestheticId: string;
  title: string;
  eyebrow: string;
  summaryEn: string;
  summaryEs: string;
  roleEn: string;
  roleEs: string;
  repoOnly?: boolean;
  websiteUrl: string;
  repoUrl: string;
  media: {
    src: string;
    width: number;
    height: number;
    altEn: string;
    altEs: string;
    credit: string;
  };
  tags: readonly string[];
  accent: string;
}

export const createAwesomeCards: readonly CreateAwesomeEchoCard[] = [
  {
    id: 'node',
    aestheticId: 'create-awesome',
    title: 'Create Awesome Node App',
    eyebrow: `${catalogTotals.node.templates} templates · ${catalogTotals.node.addons} addons`,
    summaryEn:
      'The flagship TypeScript/Node.js scaffolder (91★) covering Next.js, NestJS, Vite, Monorepos, and AI SDKs. Absorbed the earlier react-webpack-starter.',
    summaryEs:
      'El generador principal en TypeScript/Node.js (91★) para Next.js, NestJS, Vite, monorepos y AI SDKs. Absorbió al antiguo react-webpack-starter.',
    roleEn: 'Creator & maintainer · Create-Node-App',
    roleEs: 'Creador y mantenedor · Create-Node-App',
    websiteUrl: 'https://create-awesome-node-app.vercel.app',
    repoUrl: 'https://github.com/Create-Node-App/create-node-app',
    media: {
      src: '/media/projects/create-awesome/cna-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome Node App editorial card in amber-gold and neutral slate',
      altEs: 'Tarjeta de Create Awesome Node App en tono ámbar dorado y pizarra',
      credit: 'Create-Node-App/website · og-default.png · MIT',
    },
    tags: ['Node.js', 'npm create', 'TypeScript', 'Next.js'],
    accent: '#fbbf24',
  },
  {
    id: 'python',
    aestheticId: 'create-awesome',
    title: 'Create Awesome Python App',
    eyebrow: `${catalogTotals.python.templates} templates · ${catalogTotals.python.addons} addons`,
    summaryEn:
      'Composable Python scaffolder for FastAPI, Django, CLI, and Celery workers — distributed via uvx and PyPI.',
    summaryEs:
      'Generador componible para Python con FastAPI, Django, CLI y workers Celery — distribuido por uvx y PyPI.',
    roleEn: 'Creator & maintainer · Create-Python-App',
    roleEs: 'Creador y mantenedor · Create-Python-App',
    websiteUrl: 'https://create-awesome-python-app.vercel.app',
    repoUrl: 'https://github.com/Create-Python-App/create-python-app',
    media: {
      src: '/media/projects/create-awesome/cpa-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome Python App blueprint blue card',
      altEs: 'Tarjeta azul técnico de Create Awesome Python App',
      credit: 'Create-Python-App/website · og-default.png · MIT',
    },
    tags: ['Python', 'uvx', 'FastAPI', 'Django'],
    accent: '#3b82f6',
  },
  {
    id: 'v',
    aestheticId: 'create-awesome',
    title: 'Create Awesome V App',
    eyebrow: `${catalogTotals.v.templates} templates · ${catalogTotals.v.addons} addons`,
    summaryEn: 'Native V scaffolder pairing web/CLI starters with Vlang Science (VSL/VTL) and RxV templates.',
    summaryEs: 'Generador nativo en V que combina plantillas web/CLI con starters de Vlang Science (VSL/VTL) y RxV.',
    roleEn: 'Creator & maintainer · Create-Vlang-App',
    roleEs: 'Creador y mantenedor · Create-Vlang-App',
    websiteUrl: 'https://create-awesome-vlang-app.vercel.app',
    repoUrl: 'https://github.com/Create-Vlang-App/create-vlang-app',
    media: {
      src: '/media/projects/create-awesome/cva-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome V App cobalt and violet visual card',
      altEs: 'Tarjeta visual cobalto y violeta de Create Awesome V App',
      credit: 'Create-Vlang-App/website · og-default.png · MIT',
    },
    tags: ['V', 'create-vlang-app', 'VSL', 'RxV'],
    accent: '#a78bfa',
  },
  {
    id: 'rust',
    aestheticId: 'create-awesome',
    title: 'Create Awesome Rust App',
    eyebrow: `${catalogTotals.rust.templates} templates · ${catalogTotals.rust.addons} addons`,
    summaryEn: 'Axum, Tonic, CLI, and Leptos scaffolding CLI written in Rust and published on crates.io and GitHub.',
    summaryEs: 'CLI de scaffolding para Axum, Tonic, CLI y Leptos escrito en Rust y publicado en crates.io y GitHub.',
    roleEn: 'Creator & maintainer · Create-Rust-App',
    roleEs: 'Creador y mantenedor · Create-Rust-App',
    repoOnly: true,
    websiteUrl: 'https://crates.io/crates/create-awesome-rust-app',
    repoUrl: 'https://github.com/Create-Rust-App/create-rust-app',
    media: {
      src: '/media/create-awesome/cra-hero.svg',
      width: 1280,
      height: 640,
      altEn: 'Create Awesome Rust App hero illustration in terracotta orange',
      altEs: 'Ilustración de Create Awesome Rust App en naranja terracota',
      credit: 'Create-Rust-App · cra-hero.svg · MIT',
    },
    tags: ['Rust', 'crates.io', 'Axum', 'Tonic'],
    accent: '#fb923c',
  },
];

export function getLocalizedCreateAwesomeCopy(locale: Locale = 'en') {
  return locale === 'es'
    ? {
        eyebrow: 'Create Awesome · Retrospectiva del Portafolio',
        title: 'Un modelo componible, cuatro lenguajes',
        problem:
          'Cada lenguaje repite las mismas discusiones al arrancar un proyecto: linters, pruebas, Docker, CI y estructura de carpetas.',
        lede: 'Desde 2020 diseñé una arquitectura única (runtime + template + addons → archivos reales sin magia oculta) y la llevé a Node.js, Python, V y Rust. Cada CLI tiene su propio sitio y catálogo; esta página documenta la historia y enlaza afuera.',
        provenanceNote: 'Una familia de scaffolding componible creada y mantenida por Ulises en cuatro organizaciones.',
        cardsEyebrow: 'Cuatro variantes con identidad propia',
        cardsTitle: 'Portales por lenguaje',
        cardsLead: 'Visitá el sitio oficial (o crate/repositorio en Rust) para usar los selectores completos.',
        lineageEyebrow: 'Linaje archivado desde 2020',
        lineageTitle: 'react-webpack-starter → Create Awesome Node App',
        lineageBody:
          'El proyecto comenzó en 2020 como react-webpack-starter (luego create-react-webpack-app). Al generalizar el motor de plantillas + addons nació Create Awesome Node App, que absorbió a ambos repositorios archivados.',
        lineageRepo1: 'ulises-jeremias/react-webpack-starter',
        lineageRepo2: 'Create-Node-App/create-react-webpack-app',
        channelsTitle: 'Canales de instalación principales',
        stepsTitle: 'Cómo contribuir',
        dockLabel: 'Sitios oficiales de Create Awesome',
        ledgerAria: 'Totales del catálogo de Create Awesome',
        ledgerTitle: 'Totales del catálogo · plantillas + addons',
        ledgerNote:
          'Instantáneas verificadas · los selectores interactivos completos viven en el sitio de cada proyecto',
        communityLabel: 'Comunidad',
      }
    : {
        eyebrow: 'Create Awesome · Portfolio Retrospective',
        title: familyIntro.title,
        problem:
          'Every language ecosystem wastes the first day re-assembling linting, testing, CI, Docker, and folder structure from scratch.',
        lede: 'Since 2020 I applied one composable scaffolding model (runtime + template + addons → real files you own, zero hidden runtime) across Node.js, Python, V, and Rust. Each CLI owns its own site and interactive catalog; this page frames the engineering story and links out.',
        provenanceNote:
          'One composable scaffolding family across Node.js, Python, V, and Rust — created and maintained by Ulises across four organizations.',
        cardsEyebrow: 'Four language ecosystems',
        cardsTitle: 'Variant portals',
        cardsLead:
          'Each card echoes its own brand palette and links directly to its live site or crates.io/GitHub home.',
        lineageEyebrow: 'Archived lineage since 2020',
        lineageTitle: 'react-webpack-starter → Create Awesome Node App',
        lineageBody:
          'The family began in 2020 as react-webpack-starter (then create-react-webpack-app). Generalizing that CLI into templates + composable addons produced Create Awesome Node App, which absorbed both archived predecessors.',
        lineageRepo1: 'ulises-jeremias/react-webpack-starter',
        lineageRepo2: 'Create-Node-App/create-react-webpack-app',
        channelsTitle: 'Primary distribution channels',
        stepsTitle: 'How to contribute',
        dockLabel: 'Canonical Create Awesome sites',
        ledgerAria: 'Create Awesome catalog totals',
        ledgerTitle: 'Catalog totals · templates + addons',
        ledgerNote: 'Verified snapshots · full interactive pickers live on each project site',
        communityLabel: 'Community',
      };
}

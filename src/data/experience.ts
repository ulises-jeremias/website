import { z } from 'astro/zod';
import type { Locale } from '@/i18n/types.js';

export const localizedTextSchema = z.object({
  en: z.string().min(1),
  es: z.string().min(1),
});

export const nanlabsAreaSchema = z.object({
  id: z.string().min(1),
  title: localizedTextSchema,
  summary: localizedTextSchema,
  repos: z.array(
    z.object({
      name: z.string().min(1),
      fullName: z.string().min(1),
      url: z.string().url(),
      role: localizedTextSchema,
      note: localizedTextSchema,
    }),
  ),
});

export const publicationSchema = z.object({
  id: z.string().min(1),
  year: z.number().int(),
  title: z.string().min(1),
  venue: z.string().min(1),
  authors: z.string().min(1),
  doi: z.string().min(1),
  url: z.string().url(),
});

export const talkSchema = z.object({
  id: z.string().min(1),
  venue: z.string().min(1),
  title: z.string().min(1),
  language: z.enum(['es', 'en']),
  summary: localizedTextSchema,
});

export const upstreamHighlightSchema = z.object({
  repo: z.string().min(1),
  url: z.string().url(),
  prCount: z.number().int().positive(),
  highlight: localizedTextSchema,
  evidenceUrl: z.string().url(),
  period: z.string().min(1),
});

export type LocalizedText = z.infer<typeof localizedTextSchema>;
export type NanlabsArea = z.infer<typeof nanlabsAreaSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Talk = z.infer<typeof talkSchema>;
export type UpstreamHighlight = z.infer<typeof upstreamHighlightSchema>;

export const careerSummary = {
  fullName: 'Ulises Jeremias Cornejo Fandos',
  displayName: 'Ulises Jeremias',
  role: {
    en: 'Solutions Architect & Architecture Practice Leader at NaNLABS',
    es: 'Arquitecto de Soluciones y Líder de Práctica de Arquitectura en NaNLABS',
  },
  subRole: {
    en: 'V Core Team Member · Open-Source Systems & Developer Tooling Builder',
    es: 'Miembro del Core Team de V · Constructor de Sistemas y Herramientas Open Source',
  },
  location: 'La Plata, Buenos Aires, Argentina',
  email: 'ulisescf.24@gmail.com',
  orcid: {
    id: '0000-0003-1474-2083',
    url: 'https://orcid.org/0000-0003-1474-2083',
  },
  verifiedAt: '2026-12-29',
  bio: {
    en: 'I lead software architecture practices at NaNLABS and build open-source systems across AI agent runtimes, native desktop frameworks, Linux operating systems, and scientific computing in V.',
    es: 'Lidero prácticas de arquitectura de software en NaNLABS y construyo sistemas open source que abarcan runtimes de agentes IA, frameworks de escritorio nativos, sistemas operativos Linux y cómputo científico en V.',
  },
  confidentialityNote: {
    en: 'Client architectures, private repositories, and commercial engagements at NaNLABS remain strictly confidential. Everything presented here reflects publicly verifiable open-source repositories, reference architectures, and community contributions.',
    es: 'Las arquitecturas de clientes, los repositorios privados y los proyectos comerciales en NaNLABS son estrictamente confidenciales. Todo lo presentado aquí refleja repositorios open source públicos, arquitecturas de referencia y contribuciones verificables.',
  },
  verifiedFootprint: {
    publicMergedPrsTotal: '8,469',
    nanlabsPublicReposContributed: 29,
    nanlabsTopContributorRepos: 21,
    nanlabsCommits: '3,410',
    nanlabsMergedPrs: 238,
    nanlabsNpmPackages: 4,
    aurPackagesMaintained: 25,
    npmPackagesMaintained: 92,
    vlangMergedPrs: 64,
    vCompilerMergedPrs: 37,
    externalMergedPrs: 126,
    externalReposCount: 37,
  },
} as const;

export const experienceEntries = [
  {
    id: 'nanlabs-architecture',
    organization: 'NaNLABS',
    orgUrl: 'https://www.nan-labs.com/',
    githubOrgUrl: 'https://github.com/nanlabs',
    role: {
      en: 'Solutions Architect & Architecture Practice Leader',
      es: 'Arquitecto de Soluciones y Líder de Práctica de Arquitectura',
    },
    period: {
      en: 'Public open-source leadership verified 2022 to present',
      es: 'Liderazgo open source público verificado desde 2022 hasta hoy',
    },
    scope: {
      en: 'Architecture practice leadership, cloud and AI system design, engineering enablement, and open-source reference ecosystems.',
      es: 'Liderazgo de práctica de arquitectura, diseño de sistemas cloud e IA, habilitación de ingeniería y ecosistemas open source de referencia.',
    },
    highlights: {
      en: [
        'Lead NaNLABS public open-source reference repositories and engineering boilerplates indexed in nanlabs/awesome-nan across 29 public repositories (rank #1 contributor in 21, 3,410 commits, 238 merged PRs).',
        'Architected reusable cloud infrastructure foundations (devops-reference, terraform-aws-starter, terraform-aws-modules) and AWS Glue v5 Medallion + Iceberg data engineering starters.',
        'Drove AI-native and agentic engineering enablement via nanlabs/agent-toolkit (49 merged PRs) and nanlabs/data-ai-reference (322 commits covering LangGraph, RAG, evaluation, and geospatial data).',
        'Authored five public role-based engineering hiring challenges spanning Cloud Infrastructure, Cloud Data, Full-Stack AI Workflows, Music Licensing, and QA Automation, plus org-wide Danger/CI governance.',
      ],
      es: [
        'Liderazgo de repositorios de referencia y boilerplates públicos de NaNLABS indexados en nanlabs/awesome-nan en 29 repositorios públicos (contribuidor #1 en 21, 3.410 commits y 238 PRs integrados).',
        'Arquitectura de cimientos reutilizables en la nube (devops-reference, terraform-aws-starter, terraform-aws-modules) y starters de ingeniería de datos con AWS Glue v5 Medallion + Iceberg.',
        'Impulso de ingeniería AI-native y agéntica mediante nanlabs/agent-toolkit (49 PRs integrados) y nanlabs/data-ai-reference (322 commits cubriendo LangGraph, RAG, evaluación y datos geoespaciales).',
        'Autoría de cinco desafíos públicos de contratación técnica (Cloud Infra, Cloud Data, Full-Stack AI, Licensing y QA Automation) y gobernanza CI/Danger a nivel de organización.',
      ],
    },
  },
  {
    id: 'vlang-core-science',
    organization: 'The V Programming Language & Vlang Science',
    orgUrl: 'https://vlang-science.github.io/',
    githubOrgUrl: 'https://github.com/vlang-science',
    role: {
      en: 'V Core Team Member · Founder & Co-Owner of Vlang Science',
      es: 'Miembro del Core Team de V · Fundador y Co-Propietario de Vlang Science',
    },
    period: {
      en: '2019 to present',
      es: '2019 hasta hoy',
    },
    scope: {
      en: 'Compiler/stdlib contributions, CI infrastructure, scientific computing, machine learning, quantum simulation, and post-quantum cryptography in pure V.',
      es: 'Contribuciones al compilador y biblioteca estándar, infraestructura CI, cómputo científico, aprendizaje automático, simulación cuántica y criptografía post-cuántica en V puro.',
    },
    highlights: {
      en: [
        '64 merged PRs across github.com/vlang, including 37 in vlang/v (created vlib/context, pure-V vlib/math rewrite, vlib/simd splitting, sync.stdatomic, vlib/dl.DynamicLibLoader, and CI build caching) and 6 Wayland/Linux PRs in vlang/ui.',
        'Creator, sole CODEOWNER, and lead maintainer of vlang/setup-v, the official GitHub Action for bootstrapping V in CI.',
        'Founded Vlang Science (co-owned with @medvednikov) and created 10 of its 11 core libraries: VSL (412 stars), VTL (176 stars), LangChainV, VDL, VQL, VPQC, VSciML, VSim, Science MCP, and Vlang Science Studio (native Vulpi desktop app). Co-maintains llama.v alongside creator @james-yusuke.',
      ],
      es: [
        '64 PRs integrados en github.com/vlang, incluyendo 37 en vlang/v (creación de vlib/context, reescritura en V puro de vlib/math, vlib/simd, sync.stdatomic, DynamicLibLoader y caché de CI) y 6 PRs de Wayland/Linux en vlang/ui.',
        'Creador, CODEOWNER único y mantenedor principal de vlang/setup-v, la GitHub Action oficial para instalar V en CI.',
        'Fundador de Vlang Science (junto a @medvednikov) y creador de 10 de sus 11 bibliotecas centrales: VSL (412 estrellas), VTL (176 estrellas), LangChainV, VDL, VQL, VPQC, VSciML, VSim, Science MCP y Vlang Science Studio. Co-mantenedor de llama.v junto a su creador @james-yusuke.',
      ],
    },
  },
  {
    id: 'veasel-vulpi-hornero',
    organization: 'Veasel Labs · HorneroOS · Vulpi · Create Awesome',
    orgUrl: 'https://www.veasel.dev/',
    githubOrgUrl: 'https://github.com/ulises-jeremias',
    role: {
      en: 'Creator & Lead Systems Architect',
      es: 'Creador y Arquitecto Principal de Sistemas',
    },
    period: {
      en: '2019 to present',
      es: '2019 hasta hoy',
    },
    scope: {
      en: 'Interconnected local-first developer products built in public with MIT licensing and multi-channel packaging (AUR, Homebrew, npm, PyPI, crates.io).',
      es: 'Productos interconectados local-first para desarrolladores construidos en público con licencia MIT y distribución multicanal (AUR, Homebrew, npm, PyPI, crates.io).',
    },
    highlights: {
      en: [
        'Veasel Labs & Agent Toolkit: local-first V agent runtime (SQLite WAL, Vulpi Desktop, OpenTUI, 3-OS sandboxes) paired with a portable cross-agent catalog of 130 skills, 26 agent personas, 11 loops, and 16 MCP templates.',
        'HorneroOS & HorneroConfig: Arch-based Wayland desktop OS across 12 public repos (Desktop, Studio, and Gaming editions, Quickshell Qt6 desktop, V-native horneroctl CLI, Calamares live ISO) grown from 137-star dotfiles.',
        'Vulpi & Emerging Pure-V Systems: lead author of Vulpi (native OS WebView desktop/mobile framework with 1.37 MiB minimal binary), creator of Kestrel (pure-V TypeScript 7.x compiler/LSP), and core contributor/ecosystem maintainer of Witty Terminal.',
        'Create Awesome: composable scaffolding CLIs across Node.js, Python, V, and Rust totaling 40 templates and 124 extensions, plus 25 AUR packages and 92 npm packages maintained publicly.',
      ],
      es: [
        'Veasel Labs y Agent Toolkit: runtime local-first de agentes en V (SQLite WAL, escritorio Vulpi, OpenTUI, sandboxes en 3 sistemas operativos) junto a un catálogo portable de 130 skills, 26 agentes, 11 loops y 16 plantillas MCP.',
        'HorneroOS y HorneroConfig: sistema operativo Wayland basado en Arch en 12 repositorios públicos (ediciones Desktop, Studio y Gaming, shell Quickshell/Qt6, CLI horneroctl en V e ISO Calamares) evolucionado desde dotfiles con 137 estrellas.',
        'Vulpi y sistemas emergentes en V puro: autor principal de Vulpi (framework nativo WebView con binario mínimo de 1,37 MiB), creador de Kestrel (compilador/LSP TypeScript 7.x en V) y contribuidor/mantenedor del ecosistema Witty Terminal.',
        'Create Awesome: CLIs de scaffolding componible para Node.js, Python, V y Rust con 40 plantillas y 124 extensiones, además de 25 paquetes en AUR y 92 paquetes en npm.',
      ],
    },
  },
] as const;

export const nanlabsAreas: readonly NanlabsArea[] = [
  {
    id: 'ai-agentic',
    title: { en: 'AI & Agentic Engineering', es: 'IA e Ingeniería Agéntica' },
    summary: {
      en: 'Portable agent skills, MCP workflows, LangGraph serverless patterns, RAG evaluation, and self-guided AI engineering labs.',
      es: 'Skills portables para agentes, flujos MCP, patrones serverless con LangGraph, evaluación RAG y laboratorios autoguiados de IA.',
    },
    repos: [
      {
        name: 'agent-toolkit',
        fullName: 'nanlabs/agent-toolkit',
        url: 'https://github.com/nanlabs/agent-toolkit',
        role: { en: '#1 contributor · 49 merged PRs', es: 'Contribuidor #1 · 49 PRs integrados' },
        note: {
          en: 'NaNLABS skills, plugins, and MCP workflows across Claude Code, Cursor, Copilot, and OpenCode.',
          es: 'Skills, plugins y flujos MCP de NaNLABS para Claude Code, Cursor, Copilot y OpenCode.',
        },
      },
      {
        name: 'data-ai-reference',
        fullName: 'nanlabs/data-ai-reference',
        url: 'https://github.com/nanlabs/data-ai-reference',
        role: { en: '#1 contributor · 322 commits', es: 'Contribuidor #1 · 322 commits' },
        note: {
          en: 'Reference hub for AI agents, RAG, LangGraph serverless, evaluation, and geospatial data.',
          es: 'Hub de referencia para agentes IA, RAG, LangGraph serverless, evaluación y datos geoespaciales.',
        },
      },
      {
        name: 'nan-ai-engineering-labs',
        fullName: 'nanlabs/nan-ai-engineering-labs',
        url: 'https://github.com/nanlabs/nan-ai-engineering-labs',
        role: { en: 'Lab Charter & contributor', es: 'Lab Charter y contribuidor' },
        note: {
          en: 'Self-guided AI/ML engineering curriculum (18 modules across GenAI and MLOps).',
          es: 'Programa autoguiado de ingeniería IA/ML (18 módulos de GenAI y MLOps).',
        },
      },
    ],
  },
  {
    id: 'cloud-devops',
    title: { en: 'Cloud Infrastructure, Terraform & DevOps', es: 'Infraestructura Cloud, Terraform y DevOps' },
    summary: {
      en: 'Security-first AWS Terraform modules, starter kits, Kubernetes/Docker blueprints, and CI/CD reference architectures.',
      es: 'Módulos AWS Terraform orientados a seguridad, starters, planos de Kubernetes/Docker y arquitecturas de referencia CI/CD.',
    },
    repos: [
      {
        name: 'devops-reference',
        fullName: 'nanlabs/devops-reference',
        url: 'https://github.com/nanlabs/devops-reference',
        role: { en: '#1 contributor · 576 commits · 41 PRs', es: 'Contribuidor #1 · 576 commits · 41 PRs' },
        note: {
          en: 'NaNLABS flagship DevOps catalog covering AWS, Terraform, Kubernetes, Docker, and CI/CD.',
          es: 'Catálogo principal de DevOps de NaNLABS cubriendo AWS, Terraform, Kubernetes, Docker y CI/CD.',
        },
      },
      {
        name: 'terraform-aws-starter',
        fullName: 'nanlabs/terraform-aws-starter',
        url: 'https://github.com/nanlabs/terraform-aws-starter',
        role: { en: '#1 contributor · 211 commits · 27 PRs', es: 'Contribuidor #1 · 211 commits · 27 PRs' },
        note: {
          en: 'Production AWS Terraform starter with remote state locking, 3-AZ VPC, RDS, and OIDC CI/CD.',
          es: 'Starter productivo de Terraform en AWS con estado remoto, VPC en 3 AZs, RDS y CI/CD OIDC.',
        },
      },
      {
        name: 'terraform-aws-modules',
        fullName: 'nanlabs/terraform-aws-modules',
        url: 'https://github.com/nanlabs/terraform-aws-modules',
        role: { en: '#1 contributor · 122 commits · 22 PRs', es: 'Contribuidor #1 · 122 commits · 22 PRs' },
        note: {
          en: 'Reusable, cost-aware AWS Terraform module library spanning MVP stacks to multi-account EKS.',
          es: 'Biblioteca reutilizable de módulos AWS Terraform desde stacks MVP hasta EKS multicuenta.',
        },
      },
    ],
  },
  {
    id: 'data-engineering',
    title: { en: 'Data Engineering & Lakehouse Pipelines', es: 'Ingeniería de Datos y Pipelines Lakehouse' },
    summary: {
      en: 'AWS Glue v5 Medallion architecture with Apache Iceberg, LocalStack local workflows, and data engineering curricula.',
      es: 'Arquitectura Medallion en AWS Glue v5 con Apache Iceberg, desarrollo local con LocalStack y currículos de datos.',
    },
    repos: [
      {
        name: 'aws-glue-etl-boilerplate',
        fullName: 'nanlabs/aws-glue-etl-boilerplate',
        url: 'https://github.com/nanlabs/aws-glue-etl-boilerplate',
        role: { en: '#2 contributor · 11 merged PRs', es: 'Contribuidor #2 · 11 PRs integrados' },
        note: {
          en: 'Glue v5 Raw/Bronze/Silver/Gold ETL boilerplate with Iceberg, Pydantic v2, and LocalStack.',
          es: 'Boilerplate ETL Medallion en Glue v5 con Iceberg, Pydantic v2 y LocalStack.',
        },
      },
      {
        name: 'nan-data-engineering-labs',
        fullName: 'nanlabs/nan-data-engineering-labs',
        url: 'https://github.com/nanlabs/nan-data-engineering-labs',
        role: { en: 'Lab Charter & contributor', es: 'Lab Charter y contribuidor' },
        note: {
          en: 'Self-guided data engineering program spanning lakehouse storage, streaming, and governance.',
          es: 'Programa autoguiado de ingeniería de datos sobre lakehouse, streaming y gobernanza.',
        },
      },
    ],
  },
  {
    id: 'fullstack-reference',
    title: { en: 'Full-Stack Reference & Engineering Labs', es: 'Referencias Full-Stack y Laboratorios' },
    summary: {
      en: 'Frontend and backend engineering blueprints across React, Next.js, TypeScript, Python/FastAPI, and Go.',
      es: 'Planos de ingeniería frontend y backend en React, Next.js, TypeScript, Python/FastAPI y Go.',
    },
    repos: [
      {
        name: 'frontend-reference',
        fullName: 'nanlabs/frontend-reference',
        url: 'https://github.com/nanlabs/frontend-reference',
        role: { en: '#2 contributor · 277 commits · 25 PRs', es: 'Contribuidor #2 · 277 commits · 25 PRs' },
        note: {
          en: 'React, Next.js, TypeScript, microfrontends, accessibility, and performance references.',
          es: 'Referencias de React, Next.js, TypeScript, microfrontends, accesibilidad y rendimiento.',
        },
      },
      {
        name: 'backend-reference',
        fullName: 'nanlabs/backend-reference',
        url: 'https://github.com/nanlabs/backend-reference',
        role: { en: '#1 contributor · 109 commits · 19 PRs', es: 'Contribuidor #1 · 109 commits · 19 PRs' },
        note: {
          en: 'Backend architecture guides, service templates, and tooling across Python, Go, and TypeScript.',
          es: 'Guías de arquitectura backend y plantillas en Python, Go y TypeScript.',
        },
      },
      {
        name: 'nan-python-engineering-labs',
        fullName: 'nanlabs/nan-python-engineering-labs',
        url: 'https://github.com/nanlabs/nan-python-engineering-labs',
        role: { en: '#2 contributor · 6 merged PRs', es: 'Contribuidor #2 · 6 PRs integrados' },
        note: {
          en: 'Professional Python engineering track covering strict typing, async, FastAPI, and testing.',
          es: 'Trayecto profesional de Python cubriendo tipado estricto, async, FastAPI y testing.',
        },
      },
    ],
  },
  {
    id: 'governance-enablement',
    title: { en: 'Open-Source Governance & Engineering Hiring', es: 'Gobernanza Open Source y Evaluación Técnica' },
    summary: {
      en: 'Org-wide open-source catalog stewardship, automated PR quality governance, and five public technical assessment tracks.',
      es: 'Curaduría del catálogo open source organizacional, gobernanza automatizada de PRs y cinco desafíos técnicos públicos.',
    },
    repos: [
      {
        name: 'awesome-nan',
        fullName: 'nanlabs/awesome-nan',
        url: 'https://github.com/nanlabs/awesome-nan',
        role: { en: '#1 contributor & initiative lead · 183 commits', es: 'Contribuidor #1 y líder · 183 commits' },
        note: {
          en: 'Master directory of NaNLABS open-source repositories, packages, and 16 framework guides.',
          es: 'Directorio maestro de repositorios, paquetes y 16 guías de frameworks open source de NaNLABS.',
        },
      },
      {
        name: '.github',
        fullName: 'nanlabs/.github',
        url: 'https://github.com/nanlabs/.github',
        role: { en: '#1 contributor · 28 commits', es: 'Contribuidor #1 · 28 commits' },
        note: {
          en: 'Shared Danger PR validation workflows, org profile, and community templates.',
          es: 'Flujos compartidos de validación con Danger, perfil de organización y plantillas.',
        },
      },
      {
        name: '5 Public Hiring Challenges',
        fullName: 'nanlabs/*-engineer-challenge',
        url: 'https://github.com/orgs/nanlabs/repositories?q=challenge',
        role: { en: 'Sole author (100% commits across all 5)', es: 'Autor único (100% de commits en los 5)' },
        note: {
          en: 'Cloud Infrastructure, Cloud Data, Full-Stack AI Content Workflow, Music Licensing, and QA Automation.',
          es: 'Cloud Infrastructure, Cloud Data, Full-Stack AI Content Workflow, Music Licensing y QA Automation.',
        },
      },
    ],
  },
].map((area) => nanlabsAreaSchema.parse(area));

export const publications: readonly Publication[] = [
  {
    id: 'jcst-2023-handshape',
    year: 2023,
    title: 'A comparison of small sample methods for Handshape Recognition',
    venue: 'Journal of Computer Science and Technology (Universidad Nacional de La Plata)',
    authors:
      'Franco Ronchetti, Facundo Quiroga, Ulises Jeremias Cornejo Fandos, Gastón Gustavo Rios, Pedro Dal Bianco, Waldo Hasperué, Laura Lanzarini',
    doi: '10.24215/16666038.23.e03',
    url: 'https://doi.org/10.24215/16666038.23.e03',
  },
  {
    id: 'lncs-2019-web-scraping',
    year: 2019,
    title: 'An End-User Pipeline for Scraping and Visualizing Semi-Structured Data over the Web',
    venue: 'Web Engineering, Lecture Notes in Computer Science (Springer)',
    authors:
      'Gabriela Bosetti, Sergio Firmenich, Marco Winckler, Gustavo Rossi, Ulises Cornejo Fandos, Előd Egyed-Zsigmond',
    doi: '10.1007/978-3-030-19274-7_17',
    url: 'https://doi.org/10.1007/978-3-030-19274-7_17',
  },
].map((item) => publicationSchema.parse(item));

export const talks: readonly Talk[] = [
  {
    id: 'ai4devs-local-copilot',
    venue: 'AI4Devs La Plata',
    title: 'Un Copilot a la Medida: Integración de Modelos Locales en Linux para Devs',
    language: 'es',
    summary: {
      en: 'Practical engineering session on integrating local LLMs into Linux developer workflows without cloud lock-in.',
      es: 'Charla práctica sobre integración de modelos locales de lenguaje en entornos Linux de desarrollo sin dependencia de la nube.',
    },
  },
  {
    id: 'ai4devs-langgraph-lambda',
    venue: 'AI4Devs La Plata',
    title: 'RAG en Acción: Construyendo un Sistema Inteligente con LangGraph y AWS Lambda',
    language: 'es',
    summary: {
      en: 'Building production serverless RAG pipelines combining LangGraph, FastAPI, vector stores, and AWS Lambda.',
      es: 'Construcción de pipelines RAG serverless en producción combinando LangGraph, FastAPI, bases vectoriales y AWS Lambda.',
    },
  },
].map((item) => talkSchema.parse(item));

export const upstreamHighlights: readonly UpstreamHighlight[] = [
  {
    repo: 'vlang/v',
    url: 'https://github.com/vlang/v',
    prCount: 37,
    period: '2019 to 2026',
    highlight: {
      en: 'Core Team Member: created vlib/context, pure-V vlib/math backend, vlib/simd splitting, sync.stdatomic, DynamicLibLoader, and CI build caching.',
      es: 'Miembro del Core Team: creación de vlib/context, backend en V puro de vlib/math, vlib/simd, sync.stdatomic, DynamicLibLoader y caché de CI.',
    },
    evidenceUrl: 'https://github.com/vlang/v/pulls?q=author:ulises-jeremias+is:merged',
  },
  {
    repo: 'react/react',
    url: 'https://github.com/react/react',
    prCount: 1,
    period: '2026',
    highlight: {
      en: 'PR #36803: preserved referrerPolicy in React Fizz server-rendered image preload headers.',
      es: 'PR #36803: preservación de referrerPolicy en cabeceras preload de imágenes en React Fizz.',
    },
    evidenceUrl: 'https://github.com/react/react/pull/36803',
  },
  {
    repo: 'anomalyco/opencode',
    url: 'https://github.com/anomalyco/opencode',
    prCount: 2,
    period: '2026',
    highlight: {
      en: 'Enforced existing git author identity in GitHub workflows (#30507) and fixed sh fallback for curl upgrades (#30499).',
      es: 'Respeto de identidad git en flujos GitHub (#30507) y fallback a sh en actualizaciones por curl (#30499).',
    },
    evidenceUrl: 'https://github.com/anomalyco/opencode/pulls?q=author:ulises-jeremias+is:merged',
  },
  {
    repo: 'vlang/ui',
    url: 'https://github.com/vlang/ui',
    prCount: 6,
    period: '2026',
    highlight: {
      en: 'Linux Wayland helpers, fractional scaling recovery, native IME hook, clipboard fallback, cached label layouts, and zero idle frame allocations.',
      es: 'Soporte Wayland en Linux, escalado fraccional, hook IME nativo, portapapeles, caché de layouts y cero asignaciones en reposo.',
    },
    evidenceUrl: 'https://github.com/vlang/ui/pulls?q=author:ulises-jeremias+is:merged',
  },
  {
    repo: 'quickemu-project/quickemu',
    url: 'https://github.com/quickemu-project/quickemu',
    prCount: 1,
    period: '2026',
    highlight: {
      en: 'PR #1998: added first-class HorneroOS quickget VM support upstream.',
      es: 'PR #1998: soporte oficial de HorneroOS en quickget upstream.',
    },
    evidenceUrl: 'https://github.com/quickemu-project/quickemu/pull/1998',
  },
  {
    repo: 'ibm-foundation/AssetOpsBench',
    url: 'https://github.com/ibm-foundation/AssetOpsBench',
    prCount: 2,
    period: '2026',
    highlight: {
      en: 'Blocked self-judging rows in llm_judge evaluation (#344) and documented industrial dataset mappings (#347).',
      es: 'Bloqueo de autoevaluación en llm_judge (#344) y documentación de mapeo de datasets industriales (#347).',
    },
    evidenceUrl: 'https://github.com/ibm-foundation/AssetOpsBench/pulls?q=author:ulises-jeremias+is:merged',
  },
  {
    repo: 'github/awesome-copilot',
    url: 'https://github.com/github/awesome-copilot',
    prCount: 1,
    period: '2026',
    highlight: {
      en: 'PR #3296: contributed the v-development agent skill to GitHub official Copilot skills registry.',
      es: 'PR #3296: contribución del skill v-development al catálogo oficial de GitHub Copilot.',
    },
    evidenceUrl: 'https://github.com/github/awesome-copilot/pull/3296',
  },
].map((item) => upstreamHighlightSchema.parse(item));

export const technicalPillars = [
  {
    category: { en: 'Architecture & Leadership', es: 'Arquitectura y Liderazgo' },
    items: [
      'Solutions Architecture',
      'Distributed & Serverless Systems',
      'Cloud Foundations (AWS / Terraform)',
      'AI-Native & Agentic Workflows',
      'Developer Experience (DX)',
      'Technical Governance & ADRs',
    ],
  },
  {
    category: { en: 'Languages & Systems', es: 'Lenguajes y Sistemas' },
    items: [
      'V (Core Team)',
      'TypeScript',
      'Python',
      'C / SIMD',
      'Shell / POSIX',
      'Rust',
      'Go',
      'QML / Qt 6',
      'SQLite WAL',
    ],
  },
  {
    category: { en: 'Native, Linux & Scientific', es: 'Nativo, Linux y Científico' },
    items: [
      'Wayland / Hyprland / Niri',
      'Arch Linux / Calamares / AUR',
      'OS WebViews (WebKitGTK / WKWebView / WebView2)',
      'BLAS / Linear Algebra / Autograd',
      'MCP & Agent Plugins 1.0',
      'Sandboxing (Bubblewrap / Landlock / Seatbelt)',
    ],
  },
] as const;

export function pickText(text: LocalizedText, locale: Locale): string {
  return locale === 'es' ? text.es : text.en;
}

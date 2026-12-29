import { z } from 'astro/zod';
import type { Locale } from '@/i18n/types.js';
import { getAssetById } from './asset-provenance.js';
import rawSnapshot from './generated/ecosystem-snapshots.json';

export const ecosystemSnapshotRepoSchema = z.object({
  id: z.string().min(1),
  repo: z.string().min(1),
  ecosystem: z.string().min(1),
  language: z.string().nullable(),
  license: z.string().nullable(),
  stars: z.number().int().nonnegative(),
  archived: z.boolean(),
  pushedAt: z.string().nullable(),
  homepage: z.string().nullable(),
  latestRelease: z.string().nullable(),
  releaseDate: z.string().nullable(),
  releaseUrl: z.string().nullable(),
  isPrerelease: z.boolean(),
  verifiedAt: z.string().min(1),
});

export const ecosystemSnapshotSchema = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.string().min(1),
  generator: z.string().min(1),
  mode: z.string().min(1),
  refreshedCount: z.number().int().nonnegative(),
  totalTracked: z.number().int().positive(),
  repos: z.array(ecosystemSnapshotRepoSchema),
});

export type EcosystemSnapshotRepo = z.infer<typeof ecosystemSnapshotRepoSchema>;
export type EcosystemSnapshot = z.infer<typeof ecosystemSnapshotSchema>;

export const ecosystemSnapshot: EcosystemSnapshot = ecosystemSnapshotSchema.parse(rawSnapshot);
const snapshotById = new Map(ecosystemSnapshot.repos.map((r) => [r.id, r]));

export function getLiveRepoSnapshot(id: string): EcosystemSnapshotRepo | undefined {
  return snapshotById.get(id);
}

export interface LocalizedString {
  en: string;
  es: string;
}

export interface EcosystemScreen {
  id: string;
  label: LocalizedString;
  caption: LocalizedString;
  assetId: string;
}

export interface EcosystemHighlight {
  label: LocalizedString;
  detail: LocalizedString;
}

export interface EcosystemEntry {
  id: 'veasel-agentic' | 'hornero' | 'vulpi' | 'v-science' | 'create-awesome' | 'nanlabs';
  name: string;
  eyebrow: LocalizedString;
  tagline: LocalizedString;
  summary: LocalizedString;
  role: LocalizedString;
  ownershipLabel: LocalizedString;
  maturity: LocalizedString;
  officialUrl: string;
  officialHost: string;
  githubUrl: string;
  caseStudyPath: string;
  primaryRepoId: string;
  secondaryRepoIds: string[];
  logoAssetId: string;
  secondaryMarkAssetId?: string;
  screens: EcosystemScreen[];
  highlights: EcosystemHighlight[];
  brand: {
    aestheticId: string;
    bg: string;
    surface: string;
    accent: string;
    secondary: string;
    ink: string;
    isLight?: boolean;
  };
  verifiedAt: string;
}

export const ecosystems: readonly EcosystemEntry[] = [
  {
    id: 'veasel-agentic',
    name: 'Veasel Labs & Agent Toolkit',
    eyebrow: {
      en: 'Agentic Engineering · Local-First AI Workspace',
      es: 'Ingeniería Agéntica · Espacio Local-First de IA',
    },
    tagline: {
      en: 'One native V daemon for coding agents, paired with a portable cross-editor capability stack.',
      es: 'Un daemon nativo en V para agentes de desarrollo, junto a un catálogo portable entre editores.',
    },
    summary: {
      en: 'Veasel Code is a local-first AI workspace written in V with SQLite WAL state, a Vulpi native desktop shell (Focus Studio, CoW Rope IDE with Witty terminal, Mission Control, HD-2D World), an OpenTUI terminal cockpit, and 3-OS fail-closed sandboxes. Agent Toolkit stays decoupled as a pure portable library of 130 skills, 26 agent personas, 11 loops, and 16 MCP templates across 10 coding harnesses.',
      es: 'Veasel Code es un espacio de trabajo local-first en V con SQLite WAL, escritorio nativo sobre Vulpi (Focus Studio, IDE CoW Rope con terminal Witty, Mission Control y World HD-2D), cockpit OpenTUI y sandboxes en 3 sistemas operativos. Agent Toolkit se mantiene desacoplado como catálogo portable de 130 skills, 26 agentes, 11 loops y 16 plantillas MCP para 10 asistentes.',
    },
    role: { en: 'Creator & Primary Architect', es: 'Creador y Arquitecto Principal' },
    ownershipLabel: { en: 'Personal & Veasel Labs (MIT)', es: 'Personal y Veasel Labs (MIT)' },
    maturity: { en: 'Active public preview + v1.53 CLI', es: 'Preview pública activa + CLI v1.53' },
    officialUrl: 'https://www.veasel.dev/',
    officialHost: 'veasel.dev',
    githubUrl: 'https://github.com/veasel-labs',
    caseStudyPath: '/agentic',
    primaryRepoId: 'veasel',
    secondaryRepoIds: ['agent-toolkit'],
    logoAssetId: 'veasel-mark',
    secondaryMarkAssetId: 'veasel-companion',
    screens: [
      {
        id: 'focus',
        label: { en: 'Focus Studio', es: 'Focus Studio' },
        caption: {
          en: 'Focus Studio 3.0 with inline approval gates, worktree fan-out, and subagent inspection.',
          es: 'Focus Studio 3.0 con aprobaciones inline, worktrees paralelos e inspección de subagentes.',
        },
        assetId: 'veasel-focus-session',
      },
      {
        id: 'code',
        label: { en: 'Code IDE', es: 'IDE de Código' },
        caption: {
          en: 'Native V CoW Rope editor, multi-file AgentDiff review, and embedded Witty terminal engine.',
          es: 'Editor CoW Rope en V nativo, revisión AgentDiff multiarchivo y motor de terminal Witty embebido.',
        },
        assetId: 'veasel-code-ide',
      },
      {
        id: 'ops',
        label: { en: 'Mission Control', es: 'Mission Control' },
        caption: {
          en: 'Multi-agent fleet supervision, Ops Kanban, autopilots, and remote runner nodes.',
          es: 'Supervisión de flotas de agentes, tablero Ops Kanban, autopilots y nodos remotos.',
        },
        assetId: 'veasel-ops-board',
      },
      {
        id: 'world',
        label: { en: 'HD-2D World', es: 'Mundo HD-2D' },
        caption: {
          en: 'Spatial 60 FPS pixel-art overview mapping live sessions and status beacons.',
          es: 'Vista espacial pixel-art a 60 FPS que refleja sesiones activas y estados en tiempo real.',
        },
        assetId: 'veasel-world-obsidian',
      },
      {
        id: 'tui',
        label: { en: 'OpenTUI', es: 'OpenTUI' },
        caption: {
          en: 'Keyboard-first terminal cockpit built with SolidJS and OpenTUI (38.2 ms startup).',
          es: 'Cockpit de terminal enfocado en teclado construido con SolidJS y OpenTUI (38,2 ms de inicio).',
        },
        assetId: 'veasel-tui-obsidian',
      },
    ],
    highlights: [
      {
        label: { en: '3.93 ms CLI · 6.46 MiB Desktop', es: 'CLI 3,93 ms · Desktop 6,46 MiB' },
        detail: {
          en: 'Single V binary + Vulpi native shell with zero bundled Chromium and 14.3 MiB idle server RSS.',
          es: 'Binario único en V y escritorio Vulpi sin Chromium embebido, con 14,3 MiB de RSS en reposo.',
        },
      },
      {
        label: { en: 'Agent Toolkit · 10 Harnesses', es: 'Agent Toolkit · 10 Asistentes' },
        detail: {
          en: '130 skills, 26 agent personas, 11 loop templates, and 16 MCP templates via agent-toolkit.io.',
          es: '130 skills, 26 agentes, 11 plantillas de loops y 16 plantillas MCP en agent-toolkit.io.',
        },
      },
      {
        label: { en: '3-OS Fail-Closed Sandboxing', es: 'Sandboxing Fail-Closed en 3 SO' },
        detail: {
          en: 'Bubblewrap on Linux, Seatbelt on macOS, AppContainer on Windows, plus 100% MIT self-hosting.',
          es: 'Bubblewrap en Linux, Seatbelt en macOS, AppContainer en Windows y self-hosting 100% MIT.',
        },
      },
    ],
    brand: {
      aestheticId: 'veasel',
      bg: '#0d101d',
      surface: '#151827',
      accent: '#f5a623',
      secondary: '#38bdf8',
      ink: '#f6eedc',
    },
    verifiedAt: '2026-12-29',
  },
  {
    id: 'hornero',
    name: 'HorneroOS & HorneroConfig',
    eyebrow: {
      en: 'Linux Operating System · Wayland Workstation Family',
      es: 'Sistema Operativo Linux · Familia Wayland',
    },
    tagline: {
      en: 'An Arch-based Wayland desktop OS built from Argentina around one composable model.',
      es: 'Un sistema operativo Wayland basado en Arch construido en Argentina bajo un modelo componible.',
    },
    summary: {
      en: 'Grown from my 2019 dotfiles into a 12-repository operating system family: Desktop, Studio, and Gaming editions, a Qt 6 / Quickshell desktop (Hornero Shell v2.7), the V-native horneroctl CLI, 26 Hornero Signal themes, 38 official extensions, a 290-app store, and Calamares live ISOs. HorneroConfig stays lean as my personal chezmoi overlay on top.',
      es: 'Evolucionó desde mis dotfiles de 2019 hasta una familia de sistema operativo en 12 repositorios: ediciones Desktop, Studio y Gaming, escritorio Qt 6 / Quickshell (Hornero Shell v2.7), CLI horneroctl en V, 26 temas Hornero Signal, 38 extensiones oficiales, tienda de 290 apps e ISOs Calamares. HorneroConfig sigue siendo mi overlay personal con chezmoi.',
    },
    role: { en: 'Creator & Lead Maintainer', es: 'Creador y Mantenedor Principal' },
    ownershipLabel: {
      en: 'HorneroOS Org (12 repos) + Personal Overlay',
      es: 'Org HorneroOS (12 repos) + Overlay Personal',
    },
    maturity: {
      en: 'v0.3.0 Released · CachyOS/Server clearly scoped',
      es: 'v0.3.0 Publicado · CachyOS/Server acotados',
    },
    officialUrl: 'https://www.horneroos.com/',
    officialHost: 'horneroos.com',
    githubUrl: 'https://github.com/HorneroOS',
    caseStudyPath: '/hornero-os',
    primaryRepoId: 'hornero-os',
    secondaryRepoIds: ['hornero-shell', 'hornero-config'],
    logoAssetId: 'hornero-logo-dark',
    screens: [
      {
        id: 'desktop',
        label: { en: 'Cozy Desktop', es: 'Escritorio Cozy' },
        caption: {
          en: 'Hornero Shell 2.0 Cozy Desktop with Signal Dashboard, Javi companion, and Hornero Left dock.',
          es: 'Hornero Shell 2.0 Cozy Desktop con Dashboard Signal, acompañante Javi y barra lateral Hornero Left.',
        },
        assetId: 'hornero-showcase-desktop',
      },
      {
        id: 'signal',
        label: { en: 'Signal Night', es: 'Signal Night' },
        caption: {
          en: 'Cockpit dual bar, broadcast-inspired Signal Bezel chrome, and plate workspaces.',
          es: 'Barra dual Cockpit, diseño Signal Bezel inspirado en cabinas de control y espacios Plate.',
        },
        assetId: 'hornero-showcase-signal',
      },
      {
        id: 'studio',
        label: { en: 'Studio Edition', es: 'Edición Studio' },
        caption: {
          en: 'Creative workstation profile with PipeWire JACK, Ardour, Kdenlive, Blender, and 10 specializations.',
          es: 'Perfil creativo con PipeWire JACK, Ardour, Kdenlive, Blender y 10 especializaciones.',
        },
        assetId: 'hornero-showcase-studio',
      },
      {
        id: 'gaming',
        label: { en: 'Gaming Edition', es: 'Edición Gaming' },
        caption: {
          en: 'Vulkan, Gamescope, MangoHud, scx_lavd gaming profile, and Arcade personality.',
          es: 'Vulkan, Gamescope, MangoHud, perfil scx_lavd y personalidad visual Arcade.',
        },
        assetId: 'hornero-showcase-gaming',
      },
      {
        id: 'control-center',
        label: { en: 'Control Center', es: 'Centro de Control' },
        caption: {
          en: 'Live switcher for 5 experience modes, 16 bar layouts, 26 themes, and 38 signed extensions.',
          es: 'Selector en vivo de 5 modos de experiencia, 16 layouts, 26 temas y 38 extensiones verificadas.',
        },
        assetId: 'hornero-control-center',
      },
    ],
    highlights: [
      {
        label: { en: 'Released: Desktop, Studio, Gaming', es: 'Publicado: Desktop, Studio y Gaming' },
        detail: {
          en: 'Hyprland and Niri compositors, UEFI Calamares live ISO, KVM E2E QA harness, and Quickemu upstream support.',
          es: 'Compositores Hyprland y Niri, ISO live Calamares UEFI, suite E2E KVM y soporte upstream en Quickemu.',
        },
      },
      {
        label: { en: 'Preview / Planned Boundary', es: 'Límite Preview / Planificado' },
        detail: {
          en: 'Opt-in CachyOS kernels are preview/experimental; Server, Agents, labwc, and full root rollback remain planned.',
          es: 'Kernels CachyOS son preview/experimentales; Server, Agents, labwc y rollback completo siguen planificados.',
        },
      },
      {
        label: { en: 'HorneroConfig L1 Overlay', es: 'Overlay L1 HorneroConfig' },
        detail: {
          en: '137-star dotfiles repo cleanly separated from OS defaults via chezmoi and multi-host templates.',
          es: 'Repositorio dotfiles con 137 estrellas separado limpiamente de la base OS mediante chezmoi.',
        },
      },
    ],
    brand: {
      aestheticId: 'hornero-os',
      bg: '#0c1016',
      surface: '#141b24',
      accent: '#f2ac52',
      secondary: '#8bcef0',
      ink: '#e6ebf1',
    },
    verifiedAt: '2026-12-29',
  },
  {
    id: 'vulpi',
    name: 'Vulpi',
    eyebrow: { en: 'Native Application Framework · Built in V', es: 'Framework de Apps Nativas · Construido en V' },
    tagline: {
      en: 'Web interfaces backed by compiled V and native OS webviews, without shipping Chromium.',
      es: 'Interfaces web respaldadas por V compilado y WebViews nativos del sistema, sin empaquetar Chromium.',
    },
    summary: {
      en: 'A standalone cross-platform desktop and mobile framework written in V pairing WebKitGTK, WKWebView, WebView2, Android JNI, and iOS UIKit with sub-100 microsecond typed IPC, zero-copy BinaryStore, deny-by-default capability manifests, and OS sidecar confinement. Powers real desktop apps including Veasel Desktop, Vlang Science Studio, and Dez.',
      es: 'Framework multiplataforma de escritorio y móvil escrito en V que combina WebKitGTK, WKWebView, WebView2, Android JNI e iOS UIKit con IPC tipado sub-100 microsegundos, BinaryStore sin copias, capacidades deny-by-default y confinamiento de sidecars. Impulsa aplicaciones reales como Veasel Desktop, Vlang Science Studio y Dez.',
    },
    role: {
      en: 'Lead Author & Co-Creator (with @medvednikov)',
      es: 'Autor Principal y Co-Creador (junto a @medvednikov)',
    },
    ownershipLabel: { en: 'vulpi-apps Org · 12 Public Repos (MIT)', es: 'Org vulpi-apps · 12 Repos Públicos (MIT)' },
    maturity: { en: 'v0.25.0 Pre-Release · WebViews Level 6', es: 'Pre-Release v0.25.0 · WebViews Nivel 6' },
    officialUrl: 'https://vulpi-apps.github.io/',
    officialHost: 'vulpi-apps.github.io',
    githubUrl: 'https://github.com/vulpi-apps',
    caseStudyPath: '/vulpi',
    primaryRepoId: 'vulpi',
    secondaryRepoIds: [],
    logoAssetId: 'vulpi-logo',
    secondaryMarkAssetId: 'vulpi-mascot',
    screens: [
      {
        id: 'hero-3d',
        label: { en: 'Obsidian Forge', es: 'Obsidian Forge' },
        caption: {
          en: 'Official Vulpi studio visual representing native V backends paired with OS WebViews.',
          es: 'Ilustración oficial de estudio de Vulpi representando backends nativos en V con WebViews del sistema.',
        },
        assetId: 'vulpi-3d-hero',
      },
      {
        id: 'dez',
        label: { en: 'Dez Showcase', es: 'Showcase Dez' },
        caption: {
          en: 'Real production port of Dez (Tauri v2 to Vulpi): 6.34 MiB binary, 14x smaller workspace disk.',
          es: 'Migración real en producción de Dez (Tauri v2 a Vulpi): binario de 6,34 MiB y disco 14x menor.',
        },
        assetId: 'vulpi-dez-ui',
      },
      {
        id: 'architecture',
        label: { en: 'Architecture', es: 'Arquitectura' },
        caption: {
          en: 'Pluggable runtime.Backend, vulpi://ipc-bin/ BinaryStore, and 32 synchronized @vulpi-apps/* packages.',
          es: 'runtime.Backend intercambiable, vulpi://ipc-bin/ BinaryStore y 32 paquetes @vulpi-apps/* sincronizados.',
        },
        assetId: 'vulpi-3d-architecture',
      },
    ],
    highlights: [
      {
        label: { en: '1.37 MiB Binary · 85.6 us IPC', es: 'Binario 1,37 MiB · IPC 85,6 us' },
        detail: {
          en: 'CI head-to-head (v0.25.0): 14.93 s clean release build and 2.04 MiB dev workspace vs 858 MiB on Tauri.',
          es: 'Benchmark CI (v0.25.0): compilación limpia en 14,93 s y workspace de 2,04 MiB frente a 858 MiB en Tauri.',
        },
      },
      {
        label: { en: 'Formally Verified Security', es: 'Seguridad Formalmente Verificada' },
        detail: {
          en: '96/96 capability states proven with vlib/x/verify, Landlock/Seatbelt sidecars, and Ed25519 signed updates.',
          es: '96/96 estados de capacidades probados con vlib/x/verify, confinamiento Landlock/Seatbelt y updates Ed25519.',
        },
      },
      {
        label: { en: '3 Production Showcases', es: '3 Apps Reales en Producción' },
        detail: {
          en: 'Drives Veasel Desktop, Vlang Science Studio v0.3.0, and Dez, plus 12 CI-verified reference examples.',
          es: 'Impulsa Veasel Desktop, Vlang Science Studio v0.3.0 y Dez, junto a 12 ejemplos verificados en CI.',
        },
      },
    ],
    brand: {
      aestheticId: 'vulpi',
      bg: '#080b10',
      surface: '#0f141d',
      accent: '#ff7a45',
      secondary: '#6eb2ff',
      ink: '#f1f4f9',
    },
    verifiedAt: '2026-12-29',
  },
  {
    id: 'v-science',
    name: 'V Language & Vlang Science',
    eyebrow: { en: 'Systems Language & Scientific Computing Stack', es: 'Lenguaje de Sistemas y Cómputo Científico' },
    tagline: {
      en: 'Building linear algebra, tensors, quantum simulation, post-quantum crypto, and AI infrastructure in V.',
      es: 'Construyendo álgebra lineal, tensores, simulación cuántica, criptografía post-cuántica e IA en V.',
    },
    summary: {
      en: 'As a V Core Team member (64 merged PRs across vlang, creator and CODEOWNER of setup-v) and Founder/Co-Owner of Vlang Science, I created 10 of its 11 core libraries (VSL, VTL, LangChainV, VDL, VQL, VPQC, VSciML, VSim, Science MCP, and Studio) and co-maintain llama.v alongside creator @james-yusuke, plus standalone Reactive V (RxV).',
      es: 'Como miembro del Core Team de V (64 PRs integrados en vlang, creador y CODEOWNER de setup-v) y Fundador/Co-Propietario de Vlang Science, creé 10 de sus 11 bibliotecas centrales (VSL, VTL, LangChainV, VDL, VQL, VPQC, VSciML, VSim, Science MCP y Studio) y co-mantengo llama.v junto a su creador @james-yusuke, además de Reactive V (RxV).',
    },
    role: {
      en: 'V Core Team · Vlang Science Founder & Co-Owner',
      es: 'Core Team de V · Fundador y Co-Propietario de Vlang Science',
    },
    ownershipLabel: {
      en: 'vlang-science Org (16 repos) + vlang Core Team',
      es: 'Org vlang-science (16 repos) + Core Team vlang',
    },
    maturity: { en: 'Active ecosystem since 2019', es: 'Ecosistema activo desde 2019' },
    officialUrl: 'https://vlang-science.github.io/',
    officialHost: 'vlang-science.github.io',
    githubUrl: 'https://github.com/vlang-science',
    caseStudyPath: '/v',
    primaryRepoId: 'vsl',
    secondaryRepoIds: [
      'vtl',
      'vlang-science-studio',
      'langchainv',
      'vql',
      'vpqc',
      'vdl',
      'vsciml',
      'vsim',
      'science-mcp',
      'llama-v',
      'rxv',
      'setup-v',
    ],
    logoAssetId: 'vlang-science-logo',
    secondaryMarkAssetId: 'v-logo',
    screens: [
      {
        id: 'studio-pipeline',
        label: { en: 'Science Studio DAG', es: 'Pipeline Science Studio' },
        caption: {
          en: 'Vlang Science Studio v0.3.0 running on Vulpi v0.25 with RK45 ODE, Bloch sphere, and Steane QEC kernels.',
          es: 'Vlang Science Studio v0.3.0 sobre Vulpi v0.25 con kernels RK45 ODE, esfera de Bloch y QEC Steane.',
        },
        assetId: 'vlang-science-studio-pipeline',
      },
      {
        id: 'studio-notebook',
        label: { en: 'Reactive Notebook', es: 'Notebook Reactivo' },
        caption: {
          en: 'Bidirectional .ipynb workbench executing pure-V scientific cells with interactive SVG charts.',
          es: 'Entorno .ipynb bidireccional ejecutando celdas científicas en V puro con gráficos SVG.',
        },
        assetId: 'vlang-science-studio-notebook',
      },
      {
        id: 'gemm-bench',
        label: { en: 'Ryzen 9 GEMM Benchmark', es: 'Benchmark GEMM Ryzen 9' },
        caption: {
          en: 'Verified Ryzen 9 5900X benchmark comparing VSL BLIS AVX2+FMA dgemm (67.26 GFLOP/s) against NumPy.',
          es: 'Benchmark verificado en Ryzen 9 5900X comparando VSL BLIS AVX2+FMA dgemm (67,26 GFLOP/s) frente a NumPy.',
        },
        assetId: 'vsl-gemm-benchmark',
      },
    ],
    highlights: [
      {
        label: { en: 'VSL & VTL Foundations', es: 'Bases VSL y VTL' },
        detail: {
          en: 'Pure-V AVX2+FMA dgemm (67.26 GFLOP/s), strided Tensor[T] autograd, and 135.32 GFLOP/s f32 matmul.',
          es: 'dgemm AVX2+FMA en V puro (67,26 GFLOP/s), autograd en Tensor[T] y matmul f32 a 135,32 GFLOP/s.',
        },
      },
      {
        label: { en: 'Quantum, PQC & Scientific AI', es: 'Cuántica, PQC e IA Científica' },
        detail: {
          en: 'VQL (31.98x vs NumPy at 16q), isolated FIPS 203/204/205 VPQC, VSciML PINNs, VSim, and 32-tool Science MCP.',
          es: 'VQL (31,98x vs NumPy en 16q), VPQC aislado FIPS 203/204/205, PINNs en VSciML, VSim y Science MCP.',
        },
      },
      {
        label: { en: 'Upstream V Core & setup-v', es: 'Upstream V Core y setup-v' },
        detail: {
          en: '37 merged PRs in vlang/v (vlib/context, pure-V vlib/math, SIMD, CI), 6 in vlang/ui, and sole CODEOWNER of setup-v.',
          es: '37 PRs integrados en vlang/v (vlib/context, vlib/math en V puro, SIMD, CI), 6 en vlang/ui y CODEOWNER de setup-v.',
        },
      },
    ],
    brand: {
      aestheticId: 'vlang-science',
      bg: '#0b111a',
      surface: '#121a26',
      accent: '#36c9b8',
      secondary: '#6da3e6',
      ink: '#eef4fb',
    },
    verifiedAt: '2026-12-29',
  },
  {
    id: 'create-awesome',
    name: 'Create Awesome',
    eyebrow: { en: 'Composable Developer Tooling · 4 Languages', es: 'Herramientas Componibles · 4 Lenguajes' },
    tagline: {
      en: 'One template-plus-extension scaffolding model across Node.js, Python, V, and Rust.',
      es: 'Un modelo unificado de plantillas y extensiones para Node.js, Python, V y Rust.',
    },
    summary: {
      en: 'Instead of copying bloated starter repos, each Create Awesome CLI composes a minimal base template with modular extensions that build, lint, and test from minute one. Across four active language organizations, the catalog ships 40 starter templates and 124 composable extensions, including the Astro setup powering this site.',
      es: 'En lugar de copiar starters inflados, cada CLI de Create Awesome combina una plantilla base mínima con extensiones modulares que compilan, pasan linter y testean desde el primer minuto. En cuatro organizaciones activas suma 40 plantillas y 124 extensiones componibles, incluida la base Astro de este sitio.',
    },
    role: { en: 'Founder, Creator & Lead Maintainer', es: 'Fundador, Creador y Mantenedor Principal' },
    ownershipLabel: {
      en: 'Create-Node / Python / Vlang / Rust Orgs (MIT)',
      es: 'Orgs Create-Node / Python / Vlang / Rust (MIT)',
    },
    maturity: {
      en: '40 templates · 124 extensions · 32.5k/yr npm',
      es: '40 plantillas · 124 extensiones · 32,5k/año npm',
    },
    officialUrl: 'https://create-awesome-node-app.vercel.app',
    officialHost: 'create-awesome-node-app.vercel.app',
    githubUrl: 'https://github.com/Create-Node-App',
    caseStudyPath: '/create-awesome',
    primaryRepoId: 'create-node-app',
    secondaryRepoIds: ['create-python-app', 'create-vlang-app', 'create-rust-app'],
    logoAssetId: 'cna-logo',
    secondaryMarkAssetId: 'create-awesome-community',
    screens: [],
    highlights: [
      {
        label: { en: 'Node.js · v0.17.5 (32.5k/yr npm)', es: 'Node.js · v0.17.5 (32,5k/año npm)' },
        detail: {
          en: '16 templates (Next.js SaaS AI, Astro, NestJS, Hono, Vulpi Desktop) and 58 extensions.',
          es: '16 plantillas (Next.js SaaS AI, Astro, NestJS, Hono, Vulpi Desktop) y 58 extensiones.',
        },
      },
      {
        label: { en: 'Python · V · Rust CLIs', es: 'CLIs de Python, V y Rust' },
        detail: {
          en: 'FastAPI/MLOps/Glue starters (9+29), VSL/VTL/RxV/Vulpi starters (8+19), and Axum/Leptos/Tonic/WASM (7+18).',
          es: 'Starters FastAPI/MLOps/Glue (9+29), VSL/VTL/RxV/Vulpi (8+19) y Axum/Leptos/Tonic/WASM (7+18).',
        },
      },
      {
        label: { en: 'Interactive Command Builder', es: 'Constructor Interactivo de Comandos' },
        detail: {
          en: 'Compose templates and extensions live on /create-awesome with verified compatibility manifests.',
          es: 'Combiná plantillas y extensiones en vivo en /create-awesome con manifiestos verificados.',
        },
      },
    ],
    brand: {
      aestheticId: 'create-awesome',
      bg: '#0c1322',
      surface: '#131d31',
      accent: '#f59e0b',
      secondary: '#2dd4bf',
      ink: '#f8fafc',
    },
    verifiedAt: '2026-12-29',
  },
  {
    id: 'nanlabs',
    name: 'NaNLABS',
    eyebrow: {
      en: 'Professional Engineering & Public Open Source',
      es: 'Ingeniería Profesional y Open Source Público',
    },
    tagline: {
      en: 'Leading architecture practices, cloud/AI foundations, and 29 public open-source repositories at NaNLABS.',
      es: 'Liderando prácticas de arquitectura, bases cloud e IA y 29 repositorios open source públicos en NaNLABS.',
    },
    summary: {
      en: 'At NaNLABS, I work as a Solutions Architect and Architecture Practice Leader, and lead the company public open-source reference and boilerplate initiative cataloged in awesome-nan. Public GitHub history verifies 3,410 commits and 238 merged PRs across 29 public NaNLABS repos (rank #1 contributor in 21), spanning AI/Agentic tooling, Terraform/AWS modules, Glue/Iceberg data pipelines, reference architectures, and hiring challenges.',
      es: 'En NaNLABS me desempeño como Arquitecto de Soluciones y Líder de Práctica de Arquitectura, liderando además la iniciativa pública de repositorios de referencia y boilerplates catalogada en awesome-nan. El historial público verifica 3.410 commits y 238 PRs integrados en 29 repositorios públicos (contribuidor #1 en 21), abarcando IA agéntica, Terraform/AWS, pipelines Glue/Iceberg, arquitecturas de referencia y desafíos técnicos.',
    },
    role: {
      en: 'Solutions Architect & Architecture Practice Leader',
      es: 'Arquitecto de Soluciones y Líder de Práctica de Arquitectura',
    },
    ownershipLabel: {
      en: 'Company-Owned Public OSS (github.com/nanlabs)',
      es: 'Open Source Corporativo Público (github.com/nanlabs)',
    },
    maturity: {
      en: '29 public repos · #1 in 21 · 238 merged PRs',
      es: '29 repos públicos · #1 en 21 · 238 PRs integrados',
    },
    officialUrl: 'https://www.nan-labs.com/',
    officialHost: 'nan-labs.com',
    githubUrl: 'https://github.com/nanlabs',
    caseStudyPath: '/nanlabs',
    primaryRepoId: 'nanlabs-devops-reference',
    secondaryRepoIds: [
      'nanlabs-awesome-nan',
      'nanlabs-terraform-aws-starter',
      'nanlabs-terraform-aws-modules',
      'nanlabs-agent-toolkit',
      'nanlabs-data-ai-reference',
      'nanlabs-glue-etl',
      'nanlabs-frontend-reference',
      'nanlabs-backend-reference',
    ],
    logoAssetId: 'nanlabs-logo',
    secondaryMarkAssetId: 'nanlabs-octonan',
    screens: [
      {
        id: 'agent-arch',
        label: { en: 'NaNLABS Agent Toolkit', es: 'NaNLABS Agent Toolkit' },
        caption: {
          en: 'Public architecture diagram from nanlabs/agent-toolkit (MIT, 49 merged PRs authored).',
          es: 'Diagrama público de arquitectura de nanlabs/agent-toolkit (MIT, 49 PRs integrados).',
        },
        assetId: 'nanlabs-agent-toolkit-arch',
      },
    ],
    highlights: [
      {
        label: { en: 'Cloud, Terraform & DevOps', es: 'Cloud, Terraform y DevOps' },
        detail: {
          en: '#1 contributor on devops-reference (50 stars, 576 commits), terraform-aws-starter (26 stars), and terraform-aws-modules.',
          es: 'Contribuidor #1 en devops-reference (50 estrellas, 576 commits), terraform-aws-starter (26 estrellas) y terraform-aws-modules.',
        },
      },
      {
        label: { en: 'AI, Agentic & Data Engineering', es: 'IA, Agentes e Ingeniería de Datos' },
        detail: {
          en: '#1 on nanlabs/agent-toolkit (49 PRs) and data-ai-reference (322 commits); #2 on aws-glue-etl-boilerplate (Glue v5 + Iceberg).',
          es: '#1 en nanlabs/agent-toolkit (49 PRs) y data-ai-reference (322 commits); #2 en aws-glue-etl-boilerplate (Glue v5 + Iceberg).',
        },
      },
      {
        label: { en: 'Strict Client Privacy Boundary', es: 'Límite Estricto de Confidencialidad' },
        detail: {
          en: 'Only public, company-authorized repositories are shown. Client architectures and private engagements stay confidential.',
          es: 'Solo se muestran repositorios públicos autorizados. Las arquitecturas y proyectos de clientes permanecen confidenciales.',
        },
      },
    ],
    brand: {
      aestheticId: 'nanlabs',
      bg: '#f8f9ff',
      surface: '#ffffff',
      accent: '#5d73f5',
      secondary: '#1939f0',
      ink: '#101828',
      isLight: true,
    },
    verifiedAt: '2026-12-29',
  },
];

export interface EmergingProject {
  id: string;
  name: string;
  repoId: string;
  role: LocalizedString;
  summary: LocalizedString;
  officialUrl: string;
  repoUrl: string;
  accent: string;
  bg: string;
  logoAssetId?: string;
  screenshotAssetId?: string;
  highlight: LocalizedString;
}

export const emergingProjects: readonly EmergingProject[] = [
  {
    id: 'kestrel',
    name: 'Kestrel',
    repoId: 'kestrel',
    role: { en: 'Creator & Primary Author (772 commits)', es: 'Creador y Autor Principal (772 commits)' },
    summary: {
      en: 'Single-binary TypeScript 7.x compiler, incremental type checker, and LSP written in pure V with zero Node.js or V8 runtime.',
      es: 'Compilador TypeScript 7.x de binario único, verificador de tipos incremental y LSP escritos en V puro sin Node.js ni V8.',
    },
    officialUrl: 'https://ulises-jeremias.github.io/kestrel/',
    repoUrl: 'https://github.com/ulises-jeremias/kestrel',
    accent: '#52a5ff',
    bg: '#060a11',
    logoAssetId: 'kestrel-logo',
    highlight: {
      en: '8/11 default & 7/7 --noCheck wins vs ts-rattle · 0.59 ms/edit LSP',
      es: '8/11 en modo default y 7/7 en --noCheck vs ts-rattle · LSP 0,59 ms/edición',
    },
  },
  {
    id: 'witty',
    name: 'Witty Terminal',
    repoId: 'witty',
    role: {
      en: 'Core Contributor (42 commits) & Ecosystem Maintainer',
      es: 'Contribuidor Core (42 commits) y Mantenedor del Ecosistema',
    },
    summary: {
      en: 'GPU-accelerated V terminal emulator led by @medvednikov whose pure-V witty-vt engine powers Veasel Desktop and HorneroOS.',
      es: 'Emulador de terminal GPU en V liderado por @medvednikov cuyo motor witty-vt en V puro impulsa Veasel Desktop y HorneroOS.',
    },
    officialUrl: 'https://witty-terminal.github.io/',
    repoUrl: 'https://github.com/witty-terminal/witty',
    accent: '#846bff',
    bg: '#0c0e1c',
    logoAssetId: 'witty-logo',
    screenshotAssetId: 'witty-screenshot',
    highlight: {
      en: 'Primary builder of website, benchmarks, Homebrew tap & AUR packaging',
      es: 'Constructor principal del sitio web, benchmarks, tap Homebrew y paquetes AUR',
    },
  },
  {
    id: 'recoil-devtools',
    name: 'Recoil DevTools',
    repoId: 'recoil-devtools',
    role: {
      en: 'Creator & Maintainer (50 stars · 5 npm packages)',
      es: 'Creador y Mantenedor (50 estrellas · 5 paquetes npm)',
    },
    summary: {
      en: 'Time-travel state debugging suite and customizable dock monitors for React Recoil apps, modernized to React 18 and TypeScript 5.',
      es: 'Suite de depuración time-travel y monitores acoplables para aplicaciones React Recoil, modernizada a React 18 y TypeScript 5.',
    },
    officialUrl: 'https://ulises-jeremias.github.io/recoil-devtools/',
    repoUrl: 'https://github.com/ulises-jeremias/recoil-devtools',
    accent: '#38bdf8',
    bg: '#0c111d',
    highlight: {
      en: 'Active pnpm/Turborepo monorepo with 246 commits',
      es: 'Monorepo activo pnpm/Turborepo con 246 commits',
    },
  },
  {
    id: 'vgura',
    name: 'V Gura (vgura)',
    repoId: 'vgura',
    role: {
      en: 'Creator & Sole Author (21 stars · 104 commits)',
      es: 'Creador y Autor Único (21 estrellas · 104 commits)',
    },
    summary: {
      en: 'Official V parser and encoder for the Gura configuration language (contributor to gura-conf/gura created by @Genarito).',
      es: 'Parser y codificador oficial en V para el lenguaje de configuración Gura (contribuidor en gura-conf/gura creado por @Genarito).',
    },
    officialUrl: 'https://gura-conf.github.io/vgura',
    repoUrl: 'https://github.com/gura-conf/vgura',
    accent: '#34d399',
    bg: '#0a1414',
    highlight: {
      en: 'Installable via v install gura',
      es: 'Instalable vía v install gura',
    },
  },
  {
    id: 'unlp-accesible',
    name: 'UNLP AcceSÍble',
    repoId: 'unlp-accesible',
    role: { en: 'Lead Developer & Maintainer', es: 'Desarrollador Principal y Mantenedor' },
    summary: {
      en: 'Civic accessibility and disability information web portal for Universidad Nacional de La Plata (Next.js, TypeScript, Sanity).',
      es: 'Portal web de accesibilidad y discapacidad para la Universidad Nacional de La Plata (Next.js, TypeScript y Sanity).',
    },
    officialUrl: 'https://unlp-accesible-pwa.vercel.app',
    repoUrl: 'https://github.com/UNLP-Accesible/unlp-accesible',
    accent: '#60a5fa',
    bg: '#0b1220',
    highlight: {
      en: 'Active university accessibility stewardship in La Plata',
      es: 'Iniciativa activa de accesibilidad universitaria en La Plata',
    },
  },
];

export interface EcosystemConnection {
  from: string;
  to: string;
  relationship: LocalizedString;
  href: string;
}

export const ecosystemConnections: readonly EcosystemConnection[] = [
  {
    from: 'V Language',
    to: 'Vulpi · Veasel · HorneroOS · Vlang Science · Kestrel · Witty',
    relationship: {
      en: 'Compiles single-binary native cores, CLIs (horneroctl, agent-toolkit, veasel), scientific libraries, and the Kestrel TS compiler.',
      es: 'Compila núcleos nativos de binario único, CLIs (horneroctl, agent-toolkit, veasel), bibliotecas científicas y el compilador Kestrel.',
    },
    href: '/v',
  },
  {
    from: 'Vulpi',
    to: 'Veasel Desktop · Vlang Science Studio · Dez',
    relationship: {
      en: 'Provides the OS-native WebView shell, typed binary IPC, and capability confinement powering all three desktop applications.',
      es: 'Provee el shell WebView nativo del sistema, IPC binario tipado y confinamiento por capacidades en las tres aplicaciones de escritorio.',
    },
    href: '/vulpi',
  },
  {
    from: 'Witty Terminal (witty-vt)',
    to: 'Veasel Code IDE · Vlang Science Studio · HorneroOS',
    relationship: {
      en: 'Embeds pure-V terminal rendering inside Veasel and Studio, and ships as HorneroOS default desktop terminal.',
      es: 'Embebe renderizado de terminal en V puro dentro de Veasel y Studio, y funciona como terminal por defecto de HorneroOS.',
    },
    href: '/agentic',
  },
  {
    from: 'Agent Toolkit',
    to: 'Veasel Labs · NaNLABS · 10 Coding Agents',
    relationship: {
      en: 'Distributes portable SKILL.md and Agent Plugins 1.0 contracts consumed by veasel-labs/agent-toolkit and nanlabs/agent-toolkit.',
      es: 'Distribuye contratos portables SKILL.md y Agent Plugins 1.0 consumidos por veasel-labs/agent-toolkit y nanlabs/agent-toolkit.',
    },
    href: '/agent-toolkit',
  },
  {
    from: 'HorneroOS & HorneroConfig',
    to: 'Veasel Studio Doctor · Daily Workstation',
    relationship: {
      en: 'Provides the Wayland Linux environment where these systems are built daily, with optional horneroctl studio doctor diagnostics.',
      es: 'Brinda el entorno Linux Wayland donde se construyen estos sistemas a diario, con diagnóstico opcional vía horneroctl studio doctor.',
    },
    href: '/hornero-os',
  },
  {
    from: 'Create Awesome',
    to: 'Vulpi · Vlang Science · Digital Nest',
    relationship: {
      en: 'Scaffolds official Vulpi desktop starters, VSL/VTL/RxV projects, FastAPI/Glue data stacks, and this Astro portfolio.',
      es: 'Genera starters oficiales de Vulpi, proyectos VSL/VTL/RxV, stacks FastAPI/Glue y este mismo portafolio en Astro.',
    },
    href: '/create-awesome',
  },
];

export function getEcosystemById(id: EcosystemEntry['id']): EcosystemEntry {
  const found = ecosystems.find((e) => e.id === id);
  if (!found) throw new Error(`Unknown ecosystem: ${id}`);
  return found;
}

export function getResolvedAsset(id: string) {
  return getAssetById(id);
}

export function formatEcosystemRelease(repoId: string, locale: Locale): string | undefined {
  const snap = getLiveRepoSnapshot(repoId);
  if (!snap?.latestRelease) return undefined;
  const datePart = snap.releaseDate ? ` · ${snap.releaseDate}` : '';
  return locale === 'es' ? `${snap.latestRelease}${datePart}` : `${snap.latestRelease}${datePart}`;
}

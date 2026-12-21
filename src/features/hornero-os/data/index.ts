import { horneroRepositoryUrls } from '@/data/hornero-transition.js';
import type { Locale } from '@/i18n/types.js';

/**
 * HorneroOS — verified portfolio case-study data for /hornero-os & /es/hornero-os.
 *
 * Audited 2026-12-21 against HorneroOS (12 public repos), v0.3.0 (2026-12-09),
 * and https://www.horneroos.com (HTTP 200).
 */

export const horneroFacts = {
  verifiedAt: '2026-12-21',
  orgUrl: 'https://github.com/HorneroOS',
  compositionRepoUrl: horneroRepositoryUrls.composition,
  releasesUrl: 'https://github.com/HorneroOS/hornero/releases',
  discussionsUrl: 'https://github.com/HorneroOS/hornero/discussions',
  contributingUrl: 'https://github.com/HorneroOS/.github/blob/main/CONTRIBUTING.md',
  docsUrl: horneroRepositoryUrls.docs,
  websiteUrl: horneroRepositoryUrls.website,
  playgroundUrl: horneroRepositoryUrls.playground,
  editionsUrl: horneroRepositoryUrls.editions,
  extensionsUrl: horneroRepositoryUrls.extensions,
  latestRelease: 'v0.3.0',
  latestReleaseDate: '2026-12-09',
  repositoryCount: 12,
  predecessorRepoUrl: 'https://github.com/Royal-Linux/hornero',
} as const;

export interface HorneroEdition {
  id: 'desktop' | 'studio' | 'gaming';
  title: string;
  compositors: string;
  summary: string;
}

export interface HorneroCapture {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
  credit: string;
}

export const horneroAssets = {
  logo: '/media/hornero-os/hornero-logo.svg',
  heroCapture: {
    src: '/media/projects/hornero-os/vm-welcome-arrival-1080p.webp',
    width: 1200,
    height: 675,
    credit: 'HorneroOS/website · vm-welcome-arrival-1080p.webp · MIT',
  },
  brandArt: {
    src: '/media/projects/hornero-os/buenos-aires-cyberpunk.webp',
    width: 1200,
    height: 675,
    credit: 'HorneroOS/website · buenos-aires-cyberpunk.webp · MIT',
  },
} as const;

export interface HorneroLocalizedContent {
  kicker: string;
  title: string;
  releaseBadge: string;
  problem: string;
  storyLead: string;
  primaryCta: string;
  playgroundCta: string;
  editionsCta: string;
  repoCta: string;
  heroCaption: string;
  heroAlt: string;
  builderHeading: string;
  builderEyebrow: string;
  builderParagraphs: readonly [string, string, string];
  editionsHeading: string;
  editionsEyebrow: string;
  editionsLead: string;
  editions: readonly HorneroEdition[];
  capturesHeading: string;
  capturesEyebrow: string;
  capturesLead: string;
  captures: readonly HorneroCapture[];
  lineageHeading: string;
  lineageEyebrow: string;
  lineageBody: string;
  lineagePredecessorTitle: string;
  lineagePredecessorDesc: string;
  lineagePredecessorCta: string;
  portalHeading: string;
  portalLead: string;
  relatedHeading: string;
  relatedLinks: readonly { label: string; href: string }[];
}

const en: HorneroLocalizedContent = {
  kicker: 'Hornero Linux Desktop · Case Study & Outbound Portal',
  title: 'HorneroOS',
  releaseBadge: 'v0.3.0 shipped · live ISO + Calamares installer · horneroos.com',
  problem:
    'I wanted an Arch-based Wayland desktop that did not require every machine rebuild to re-glue a compositor, bar, greeter, and theme engine by hand.',
  storyLead:
    'HorneroOS started as reusable pieces extracted from my personal dotfiles. Today it is a 12-repository Wayland desktop project built around Hyprland and Niri, speaking the Hornero Signal design language and shipping Desktop, Studio, and Gaming editions with a live ISO, Calamares installer, and browser playground.',
  primaryCta: 'Visit horneroos.com',
  playgroundCta: 'Try browser playground',
  editionsCta: 'Explore editions',
  repoCta: 'HorneroOS/hornero on GitHub',
  heroCaption: 'HorneroOS v0.3.0 live Wayland welcome arrival · Hornero Signal aesthetic (MIT)',
  heroAlt: 'HorneroOS v0.3.0 Wayland welcome arrival screen in Hornero Signal graphite, amber, and Argentine celeste',
  builderEyebrow: 'What I built & why',
  builderHeading: 'From personal dotfiles to a coherent Wayland system',
  builderParagraphs: [
    'Keeping personal machine overrides and shareable desktop components in one repository made both harder to maintain. Extracting the Quickshell shell, C++ native plugin, system CLI (horneroctl), and SDDM greeter into the HorneroOS organization freed dotfiles to stay a thin chezmoi overlay.',
    'Around those components I wrote the Hornero Signal language (RFC 0001): cool blue-hour graphite paired with amber signal beacons and Argentine celeste accents, carried consistently from the live ISO boot and Calamares installer through the control center and website.',
    'Rather than duplicating the full editions catalog, extension API, or release guide here, this portfolio page frames the architecture and links straight to horneroos.com, where releases, editions, and the interactive /try playground live.',
  ],
  editionsEyebrow: 'Shipped in v0.3.0 (2026-12-09)',
  editionsHeading: 'Three focused editions + browser playground',
  editionsLead:
    'Each edition composes the same Hornero Signal shell and horneroctl backbone over Arch Linux with live ISO images and Calamares installation.',
  editions: [
    {
      id: 'desktop',
      title: 'HorneroOS Desktop',
      compositors: 'Hyprland + Niri · Quickshell',
      summary: 'Daily Wayland workstation built for keyboard-first tiling, clean telemetry, and predictable defaults.',
    },
    {
      id: 'studio',
      title: 'HorneroOS Studio',
      compositors: 'Low-latency audio & creative suite',
      summary: 'Curated PipeWire routing, media production tools, and Hornero Signal studio workspace profiles.',
    },
    {
      id: 'gaming',
      title: 'HorneroOS Gaming',
      compositors: 'GameMode · Steam & controller tuning',
      summary: 'Dedicated gaming session defaults with Wayland frame pacing and streamlined controller launch.',
    },
  ],
  capturesEyebrow: 'Real captures from horneroos.com',
  capturesHeading: 'Hornero Signal in production',
  capturesLead: 'Captured directly from HorneroOS Wayland sessions and brand art — never simulated mockups.',
  captures: [
    {
      id: 'signal',
      src: '/media/projects/hornero-os/cap-signal-01.webp',
      width: 1200,
      height: 675,
      title: 'Hornero Signal desktop session',
      caption: 'Live Wayland workspace running the Quickshell bar and Hornero Signal theme',
      alt: 'HorneroOS Wayland desktop session featuring the Quickshell status bar and Hornero Signal palette',
      credit: 'HorneroOS/website · cap-signal-01.webp · MIT',
    },
    {
      id: 'cc',
      src: '/media/projects/hornero-os/cap-cc-04.webp',
      width: 1200,
      height: 750,
      title: 'Control Center & system surface',
      caption: 'Unified QML control center managing audio, power, display, and appearance tokens',
      alt: 'HorneroOS QML Control Center panel over a Wayland desktop workspace',
      credit: 'HorneroOS/website · cap-cc-04.webp · MIT',
    },
    {
      id: 'studio',
      src: '/media/projects/hornero-os/cap-studio-02.webp',
      width: 1200,
      height: 675,
      title: 'Studio edition profile',
      caption: 'HorneroOS Studio edition layout tuned for creative and audio workflows',
      alt: 'HorneroOS Studio edition Wayland desktop capture',
      credit: 'HorneroOS/website · cap-studio-02.webp · MIT',
    },
    {
      id: 'brand',
      src: '/media/projects/hornero-os/buenos-aires-cyberpunk.webp',
      width: 1200,
      height: 675,
      title: 'Buenos Aires Cyberpunk (brand art)',
      caption: 'Brand artwork tying the Argentine hornero motif into the cyberpunk studio identity',
      alt: 'HorneroOS brand illustration depicting Buenos Aires in cyberpunk dusk lighting',
      credit: 'HorneroOS/website · buenos-aires-cyberpunk.webp · MIT',
    },
  ],
  lineageEyebrow: 'Historical lineage & personal overlay',
  lineageHeading: 'What came before and what stays personal',
  lineageBody:
    'Before HorneroOS, I experimented with an Arch TUI installer under Royal-Linux/hornero (2020–2021). That repository is archived and absorbed into HorneroOS. Meanwhile, my personal chezmoi setup lives in HorneroConfig (dotfiles), which absorbed agentic-workstation provisioning.',
  lineagePredecessorTitle: 'Royal-Linux/hornero (2020–2021)',
  lineagePredecessorDesc:
    'Early Arch Linux TUI installer experiment — preserved read-only and superseded by HorneroOS.',
  lineagePredecessorCta: 'View archived repo',
  portalHeading: 'Continue on the canonical HorneroOS website',
  portalLead:
    'ISO downloads, Calamares install guides, extension SDKs, and interactive browser previews live on horneroos.com.',
  relatedHeading: 'Related portfolio portals',
  relatedLinks: [
    { label: 'HorneroConfig (dotfiles)', href: '/dotfiles' },
    { label: 'Agentic Workstation (archived)', href: '/agentic-workstation' },
    { label: 'All work', href: '/projects' },
  ],
};

const es: HorneroLocalizedContent = {
  kicker: 'Hornero Linux Desktop · Caso de Estudio y Portal',
  title: 'HorneroOS',
  releaseBadge: 'v0.3.0 publicada · ISO en vivo + instalador Calamares · horneroos.com',
  problem:
    'Quería un escritorio Wayland sobre Arch que no exigiera reconstruir a mano el compositor, la barra, el gestor de acceso y los temas en cada equipo.',
  storyLead:
    'HorneroOS nació al extraer piezas reutilizables de mis dotfiles personales. Hoy es un proyecto de escritorio Wayland de 12 repositorios alrededor de Hyprland y Niri, con el lenguaje visual Hornero Signal y tres ediciones publicadas (Desktop, Studio y Gaming) con ISO en vivo, instalador Calamares y playground en el navegador.',
  primaryCta: 'Visitar horneroos.com',
  playgroundCta: 'Probar playground web',
  editionsCta: 'Explorar ediciones',
  repoCta: 'HorneroOS/hornero en GitHub',
  heroCaption: 'Pantalla de bienvenida Wayland de HorneroOS v0.3.0 · estética Hornero Signal (MIT)',
  heroAlt: 'Pantalla de llegada Wayland de HorneroOS v0.3.0 en grafito azulado, ámbar y celeste argentino',
  builderEyebrow: 'Qué construí y por qué',
  builderHeading: 'De dotfiles personales a un sistema Wayland coherente',
  builderParagraphs: [
    'Mezclar preferencias personales y componentes compartibles en un mismo repositorio dificultaba el mantenimiento de ambos. Extraer el shell en Quickshell, el plugin nativo en C++, la CLI del sistema (horneroctl) y la pantalla de acceso SDDM hacia la organización HorneroOS dejó a dotfiles limpio como un overlay personal con chezmoi.',
    'Alrededor de esos componentes diseñé el lenguaje Hornero Signal (RFC 0001): grafito azulado de hora azul con señales ámbar y acentos celestes, aplicado de punta a punta desde el arranque del ISO en vivo e instalador Calamares hasta el centro de control y la web oficial.',
    'En lugar de duplicar acá el catálogo de ediciones, la guía de instalación o el detalle de extensiones, este caso de estudio resume la arquitectura y dirige directo a horneroos.com, donde viven las descargas y el playground /try.',
  ],
  editionsEyebrow: 'Publicado en v0.3.0 (2026-12-09)',
  editionsHeading: 'Tres ediciones enfocadas + playground en navegador',
  editionsLead:
    'Cada edición compone el mismo shell Hornero Signal y la base horneroctl sobre Arch Linux con imágenes ISO en vivo e instalación mediante Calamares.',
  editions: [
    {
      id: 'desktop',
      title: 'HorneroOS Desktop',
      compositors: 'Hyprland + Niri · Quickshell',
      summary: 'Estación de trabajo Wayland diaria con mosaico por teclado, telemetría limpia y valores predecibles.',
    },
    {
      id: 'studio',
      title: 'HorneroOS Studio',
      compositors: 'Audio de baja latencia y suite creativa',
      summary: 'Ruteo PipeWire curado, herramientas de producción multimedia y perfiles de trabajo Hornero Signal.',
    },
    {
      id: 'gaming',
      title: 'HorneroOS Gaming',
      compositors: 'GameMode · ajuste de Steam y controles',
      summary: 'Sesión dedicada para juegos con cadencia de cuadros Wayland y lanzamiento directo con mando.',
    },
  ],
  capturesEyebrow: 'Capturas reales de horneroos.com',
  capturesHeading: 'Hornero Signal en producción',
  capturesLead: 'Capturas reales de sesiones Wayland de HorneroOS y arte de marca — nunca maquetas simuladas.',
  captures: [
    {
      id: 'signal',
      src: '/media/projects/hornero-os/cap-signal-01.webp',
      width: 1200,
      height: 675,
      title: 'Sesión de escritorio Hornero Signal',
      caption: 'Espacio de trabajo Wayland en vivo con barra Quickshell y tema Hornero Signal',
      alt: 'Captura real del escritorio Wayland HorneroOS con la barra Quickshell y paleta Hornero Signal',
      credit: 'HorneroOS/website · cap-signal-01.webp · MIT',
    },
    {
      id: 'cc',
      src: '/media/projects/hornero-os/cap-cc-04.webp',
      width: 1200,
      height: 750,
      title: 'Centro de Control y superficie del sistema',
      caption: 'Centro de control unificado en QML para audio, energía, pantallas y apariencia',
      alt: 'Panel del Centro de Control en QML de HorneroOS sobre una sesión Wayland',
      credit: 'HorneroOS/website · cap-cc-04.webp · MIT',
    },
    {
      id: 'studio',
      src: '/media/projects/hornero-os/cap-studio-02.webp',
      width: 1200,
      height: 675,
      title: 'Perfil de edición Studio',
      caption: 'Disposición de la edición HorneroOS Studio ajustada para flujos de audio y creación',
      alt: 'Captura Wayland de la edición HorneroOS Studio',
      credit: 'HorneroOS/website · cap-studio-02.webp · MIT',
    },
    {
      id: 'brand',
      src: '/media/projects/hornero-os/buenos-aires-cyberpunk.webp',
      width: 1200,
      height: 675,
      title: 'Buenos Aires Cyberpunk (arte de marca)',
      caption: 'Ilustración de marca que une el motivo del hornero argentino con la identidad del estudio',
      alt: 'Ilustración de marca de HorneroOS con Buenos Aires bajo iluminación cyberpunk',
      credit: 'HorneroOS/website · buenos-aires-cyberpunk.webp · MIT',
    },
  ],
  lineageEyebrow: 'Linaje histórico y overlay personal',
  lineageHeading: 'Qué existió antes y qué sigue siendo personal',
  lineageBody:
    'Antes de HorneroOS experimenté con un instalador TUI para Arch en Royal-Linux/hornero (2020–2021). Ese repositorio está archivado y absorbido por HorneroOS. En paralelo, mi configuración personal con chezmoi vive en HorneroConfig (dotfiles), que también absorbió el aprovisionamiento de agentic-workstation.',
  lineagePredecessorTitle: 'Royal-Linux/hornero (2020–2021)',
  lineagePredecessorDesc:
    'Experimento inicial de instalador TUI en Arch Linux — preservado en solo lectura y reemplazado por HorneroOS.',
  lineagePredecessorCta: 'Ver repo archivado',
  portalHeading: 'Continuar en el sitio oficial de HorneroOS',
  portalLead:
    'Las descargas ISO, guías de Calamares, SDK de extensiones y pruebas interactivas en el navegador están en horneroos.com.',
  relatedHeading: 'Portales relacionados del portafolio',
  relatedLinks: [
    { label: 'HorneroConfig (dotfiles)', href: '/dotfiles' },
    { label: 'Agentic Workstation (archivado)', href: '/agentic-workstation' },
    { label: 'Todos los proyectos', href: '/projects' },
  ],
};

export function getLocalizedHorneroContent(locale: Locale = 'en'): HorneroLocalizedContent {
  return locale === 'es' ? es : en;
}

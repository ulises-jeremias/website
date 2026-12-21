import type { Locale } from '@/i18n/types.js';
import type { AttributionEntry, DotfilesLayer, NarrativeSection, ScreenshotItem } from '../types/index.js';

/**
 * Verified against github.com/ulises-jeremias/dotfiles (pushed 2026-12-21).
 * Personal chezmoi overlay for HorneroOS; absorbed agentic-workstation machine
 * provisioning (2026-12-03). Never link dead ulises-jeremias.github.io/dotfiles.
 */
export const verifiedFacts = {
  verifiedAt: '2026-12-21',
  sourceRevision: 'main',
  systemCli: 'horneroctl',
  horneroOsUrl: 'https://www.horneroos.com',
  systemCliUrl: 'https://github.com/HorneroOS/hornero/tree/main/cli',
  shellRepoUrl: 'https://github.com/HorneroOS/shell',
  horneroctlDocUrl: 'https://github.com/ulises-jeremias/dotfiles/blob/main/docs/Horneroctl.md',
  repoUrl: 'https://github.com/ulises-jeremias/dotfiles',
  readmeUrl: 'https://github.com/ulises-jeremias/dotfiles/blob/main/README.md',
  contributingUrl: 'https://github.com/ulises-jeremias/dotfiles/blob/main/CONTRIBUTING.md',
  securityGuidelinesUrl: 'https://github.com/ulises-jeremias/dotfiles/blob/main/docs/Security-Guidelines.md',
  securityPolicyUrl: 'https://github.com/ulises-jeremias/dotfiles/blob/main/SECURITY.md',
  testingStrategyUrl: 'https://github.com/ulises-jeremias/dotfiles/blob/main/docs/Testing-Strategy.md',
  productAcceptanceUrl: 'https://github.com/HorneroOS/qa',
  reviewCommand: 'chezmoi diff --source=/path/to/dotfiles --config ~/.config/chezmoi/dotfiles.toml',
  applyCommand: 'chezmoi apply --source=/path/to/dotfiles --config ~/.config/chezmoi/dotfiles.toml',
  wikiUrl: 'https://github.com/ulises-jeremias/dotfiles/wiki',
  smartColorsWikiUrl: 'https://github.com/ulises-jeremias/dotfiles/wiki/Smart-Colors-System',
  absorbedWorkstationRepoUrl: 'https://github.com/ulises-jeremias/agentic-workstation',
} as const;

export const dotfilesHeaderMedia = {
  src: '/media/projects/dotfiles/header.webp',
  width: 1200,
  height: 400,
  credit: 'ulises-jeremias/dotfiles · static/header.png · MIT',
} as const;

export const dotfilesLayers: DotfilesLayer[] = [
  {
    id: 'chezmoi',
    label: 'chezmoi',
    shortLabel: 'chezmoi',
    description: 'Personal configuration source',
    details: [
      'Review source diffs before apply',
      'Host choices use documented chezmoi data',
      'Absorbed agentic-workstation machine provisioning',
    ],
    color: '#211218',
  },
  {
    id: 'scripts',
    label: 'Hornero OS CLI',
    shortLabel: 'horneroctl',
    description: 'System verbs from the HorneroOS CLI',
    details: [
      'Product operations live in HorneroOS/hornero',
      'Dotfiles calls the installed horneroctl interface',
      'No private command shim in this repository',
    ],
    color: '#2a1620',
  },
  {
    id: 'terminal',
    label: 'terminal',
    shortLabel: 'kitty',
    description: 'GPU rendering and observability',
    details: [
      'Personal app preferences and user configuration',
      'Application packages come from HorneroOS/AUR',
      'No duplicated product binaries or runtime files',
    ],
    color: '#341b27',
  },
  {
    id: 'compositor',
    label: 'compositor',
    shortLabel: 'hyprland',
    description: 'Modern animated Wayland desktop',
    details: [
      'Personal Hyprland configuration',
      'Quickshell UI lives in HorneroOS/shell',
      'System defaults and appearance packs live in HorneroOS/config',
    ],
    color: '#3f202d',
  },
  {
    id: 'shell',
    label: 'shell',
    shortLabel: 'zsh',
    description: 'Fluid daily interaction',
    details: [
      'Optional user applications and preferences',
      'Wallpaper media is optional user data',
      'Managed with declarative chezmoi source files',
    ],
    color: '#4a2534',
  },
];

const dotfilesLayersEs: Record<string, { label: string; description: string; details: string[] }> = {
  chezmoi: {
    label: 'chezmoi',
    description: 'Fuente personal de configuración',
    details: [
      'Revisar diferencias antes de aplicar cambios',
      'Opciones por equipo documentadas en chezmoi',
      'Absorbió el aprovisionamiento de agentic-workstation',
    ],
  },
  scripts: {
    label: 'CLI de HorneroOS',
    description: 'Verbos de sistema desde horneroctl',
    details: [
      'Las operaciones de producto viven en HorneroOS/hornero',
      'Dotfiles invoca la interfaz instalada de horneroctl',
      'Sin envoltorios privados duplicados en este repositorio',
    ],
  },
  terminal: {
    label: 'terminal',
    description: 'Renderizado GPU y observabilidad',
    details: [
      'Preferencias personales de aplicaciones y usuario',
      'Los paquetes llegan desde HorneroOS y AUR',
      'Sin duplicar binarios ni archivos de runtime',
    ],
  },
  compositor: {
    label: 'compositor',
    description: 'Escritorio Wayland moderno',
    details: [
      'Ajustes personales sobre Hyprland',
      'La interfaz Quickshell vive en HorneroOS/shell',
      'Valores base y temas viven en HorneroOS/config',
    ],
  },
  shell: {
    label: 'shell',
    description: 'Interacción diaria fluida',
    details: [
      'Preferencias y utilidades personales de usuario',
      'Fondos de pantalla opcionales',
      'Gestionado de forma declarativa con chezmoi',
    ],
  },
};

export function getLocalizedDotfilesLayers(locale: Locale = 'en'): DotfilesLayer[] {
  if (locale === 'en') return dotfilesLayers;
  return dotfilesLayers.map((layer) => ({
    ...layer,
    label: dotfilesLayersEs[layer.id]?.label ?? layer.label,
    description: dotfilesLayersEs[layer.id]?.description ?? layer.description,
    details: dotfilesLayersEs[layer.id]?.details ?? layer.details,
  }));
}

export const narrativeSections: NarrativeSection[] = [
  {
    id: 'origin',
    title: 'The hornero nest',
    paragraphs: [
      'HorneroConfig is named after the hornero, the bird that builds robust nests adapted to its environment. Each layer — from chezmoi to shell — plays a structural role: isolated in development, integrated in use.',
      'The repository keeps account-level configuration and optional wallpaper media. HorneroOS owns the product defaults, shell, packages, and stable desktop operations, so each repository has one clear source of truth.',
    ],
  },
  {
    id: 'stack',
    title: 'A personal overlay that absorbed host setup',
    paragraphs: [
      'This is the personal chezmoi source for an Arch Linux workstation. After archiving agentic-workstation (2026-12-03), host machine provisioning returned here so one chezmoi source owns my personal overlay.',
      'HorneroOS (horneroos.com) owns system defaults, appearance packs, the Quickshell interface, and stable system operations. HorneroConfig layers personal overrides without vendoring a second copy.',
    ],
  },
  {
    id: 'maintenance',
    title: 'Review before applying',
    paragraphs: [
      'You can inspect changes with chezmoi diff before chezmoi apply. Package installation does not apply this source automatically, and --force is only for a deliberate replacement after reviewing the diff.',
      'Contributions use temporary HOME and isolated XDG directories. Shared source avoids secrets, personal credentials, generated caches, and host-specific values; tests must not apply to a live account.',
      'Templates do not run remote scripts. Prefer signed package sources and avoid privileged login hooks; document system-service changes for independent review. Installed behavior is accepted in HorneroOS/qa; local source checks do not validate a full desktop.',
    ],
  },
];

const narrativeSectionsEs: NarrativeSection[] = [
  {
    id: 'origin',
    title: 'El nido del hornero',
    paragraphs: [
      'HorneroConfig lleva el nombre del hornero, el ave que construye nidos sólidos adaptados a su entorno. Cada capa —desde chezmoi hasta el shell— cumple un rol concreto y separable.',
      'El repositorio conserva la configuración personal de usuario y fondos opcionales. HorneroOS concentra los valores base, el shell y las operaciones del sistema para mantener una única fuente de verdad.',
    ],
  },
  {
    id: 'stack',
    title: 'Overlay personal que absorbió el host setup',
    paragraphs: [
      'Es la fuente personal con chezmoi para mi estación de trabajo Arch Linux. Tras archivar agentic-workstation (2026-12-03), el aprovisionamiento del equipo volvió aquí para no duplicar dos repositorios chezmoi.',
      'HorneroOS (horneroos.com) mantiene el sistema operativo Wayland y sus ediciones; HorneroConfig agrega ajustes personales encima sin bifurcar los paquetes del sistema.',
    ],
  },
  {
    id: 'maintenance',
    title: 'Revisar antes de aplicar',
    paragraphs: [
      'Podés inspeccionar cada cambio con chezmoi diff antes de ejecutar chezmoi apply. La instalación de paquetes no aplica archivos automáticamente.',
      'Las pruebas usan directorios HOME y XDG temporales y aislados para evitar tocar sesiones activas o exponer credenciales.',
      'Las plantillas no ejecutan scripts remotos y priorizan fuentes firmadas; la validación integral del escritorio vive en HorneroOS/qa.',
    ],
  },
];

export function getLocalizedNarrativeSections(locale: Locale = 'en'): NarrativeSection[] {
  return locale === 'es' ? narrativeSectionsEs : narrativeSections;
}

/**
 * First-party captures from ulises-jeremias/dotfiles/static (MIT).
 * Honesty note: these show the earlier 2020–2021 X11 generation (Xorg, picom, alacritty).
 * Current Wayland captures live on https://www.horneroos.com.
 */
export const screenshotItems: ScreenshotItem[] = [
  {
    id: 'dark',
    alt: 'Earlier X11-generation HorneroConfig desktop (2021) with a top status bar, btop, and a cava visualizer over a bridge wallpaper',
    caption: 'Historical X11 generation (2021) — status bar, btop, and cava',
    credit: 'dotfiles/static/screen.png · MIT',
    src: '/media/dotfiles/screen-1440.webp',
    srcSet:
      '/media/dotfiles/screen-320.webp 320w, /media/dotfiles/screen-768.webp 768w, /media/dotfiles/screen-1440.webp 1440w',
    width: 1440,
    height: 809,
  },
  {
    id: 'light',
    alt: 'Earlier X11-generation desktop (2021) with a landscape wallpaper and a telemetry-rich top bar',
    caption: 'Historical X11 generation (2021) — landscape telemetry bar',
    credit: 'dotfiles/static/screen-2.jpg · MIT',
    src: '/media/dotfiles/screen-2-1440.webp',
    srcSet:
      '/media/dotfiles/screen-2-320.webp 320w, /media/dotfiles/screen-2-720.webp 720w, /media/dotfiles/screen-2-1440.webp 1440w',
    width: 1440,
    height: 812,
  },
  {
    id: 'launchpad',
    alt: 'Earlier X11-generation full-screen application launchpad (2021) with search and icon grid',
    caption: 'Historical X11 generation (2021) — launchpad app grid',
    credit: 'dotfiles/static/screenshot-launchpad.png · MIT',
    src: '/media/dotfiles/screenshot-launchpad-1440.webp',
    srcSet:
      '/media/dotfiles/screenshot-launchpad-320.webp 320w, /media/dotfiles/screenshot-launchpad-720.webp 720w, /media/dotfiles/screenshot-launchpad-1440.webp 1440w',
    width: 1440,
    height: 900,
  },
  {
    id: 'spotlight-dark',
    alt: 'Earlier X11-generation dark spotlight launcher (2021) with fuzzy app list',
    caption: 'Historical X11 generation (2021) — dark spotlight launcher',
    credit: 'dotfiles/static/screenshot-spotlight-dark.png · MIT',
    src: '/media/dotfiles/screenshot-spotlight-dark-1440.webp',
    srcSet:
      '/media/dotfiles/screenshot-spotlight-dark-320.webp 320w, /media/dotfiles/screenshot-spotlight-dark-720.webp 720w, /media/dotfiles/screenshot-spotlight-dark-1440.webp 1440w',
    width: 1440,
    height: 868,
  },
  {
    id: 'spotlight-light',
    alt: 'Earlier X11-generation light spotlight launcher (2021) with frosted glass panel',
    caption: 'Historical X11 generation (2021) — light spotlight launcher',
    credit: 'dotfiles/static/screenshot-spotlight-light.png · MIT',
    src: '/media/dotfiles/screenshot-spotlight-light-1440.webp',
    srcSet:
      '/media/dotfiles/screenshot-spotlight-light-320.webp 320w, /media/dotfiles/screenshot-spotlight-light-720.webp 720w, /media/dotfiles/screenshot-spotlight-light-1440.webp 1440w',
    width: 1440,
    height: 872,
  },
  {
    id: 'nord-bar',
    alt: 'Earlier X11-generation Nord-style top bar (2021) listing open apps',
    caption: 'Historical X11 generation (2021) — nord one-line bar',
    credit: 'dotfiles/static/screenshot-nord-oneline.png · MIT',
    src: '/media/dotfiles/screenshot-nord-oneline-1440.webp',
    srcSet:
      '/media/dotfiles/screenshot-nord-oneline-320.webp 320w, /media/dotfiles/screenshot-nord-oneline-720.webp 720w, /media/dotfiles/screenshot-nord-oneline-1440.webp 1440w',
    width: 1440,
    height: 900,
  },
];

const screenshotEs: Record<string, { alt: string; caption: string }> = {
  dark: {
    alt: 'Escritorio histórico X11 (2021) de HorneroConfig con barra superior, btop y cava',
    caption: 'Generación histórica X11 (2021) — barra superior, btop y cava',
  },
  light: {
    alt: 'Escritorio histórico X11 (2021) con fondo de paisaje y barra de telemetría',
    caption: 'Generación histórica X11 (2021) — barra de telemetría',
  },
  launchpad: {
    alt: 'Lanzador de aplicaciones histórico en X11 (2021) con grilla de iconos',
    caption: 'Generación histórica X11 (2021) — lanzador en grilla',
  },
  'spotlight-dark': {
    alt: 'Buscador spotlight oscuro histórico en X11 (2021)',
    caption: 'Generación histórica X11 (2021) — spotlight oscuro',
  },
  'spotlight-light': {
    alt: 'Buscador spotlight claro histórico en X11 (2021)',
    caption: 'Generación histórica X11 (2021) — spotlight claro',
  },
  'nord-bar': {
    alt: 'Barra superior estilo Nord histórica en X11 (2021)',
    caption: 'Generación histórica X11 (2021) — barra nord',
  },
};

export function getLocalizedScreenshotItems(locale: Locale = 'en'): ScreenshotItem[] {
  if (locale === 'en') return screenshotItems;
  return screenshotItems.map((item) => ({
    ...item,
    alt: screenshotEs[item.id]?.alt ?? item.alt,
    caption: screenshotEs[item.id]?.caption ?? item.caption,
  }));
}

export const attributionEntries: AttributionEntry[] = [
  {
    component: 'HorneroConfig',
    license: 'MIT',
    source: 'ulises-jeremias/dotfiles',
    notes: 'Personal chezmoi source, absorbed workstation setup, and 2021 historical static captures.',
  },
  {
    component: 'Hornero shell (Quickshell)',
    license: 'GPL-3.0-only',
    source: 'HorneroOS/shell, adapted from caelestia-dots/shell by soramanew',
    notes: 'The adapted shell now lives in HorneroOS/shell with its NOTICE and GPL license; HorneroConfig consumes it.',
  },
];

export function getLocalizedAttributionEntries(locale: Locale = 'en'): AttributionEntry[] {
  if (locale === 'en') return attributionEntries;
  return [
    {
      component: 'HorneroConfig',
      license: 'MIT',
      source: 'ulises-jeremias/dotfiles',
      notes: 'Fuente personal con chezmoi, aprovisionamiento absorbido de workstation y capturas históricas de 2021.',
    },
    {
      component: 'Shell de Hornero (Quickshell)',
      license: 'GPL-3.0-only',
      source: 'HorneroOS/shell, adaptado de caelestia-dots/shell por soramanew',
      notes: 'El shell adaptado vive ahora en HorneroOS/shell con su NOTICE y licencia GPL; HorneroConfig lo consume.',
    },
  ];
}

export const dotfilesMeta = {
  plum: '#191114',
  pink: '#FFB0CA',
  pinkSoft: '#e2bdc7',
  pinkMuted: '#d5c2c6',
  title: 'HorneroConfig — Personal chezmoi Overlay for HorneroOS',
  description:
    'HorneroConfig: my personal Arch Linux chezmoi overlay for HorneroOS (ulises-jeremias/dotfiles), including absorbed machine provisioning.',
  quote: 'Like the hornero, build your digital nest: robust, beautiful, and tailored to you.',
};

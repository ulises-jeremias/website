import {
  getHomepageCurrentFocus,
  getHomepagePortfolioAreas,
  getLocalizedHomepageCurrentFocus,
  getLocalizedHomepagePortfolioAreas,
  getLocalizedPortfolioEntries,
} from '@/data/portfolio.js';
import { getLocalizedProfile, profile } from '@/data/profile.js';
import { getLocalizedProjectWorlds, worldsByPriority } from '@/data/project-worlds.js';
import { inventoryStrip } from '@/features/agent-toolkit/data/inventory.js';
import type { Locale } from '@/i18n/types.js';
import { localizePath } from '@/i18n/utils.js';
import type { AtlasWorld, ContactLink, FeaturedArea, NestStatusItem } from '../types/index.js';

/** Island art filenames (under /assets/nest/), mapped from project-world ids. */
export const islandArtByWorldId: Record<string, string> = {
  dotfiles: 'island-dotfiles',
  workstation: 'island-workstation',
  toolkit: 'island-agent',
  harness: 'island-harness',
  v: 'island-v',
  'create-awesome': 'island-assembly-workshop',
  community: 'island-community',
  blog: 'island-blog',
  projects: 'island-projects-neon',
  'open-source': 'island-oss',
};

export function getAtlasWorlds(locale: Locale = 'en'): AtlasWorld[] {
  const localizedById = new Map(getLocalizedProjectWorlds(locale).map((world) => [world.id, world]));
  return worldsByPriority.map((baseWorld, index) => {
    const world = localizedById.get(baseWorld.id) ?? baseWorld;
    return {
      id: world.id,
      number: String(index + 1).padStart(2, '0'),
      title: world.title,
      description: world.description,
      path: localizePath(world.path, locale),
      theme: world.theme,
      accent: world.accent,
      illustration: world.illustration,
      island: islandArtByWorldId[world.id] ?? 'island-projects',
      relatedWorlds: [...world.relatedWorlds],
    };
  });
}

export const atlasWorlds: AtlasWorld[] = getAtlasWorlds('en');

/** Verified focus keywords derived from profile.focusAreas — not generated copy. */
export function getHeroKeywords(locale: Locale = 'en'): readonly string[] {
  if (locale === 'es') {
    return ['Veasel & Agentes', 'HorneroOS Wayland', 'Vlang Science & Vulpi', 'Scaffolding', 'Open Source'] as const;
  }
  return ['Veasel & Agents', 'HorneroOS Wayland', 'Vlang Science & Vulpi', 'App Scaffolding', 'Open Source'] as const;
}

export const heroKeywords = getHeroKeywords('en');

export function getNestStatus(locale: Locale = 'en'): NestStatusItem[] {
  const localizedProfile = getLocalizedProfile(locale);
  if (locale === 'es') {
    return [
      {
        label: 'estado_atlas',
        value: `${atlasWorlds.length} mundos mapeados`,
        tone: 'magenta',
      },
      {
        label: 'foco_activo',
        value: 'Veasel Code · HorneroOS v0.3 · Vlang Science · Vulpi',
        tone: 'cyan',
      },
      {
        label: 'inventario_toolkit',
        value: inventoryStrip(),
        tone: 'violet',
      },
      {
        label: 'alcance_dotfiles',
        value: 'Overlay personal con chezmoi sobre HorneroOS',
        tone: 'magenta',
      },
      {
        label: 'base_origen',
        value: localizedProfile.location,
        tone: 'muted',
      },
    ];
  }

  return [
    {
      label: 'atlas_state',
      value: `${atlasWorlds.length} worlds mapped`,
      tone: 'magenta',
    },
    {
      label: 'primary_focus',
      value: 'Veasel Code · HorneroOS v0.3 · Vlang Science · Vulpi',
      tone: 'cyan',
    },
    {
      label: 'toolkit_inventory',
      value: inventoryStrip(),
      tone: 'violet',
    },
    {
      label: 'dotfiles_scope',
      value: 'Personal chezmoi overlay on HorneroOS',
      tone: 'magenta',
    },
    {
      label: 'home_base',
      value: localizedProfile.location,
      tone: 'muted',
    },
  ];
}

export const nestStatus: NestStatusItem[] = getNestStatus('en');

export const nestStack = [
  ['Linux', 'Hyprland', 'Neovim', 'Tmux', 'Zsh'],
  ['V', 'TypeScript', 'Python', 'Rust', 'C'],
] as const;

// ---------------------------------------------------------------------------
// Featured Work — four flagship portfolio areas (ADR-003, #393/#402)
// ---------------------------------------------------------------------------

/** Visual-only mapping per portfolio area id (presentation, not editorial facts). */
const featuredAreaVisuals: Record<
  string,
  {
    accent: FeaturedArea['accent'];
    island: string;
    aestheticId: string;
    media: {
      src: string;
      width: number;
      height: number;
      altEn: string;
      altEs: string;
      credit: string;
    };
  }
> = {
  agentic: {
    accent: 'violet',
    island: 'island-agent',
    aestheticId: 'veasel',
    media: {
      src: '/media/projects/veasel/desktop-focus-session.webp',
      width: 1200,
      height: 750,
      altEn: 'Veasel Code desktop focus session interface for local-first agent orchestration',
      altEs: 'Interfaz de sesión enfocada de Veasel Code para orquestación local-first de agentes',
      credit: 'veasel.dev · MIT',
    },
  },
  hornero: {
    accent: 'magenta',
    island: 'island-dotfiles',
    aestheticId: 'hornero-os',
    media: {
      src: '/media/projects/hornero-os/cap-signal-01.webp',
      width: 1200,
      height: 675,
      altEn: 'HorneroOS v0.3.0 Wayland desktop capture with Hornero Signal bar',
      altEs: 'Captura del escritorio Wayland HorneroOS v0.3.0 con barra Hornero Signal',
      credit: 'horneroos.com · MIT',
    },
  },
  'v-ecosystem': {
    accent: 'blue',
    island: 'island-v',
    aestheticId: 'vlang-science',
    media: {
      src: '/media/projects/vlang-science/vsl-logo.svg',
      width: 512,
      height: 512,
      altEn: 'Vlang Science scientific library ecosystem mark',
      altEs: 'Emblema del ecosistema científico Vlang Science',
      credit: 'vlang-science.github.io · MIT',
    },
  },
  'create-awesome': {
    accent: 'orange',
    island: 'island-assembly-workshop',
    aestheticId: 'create-awesome',
    media: {
      src: '/media/projects/create-awesome/cva-logo.svg',
      width: 512,
      height: 512,
      altEn: 'Create Awesome multi-language scaffolding mark',
      altEs: 'Emblema de scaffolding multilenguaje Create Awesome',
      credit: 'Create Awesome · MIT',
    },
  },
};

export function getCurrentFocus(locale: Locale = 'en') {
  const items = locale === 'en' ? getHomepageCurrentFocus() : getLocalizedHomepageCurrentFocus(locale);
  return items.map((item) => ({
    ...item,
    path: localizePath(item.path, locale),
    accent: featuredAreaVisuals[item.area].accent,
  }));
}

export const currentFocus = getCurrentFocus('en');

export function getFeaturedAreas(locale: Locale = 'en'): FeaturedArea[] {
  const areas = locale === 'en' ? getHomepagePortfolioAreas() : getLocalizedHomepagePortfolioAreas(locale);
  return areas.map((area) => {
    const visual = featuredAreaVisuals[area.id];
    if (!visual) throw new Error(`Missing featured-area visual mapping for portfolio area: ${area.id}`);
    return {
      ...area,
      path: localizePath(area.path, locale),
      memberLinks: area.memberLinks.map((member) => ({
        ...member,
        path: localizePath(member.path, locale),
      })),
      accent: visual.accent,
      island: visual.island,
      aestheticId: visual.aestheticId,
      media: {
        src: visual.media.src,
        width: visual.media.width,
        height: visual.media.height,
        alt: locale === 'es' ? visual.media.altEs : visual.media.altEn,
        credit: visual.media.credit,
      },
    };
  });
}

export const featuredAreas: FeaturedArea[] = getFeaturedAreas('en');

export function getSelectedHomeWork(locale: Locale = 'en') {
  const entries = getLocalizedPortfolioEntries(locale);
  const selectedIds = ['gura', 'recoil-devtools', 'cmathl', 'royal-linux-hornero', 'react-webpack-starter'];
  return selectedIds
    .map((id) => entries.find((entry) => entry.id === id))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
}

export function getContactLinks(locale: Locale = 'en'): ContactLink[] {
  return [
    {
      label: 'GitHub',
      href: profile.links.github,
      hint: 'github.com/ulises-jeremias',
      illustration: 'github',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: profile.links.linkedin,
      hint: 'linkedin.com/in/ulisesjcf',
      illustration: 'linkedin',
      external: true,
    },
    {
      label: locale === 'es' ? 'Correo' : 'Email',
      href: `mailto:${profile.links.email}`,
      hint: profile.links.email,
      illustration: 'email',
      external: false,
    },
    {
      label: 'Discord',
      href: profile.links.discord,
      hint: 'discord.gg/bR5VyATgka',
      illustration: 'discord',
      external: true,
    },
  ];
}

export const contactLinks: ContactLink[] = getContactLinks('en');

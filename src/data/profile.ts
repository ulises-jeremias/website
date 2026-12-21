import { z } from 'zod';
import type { Locale } from '../i18n/types.js';

export const profileLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().url(),
  rel: z.string().optional(),
});

export const profileRoleSchema = z.object({
  label: z.string().min(1),
  /** Distinguishes employment from open-source and community roles (About page). */
  kind: z.enum(['employment', 'open-source', 'community']).default('open-source'),
  organization: z.string().min(1).optional(),
  href: z.string().url().optional(),
  icon: z.string().optional(),
});

export const profileLinksSchema = z.object({
  github: z.string().url(),
  linkedin: z.string().url(),
  email: z.string().email(),
  discord: z.string().url(),
  /** Canonical individual-support link (ADR-004). */
  sponsors: z.string().url().startsWith('https://github.com/sponsors/'),
  twitter: z.string().url().optional(),
});

export const socialLinkSchema = z.object({
  label: z.string(),
  href: z.string().url(),
  icon: z.string().optional(),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  displayName: z.string().min(1),
  pronouns: z.string().min(1),
  title: z.string().min(1),
  location: z.string().min(1),
  bio: z.string().min(20),
  summary: z.string().min(20),
  roles: z.array(profileRoleSchema).min(3),
  links: profileLinksSchema,
  focusAreas: z.array(z.string().min(1)).min(1),
  languages: z.array(z.string().min(1)).min(1),
});

export type ProfileLink = z.infer<typeof profileLinkSchema>;
export type ProfileRole = z.infer<typeof profileRoleSchema>;
export type ProfileLinks = z.infer<typeof profileLinksSchema>;
export type Profile = z.infer<typeof profileSchema> & {
  tagline: string;
  focus: string[];
  strengths: string[];
  socials: z.infer<typeof socialLinkSchema>[];
  contact: { email: string };
  funFact: string;
};

/**
 * Verified profile source of truth — mirrors https://github.com/ulises-jeremias
 * and https://github.com/ulises-jeremias/ulises-jeremias (README.md), updated
 * against the 2026-12-21 repository and live-website audit.
 */
const _base = profileSchema.parse({
  name: 'Ulises Jeremias',
  displayName: 'Ulises Jeremias',
  pronouns: 'He/Him',
  title: 'Solutions Architect @ NaNLABS',
  location: 'La Plata, Buenos Aires, Argentina',
  bio: 'Solutions Architect at NaNLABS and open-source systems builder. I design and maintain Veasel Code, HorneroOS, Vlang Science, Vulpi, Agent Toolkit, Gura, and Create Awesome — mostly in V, TypeScript, Python, Shell, C, Rust, and Go.',
  summary:
    'I build developer systems that reduce friction and keep the engineer in control: agentic workflows and runtimes, reproducible Wayland desktops, scientific computing in V, native desktop apps, and scaffolding that starts projects in a working state.',
  roles: [
    {
      label: 'Solutions Architect',
      kind: 'employment',
      organization: 'NaNLABS',
      href: 'https://github.com/nanlabs',
      icon: 'architecture',
    },
    {
      label: 'Veasel Labs Creator',
      organization: 'veasel-labs — Veasel Code & Agent Toolkit',
      href: 'https://www.veasel.dev',
      icon: 'agentic',
    },
    {
      label: 'HorneroOS Creator',
      organization: 'HorneroOS — Wayland desktop & HorneroConfig',
      href: 'https://www.horneroos.com',
      icon: 'linux',
    },
    {
      label: 'V Ecosystem Maintainer',
      organization: 'vlang-science & vlang — VSL, VTL, setup-v',
      href: 'https://vlang-science.github.io/',
      icon: 'v-language',
    },
    {
      label: 'Vulpi Creator',
      organization: 'vulpi-apps — native WebView desktop framework',
      href: 'https://vulpi-apps.github.io/',
      icon: 'vulpi',
    },
    {
      label: 'AUR Maintainer',
      organization: 'Arch User Repository',
      href: 'https://aur.archlinux.org/packages?SeB=m&K=ulises-jeremias',
      icon: 'package',
    },
    {
      label: 'Open-Source Maintainer',
      organization: 'Create Awesome, Gura & Digital Nest',
      href: 'https://github.com/ulises-jeremias',
      icon: 'open-source',
    },
    {
      label: 'Community Host',
      kind: 'community',
      organization: 'Digital Nest Discord',
      href: 'https://discord.gg/bR5VyATgka',
      icon: 'community',
    },
  ],
  links: {
    github: 'https://github.com/ulises-jeremias',
    linkedin: 'https://www.linkedin.com/in/ulisesjcf/',
    email: 'ulisescf.24@gmail.com',
    discord: 'https://discord.gg/bR5VyATgka',
    sponsors: 'https://github.com/sponsors/ulises-jeremias',
    twitter: 'https://twitter.com/ulisesjcf',
  },
  focusAreas: [
    'Agentic engineering (Veasel Code, Agent Toolkit)',
    'Linux desktops (HorneroOS v0.3.0, HorneroConfig)',
    'V & native systems (Vlang Science, Vulpi, RxV)',
    'Application scaffolding (Create Awesome)',
  ],
  languages: ['V', 'TypeScript', 'Python', 'Shell', 'C', 'Rust', 'Go'],
});

export const profile: Profile = {
  ..._base,
  tagline:
    'Solutions Architect · V & systems builder · open-source creator — agentic runtimes, HorneroOS, Vlang Science, Vulpi',
  focus: ['Agentic runtimes', 'HorneroOS Wayland', 'Vlang Science & Vulpi', 'App scaffolding'],
  strengths: _base.languages,
  socials: [
    { label: 'GitHub', href: _base.links.github, icon: 'github' },
    { label: 'GitHub Sponsors', href: _base.links.sponsors, icon: 'heart' },
    { label: 'LinkedIn', href: _base.links.linkedin, icon: 'linkedin' },
    { label: 'Discord', href: _base.links.discord, icon: 'discord' },
  ],
  contact: { email: _base.links.email },
  funFact: 'Identifies with the hornero — builds his own nest from scratch.',
  roles: _base.roles.map((r) => ({
    ...r,
    title: r.label,
    org: r.organization ?? '',
  })) as unknown as Profile['roles'],
} as Profile;

const profileEs: Profile = {
  ...profile,
  pronouns: 'Él',
  title: 'Arquitecto de Soluciones @ NaNLABS',
  bio: 'Arquitecto de Soluciones en NaNLABS y constructor de sistemas open source. Diseño y mantengo Veasel Code, HorneroOS, Vlang Science, Vulpi, Agent Toolkit, Gura y Create Awesome — principalmente en V, TypeScript, Python, Shell, C, Rust y Go.',
  summary:
    'Construyo sistemas para desarrolladores que reducen la fricción y mantienen al ingeniero al mando: entornos agénticos, escritorios Wayland reproducibles, cómputo científico en V, aplicaciones nativas y generadores que inician proyectos en estado funcional.',
  tagline:
    'Arquitecto de Soluciones · Constructor en V y sistemas · autor open source — runtimes agénticos, HorneroOS, Vlang Science y Vulpi',
  focusAreas: [
    'Ingeniería agéntica (Veasel Code, Agent Toolkit)',
    'Escritorios Linux (HorneroOS v0.3.0, HorneroConfig)',
    'V y sistemas nativos (Vlang Science, Vulpi, RxV)',
    'Scaffolding de aplicaciones (Create Awesome)',
  ],
  focus: ['Runtimes agénticos', 'HorneroOS Wayland', 'Vlang Science y Vulpi', 'Scaffolding'],
  funFact: 'Se identifica con el hornero — construye su propio nido desde cero.',
  roles: [
    {
      label: 'Arquitecto de Soluciones',
      kind: 'employment',
      organization: 'NaNLABS',
      href: 'https://github.com/nanlabs',
      icon: 'architecture',
      title: 'Arquitecto de Soluciones',
      org: 'NaNLABS',
    },
    {
      label: 'Creador de Veasel Labs',
      kind: 'open-source',
      organization: 'veasel-labs — Veasel Code y Agent Toolkit',
      href: 'https://www.veasel.dev',
      icon: 'agentic',
      title: 'Creador de Veasel Labs',
      org: 'veasel-labs — Veasel Code y Agent Toolkit',
    },
    {
      label: 'Creador de HorneroOS',
      kind: 'open-source',
      organization: 'HorneroOS — escritorio Wayland y HorneroConfig',
      href: 'https://www.horneroos.com',
      icon: 'linux',
      title: 'Creador de HorneroOS',
      org: 'HorneroOS — escritorio Wayland y HorneroConfig',
    },
    {
      label: 'Mantenedor del ecosistema V',
      kind: 'open-source',
      organization: 'vlang-science y vlang — VSL, VTL, setup-v',
      href: 'https://vlang-science.github.io/',
      icon: 'v-language',
      title: 'Mantenedor del ecosistema V',
      org: 'vlang-science y vlang — VSL, VTL, setup-v',
    },
    {
      label: 'Creador de Vulpi',
      kind: 'open-source',
      organization: 'vulpi-apps — framework nativo de escritorio WebView',
      href: 'https://vulpi-apps.github.io/',
      icon: 'vulpi',
      title: 'Creador de Vulpi',
      org: 'vulpi-apps — framework nativo de escritorio WebView',
    },
    {
      label: 'Mantenedor en AUR',
      kind: 'open-source',
      organization: 'Arch User Repository',
      href: 'https://aur.archlinux.org/packages?SeB=m&K=ulises-jeremias',
      icon: 'package',
      title: 'Mantenedor en AUR',
      org: 'Arch User Repository',
    },
    {
      label: 'Mantenedor Open Source',
      kind: 'open-source',
      organization: 'Create Awesome, Gura y Digital Nest',
      href: 'https://github.com/ulises-jeremias',
      icon: 'open-source',
      title: 'Mantenedor Open Source',
      org: 'Create Awesome, Gura y Digital Nest',
    },
    {
      label: 'Anfitrión comunitario',
      kind: 'community',
      organization: 'Discord de Digital Nest',
      href: 'https://discord.gg/bR5VyATgka',
      icon: 'community',
      title: 'Anfitrión comunitario',
      org: 'Discord de Digital Nest',
    },
  ] as unknown as Profile['roles'],
};

export function getProfile(): Profile {
  return profile;
}

export function getLocalizedProfile(locale: Locale = 'en'): Profile {
  return locale === 'es' ? profileEs : profile;
}

export function getProfileLinks(): ProfileLinks {
  return profile.links;
}

export function getProfileRoles(locale: Locale = 'en'): ProfileRole[] {
  return getLocalizedProfile(locale).roles;
}

export function validateProfile(data: unknown): Profile {
  return profileSchema.parse(data) as Profile;
}

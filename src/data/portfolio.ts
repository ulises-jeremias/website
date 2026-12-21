import { z } from 'astro/zod';
import { getRouteByPath } from './routes.js';
import type { Locale } from '../i18n/types.js';

// ---------------------------------------------------------------------------
// Portfolio taxonomy — ADR-003, amended by ADR-004 & 2026-12-21 Audit
// ---------------------------------------------------------------------------

export const portfolioAreaSchema = z.enum(['agentic', 'hornero', 'v-ecosystem', 'create-awesome']);
export type PortfolioArea = z.infer<typeof portfolioAreaSchema>;

export const portfolioTierSchema = z.enum([
  'flagship-area',
  'flagship-component',
  'selected-work',
  'supporting-resource',
  'lab-demo',
  'archive',
]);
export type PortfolioTier = z.infer<typeof portfolioTierSchema>;

export const canonicalStatusSchema = z.enum(['own-website', 'archived', 'absorbed']);
export type CanonicalStatus = z.infer<typeof canonicalStatusSchema>;

export const portfolioResponsibilitySchema = z.enum([
  'author-owner',
  'primary-maintainer',
  'maintainer',
  'org-member-work',
  'contributor',
  'external-project',
]);
export type PortfolioResponsibility = z.infer<typeof portfolioResponsibilitySchema>;

export const portfolioTimeLensSchema = z.enum(['current', 'proven', 'current-and-proven']);
export type PortfolioTimeLens = z.infer<typeof portfolioTimeLensSchema>;

export const portfolioMaturitySchema = z.enum(['established', 'active', 'early', 'preview']);
export type PortfolioMaturity = z.infer<typeof portfolioMaturitySchema>;

export const portfolioRelationshipSchema = z.enum([
  'parent-family',
  'component-product',
  'supporting-demo',
  'external-ecosystem',
]);
export type PortfolioRelationship = z.infer<typeof portfolioRelationshipSchema>;

export const portfolioEvidenceSchema = z.object({
  sourceUrl: z.string().url(),
  sourceType: z.enum(['editorial', 'generated-snapshot', 'repository-metadata']),
  verifiedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}/, 'ISO date required')
    .optional(),
  sourceRevision: z.string().min(1).optional(),
});
export type PortfolioEvidence = z.infer<typeof portfolioEvidenceSchema>;

export const portfolioSuccessorSchema = z.object({
  label: z.string().min(1),
  url: z.string().min(1),
  repoUrl: z.string().url().optional(),
});
export type PortfolioSuccessor = z.infer<typeof portfolioSuccessorSchema>;

export const portfolioMediaSchema = z.object({
  src: z.string().startsWith('/'),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  altEn: z.string().min(1),
  altEs: z.string().min(1),
  credit: z.string().min(1),
});
export type PortfolioMedia = z.infer<typeof portfolioMediaSchema>;

const DEAD_AUDIT_URLS = [
  'ulises-jeremias.github.io/dotfiles',
  'create-awesome-rust-app.vercel.app',
  'ulises-jeremias/create-react-webpack-app',
  'github.com/vlang/vsl',
  'github.com/vlang/vtl',
  'vlang.github.io/vsl',
  'vlang.github.io/vtl',
];

export const portfolioEntrySchema = z
  .object({
    /** Stable kebab-case identifier unique across the portfolio. */
    id: z.string().min(1),
    /** Display name (may differ from the route slug, e.g. HorneroConfig). */
    title: z.string().min(1),
    /** Canonical route or external URL. */
    path: z.string().min(1),
    /** Which of the four flagship areas this entry belongs to. */
    area: portfolioAreaSchema,
    /** Portfolio tier — controls where this appears in Work and homepage. */
    tier: portfolioTierSchema,
    /** Canonical audit status (`own-website` | `archived` | `absorbed`). */
    canonicalStatus: canonicalStatusSchema,
    /** Explicit archived flag when an absorbed entry is also read-only archived on GitHub. */
    isArchived: z.boolean().default(false),
    /** Active repository without a standalone web domain (`Repository` badge instead of `Own website`). */
    repoOnly: z.boolean().default(false),
    /** Canonical live website URL when available. */
    websiteUrl: z.string().url().optional(),
    /** Successor project/site when `canonicalStatus === 'absorbed'` or archived with a successor. */
    successor: portfolioSuccessorSchema.optional(),
    /** Per-project aesthetic echo identifier (`veasel`, `hornero-os`, `vulpi`, `vlang-science`, etc.). */
    aestheticId: z.string().min(1).optional(),
    /** Mirrored local media metadata. */
    media: portfolioMediaSchema.optional(),
    /** Ulises's verified role. */
    responsibility: portfolioResponsibilitySchema,
    /** Repository or organization owner (external ownership is explicit). */
    repositoryOwner: z.string().min(1),
    /** Stable repository slug (e.g. `dotfiles`, `vsl`). */
    repositorySlug: z.string().min(1),
    /** Whether this is current focus, proven over time, or both. */
    timeLens: portfolioTimeLensSchema,
    /** Relationship to its area. */
    relationship: portfolioRelationshipSchema,
    /** One-sentence responsibility-first description. */
    description: z.string().min(1),
    /** Short, dated product focus surfaced by the homepage activity beacon. */
    currentFocus: z
      .object({
        text: z.string().min(1),
        verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'ISO date required'),
      })
      .optional(),
    /** External project scale shown as context, not a metric. */
    externalContext: z.string().optional(),
    /** Distribution channels (npm, PyPI, AUR, Homebrew, etc.). */
    channels: z.array(z.string().min(1)).default([]),
    /** Proof/evidence reference. */
    evidence: portfolioEvidenceSchema,
    /** Verified public role title — human-facing wording. */
    roleLabel: z.string().min(1).optional(),
    /** Short contextual proof lines (#399). */
    proofLines: z
      .array(
        z.object({
          kind: z.enum([
            'maintenance',
            'distribution',
            'release',
            'demo',
            'role',
            'ecosystem-scale',
            'history',
            'channel-freshness',
          ]),
          text: z.string().min(1),
          verifiedAt: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}/, 'ISO date required')
            .optional(),
        }),
      )
      .default([]),
    /** Whether this may appear as a homepage flagship. */
    homepageEligible: z.boolean().default(false),
    /** Honest maturity label (ADR-004). */
    maturity: portfolioMaturitySchema.optional(),
  })
  .superRefine((value, ctx) => {
    if (value.canonicalStatus === 'own-website' && !value.repoOnly && !value.websiteUrl) {
      ctx.addIssue({
        code: 'custom',
        message: 'own-website entries without repoOnly require websiteUrl',
        path: ['websiteUrl'],
      });
    }
    if (value.canonicalStatus === 'absorbed' && !value.successor) {
      ctx.addIssue({
        code: 'custom',
        message: 'absorbed entries require successor metadata',
        path: ['successor'],
      });
    }
    if (value.tier === 'archive' && value.homepageEligible) {
      ctx.addIssue({
        code: 'custom',
        message: 'archive entries cannot be homepage-eligible',
        path: ['homepageEligible'],
      });
    }
    if ((value.tier === 'lab-demo' || value.tier === 'supporting-resource') && value.homepageEligible) {
      ctx.addIssue({
        code: 'custom',
        message: 'lab-demo and supporting-resource cannot be homepage-eligible',
        path: ['homepageEligible'],
      });
    }
    if (value.responsibility === 'external-project' && value.repositoryOwner === 'ulises-jeremias') {
      ctx.addIssue({
        code: 'custom',
        message: 'external-project cannot be owned by ulises-jeremias',
        path: ['repositoryOwner'],
      });
    }
    if (value.evidence.sourceType === 'generated-snapshot' && !value.evidence.verifiedAt) {
      ctx.addIssue({
        code: 'custom',
        message: 'generated-snapshot evidence requires verifiedAt',
        path: ['evidence', 'verifiedAt'],
      });
    }
    const volatileProofKinds = new Set(['release', 'maintenance', 'channel-freshness']);
    for (const [index, line] of value.proofLines.entries()) {
      if (volatileProofKinds.has(line.kind) && !line.verifiedAt) {
        ctx.addIssue({
          code: 'custom',
          message: `proofLines[${index}] kind "${line.kind}" is volatile and requires verifiedAt`,
          path: ['proofLines', index, 'verifiedAt'],
        });
      }
      if (line.kind === 'ecosystem-scale' && value.repositoryOwner === 'ulises-jeremias') {
        ctx.addIssue({
          code: 'custom',
          message: `proofLines[${index}] ecosystem-scale requires an external repository owner`,
          path: ['proofLines', index, 'kind'],
        });
      }
    }
    const allUrls = [
      value.path,
      value.websiteUrl,
      value.evidence.sourceUrl,
      value.successor?.url,
      value.successor?.repoUrl,
    ].filter((u): u is string => Boolean(u));
    for (const url of allUrls) {
      for (const dead of DEAD_AUDIT_URLS) {
        if (url.includes(dead)) {
          ctx.addIssue({
            code: 'custom',
            message: `URL contains dead or superseded reference "${dead}": ${url}`,
            path: ['evidence', 'sourceUrl'],
          });
        }
      }
    }
  });

export type PortfolioEntry = z.infer<typeof portfolioEntrySchema>;

// ---------------------------------------------------------------------------
// Flagship area metadata
// ---------------------------------------------------------------------------

export const portfolioAreaMetaSchema = z.object({
  id: portfolioAreaSchema,
  title: z.string().min(1),
  path: z.string().min(1),
  proposition: z.string().min(1),
  overviewPath: z.string().optional(),
  memberIds: z.array(z.string().min(1)).min(1),
});
export type PortfolioAreaMeta = z.infer<typeof portfolioAreaMetaSchema>;

export const portfolioAreas: PortfolioAreaMeta[] = [
  {
    id: 'agentic',
    title: 'Agentic Engineering',
    path: '/agent-toolkit',
    overviewPath: '/agentic',
    proposition:
      'Veasel Code for local-first AI agent orchestration and Agent Toolkit for portable skills, loops, and MCP plugins — framed alongside the absorbed Agentic Harness and archived Agentic Workstation.',
    memberIds: ['veasel', 'agent-toolkit', 'agentic-harness', 'agentic-workstation'],
  },
  {
    id: 'hornero',
    title: 'Hornero Linux Desktop',
    path: '/hornero-os',
    proposition:
      'HorneroOS v0.3.0 — an Arch-based Wayland desktop (Hyprland + Niri, Calamares installer, live ISO) at horneroos.com — paired with HorneroConfig, my personal chezmoi overlay.',
    memberIds: ['horneroconfig', 'hornero-os'],
  },
  {
    id: 'v-ecosystem',
    title: 'V & Native Systems',
    path: '/v',
    proposition:
      'Vlang Science (14 repositories including VSL and VTL), Vulpi native WebView desktop apps, RxV reactive streams, and V compiler/CI contributions.',
    memberIds: ['vlang-science', 'vulpi', 'vsl', 'vtl', 'rxv', 'v', 'setup-v', 'awesome-v'],
  },
  {
    id: 'create-awesome',
    title: 'Create Awesome',
    path: '/create-awesome',
    proposition:
      'One composable application scaffolding model across Node.js, Python, V, and Rust CLIs — start from projects that build, lint, and test out of the box.',
    memberIds: ['create-node-app', 'create-python-app', 'create-vlang-app', 'create-rust-app'],
  },
];

const portfolioAreasEs: Record<PortfolioArea, { title: string; proposition: string }> = {
  agentic: {
    title: 'Ingeniería Agéntica',
    proposition:
      'Veasel Code para orquestación local-first de agentes y Agent Toolkit para habilidades, bucles y plugins MCP portables — junto al linaje de Agentic Harness (absorbido) y Agentic Workstation (archivado).',
  },
  hornero: {
    title: 'Escritorio Linux Hornero',
    proposition:
      'HorneroOS v0.3.0 — escritorio Wayland basado en Arch (Hyprland y Niri, instalador Calamares e ISO en vivo) en horneroos.com — junto a HorneroConfig, mi overlay personal con chezmoi.',
  },
  'v-ecosystem': {
    title: 'V y Sistemas Nativos',
    proposition:
      'Vlang Science (14 repositorios incluyendo VSL y VTL), Vulpi para aplicaciones nativas WebView, RxV reactivo y contribuciones al compilador y CI de V.',
  },
  'create-awesome': {
    title: 'Create Awesome',
    proposition:
      'Un mismo modelo composable de scaffolding para CLIs de Node.js, Python, V y Rust — arrancá con proyectos que compilan, pasan linter y testean desde el primer minuto.',
  },
};

// ---------------------------------------------------------------------------
// Canonical entries (2026-12-21 Audit Truth)
// ---------------------------------------------------------------------------

const rawPortfolioEntries = [
  // --- Agentic Engineering ---
  {
    id: 'veasel',
    title: 'Veasel Code',
    path: '/agentic',
    area: 'agentic',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://www.veasel.dev',
    aestheticId: 'veasel',
    media: {
      src: '/media/projects/veasel/desktop-focus-session.webp',
      width: 1200,
      height: 750,
      altEn: 'Veasel Code desktop focus session interface showing local-first agent orchestration',
      altEs: 'Interfaz de sesión enfocada de Veasel Code con orquestación local-first de agentes',
      credit: 'veasel-labs/website · MIT',
    },
    roleLabel: 'Creator and lead architect',
    responsibility: 'author-owner',
    repositoryOwner: 'veasel-labs',
    repositorySlug: 'veasel',
    timeLens: 'current',
    currentFocus: {
      text: 'v0.93.1-next.0 local-first SQLite agent runtime & desktop/TUI surfaces',
      verifiedAt: '2026-12-21',
    },
    relationship: 'component-product',
    description:
      'Local-first AI agent orchestration runtime written in V with SQLite state, desktop/TUI instruments, and self-hosted workflows — documented in full at veasel.dev.',
    channels: ['GitHub Releases', 'AUR', 'veasel.dev'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'release',
        text: 'Pre-release v0.93.1-next.0 developed under veasel-labs/veasel with dedicated desktop and TUI surfaces.',
        verifiedAt: '2026-12-21',
      },
      {
        kind: 'role',
        text: 'Creator and primary architect across veasel-labs (7 public repositories).',
        verifiedAt: '2026-12-21',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/veasel-labs/veasel',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: true,
  },
  {
    id: 'agent-toolkit',
    title: 'Agent Toolkit',
    path: '/agent-toolkit',
    area: 'agentic',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://www.agent-toolkit.io',
    aestheticId: 'agent-toolkit',
    media: {
      src: '/media/projects/agent-toolkit/og-portable.webp',
      width: 1200,
      height: 630,
      altEn: 'Agent Toolkit portable skills, agents, loops, and MCP showcase card',
      altEs: 'Tarjeta de Agent Toolkit con habilidades, agentes, bucles y MCP portables',
      credit: 'ulises-jeremias/agent-toolkit · MIT',
    },
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'agent-toolkit',
    timeLens: 'current',
    relationship: 'component-product',
    description:
      'Portable skills, agents, loops, and MCP templates decoupled from any single runtime — documented and installed from agent-toolkit.io.',
    channels: ['GitHub Releases', 'npm', 'PyPI', 'AUR', 'Homebrew tap', 'Plugin marketplaces'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'release',
        text: 'v1.51.1 released 2026-11-26, cleanly decoupled from the Veasel Code SQLite runtime.',
        verifiedAt: '2026-12-21',
      },
      {
        kind: 'distribution',
        text: 'Distributed via agent-toolkit.io, npm, PyPI, AUR, Homebrew, and Claude Code / Cursor plugin marketplaces.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/agent-toolkit',
      sourceType: 'editorial',
    },
    homepageEligible: false,
  },
  {
    id: 'agentic-harness',
    title: 'Agentic Harness',
    path: '/agentic-harness',
    area: 'agentic',
    tier: 'archive',
    canonicalStatus: 'absorbed',
    isArchived: false,
    successor: {
      label: 'Veasel Code (.veasel/ starter)',
      url: 'https://www.veasel.dev',
      repoUrl: 'https://github.com/veasel-labs/veasel',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'agentic-harness',
    timeLens: 'proven',
    relationship: 'component-product',
    description:
      'Retired global workspace monolith; evolved into a minimal per-repo .veasel/ starter template whose runtime state now lives in Veasel Code.',
    channels: ['GitHub'],
    maturity: 'established',
    proofLines: [
      {
        kind: 'maintenance',
        text: 'Redefined on 2026-12-17 as a minimal per-repo .veasel/ starter routing runtime execution to veasel.dev.',
        verifiedAt: '2026-12-21',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/agentic-harness',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'agentic-workstation',
    title: 'Agentic Workstation',
    path: '/agentic-workstation',
    area: 'agentic',
    tier: 'archive',
    canonicalStatus: 'absorbed',
    isArchived: true,
    successor: {
      label: 'HorneroConfig & Agent Toolkit',
      url: 'https://www.agent-toolkit.io',
      repoUrl: 'https://github.com/ulises-jeremias/dotfiles',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'agentic-workstation',
    timeLens: 'proven',
    relationship: 'component-product',
    description:
      'Archived machine-provisioning experiment; chezmoi host setup merged back into HorneroConfig (dotfiles) and agent capabilities moved to Agent Toolkit.',
    channels: ['GitHub (archived)'],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/agentic-workstation',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'agentic-workstation-demo',
    title: 'Agentic Workstation Demo',
    path: 'https://github.com/ulises-jeremias/agentic-workstation-demo',
    area: 'agentic',
    tier: 'archive',
    canonicalStatus: 'absorbed',
    isArchived: true,
    successor: {
      label: 'HorneroConfig & Agent Toolkit',
      url: 'https://www.agent-toolkit.io',
      repoUrl: 'https://github.com/ulises-jeremias/dotfiles',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'agentic-workstation-demo',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Archived AGENTS.md routing reference repository; superseded by Agent Toolkit and HorneroConfig.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/agentic-workstation-demo',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },

  // --- Hornero Linux Desktop ---
  {
    id: 'horneroconfig',
    title: 'HorneroConfig',
    path: '/dotfiles',
    area: 'hornero',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    repoOnly: true,
    aestheticId: 'dotfiles',
    media: {
      src: '/media/projects/dotfiles/header.webp',
      width: 1200,
      height: 400,
      altEn: 'HorneroConfig dotfiles header banner with terminal and desktop styling',
      altEs: 'Banner de HorneroConfig dotfiles con estética de terminal y escritorio',
      credit: 'ulises-jeremias/dotfiles · MIT',
    },
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'dotfiles',
    timeLens: 'current-and-proven',
    relationship: 'parent-family',
    description:
      'Personal Arch Linux chezmoi overlay built on top of HorneroOS — absorbed agentic-workstation provisioning and keeps personal machine overrides clean.',
    channels: ['GitHub', 'chezmoi'],
    maturity: 'established',
    proofLines: [
      {
        kind: 'history',
        text: 'Long-running personal dotfiles framework started on X11, reworked for Wayland/Hyprland, and layered onto HorneroOS.',
      },
      {
        kind: 'maintenance',
        text: 'Actively maintained as personal chezmoi overlay after absorbing agentic-workstation provisioning.',
        verifiedAt: '2026-12-21',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/dotfiles',
      sourceType: 'editorial',
    },
    homepageEligible: true,
  },
  {
    id: 'hornero-os',
    title: 'HorneroOS',
    path: '/hornero-os',
    area: 'hornero',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://www.horneroos.com',
    aestheticId: 'hornero-os',
    media: {
      src: '/media/projects/hornero-os/cap-signal-01.webp',
      width: 1200,
      height: 675,
      altEn: 'HorneroOS v0.3.0 Wayland desktop capture showing Hornero Signal bar and workspace',
      altEs: 'Captura del escritorio Wayland HorneroOS v0.3.0 con barra Hornero Signal',
      credit: 'HorneroOS/website · MIT',
    },
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'HorneroOS',
    repositorySlug: 'hornero',
    timeLens: 'current',
    currentFocus: {
      text: 'v0.3.0 Desktop, Studio & Gaming editions with Calamares ISO & horneroos.com playground',
      verifiedAt: '2026-12-21',
    },
    relationship: 'component-product',
    description:
      'Arch-based Wayland desktop OS (v0.3.0) with Hyprland and Niri, Desktop/Studio/Gaming editions, Calamares installer, live ISO, and browser playground at horneroos.com.',
    channels: ['horneroos.com ISO', 'GitHub Releases', 'AUR'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'release',
        text: 'v0.3.0 shipped 2026-12-09 across 12 public HorneroOS repositories with Calamares installer and live ISO.',
        verifiedAt: '2026-12-21',
      },
      {
        kind: 'history',
        text: 'Extracted from HorneroConfig and successor to the archived Royal-Linux/hornero v1 installer.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/HorneroOS/hornero',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: true,
  },
  {
    id: 'royal-linux-hornero',
    title: 'Royal Linux / Hornero v1',
    path: '/hornero-os',
    area: 'hornero',
    tier: 'archive',
    canonicalStatus: 'absorbed',
    isArchived: true,
    successor: {
      label: 'HorneroOS',
      url: 'https://www.horneroos.com',
      repoUrl: 'https://github.com/HorneroOS/hornero',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'author-owner',
    repositoryOwner: 'Royal-Linux',
    repositorySlug: 'hornero',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description:
      'Archived 2020–2021 Arch Linux TUI installer predecessor that evolved into the modern HorneroOS Wayland ecosystem.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/Royal-Linux/hornero',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'rofi-themes',
    title: 'rofi-themes & legacy dotfiles',
    path: 'https://github.com/ulises-jeremias/rofi-themes',
    area: 'hornero',
    tier: 'archive',
    canonicalStatus: 'absorbed',
    isArchived: true,
    successor: {
      label: 'HorneroConfig & HorneroOS',
      url: 'https://github.com/ulises-jeremias/dotfiles',
      repoUrl: 'https://github.com/ulises-jeremias/dotfiles',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'rofi-themes',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description:
      'Archived X11 theming and template experiments (`rofi-themes`, `dotfiles-template`, `my-dotfiles`) absorbed into HorneroConfig and HorneroOS.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/rofi-themes',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'github-actions-aur-publish',
    title: 'github-actions-aur-publish',
    path: 'https://github.com/ulises-jeremias/github-actions-aur-publish',
    area: 'hornero',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    repoOnly: true,
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'github-actions-aur-publish',
    timeLens: 'current-and-proven',
    relationship: 'supporting-demo',
    description:
      'Reusable GitHub Action automating Arch User Repository (AUR) package publishing across HorneroOS, Vulpi, Veasel, and Create Awesome.',
    channels: ['GitHub Actions'],
    maturity: 'established',
    proofLines: [
      {
        kind: 'maintenance',
        text: 'Powers automated AUR releases across HorneroOS, Veasel Code, Vulpi, and Create Awesome.',
        verifiedAt: '2026-12-21',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/github-actions-aur-publish',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },

  // --- V & Native Systems ---
  {
    id: 'vlang-science',
    title: 'Vlang Science',
    path: '/v',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and organization lead',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vlang-science.github.io',
    media: {
      src: '/media/projects/vlang-science/vsl-logo.svg',
      width: 512,
      height: 512,
      altEn: 'Vlang Science ecosystem mark (VSL)',
      altEs: 'Emblema del ecosistema Vlang Science (VSL)',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current-and-proven',
    currentFocus: {
      text: '14-repository scientific ecosystem (VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim)',
      verifiedAt: '2026-12-21',
    },
    relationship: 'parent-family',
    description:
      'Dedicated scientific computing organization in V spanning 14 repositories — including VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, LangChainV, and Science MCP.',
    channels: ['VPM', 'vlang-science.github.io'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'history',
        text: 'Home of VSL and VTL after transferring from vlang/, alongside 10 newer scientific and quantum computing modules.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: true,
  },
  {
    id: 'vulpi',
    title: 'Vulpi',
    path: '/v#vulpi',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vulpi-apps.github.io/',
    aestheticId: 'vulpi',
    media: {
      src: '/media/projects/vulpi/vulpi-3d-hero.webp',
      width: 1200,
      height: 675,
      altEn: 'Vulpi Obsidian Forge 3D render representing native WebView desktop apps in V',
      altEs: 'Render 3D de Vulpi Obsidian Forge para aplicaciones nativas WebView en V',
      credit: 'vulpi-apps/website · MIT',
    },
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'vulpi-apps',
    repositorySlug: 'vulpi',
    timeLens: 'current',
    currentFocus: {
      text: 'v0.20.1 native WebView desktop framework with bilingual site & benchmarks',
      verifiedAt: '2026-12-21',
    },
    relationship: 'component-product',
    description:
      'Native desktop application framework written in V pairing OS WebViews with a zero-overhead V backend — documented at vulpi-apps.github.io.',
    channels: ['VPM', 'GitHub Releases', 'AUR', 'vulpi-apps.github.io'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'release',
        text: 'v0.20.1 released 2026-12-17 across 12 public vulpi-apps repositories including benchmarks and conformance.',
        verifiedAt: '2026-12-21',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/vulpi-apps/vulpi',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vsl',
    title: 'VSL',
    path: '/v#vsl',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vsl/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and lead maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vsl',
    media: {
      src: '/media/projects/vlang-science/vsl-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VSL (V Scientific Library) logo mark',
      altEs: 'Logotipo de VSL (V Scientific Library)',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current-and-proven',
    relationship: 'component-product',
    description:
      'V Scientific Library — linear algebra, BLAS/LAPACK bindings, FFT, ML primitives, plotting, and MPI, now hosted under vlang-science/vsl.',
    channels: ['VPM', 'vlang-science.github.io/vsl'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'history',
        text: 'Started by Ulises in 2019 and transferred to the vlang-science organization with full docs at vlang-science.github.io/vsl/.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vsl',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vtl',
    title: 'VTL',
    path: '/v#vtl',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vtl/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and lead maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vtl',
    media: {
      src: '/media/projects/vlang-science/vtl-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VTL (V Tensor Library) logo mark',
      altEs: 'Logotipo de VTL (V Tensor Library)',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current-and-proven',
    relationship: 'component-product',
    description:
      'V Tensor Library — tensors, reverse-mode autograd, and neural-network modules built on VSL, now hosted under vlang-science/vtl.',
    channels: ['VPM', 'vlang-science.github.io/vtl'],
    maturity: 'active',
    proofLines: [
      {
        kind: 'history',
        text: 'Primary author since 2020; transferred from vlang/vtl to vlang-science/vtl.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vtl',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'rxv',
    title: 'RxV',
    path: '/v#rxv',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://ulises-jeremias.github.io/rxv/',
    aestheticId: 'rxv',
    roleLabel: 'Author and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'rxv',
    timeLens: 'proven',
    relationship: 'component-product',
    description:
      'ReactiveX-style observables for V with generic streams and channel-based operator pipelines — API reference published via vdoc.',
    channels: ['VPM'],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/rxv',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'v',
    title: 'V',
    path: '/v#v',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang.io',
    aestheticId: 'vlang-science',
    roleLabel: 'Organization member and compiler contributor',
    responsibility: 'org-member-work',
    repositoryOwner: 'vlang',
    repositorySlug: 'v',
    timeLens: 'proven',
    relationship: 'external-ecosystem',
    description:
      'Simple, fast, compiled language. Contributions to the compiler, standard library, tooling, and docs since 2019.',
    channels: [],
    externalContext: 'vlang organization project — external scale is context, not personal ownership',
    proofLines: [
      {
        kind: 'ecosystem-scale',
        text: 'vlang organization project — scale belongs to the ecosystem, not to personal ownership.',
      },
      {
        kind: 'role',
        text: 'Public vlang organization member with 34 merged pull requests to the compiler repository (2019–2026).',
        verifiedAt: '2026-09-30',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/vlang/v',
      sourceType: 'repository-metadata',
    },
    homepageEligible: false,
  },
  {
    id: 'setup-v',
    title: 'setup-v',
    path: '/v#setup-v',
    area: 'v-ecosystem',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    repoOnly: true,
    roleLabel: 'Creator and code owner',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang',
    repositorySlug: 'setup-v',
    timeLens: 'proven',
    relationship: 'component-product',
    description: 'GitHub Action that installs V in CI, with version pinning, caching, and architecture detection.',
    channels: ['GitHub Actions'],
    evidence: {
      sourceUrl: 'https://github.com/vlang/setup-v',
      sourceType: 'repository-metadata',
    },
    homepageEligible: false,
  },
  {
    id: 'awesome-v',
    title: 'Awesome V',
    path: '/v#awesome-v',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    repoOnly: true,
    roleLabel: 'Contributor',
    responsibility: 'contributor',
    repositoryOwner: 'vlang',
    repositorySlug: 'awesome-v',
    timeLens: 'proven',
    relationship: 'external-ecosystem',
    description: 'Community-curated catalog of V frameworks, libraries, tools, and resources.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/vlang/awesome-v',
      sourceType: 'repository-metadata',
    },
    homepageEligible: false,
  },
  {
    id: 'vlang-science-studio',
    title: 'Vlang Science Studio',
    path: 'https://vlang-science.github.io/studio/',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/studio/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'studio',
    media: {
      src: '/media/projects/vlang-science/studio-logo.svg',
      width: 512,
      height: 512,
      altEn: 'Vlang Science Studio logo mark',
      altEs: 'Logotipo de Vlang Science Studio',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'Interactive scientific workbench and exploration environment for Vlang Science.',
    channels: ['vlang-science.github.io/studio'],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/studio',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vdl',
    title: 'VDL',
    path: 'https://vlang-science.github.io/vdl/',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vdl/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vdl',
    media: {
      src: '/media/projects/vlang-science/vdl-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VDL (V Deep Learning) logo mark',
      altEs: 'Logotipo de VDL (V Deep Learning)',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'V Deep Learning library extending Vlang Science tensor primitives.',
    channels: ['vlang-science.github.io/vdl'],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vdl',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vql',
    title: 'VQL',
    path: 'https://vlang-science.github.io/vql/',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vql/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vql',
    media: {
      src: '/media/projects/vlang-science/vql-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VQL (V Quantum Library) logo mark',
      altEs: 'Logotipo de VQL (V Quantum Library)',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'Quantum computing circuits and simulation primitives in V under Vlang Science.',
    channels: ['vlang-science.github.io/vql'],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vql',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vpqc',
    title: 'VPQC',
    path: 'https://vlang-science.github.io/vpqc/',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vpqc/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vpqc',
    media: {
      src: '/media/projects/vlang-science/vpqc-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VPQC (V Post-Quantum Cryptography) logo mark',
      altEs: 'Logotipo de VPQC (criptografía poscuántica en V)',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'Post-quantum cryptography primitives in V under Vlang Science.',
    channels: ['vlang-science.github.io/vpqc'],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vpqc',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vsciml',
    title: 'VSciML',
    path: 'https://vlang-science.github.io/vsciml/',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vsciml/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vsciml',
    media: {
      src: '/media/projects/vlang-science/vsciml-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VSciML logo mark',
      altEs: 'Logotipo de VSciML',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'Scientific Machine Learning and differential equations modules in V.',
    channels: ['vlang-science.github.io/vsciml'],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vsciml',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'vsim',
    title: 'VSim',
    path: 'https://vlang-science.github.io/vsim/',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://vlang-science.github.io/vsim/',
    aestheticId: 'vlang-science',
    roleLabel: 'Creator and maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'vlang-science',
    repositorySlug: 'vsim',
    media: {
      src: '/media/projects/vlang-science/vsim-logo.svg',
      width: 512,
      height: 512,
      altEn: 'VSim logo mark',
      altEs: 'Logotipo de VSim',
      credit: 'vlang-science/vlang-science.github.io · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'Discrete and numerical simulation modules in V under Vlang Science.',
    channels: ['vlang-science.github.io/vsim'],
    evidence: {
      sourceUrl: 'https://github.com/vlang-science/vsim',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'hello-vsl',
    title: 'hello-vsl',
    path: 'https://github.com/ulises-jeremias/hello-vsl',
    area: 'v-ecosystem',
    tier: 'lab-demo',
    canonicalStatus: 'own-website',
    repoOnly: true,
    roleLabel: 'Author',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'hello-vsl',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Containerized VSL example and development starter targeting vlang-science/vsl.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/hello-vsl',
      sourceType: 'repository-metadata',
    },
    homepageEligible: false,
  },
  {
    id: 'v-pendulum-simulation',
    title: 'v-pendulum-simulation',
    path: 'https://ulises-jeremias.github.io/v-pendulum-simulation/',
    area: 'v-ecosystem',
    tier: 'lab-demo',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://ulises-jeremias.github.io/v-pendulum-simulation/',
    roleLabel: 'Author',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'v-pendulum-simulation',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Interactive pendulum physics simulation written in V with live browser demo.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/v-pendulum-simulation',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'onecontext',
    title: 'onecontext',
    path: 'https://ulises-jeremias.github.io/onecontext/',
    area: 'v-ecosystem',
    tier: 'archive',
    canonicalStatus: 'archived',
    isArchived: true,
    websiteUrl: 'https://ulises-jeremias.github.io/onecontext/',
    aestheticId: 'archived',
    roleLabel: 'Author',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'onecontext',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Archived V utility for merging V contexts into single units.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/onecontext',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'cmathl',
    title: 'cmathl',
    path: 'https://scientificc.github.io/cmathl/',
    area: 'v-ecosystem',
    tier: 'archive',
    canonicalStatus: 'archived',
    isArchived: true,
    websiteUrl: 'https://scientificc.github.io/cmathl/',
    successor: {
      label: 'VSL (Vlang Science)',
      url: 'https://vlang-science.github.io/vsl/',
      repoUrl: 'https://github.com/vlang-science/vsl',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'ScientificC',
    repositorySlug: 'cmathl',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description:
      'Archived pure-C (C89/C90) portable math library that preceded and informed my scientific work in VSL.',
    channels: [],
    proofLines: [
      {
        kind: 'history',
        text: 'Preserved C89/C90 math library whose design directly informed Vlang Science VSL.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/ScientificC/cmathl',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'fft-parallel',
    title: 'fft-parallel',
    path: 'https://github.com/ulises-jeremias/fft-parallel',
    area: 'v-ecosystem',
    tier: 'lab-demo',
    canonicalStatus: 'own-website',
    repoOnly: true,
    roleLabel: 'Author',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'fft-parallel',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Pure-C PThreads and OpenMP Fast Fourier Transform parallel benchmarks.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/fft-parallel',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'informatica-unlp',
    title: 'informatica-unlp',
    path: 'https://github.com/ulises-jeremias/informatica-unlp',
    area: 'v-ecosystem',
    tier: 'supporting-resource',
    canonicalStatus: 'own-website',
    repoOnly: true,
    roleLabel: 'Author',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'informatica-unlp',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Open UNLP Computer Science coursework, notes, and TeX study archive.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/informatica-unlp',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },

  // --- Create Awesome ---
  {
    id: 'create-node-app',
    title: 'Create Awesome Node App',
    path: '/create-awesome#node',
    area: 'create-awesome',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-node-app.vercel.app',
    aestheticId: 'create-awesome',
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'Create-Node-App',
    repositorySlug: 'create-node-app',
    media: {
      src: '/media/projects/create-awesome/cna-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome Node App social card',
      altEs: 'Tarjeta de Create Awesome Node App',
      credit: 'Create-Node-App/website · MIT',
    },
    timeLens: 'current-and-proven',
    relationship: 'component-product',
    maturity: 'established',
    description:
      'Mature Node.js scaffolding CLI — 10 templates and 56 extensions, successor to my earlier react-webpack-starter.',
    channels: ['npm', 'AUR', 'Homebrew', 'Docker Hub'],
    proofLines: [
      {
        kind: 'history',
        text: 'The mature family member — maintained since 2020 with npm distribution.',
      },
      {
        kind: 'channel-freshness',
        text: 'npm, AUR, Homebrew, and Docker Hub all ship v0.17.2.',
        verifiedAt: '2026-09-30',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/Create-Node-App/create-node-app',
      sourceType: 'editorial',
    },
    homepageEligible: false,
  },
  {
    id: 'create-python-app',
    title: 'Create Awesome Python App',
    path: '/create-awesome#python',
    area: 'create-awesome',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-python-app.vercel.app',
    aestheticId: 'create-awesome',
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'Create-Python-App',
    repositorySlug: 'create-python-app',
    media: {
      src: '/media/projects/create-awesome/cpa-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome Python App social card',
      altEs: 'Tarjeta de Create Awesome Python App',
      credit: 'Create-Python-App/website · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'Python scaffolding CLI — 9 templates and 29 extensions on PyPI (0.3.x).',
    channels: ['PyPI', 'Homebrew', 'AUR', 'Docker Hub'],
    maturity: 'early',
    proofLines: [
      {
        kind: 'history',
        text: 'Newer family member with PyPI, Homebrew, AUR, and Docker Hub channels released together.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/Create-Python-App/create-python-app',
      sourceType: 'editorial',
    },
    homepageEligible: false,
  },
  {
    id: 'create-vlang-app',
    title: 'Create Awesome V App',
    path: '/create-awesome#v',
    area: 'create-awesome',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://create-awesome-vlang-app.vercel.app',
    aestheticId: 'create-awesome',
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'Create-Vlang-App',
    repositorySlug: 'create-vlang-app',
    media: {
      src: '/media/projects/create-awesome/cva-og.webp',
      width: 1200,
      height: 630,
      altEn: 'Create Awesome V App social card',
      altEs: 'Tarjeta de Create Awesome V App',
      credit: 'Create-Vlang-App/website · MIT',
    },
    timeLens: 'current',
    relationship: 'component-product',
    description: 'V scaffolding CLI — 7 templates and 14 add-ons shipped as native binaries (0.2.x).',
    channels: ['GitHub Releases', 'install.sh', 'AUR', 'Homebrew', 'Docker Hub'],
    maturity: 'early',
    proofLines: [
      {
        kind: 'history',
        text: 'Newer family expansion — early shipped release.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/Create-Vlang-App/create-vlang-app',
      sourceType: 'editorial',
    },
    homepageEligible: false,
  },
  {
    id: 'create-rust-app',
    title: 'Create Awesome Rust App',
    path: '/create-awesome#rust',
    area: 'create-awesome',
    tier: 'flagship-component',
    canonicalStatus: 'own-website',
    repoOnly: true,
    aestheticId: 'create-awesome',
    roleLabel: 'Creator and maintainer',
    responsibility: 'author-owner',
    repositoryOwner: 'Create-Rust-App',
    repositorySlug: 'create-rust-app',
    timeLens: 'current',
    relationship: 'component-product',
    description:
      'Rust scaffolding CLI — 6 templates and 18 extensions shipped via crates.io and native binaries (0.4.x).',
    channels: ['GitHub Releases', 'crates.io', 'AUR', 'Homebrew'],
    maturity: 'early',
    proofLines: [
      {
        kind: 'history',
        text: 'Newest family expansion — early shipped release distributed via crates.io and GitHub.',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/Create-Rust-App/create-rust-app',
      sourceType: 'editorial',
    },
    homepageEligible: false,
  },
  {
    id: 'react-webpack-starter',
    title: 'react-webpack-starter',
    path: 'https://github.com/ulises-jeremias/react-webpack-starter',
    area: 'create-awesome',
    tier: 'archive',
    canonicalStatus: 'absorbed',
    isArchived: true,
    successor: {
      label: 'Create Awesome Node App',
      url: 'https://create-awesome-node-app.vercel.app',
      repoUrl: 'https://github.com/Create-Node-App/create-node-app',
    },
    aestheticId: 'archived',
    roleLabel: 'Creator',
    responsibility: 'author-owner',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'react-webpack-starter',
    timeLens: 'proven',
    relationship: 'supporting-demo',
    description: 'Archived React + Webpack CLI starter that grew into Create Awesome Node App.',
    channels: [],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/react-webpack-starter',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },

  // --- Selected independent work ---
  {
    id: 'gura',
    title: 'Gura',
    path: 'https://gura.netlify.app/',
    area: 'v-ecosystem',
    tier: 'selected-work',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://gura.netlify.app/',
    aestheticId: 'gura',
    media: {
      src: '/media/projects/gura/gura-logo.webp',
      width: 256,
      height: 256,
      altEn: 'Gura configuration format logo',
      altEs: 'Logotipo del formato de configuración Gura',
      credit: 'gura-conf/gura · MIT',
    },
    roleLabel: 'Co-author and org maintainer',
    responsibility: 'primary-maintainer',
    repositoryOwner: 'gura-conf',
    repositorySlug: 'gura',
    timeLens: 'proven',
    relationship: 'component-product',
    maturity: 'established',
    description:
      'Human-readable configuration format as readable as YAML and as simple as INI, with multi-language parsers across Rust, V, Python, JS, and PHP.',
    channels: ['gura.netlify.app', 'crates.io', 'PyPI', 'VPM'],
    proofLines: [
      {
        kind: 'distribution',
        text: 'Multi-language parser ecosystem maintained under gura-conf (gura-rs-parser, vgura, gura-python-parser, serde-gura).',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/gura-conf/gura',
      sourceType: 'repository-metadata',
      verifiedAt: '2026-12-21',
    },
    homepageEligible: false,
  },
  {
    id: 'recoil-devtools',
    title: 'Recoil DevTools',
    path: 'https://github.com/ulises-jeremias/recoil-devtools',
    area: 'agentic',
    tier: 'selected-work',
    canonicalStatus: 'own-website',
    websiteUrl: 'https://ulises-jeremias.github.io/recoil-devtools/',
    aestheticId: 'recoil',
    roleLabel: 'Maintainer',
    responsibility: 'maintainer',
    repositoryOwner: 'ulises-jeremias',
    repositorySlug: 'recoil-devtools',
    timeLens: 'proven',
    relationship: 'component-product',
    description:
      'Maintained DevTools for existing Recoil applications. Upstream Recoil is archived; this tool remains maintained for compatibility.',
    channels: ['npm'],
    proofLines: [
      {
        kind: 'release',
        text: 'Published v1.2.3 with current npm packages and a live demo at ulises-jeremias.github.io/recoil-devtools/.',
        verifiedAt: '2026-09-30',
      },
      {
        kind: 'maintenance',
        text: 'Independently maintained for existing Recoil applications while upstream Recoil is archived.',
        verifiedAt: '2026-09-30',
      },
    ],
    evidence: {
      sourceUrl: 'https://github.com/ulises-jeremias/recoil-devtools',
      sourceType: 'repository-metadata',
    },
    homepageEligible: false,
  },
];

export const portfolioEntries: PortfolioEntry[] = rawPortfolioEntries.map((entry, index) => {
  const parsed = portfolioEntrySchema.safeParse(entry);
  if (!parsed.success) {
    throw new Error(
      `Invalid portfolio entry at index ${index} (${(entry as { id?: string }).id}): ${parsed.error.message}`,
    );
  }
  return parsed.data;
});

// ---------------------------------------------------------------------------
// Spanish localization overrides for portfolio entries
// ---------------------------------------------------------------------------

const portfolioEntriesEs: Record<
  string,
  {
    description: string;
    roleLabel?: string;
    currentFocus?: string;
    proofLines?: string[];
  }
> = {
  veasel: {
    description:
      'Runtime local-first para orquestación de agentes IA escrito en V con estado SQLite, escritorio y TUI — documentado por completo en veasel.dev.',
    roleLabel: 'Creador y arquitecto principal',
    currentFocus: 'v0.93.1-next.0 runtime local-first con SQLite y superficies desktop/TUI',
    proofLines: [
      'Pre-lanzamiento v0.93.1-next.0 desarrollado en veasel-labs/veasel con interfaces dedicadas de escritorio y TUI.',
      'Creador y arquitecto principal en veasel-labs (7 repositorios públicos).',
    ],
  },
  'agent-toolkit': {
    description:
      'Habilidades, agentes, bucles y plantillas MCP portables e independientes del runtime — documentados e instalados desde agent-toolkit.io.',
    roleLabel: 'Creador y mantenedor',
    proofLines: [
      'v1.51.1 publicada el 2026-11-26, desacoplada por completo del runtime SQLite de Veasel Code.',
      'Distribuido mediante agent-toolkit.io, npm, PyPI, AUR, Homebrew y marketplaces de plugins para Claude Code y Cursor.',
    ],
  },
  'agentic-harness': {
    description:
      'Monolito global retirado; evolucionó a un starter mínimo .veasel/ por repositorio cuyo estado en ejecución vive en Veasel Code.',
    roleLabel: 'Creador',
    proofLines: [
      'Redefinido el 2026-12-17 como starter mínimo .veasel/ por repositorio que delega la ejecución en veasel.dev.',
    ],
  },
  'agentic-workstation': {
    description:
      'Experimento archivado de aprovisionamiento de máquina; la configuración con chezmoi volvió a HorneroConfig (dotfiles) y las capacidades pasaron a Agent Toolkit.',
    roleLabel: 'Creador',
  },
  'agentic-workstation-demo': {
    description:
      'Repositorio de referencia archivado sobre enrutamiento AGENTS.md; reemplazado por Agent Toolkit y HorneroConfig.',
    roleLabel: 'Creador',
  },
  horneroconfig: {
    description:
      'Overlay personal en Arch Linux con chezmoi construido sobre HorneroOS — absorbió el aprovisionamiento de agentic-workstation y aísla ajustes personales.',
    roleLabel: 'Creador y mantenedor',
    proofLines: [
      'Marco personal de dotfiles de larga trayectoria iniciado en X11, reelaborado para Wayland/Hyprland y montado sobre HorneroOS.',
      'Mantenido activamente como overlay personal con chezmoi tras absorber el aprovisionamiento de agentic-workstation.',
    ],
  },
  'hornero-os': {
    description:
      'Sistema operativo de escritorio Wayland basado en Arch (v0.3.0) con Hyprland y Niri, ediciones Desktop/Studio/Gaming, instalador Calamares, ISO en vivo y playground en horneroos.com.',
    roleLabel: 'Creador y mantenedor',
    currentFocus: 'ISO en vivo v0.3.0, ediciones Hyprland y Niri, y playground en horneroos.com',
    proofLines: [
      'v0.3.0 publicada el 2026-12-09 en 12 repositorios públicos de HorneroOS con instalador Calamares e ISO en vivo.',
      'Extraído desde HorneroConfig y sucesor del instalador archivado Royal-Linux/hornero v1.',
    ],
  },
  'royal-linux-hornero': {
    description:
      'Predecesor archivado (2020–2021) con instalador TUI para Arch Linux que dio origen al ecosistema Wayland de HorneroOS.',
    roleLabel: 'Creador',
  },
  'rofi-themes': {
    description: 'Experimentos archivados de temas y plantillas X11 absorbidos por HorneroConfig y HorneroOS.',
    roleLabel: 'Creador',
  },
  'github-actions-aur-publish': {
    description:
      'GitHub Action reutilizable que automatiza la publicación de paquetes en AUR para HorneroOS, Vulpi, Veasel y Create Awesome.',
    roleLabel: 'Creador y mantenedor',
    proofLines: ['Automatiza lanzamientos en AUR para HorneroOS, Veasel Code, Vulpi y Create Awesome.'],
  },
  'vlang-science': {
    description:
      'Organización de cómputo científico en V con 14 repositorios — incluyendo VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim, LangChainV y Science MCP.',
    roleLabel: 'Creador y líder de organización',
    currentFocus: 'Ecosistema científico de 14 repositorios en vlang-science.github.io',
    proofLines: [
      'Hogar de VSL y VTL tras su transferencia desde vlang/, junto a 10 módulos recientes de ciencia y cómputo cuántico.',
    ],
  },
  vulpi: {
    description:
      'Framework nativo de aplicaciones de escritorio en V que combina WebViews del sistema con un backend V sin sobrecarga — documentado en vulpi-apps.github.io.',
    roleLabel: 'Creador y mantenedor',
    currentFocus: 'v0.20.1 framework nativo WebView con documentación bilingüe y benchmarks',
    proofLines: [
      'v0.20.1 publicada el 2026-12-17 en 12 repositorios públicos de vulpi-apps con benchmarks y pruebas de conformidad.',
    ],
  },
  vsl: {
    description:
      'V Scientific Library — álgebra lineal, enlaces BLAS/LAPACK, FFT, ML, gráficos y MPI, ahora bajo vlang-science/vsl.',
    roleLabel: 'Creador y mantenedor principal',
    proofLines: [
      'Iniciado por Ulises en 2019 y transferido a la organización vlang-science con documentación completa en vlang-science.github.io/vsl/.',
    ],
  },
  vtl: {
    description:
      'V Tensor Library — tensores, autograd inverso y módulos neuronales sobre VSL, ahora bajo vlang-science/vtl.',
    roleLabel: 'Creador y mantenedor principal',
    proofLines: ['Autor principal desde 2020; transferido desde vlang/vtl a vlang-science/vtl.'],
  },
  rxv: {
    description:
      'Observables estilo ReactiveX en V con streams genéricos y pipelines sobre canales — referencia API publicada con vdoc.',
    roleLabel: 'Autor y mantenedor',
  },
  v: {
    description:
      'Lenguaje compilado simple, rápido y seguro. Contribuciones al compilador, biblioteca estándar, herramientas y documentación desde 2019.',
    roleLabel: 'Miembro de organización y colaborador del compilador',
    proofLines: [
      'Proyecto de la organización vlang — la escala pertenece al ecosistema, no a autoría personal.',
      'Miembro público de la organización vlang con 34 pull requests integrados al compilador (2019–2026).',
    ],
  },
  'setup-v': {
    description: 'GitHub Action para instalar V en CI, con selección de versión, caché y detección de arquitectura.',
    roleLabel: 'Creador y code owner',
  },
  'awesome-v': {
    description: 'Catálogo curado por la comunidad de frameworks, bibliotecas y recursos del ecosistema V.',
    roleLabel: 'Colaborador',
  },
  'vlang-science-studio': {
    description: 'Banco de trabajo interactivo y entorno de exploración científica para Vlang Science.',
    roleLabel: 'Creador y mantenedor',
  },
  vdl: {
    description: 'Biblioteca de Deep Learning en V sobre las primitivas tensoriales de Vlang Science.',
    roleLabel: 'Creador y mantenedor',
  },
  vql: {
    description: 'Circuitos cuánticos y simulación en V dentro de Vlang Science.',
    roleLabel: 'Creador y mantenedor',
  },
  vpqc: {
    description: 'Primitivas de criptografía poscuántica en V dentro de Vlang Science.',
    roleLabel: 'Creador y mantenedor',
  },
  vsciml: {
    description: 'Módulos de Scientific Machine Learning y ecuaciones diferenciales en V.',
    roleLabel: 'Creador y mantenedor',
  },
  vsim: {
    description: 'Módulos de simulación discreta y numérica en V dentro de Vlang Science.',
    roleLabel: 'Creador y mantenedor',
  },
  'hello-vsl': {
    description: 'Ejemplo inicial containerizado de VSL orientado a vlang-science/vsl.',
    roleLabel: 'Autor',
  },
  'v-pendulum-simulation': {
    description: 'Simulación física interactiva de péndulo escrita en V con demo web.',
    roleLabel: 'Autor',
  },
  onecontext: {
    description: 'Utilidad archivada en V para combinar contextos en una sola unidad.',
    roleLabel: 'Autor',
  },
  cmathl: {
    description:
      'Biblioteca matemática portable en C puro (C89/C90) archivada que precedió e inspiró el trabajo científico en VSL.',
    roleLabel: 'Creador',
    proofLines: [
      'Biblioteca matemática en C89/C90 preservada cuyo diseño inspiró directamente a VSL en Vlang Science.',
    ],
  },
  'fft-parallel': {
    description: 'Benchmarks paralelos de FFT en C puro con PThreads y OpenMP.',
    roleLabel: 'Autor',
  },
  'informatica-unlp': {
    description: 'Archivo abierto de cursadas, apuntes y trabajos en TeX de Informática en la UNLP.',
    roleLabel: 'Autor',
  },
  'create-node-app': {
    description:
      'CLI madura de scaffolding para Node.js — 10 plantillas y 56 extensiones, sucesora de mi anterior react-webpack-starter.',
    roleLabel: 'Creador y mantenedor',
    proofLines: [
      'El integrante más maduro de la familia — mantenido desde 2020 con distribución en npm.',
      'npm, AUR, Homebrew y Docker Hub publican la versión v0.17.2.',
    ],
  },
  'create-python-app': {
    description: 'CLI de scaffolding para Python — 9 plantillas y 29 extensiones en PyPI (0.3.x).',
    roleLabel: 'Creador y mantenedor',
    proofLines: ['Integrante más reciente de la familia con canales conjuntos en PyPI, Homebrew, AUR y Docker Hub.'],
  },
  'create-vlang-app': {
    description: 'CLI de scaffolding para V — 7 plantillas y 14 extensiones en binarios nativos (0.2.x).',
    roleLabel: 'Creador y mantenedor',
    proofLines: ['Expansión reciente de la familia — lanzamiento temprano ya publicado.'],
  },
  'create-rust-app': {
    description:
      'CLI de scaffolding para Rust — 6 plantillas y 18 extensiones en crates.io y binarios nativos (0.4.x).',
    roleLabel: 'Creador y mantenedor',
    proofLines: ['La expansión más nueva de la familia — lanzamiento temprano distribuido vía crates.io y GitHub.'],
  },
  'react-webpack-starter': {
    description: 'Generador inicial archivado de React + Webpack que evolucionó en Create Awesome Node App.',
    roleLabel: 'Creador',
  },
  gura: {
    description:
      'Formato de configuración legible como YAML y simple como INI, con parsers en Rust, V, Python, JS y PHP.',
    roleLabel: 'Coautor y mantenedor de organización',
    proofLines: [
      'Ecosistema de parsers multilenguaje mantenido bajo gura-conf (gura-rs-parser, vgura, gura-python-parser, serde-gura).',
    ],
  },
  'recoil-devtools': {
    description:
      'DevTools mantenidas para aplicaciones Recoil existentes. El repositorio original de Recoil fue archivado; esta herramienta sigue mantenida por compatibilidad.',
    roleLabel: 'Mantenedor',
    proofLines: [
      'Versión v1.2.3 publicada con paquetes vigentes en npm y demo en vivo en ulises-jeremias.github.io/recoil-devtools/.',
      'Mantenido de forma independiente para aplicaciones Recoil existentes mientras el proyecto original está archivado.',
    ],
  },
};

// ---------------------------------------------------------------------------
// Selectors & Localized Selectors
// ---------------------------------------------------------------------------

const SUMMARY_PROOF_KINDS = new Set(['history', 'distribution', 'role', 'ecosystem-scale', 'release', 'demo']);

export type EnglishPortfolioLens = 'Building now' | 'Proven over time' | 'Building now · Proven over time';
export type SpanishPortfolioLens = 'En desarrollo' | 'Probado en el tiempo' | 'En desarrollo · Probado en el tiempo';
export type PortfolioLens<L extends Locale = Locale> = L extends 'es' ? SpanishPortfolioLens : EnglishPortfolioLens;

export interface HomepagePortfolioArea<L extends Locale = Locale> {
  id: PortfolioArea;
  title: string;
  path: string;
  proposition: string;
  lens: PortfolioLens<L>;
  members?: string;
  memberLinks: Array<{
    id: string;
    title: string;
    path: string;
    canonicalStatus: CanonicalStatus;
    isArchived: boolean;
    repoOnly: boolean;
    websiteUrl?: string;
    maturity?: PortfolioMaturity;
    aestheticId?: string;
  }>;
  proof?: string;
}

export interface HomepageCurrentFocus {
  id: string;
  title: string;
  path: string;
  websiteUrl?: string;
  area: PortfolioArea;
  areaTitle: string;
  text: string;
  verifiedAt: string;
}

export function getLocalizedPortfolioAreas(locale: Locale = 'en'): PortfolioAreaMeta[] {
  if (locale === 'en') return portfolioAreas;
  return portfolioAreas.map((area) => ({
    ...area,
    title: portfolioAreasEs[area.id]?.title ?? area.title,
    proposition: portfolioAreasEs[area.id]?.proposition ?? area.proposition,
  }));
}

export function getLocalizedPortfolioEntries(locale: Locale = 'en'): PortfolioEntry[] {
  if (locale === 'en') return portfolioEntries;
  return portfolioEntries.map((entry) => {
    const tr = portfolioEntriesEs[entry.id];
    if (!tr) return entry;
    return {
      ...entry,
      description: tr.description,
      roleLabel: tr.roleLabel ?? entry.roleLabel,
      currentFocus: entry.currentFocus
        ? {
            ...entry.currentFocus,
            text: tr.currentFocus ?? entry.currentFocus.text,
          }
        : undefined,
      proofLines: entry.proofLines.map((line, index) => ({
        ...line,
        text: tr.proofLines?.[index] ?? line.text,
      })),
    };
  });
}

export function getLocalizedPortfolioEntryById(id: string, locale: Locale = 'en'): PortfolioEntry | undefined {
  return getLocalizedPortfolioEntries(locale).find((e) => e.id === id);
}

export function getLocalizedHomepageCurrentFocus(locale: Locale = 'en'): HomepageCurrentFocus[] {
  const entries = getLocalizedPortfolioEntries(locale);
  const areas = getLocalizedPortfolioAreas(locale);
  return entries.flatMap((entry) => {
    if (!entry.currentFocus) return [];
    const area = areas.find((a) => a.id === entry.area);
    if (!area?.memberIds.includes(entry.id)) return [];

    return [
      {
        id: entry.id,
        title: entry.title,
        path: entry.path,
        websiteUrl: entry.websiteUrl,
        area: entry.area,
        areaTitle: area.title,
        text: entry.currentFocus.text,
        verifiedAt: entry.currentFocus.verifiedAt,
      },
    ];
  });
}

export function getHomepageCurrentFocus(): HomepageCurrentFocus[] {
  return getLocalizedHomepageCurrentFocus('en');
}

export function getLocalizedHomepagePortfolioAreas<L extends Locale = 'en'>(
  locale: L = 'en' as L,
): HomepagePortfolioArea<L>[] {
  const areas = getLocalizedPortfolioAreas(locale);
  const entries = getLocalizedPortfolioEntries(locale);

  return areas.map((area) => {
    const members = area.memberIds
      .map((id) => entries.find((entry) => entry.id === id))
      .filter((entry): entry is PortfolioEntry => Boolean(entry));

    const timeLenses = new Set(members.map((entry) => entry.timeLens));
    const hasCurrent = timeLenses.has('current') || timeLenses.has('current-and-proven');
    const hasProven = timeLenses.has('proven') || timeLenses.has('current-and-proven');

    const lens = (
      locale === 'es'
        ? hasCurrent && hasProven
          ? 'En desarrollo · Probado en el tiempo'
          : hasCurrent
            ? 'En desarrollo'
            : 'Probado en el tiempo'
        : hasCurrent && hasProven
          ? 'Building now · Proven over time'
          : hasCurrent
            ? 'Building now'
            : 'Proven over time'
    ) as PortfolioLens<L>;

    const components = members.filter((entry) => entry.tier === 'flagship-component');
    const componentTitles = components.map((entry) => entry.title);
    const memberLinks = components.map((entry) => ({
      id: entry.id,
      title: entry.title,
      path: entry.path,
      canonicalStatus: entry.canonicalStatus,
      isArchived: entry.isArchived,
      repoOnly: entry.repoOnly,
      ...(entry.websiteUrl ? { websiteUrl: entry.websiteUrl } : {}),
      ...(entry.maturity ? { maturity: entry.maturity } : {}),
      ...(entry.aestheticId ? { aestheticId: entry.aestheticId } : {}),
    }));
    const membersLabel = componentTitles.length > 1 ? componentTitles.join(' · ') : undefined;
    const proof = members.flatMap((entry) => entry.proofLines).find((line) => SUMMARY_PROOF_KINDS.has(line.kind))?.text;

    return {
      id: area.id,
      title: area.title,
      path: area.overviewPath ?? area.path,
      proposition: area.proposition,
      lens,
      members: membersLabel,
      memberLinks,
      proof,
    };
  });
}

export function getHomepagePortfolioAreas(): HomepagePortfolioArea<'en'>[] {
  return getLocalizedHomepagePortfolioAreas('en');
}

export function getPortfolioEntryById(id: string): PortfolioEntry | undefined {
  return portfolioEntries.find((e) => e.id === id);
}

export function getPortfolioAreaById(id: PortfolioArea): PortfolioAreaMeta | undefined {
  return portfolioAreas.find((a) => a.id === id);
}

export function getPortfolioEntriesByArea(area: PortfolioArea, locale: Locale = 'en'): PortfolioEntry[] {
  return getLocalizedPortfolioEntries(locale).filter((e) => e.area === area);
}

export function getPortfolioEntriesByTier(tier: PortfolioTier, locale: Locale = 'en'): PortfolioEntry[] {
  return getLocalizedPortfolioEntries(locale).filter((e) => e.tier === tier);
}

export function getHomepageFlagships(): PortfolioAreaMeta[] {
  return portfolioAreas.filter((a) => getPortfolioEntriesByArea(a.id).some((e) => e.homepageEligible));
}

export function getSelectedWork(locale: Locale = 'en'): PortfolioEntry[] {
  return getPortfolioEntriesByTier('selected-work', locale);
}

export function getLabAndDemo(locale: Locale = 'en'): PortfolioEntry[] {
  return getLocalizedPortfolioEntries(locale).filter((e) => e.tier === 'lab-demo' || e.tier === 'supporting-resource');
}

export function getArchivedAndAbsorbed(locale: Locale = 'en'): PortfolioEntry[] {
  return getLocalizedPortfolioEntries(locale).filter(
    (e) => e.canonicalStatus === 'archived' || e.canonicalStatus === 'absorbed' || e.isArchived,
  );
}

// ---------------------------------------------------------------------------
// Validation — build/test-time invariants
// ---------------------------------------------------------------------------

export function validatePortfolio(): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const entry of portfolioEntries) {
    const parsed = portfolioEntrySchema.safeParse(entry);
    if (!parsed.success) {
      errors.push(`[${entry.id}] schema: ${parsed.error.issues.map((i) => i.message).join('; ')}`);
    }
    if (ids.has(entry.id)) errors.push(`Duplicate portfolio entry id: ${entry.id}`);
    ids.add(entry.id);
  }

  for (const area of portfolioAreas) {
    for (const memberId of area.memberIds) {
      if (!ids.has(memberId)) {
        errors.push(`[${area.id}] memberIds references unknown entry: ${memberId}`);
      }
    }
  }

  const areaIds = new Set(portfolioAreas.map((a) => a.id));
  for (const entry of portfolioEntries) {
    if (!areaIds.has(entry.area)) {
      errors.push(`[${entry.id}] area ${entry.area} is not declared in portfolioAreas`);
    }
  }

  for (const entry of portfolioEntries) {
    if (!entry.path.startsWith('/')) continue;
    const routePath = entry.path.split('#')[0] || '/';
    if (!getRouteByPath(routePath)) {
      errors.push(`[${entry.id}] internal path ${entry.path} does not resolve to a known route`);
    }
  }
  for (const area of portfolioAreas) {
    for (const path of [area.path, area.overviewPath].filter((value): value is string => Boolean(value))) {
      if (!getRouteByPath(path)) errors.push(`[${area.id}] area path ${path} is not a registered route`);
    }
  }

  return errors;
}

import type { EditorialOverride } from './schema.js';

/**
 * Editorial overrides applied after generated/seed evidence.
 * Use to feature, hide, or rephrase rows without inventing new contributions.
 */
export const editorialOverrides: EditorialOverride[] = [
  {
    id: 'veasel-owned',
    featured: true,
    role: 'owner',
    summary: 'Creator and architect of Veasel Code (veasel.dev)',
  },
  {
    id: 'vulpi-owned',
    featured: true,
    role: 'owner',
    summary: 'Creator and maintainer of Vulpi (vulpi-apps.github.io)',
  },
  {
    id: 'vlang-science-org',
    featured: true,
    role: 'org-maintainer',
    summary: 'Scientific computing organization in V (14 public repositories)',
  },
  {
    id: 'setup-v-maintained',
    featured: true,
    role: 'maintainer',
    summary: 'GitHub Action maintainer — setup-v @v1.7',
  },
  {
    id: 'vtl-maintained',
    featured: true,
    role: 'maintainer',
    summary: 'V Tensor Library maintainer (vlang-science/vtl)',
  },
  {
    id: 'vsl-maintained',
    featured: true,
    role: 'maintainer',
    summary: 'V Scientific Library maintainer (vlang-science/vsl)',
  },
  {
    id: 'gura-maintained',
    featured: true,
    role: 'maintainer',
    summary: 'Co-author and maintainer of Gura (gura.netlify.app)',
  },
  {
    id: 'v-external-prs',
    featured: true,
    role: 'merged-author',
    summary: 'Merged authored PRs on vlang/v (search link — not a vanity count)',
  },
  {
    id: 'create-awesome-orgs',
    featured: true,
    role: 'org-maintainer',
  },
  {
    id: 'rxv-owned',
    featured: true,
    role: 'owner',
  },
  {
    id: 'agent-toolkit-owned',
    featured: true,
    role: 'owner',
  },
  {
    id: 'agentic-workstation-owned',
    featured: false,
    role: 'owner',
    summary: 'Archived & absorbed into HorneroConfig (dotfiles) and Agent Toolkit',
  },
  {
    id: 'agentic-harness-owned',
    featured: false,
    role: 'owner',
    summary: 'Evolved into minimal per-repo .veasel/ starter for Veasel Code',
  },
];

export const overridesById = new Map(editorialOverrides.map((o) => [o.id, o]));

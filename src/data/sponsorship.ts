import { z } from 'astro/zod';
import sponsorMetricsSnapshot from './generated/sponsor-metrics.json';
import { getPortfolioAreaById, portfolioAreaSchema } from './portfolio.js';
import { profile } from './profile.js';
import type { Locale } from '../i18n/types.js';

export const sponsorshipAreaSchema = z.object({
  id: portfolioAreaSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  projects: z.array(z.string().min(1)).min(1),
  scope: z.string().min(1).optional(),
  focus: z.array(z.string().min(1).max(28)).min(2).max(3),
  supportEnables: z.array(z.string().min(1)).min(3),
  partnerFit: z.array(z.string().min(1)).min(2),
  href: z.string().startsWith('/'),
  invitation: z.string().min(1).max(180),
});
export type SponsorshipArea = z.infer<typeof sponsorshipAreaSchema>;

export const sponsorshipModeSchema = z.object({
  id: z.enum(['supporter', 'project', 'integration', 'infrastructure', 'hardware', 'community']),
  title: z.string().min(1),
  description: z.string().min(1),
  examples: z.array(z.string().min(1)).min(2),
  path: z.enum(['github-sponsors', 'conversation']),
});
export type SponsorshipMode = z.infer<typeof sponsorshipModeSchema>;

export const sponsorRelationshipSchema = z.enum([
  'supporter',
  'project-sponsor',
  'integration-partner',
  'infrastructure-partner',
  'hardware-partner',
  'community-partner',
]);
export type SponsorRelationship = z.infer<typeof sponsorRelationshipSchema>;

export const sponsorSchema = z
  .object({
    name: z.string().min(1),
    url: z
      .string()
      .url()
      .refine((url) => url.startsWith('https://'), 'sponsor URLs must use https'),
    logo: z
      .string()
      .regex(/^\/assets\/sponsors\/[a-z0-9-]+\.(svg|webp)$/)
      .optional(),
    logoAlt: z.string().min(1).optional(),
    relationship: sponsorRelationshipSchema,
    areas: z.array(portfolioAreaSchema).min(1),
    startDate: z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/),
    endDate: z
      .string()
      .regex(/^\d{4}-\d{2}(-\d{2})?$/)
      .optional(),
    disclosure: z.string().min(20),
    compensated: z.boolean(),
    active: z.boolean(),
  })
  .superRefine((value, ctx) => {
    if (value.logo && !value.logoAlt) {
      ctx.addIssue({ code: 'custom', message: 'logo requires logoAlt', path: ['logoAlt'] });
    }
    if (value.active && value.endDate) {
      ctx.addIssue({ code: 'custom', message: 'active sponsors cannot have an endDate', path: ['endDate'] });
    }
    if (value.endDate && value.endDate < value.startDate) {
      ctx.addIssue({ code: 'custom', message: 'endDate must not precede startDate', path: ['endDate'] });
    }
    if (new Set(value.areas).size !== value.areas.length) {
      ctx.addIssue({ code: 'custom', message: 'areas must be unique', path: ['areas'] });
    }
  });
export type Sponsor = z.infer<typeof sponsorSchema>;

const PEOPLE_PATTERN = /\busers?\b|\binstalls?\b|\bpeople\b/i;

export const sponsorMetricSchema = z.object({
  id: z.string().min(1),
  project: z.string().min(1),
  label: z
    .string()
    .min(1)
    .refine((label) => !PEOPLE_PATTERN.test(label), 'labels must not imply people or installs'),
  value: z.number().int().nonnegative(),
  unit: z
    .string()
    .min(1)
    .refine((unit) => !PEOPLE_PATTERN.test(unit), 'units must not imply people or installs'),
  period: z.object({
    start: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    end: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
  retrievedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  source: z.object({ name: z.string().min(1), url: z.string().url().startsWith('https://') }),
  caveat: z.string().min(20),
});
export type SponsorMetric = z.infer<typeof sponsorMetricSchema>;

export const sponsorMetricsSnapshotSchema = z.object({
  generatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}T/),
  generator: z.string().min(1),
  metrics: z.array(sponsorMetricSchema),
});
export type SponsorMetricsSnapshot = z.infer<typeof sponsorMetricsSnapshotSchema>;

export const sponsorMetrics: SponsorMetricsSnapshot = sponsorMetricsSnapshotSchema.parse(sponsorMetricsSnapshot);

export function getMetricsAsOf(snapshot: SponsorMetricsSnapshot = sponsorMetrics): string | undefined {
  return snapshot.metrics.map((metric) => metric.retrievedAt).sort()[0];
}

export const GITHUB_SPONSORS_URL = profile.links.sponsors;

export function getPartnershipMailto(subject = 'Open-source partnership'): string {
  return `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}`;
}

export const supportUses: Array<{ id: string; title: string; detail: string }> = [
  {
    id: 'maintenance',
    title: 'Maintenance and releases',
    detail: 'Triage, dependency updates, security fixes, and release work across active repositories.',
  },
  {
    id: 'compatibility',
    title: 'Compatibility testing',
    detail: 'Keeping skills, templates, and desktops working as assistants, runtimes, and Linux packages move.',
  },
  {
    id: 'hardware',
    title: 'Hardware and CI',
    detail: 'Test devices for HorneroOS desktop and hardware support, plus CI minutes and release infrastructure.',
  },
  {
    id: 'packaging',
    title: 'Packaging and distribution',
    detail: 'npm, PyPI, crates.io, AUR, Homebrew, ISO releases, and binary channels kept in sync.',
  },
  {
    id: 'docs',
    title: 'Documentation',
    detail: 'Install guides, architecture notes, ADRs, and examples across project websites.',
  },
  {
    id: 'community',
    title: 'Community time',
    detail: 'Reviewing contributions, answering questions, and mentoring first-time contributors.',
  },
];

const supportUsesEs: Array<{ id: string; title: string; detail: string }> = [
  {
    id: 'maintenance',
    title: 'Mantenimiento y lanzamientos',
    detail: 'Triaje, actualización de dependencias, correcciones de seguridad y releases en repositorios activos.',
  },
  {
    id: 'compatibility',
    title: 'Pruebas de compatibilidad',
    detail:
      'Mantener habilidades, plantillas y escritorios compatibles ante cambios en asistentes, runtimes y paquetes Linux.',
  },
  {
    id: 'hardware',
    title: 'Hardware y CI',
    detail: 'Equipos de prueba para el soporte de hardware de HorneroOS, además de minutos de CI e infraestructura.',
  },
  {
    id: 'packaging',
    title: 'Empaquetado y distribución',
    detail: 'Canales en npm, PyPI, crates.io, AUR, Homebrew, imágenes ISO y binarios sincronizados.',
  },
  {
    id: 'docs',
    title: 'Documentación',
    detail: 'Guías de instalación, notas de arquitectura, ADRs y ejemplos en los sitios de cada proyecto.',
  },
  {
    id: 'community',
    title: 'Tiempo comunitario',
    detail: 'Revisión de contribuciones, respuestas en Discord y acompañamiento a nuevos colaboradores.',
  },
];

export function getLocalizedSupportUses(locale: Locale = 'en') {
  return locale === 'es' ? supportUsesEs : supportUses;
}

export const sponsorshipPrincipleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  body: z.string().min(1),
});
export type SponsorshipPrinciple = z.infer<typeof sponsorshipPrincipleSchema>;

export const sponsorshipPrinciples: SponsorshipPrinciple[] = [
  {
    id: 'no-endorsement',
    title: 'Support is not endorsement',
    body: 'Sponsoring a project does not mean I recommend your product, and funding does not change what the projects recommend.',
  },
  {
    id: 'independent-evaluation',
    title: 'Integrations earn their place',
    body: 'An integration, template, or example ships only if it holds up to the same technical review as any other contribution.',
  },
  {
    id: 'disclosure',
    title: 'Paid relationships are disclosed',
    body: 'Paid and material relationships are listed on this page with their scope and dates. Sponsored links are labelled and marked rel="sponsored".',
  },
  {
    id: 'no-hidden-influence',
    title: 'No hidden influence',
    body: 'Sponsors do not review, edit, or veto technical writing, benchmarks, or recommendations.',
  },
  {
    id: 'exclusivity',
    title: 'Nothing exclusive by default',
    body: 'A relationship is exclusive only when that is negotiated explicitly and disclosed.',
  },
  {
    id: 'trust-first',
    title: 'Users come first',
    body: 'If a relationship would compromise the trust of the people using these tools, I will not take it.',
  },
].map((principle) => sponsorshipPrincipleSchema.parse(principle));

const sponsorshipPrinciplesEs: SponsorshipPrinciple[] = [
  {
    id: 'no-endorsement',
    title: 'Apoyar no implica respaldo comercial',
    body: 'Patrocinar un proyecto no significa que recomiende tu producto, ni el financiamiento altera las decisiones técnicas.',
  },
  {
    id: 'independent-evaluation',
    title: 'Las integraciones se ganan su lugar',
    body: 'Una integración, plantilla o ejemplo solo se incorpora si supera la misma revisión técnica que cualquier otra contribución.',
  },
  {
    id: 'disclosure',
    title: 'Las relaciones pagas se informan',
    body: 'Toda relación remunerada o material se publica en esta página con su alcance y fechas. Los enlaces patrocinados llevan rel="sponsored".',
  },
  {
    id: 'no-hidden-influence',
    title: 'Sin influencia oculta',
    body: 'Los patrocinadores no revisan, editan ni vetan textos técnicos, benchmarks o recomendaciones.',
  },
  {
    id: 'exclusivity',
    title: 'Sin exclusividad por defecto',
    body: 'Una relación solo es exclusiva cuando se negocia de forma explícita y se informa públicamente.',
  },
  {
    id: 'trust-first',
    title: 'Las personas usuarias primero',
    body: 'Si un acuerdo compromete la confianza de quienes usan estas herramientas, no lo acepto.',
  },
];

export function getLocalizedSponsorshipPrinciples(locale: Locale = 'en'): SponsorshipPrinciple[] {
  return locale === 'es' ? sponsorshipPrinciplesEs : sponsorshipPrinciples;
}

const rawAreas: SponsorshipArea[] = [
  {
    id: 'agentic',
    title: 'Agentic Engineering',
    summary:
      'Veasel Code local-first AI agent orchestration runtime (veasel.dev) and Agent Toolkit portable skills, agents, loops, and MCP templates (agent-toolkit.io).',
    projects: ['Veasel Code', 'Agent Toolkit'],
    focus: ['local-first runtime', 'assistant compatibility', 'integrations'],
    supportEnables: [
      'Local-first SQLite orchestration, desktop ops board, and TUI polish in Veasel Code',
      'Compatibility work as coding assistants update plugin, skill, and MCP formats',
      'Provider, observability, and evaluation integrations',
      'Packaging across GitHub Releases, npm, PyPI, AUR, Homebrew, and plugin marketplaces',
      'Regression testing of skills, loops, and agent workflows',
    ],
    partnerFit: [
      'Coding-agent and AI IDE teams',
      'Model and API providers',
      'Evaluation and observability platforms',
      'Developer-tool and infrastructure platforms',
    ],
    href: '/agentic',
    invitation:
      'Interested in supporting Veasel Code or Agent Toolkit, or building an integration developers can trust?',
  },
  {
    id: 'hornero',
    title: 'Hornero Linux Desktop',
    summary:
      'HorneroOS v0.3.0 — an Arch-based Wayland desktop OS (Hyprland + Niri, Desktop/Studio/Gaming editions, Calamares installer, live ISO) at horneroos.com — paired with HorneroConfig.',
    projects: ['HorneroOS', 'HorneroConfig'],
    focus: ['hardware testing', 'ISO & installer', 'packaging'],
    scope:
      'HorneroOS v0.3.0 ships Desktop, Studio, and Gaming editions with a Calamares installer and live ISO at horneroos.com; HorneroConfig remains my personal chezmoi overlay.',
    supportEnables: [
      'Testing on real laptops and desktops, including AMD, Intel, NVIDIA, and ARM devices',
      'Maintaining hardware compatibility across Hyprland, Niri, and Quickshell',
      'Calamares installer, live ISO builds, and edition QA across 12 HorneroOS repositories',
      'Packaging and reproducible configuration across Arch and AUR',
      'Accessibility and Hornero Signal visual polish',
    ],
    partnerFit: [
      'Linux laptop and desktop vendors',
      'ARM and single-board computer makers',
      'Linux infrastructure and mirror hosts',
    ],
    href: '/hornero-os',
    invitation:
      'Hardware loans, mirror hosting, and Linux compatibility partnerships help HorneroOS run on more machines.',
  },
  {
    id: 'create-awesome',
    title: 'Create Awesome',
    summary:
      'Scaffolding CLIs for Node.js, Python, V, and Rust that compose a template with extensions into a project that already builds, lints, and tests.',
    projects: [
      'Create Awesome Node App',
      'Create Awesome Python App',
      'Create Awesome V App',
      'Create Awesome Rust App',
    ],
    focus: ['platform templates', 'template CI', 'examples'],
    supportEnables: [
      'First-class templates and extensions for real platforms',
      'Keeping every template passing CI as frameworks release',
      'Deploy, database, queue, and observability integrations',
      'Documentation and runnable examples',
    ],
    partnerFit: [
      'Hosting and deployment platforms',
      'Database and queue providers',
      'Observability and email services',
      'Cloud and developer-infrastructure companies',
    ],
    href: '/create-awesome',
    invitation: 'Platform teams can help ship a first-class, tested template or extension for their product.',
  },
  {
    id: 'v-ecosystem',
    title: 'V & Native Systems',
    summary:
      'Vlang Science (14 repositories including VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim), Vulpi native WebView desktop framework, RxV, and setup-v.',
    projects: ['Vlang Science', 'Vulpi', 'VSL', 'VTL', 'RxV', 'setup-v'],
    focus: ['numerics + GPU', 'native WebView', 'CI tooling'],
    scope:
      'V and setup-v belong to the vlang organization; VSL and VTL live under vlang-science. Support funds my engineering and maintenance time — it does not buy ownership of the V language.',
    supportEnables: [
      'Numerical correctness, benchmarks, and backend coverage in Vlang Science (VSL, VTL, VQL, VPQC)',
      'Native WebView desktop tooling and cross-platform conformance in Vulpi',
      'CI tooling for V projects through setup-v',
      'Examples and documentation across vlang-science.github.io and vulpi-apps.github.io',
    ],
    partnerFit: [
      'Scientific-computing groups',
      'Compute and GPU infrastructure providers',
      'CI providers',
      'Accelerator and toolchain vendors',
    ],
    href: '/v',
    invitation:
      'Support my work on Vlang Science, Vulpi, RxV, and setup-v — scoped to my engineering time, not to ownership of V.',
  },
];

const areasEsOverrides: Record<
  SponsorshipArea['id'],
  {
    title: string;
    summary: string;
    scope?: string;
    focus: string[];
    supportEnables: string[];
    partnerFit: string[];
    invitation: string;
  }
> = {
  agentic: {
    title: 'Ingeniería Agéntica',
    summary:
      'Runtime local-first Veasel Code para orquestación de agentes (veasel.dev) y habilidades, agentes, bucles y plantillas MCP portables en Agent Toolkit (agent-toolkit.io).',
    focus: ['runtime local-first', 'compatibilidad', 'integraciones'],
    supportEnables: [
      'Orquestación SQLite local-first, tablero desktop y pulido de TUI en Veasel Code',
      'Compatibilidad continua ante cambios de plugins, skills y formatos MCP',
      'Integraciones con proveedores de modelos, observabilidad y evaluación',
      'Empaquetado en GitHub Releases, npm, PyPI, AUR, Homebrew y marketplaces',
      'Pruebas de regresión para habilidades, bucles y flujos agénticos',
    ],
    partnerFit: [
      'Equipos de agentes de código e IDEs con IA',
      'Proveedores de modelos y APIs',
      'Plataformas de evaluación y observabilidad',
      'Plataformas de infraestructura y developer tools',
    ],
    invitation:
      '¿Querés apoyar Veasel Code o Agent Toolkit, o construir una integración confiable para desarrolladores?',
  },
  hornero: {
    title: 'Escritorio Linux Hornero',
    summary:
      'HorneroOS v0.3.0 — sistema de escritorio Wayland basado en Arch (Hyprland y Niri, ediciones Desktop/Studio/Gaming, instalador Calamares e ISO en vivo) en horneroos.com — junto a HorneroConfig.',
    scope:
      'HorneroOS v0.3.0 publica ediciones Desktop, Studio y Gaming con instalador Calamares e ISO en vivo en horneroos.com; HorneroConfig sigue siendo mi overlay personal con chezmoi.',
    focus: ['pruebas de hardware', 'ISO e instalador', 'empaquetado'],
    supportEnables: [
      'Pruebas en notebooks y equipos reales con hardware AMD, Intel, NVIDIA y ARM',
      'Matriz de compatibilidad para Wayland, Hyprland, Niri y Quickshell',
      'Construcción de ISOs en vivo, instalador Calamares y QA en los 12 repositorios de HorneroOS',
      'Empaquetado reproducible en Arch y AUR',
      'Accesibilidad y refinamiento visual bajo el lenguaje Hornero Signal',
    ],
    partnerFit: [
      'Fabricantes de notebooks y PCs Linux',
      'Fabricantes de placas ARM y SBC',
      'Proveedores de mirrors e infraestructura Linux',
    ],
    invitation:
      'Préstamos de hardware, mirrors y alianzas de compatibilidad ayudan a que HorneroOS funcione en más equipos.',
  },
  'create-awesome': {
    title: 'Create Awesome',
    summary:
      'CLIs de scaffolding para Node.js, Python, V y Rust que combinan plantillas y extensiones en proyectos listos para compilar, pasar linter y testear.',
    focus: ['plantillas de plataforma', 'CI de plantillas', 'ejemplos'],
    supportEnables: [
      'Plantillas y extensiones de primer nivel para plataformas reales',
      'Mantener cada plantilla pasando CI ante nuevas versiones de frameworks',
      'Integraciones de despliegue, bases de datos, colas y observabilidad',
      'Documentación y ejemplos ejecutables',
    ],
    partnerFit: [
      'Plataformas de hosting y despliegue',
      'Proveedores de bases de datos y colas',
      'Servicios de observabilidad y correo',
      'Empresas de nube e infraestructura dev',
    ],
    invitation: 'Los equipos de plataforma pueden colaborar para lanzar una plantilla o extensión oficial y testeada.',
  },
  'v-ecosystem': {
    title: 'V y Sistemas Nativos',
    summary:
      'Vlang Science (14 repositorios con VSL, VTL, Studio, VDL, VQL, VPQC, VSciML, VSim), el framework nativo WebView Vulpi, RxV y setup-v.',
    scope:
      'V y setup-v pertenecen a la organización vlang; VSL y VTL viven bajo vlang-science. El apoyo financia mi tiempo de ingeniería y mantenimiento, no la propiedad del lenguaje V.',
    focus: ['cómputo + GPU', 'WebView nativo', 'tooling CI'],
    supportEnables: [
      'Exactitud numérica, benchmarks y cobertura de backends en Vlang Science (VSL, VTL, VQL, VPQC)',
      'Herramientas nativas WebView y conformidad multiplataforma en Vulpi',
      'Herramientas de CI para proyectos V mediante setup-v',
      'Ejemplos y documentación en vlang-science.github.io y vulpi-apps.github.io',
    ],
    partnerFit: [
      'Grupos de cómputo científico',
      'Proveedores de GPU e infraestructura de cómputo',
      'Proveedores de CI',
      'Fabricantes de aceleradores y toolchains',
    ],
    invitation: 'Apoyá mi trabajo en Vlang Science, Vulpi, RxV y setup-v — acotado a mi tiempo de mantenimiento.',
  },
};

const rawModes: SponsorshipMode[] = [
  {
    id: 'supporter',
    title: 'Open-source supporter',
    description: 'Recurring or one-time support with no integration or promotion attached.',
    examples: ['Monthly GitHub Sponsors tier', 'One-time contribution'],
    path: 'github-sponsors',
  },
  {
    id: 'project',
    title: 'Project sponsor',
    description: 'Support tied to one project area, disclosed where the project is presented.',
    examples: [
      'Listing on this page',
      'Acknowledgement in a project README or site, where agreed',
      'Funding for a specific milestone',
    ],
    path: 'conversation',
  },
  {
    id: 'integration',
    title: 'Integration partner',
    description:
      'For products that make a project better for its users. The work ships only if it passes normal review.',
    examples: ['Tested integration or extension', 'Template or example project', 'Joint technical documentation'],
    path: 'conversation',
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure partner',
    description: 'Credits or services used directly for open-source development.',
    examples: ['CI minutes and runners', 'Model/API credits for agent testing', 'Hosting, storage, or observability'],
    path: 'conversation',
  },
  {
    id: 'hardware',
    title: 'Hardware partner',
    description: 'Devices donated or loaned for Linux compatibility testing.',
    examples: ['Laptops and desktops for HorneroOS testing', 'ARM boards', 'Peripherals with Linux driver gaps'],
    path: 'conversation',
  },
  {
    id: 'community',
    title: 'Community partner',
    description: 'Support for the open community around these projects.',
    examples: ['Contributor events and hackathons', 'Workshops on developer tooling', 'Community infrastructure'],
    path: 'conversation',
  },
];

const modesEsOverrides: Record<SponsorshipMode['id'], { title: string; description: string; examples: string[] }> = {
  supporter: {
    title: 'Colaborador open source',
    description: 'Apoyo recurrente o único sin integraciones ni promoción asociada.',
    examples: ['Nivel mensual en GitHub Sponsors', 'Contribución única'],
  },
  project: {
    title: 'Patrocinador de proyecto',
    description: 'Apoyo vinculado a un área específica, informado donde se presenta el proyecto.',
    examples: [
      'Mención transparente en esta página',
      'Reconocimiento en el README o sitio del proyecto cuando se acuerde',
      'Financiamiento de un hito específico',
    ],
  },
  integration: {
    title: 'Socio de integración',
    description:
      'Para productos que mejoran la experiencia real de uso. El código solo entra si pasa la revisión técnica normal.',
    examples: ['Integración o extensión testeada', 'Plantilla o proyecto de ejemplo', 'Documentación técnica conjunta'],
  },
  infrastructure: {
    title: 'Socio de infraestructura',
    description: 'Créditos o servicios usados directamente en el desarrollo open source.',
    examples: ['Minutos y runners de CI', 'Créditos de modelos/API para pruebas', 'Hosting, mirrors u observabilidad'],
  },
  hardware: {
    title: 'Socio de hardware',
    description: 'Equipos donados o prestados para pruebas de compatibilidad Linux.',
    examples: ['Notebooks y PCs para HorneroOS', 'Placas ARM', 'Periféricos con soporte Linux pendiente'],
  },
  community: {
    title: 'Socio comunitario',
    description: 'Apoyo a la comunidad abierta alrededor de estos proyectos.',
    examples: ['Eventos y hackathons', 'Talleres sobre tooling para desarrolladores', 'Infraestructura comunitaria'],
  },
};

export const sponsorshipAreas: SponsorshipArea[] = rawAreas.map((area) => sponsorshipAreaSchema.parse(area));
export const sponsorshipModes: SponsorshipMode[] = rawModes.map((mode) => sponsorshipModeSchema.parse(mode));

const rawSponsors: Sponsor[] = [];
export const sponsors: Sponsor[] = rawSponsors.map((sponsor) => sponsorSchema.parse(sponsor));

export function getLocalizedSponsorshipAreas(locale: Locale = 'en'): SponsorshipArea[] {
  if (locale === 'en') return sponsorshipAreas;
  return sponsorshipAreas.map((area) => {
    const tr = areasEsOverrides[area.id];
    return tr ? { ...area, ...tr } : area;
  });
}

export function getLocalizedSponsorshipModes(locale: Locale = 'en'): SponsorshipMode[] {
  if (locale === 'en') return sponsorshipModes;
  return sponsorshipModes.map((mode) => {
    const tr = modesEsOverrides[mode.id];
    return tr ? { ...mode, ...tr } : mode;
  });
}

export function getSponsorshipAreaById(id: SponsorshipArea['id'], locale: Locale = 'en'): SponsorshipArea | undefined {
  return getLocalizedSponsorshipAreas(locale).find((area) => area.id === id);
}

export function getActiveSponsors(): Sponsor[] {
  return sponsors.filter((sponsor) => sponsor.active);
}

export function getPastSponsors(): Sponsor[] {
  return sponsors.filter((sponsor) => !sponsor.active);
}

export function getSponsorLinkRel(sponsor: Pick<Sponsor, 'compensated'>): string {
  return sponsor.compensated ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
}

export function validateSponsorship(): string[] {
  const errors: string[] = [];
  for (const area of sponsorshipAreas) {
    if (!getPortfolioAreaById(area.id)) errors.push(`[${area.id}] is not a declared portfolio area`);
  }
  return errors;
}

export type Locale = 'en' | 'es';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en', 'es'] as const;

export type CanonicalStatus = 'own-website' | 'archived' | 'absorbed';

export interface UiDictionary {
  lang: Locale;
  ogLocale: string;
  alternateOgLocale: string;
  shell: {
    skipToContent: string;
    brandName: string;
    brandByline: string;
    primaryNavAria: string;
    compactNavAria: string;
    mobileMenuOpen: string;
    mobileMenuClose: string;
    mobileMenuTitle: string;
    githubAria: string;
    langSwitchShort: string;
    langSwitchLabel: string;
    langSwitchAria: string;
    footerHomeAria: string;
    footerBuiltWith: string;
    footerInTerminal: string;
    footerDirectoryAria: string;
    footerGitHubSponsors: string;
    footerSponsorNote: string;
    footerPrinciplesLink: string;
    footerViewSource: string;
    opensInNewTab: string;
    footerGroups: {
      portfolio: string;
      site: string;
      support: string;
    };
  };
  nav: {
    home: string;
    projects: string;
    openSource: string;
    about: string;
    sponsor: string;
    community: string;
    blog: string;
  };
  statuses: {
    ownWebsite: string;
    archived: string;
    absorbed: string;
    archivedAbsorbed: string;
    repository: string;
    successorPrefix: string;
    visitSite: string;
    viewRepo: string;
    readCaseStudy: string;
    goToSuccessor: string;
    filterAll: string;
  };
  hero: {
    eyebrow: string;
    tagline: string;
    pitch: string;
    primaryCta: string;
    secondaryCta: string;
    currentFocusTitle: string;
    currentFocusAria: string;
  };
  home: {
    featuredEyebrow: string;
    featuredTitle: string;
    featuredLead: string;
    selectedEyebrow: string;
    selectedTitle: string;
    selectedLead: string;
    statusTitle: string;
    aboutTitle: string;
    aboutCta: string;
    supportTitle: string;
    supportBody: string;
    supportCta: string;
    nestExploreEyebrow: string;
    nestExploreTitle: string;
    nestExploreLead: string;
    nestExploreRoutesLabel: string;
    contactTitle: string;
  };
  portfolio: {
    workEyebrow: string;
    workTitle: string;
    workLead: string;
    flagshipEyebrow: string;
    flagshipTitle: string;
    flagshipLead: string;
    maintainedTitle: string;
    maintainedNote: string;
    selectedTitle: string;
    selectedNote: string;
    labsTitle: string;
    labsNote: string;
    ledgerTitle: string;
    ledgerNote: string;
    searchLabel: string;
    searchPlaceholder: string;
    statusFilterLabel: string;
    emptyResults: string;
    openAreaCta: string;
    supportPrompt: string;
    supportLink: string;
    supportSuffix: string;
    verifiedPrefix: string;
    maturityLabels: {
      established: string;
      active: string;
      early: string;
      preview: string;
    };
  };
  projectWorlds: {
    atlasNote: string;
    relatedHeading: string;
    backToWork: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    rolesTitle: string;
    trajectoryTitle: string;
    languagesTitle: string;
    focusTitle: string;
    locationLabel: string;
    pronounsLabel: string;
    contactCta: string;
  };
  openSource: {
    eyebrow: string;
    title: string;
    lead: string;
    lastUpdatedLabel: string;
    constellationTitle: string;
    ledgerTitle: string;
    kindLabels: {
      owned: string;
      maintained: string;
      org: string;
      external: string;
    };
    provenanceLabels: {
      GENERATED_GITHUB_SOURCE: string;
      EDITORIAL_USER_APPROVED: string;
      CANONICAL_PROJECT_SOURCE: string;
      DERIVED_BUILD_TIME: string;
    };
    dateUnavailable: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    lead: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    backToBlog: string;
    publishedOn: string;
    updatedOn: string;
  };
  community: {
    eyebrow: string;
    title: string;
    lead: string;
    discordCta: string;
    contributionTitle: string;
    moderationTitle: string;
  };
  sponsor: {
    eyebrow: string;
    title: string;
    lead: string;
    githubSponsorsCta: string;
    conversationCta: string;
    paidRelationship: string;
    supportUsesTitle: string;
    areasTitle: string;
    modesTitle: string;
    principlesTitle: string;
    metricsTitle: string;
    asOfLabel: string;
    noSponsorsNote: string;
    scopeLabel: string;
    partnerFitLabel: string;
    enablesLabel: string;
  };
  portals: {
    roleLabel: string;
    ownershipLabel: string;
    canonicalSiteCta: string;
    repositoryCta: string;
    archivedBannerLabel: string;
    absorbedBannerLabel: string;
    successorLinkLabel: string;
    legacyCapturesNotice: string;
    portfolioContextLabel: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchNoResults: string;
    searchMatchCount: string;
    directoryHeading: string;
    homeCta: string;
    projectsCta: string;
  };
}

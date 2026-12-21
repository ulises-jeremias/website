import { getLocalizedProfile, profile } from './profile.js';
import { getCanonicalUrl, getLocalizedRouteMeta, getSiteUrl, type RouteMeta } from './routes.js';
import {
  DEFAULT_OG_IMAGE,
  getDefaultOgImageAlt,
  getSiteOgLocale,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PRODUCTION_SITE_URL,
  SITE_AUTHOR,
  SITE_NAME,
  SITE_THEME_COLOR,
  TWITTER_HANDLE,
} from './site.js';
import type { Locale } from '../i18n/types.js';
import { getLocaleFromPath, localizePath, stripLocalePrefix } from '../i18n/utils.js';

export type PageSeoInput = {
  path: string;
  title: string;
  description?: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
  world?: string;
  siteUrl?: string;
  locale?: Locale;
  type?: 'website' | 'article' | 'profile';
};

export type PageSeo = {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  ogType: 'website' | 'article' | 'profile';
  robots: string;
  themeColor: string;
  author: string;
  locale: string;
  alternateLocale: string;
  lang: Locale;
  alternates: {
    en: string;
    es: string;
    xDefault: string;
  };
  siteName: string;
  twitterCard: 'summary_large_image';
  twitterSite?: string;
  twitterCreator?: string;
  world?: string;
  jsonLd: Record<string, unknown>[];
};

function absolutize(urlOrPath: string, siteUrl: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return new URL(urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`, `${siteUrl}/`).toString();
}

function websiteJsonLd(siteUrl: string, locale: Locale): Record<string, unknown> {
  const localizedProfile = getLocalizedProfile(locale);
  const homeUrl = getCanonicalUrl(localizePath('/', locale), siteUrl);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: homeUrl,
    description: localizedProfile.summary,
    author: { '@type': 'Person', name: SITE_AUTHOR, url: siteUrl },
    inLanguage: locale,
  };
}

function personJsonLd(siteUrl: string, locale: Locale): Record<string, unknown> {
  const localizedProfile = getLocalizedProfile(locale);
  const sameAs = [profile.links.github, profile.links.linkedin, profile.links.discord];
  if (profile.links.twitter) sameAs.push(profile.links.twitter);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: localizedProfile.name,
    url: siteUrl,
    jobTitle: localizedProfile.title,
    homeLocation: { '@type': 'Place', name: localizedProfile.location },
    sameAs,
  };
}

function collectionJsonLd(
  input: PageSeoInput,
  siteUrl: string,
  locale: Locale,
  route?: RouteMeta,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': route?.structuredDataType ?? 'CollectionPage',
    name: input.title,
    description: input.description,
    url: input.canonical ?? getCanonicalUrl(localizePath(input.path, locale), siteUrl),
    inLanguage: locale,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: `${siteUrl}/` },
  };
}

/** Build a complete SEO payload for a page. */
export function buildPageSeo(input: PageSeoInput): PageSeo {
  const locale = input.locale ?? getLocaleFromPath(input.path);
  const alternateLocaleCode: Locale = locale === 'en' ? 'es' : 'en';
  const siteUrl = getSiteUrl(input.siteUrl ?? PRODUCTION_SITE_URL);
  const basePath = stripLocalePrefix(input.path);
  const route = getLocalizedRouteMeta(basePath, locale);
  const localizedProfile = getLocalizedProfile(locale);

  const description = input.description ?? route?.description ?? localizedProfile.summary;
  const canonical = input.canonical ?? getCanonicalUrl(localizePath(basePath, locale), siteUrl);
  const ogImage = absolutize(input.ogImage ?? route?.ogImage ?? DEFAULT_OG_IMAGE, siteUrl);
  const ogImageAlt = input.ogImageAlt ?? route?.ogImageAlt ?? getDefaultOgImageAlt(locale);
  const noIndex = input.noIndex ?? route?.noIndex ?? false;
  const ogType = input.type ?? 'website';

  const enCanonical = getCanonicalUrl(localizePath(basePath, 'en'), siteUrl);
  const esCanonical = getCanonicalUrl(localizePath(basePath, 'es'), siteUrl);

  const jsonLd: Record<string, unknown>[] = [];
  if (basePath === '/') {
    jsonLd.push(websiteJsonLd(siteUrl, locale), personJsonLd(siteUrl, locale));
  } else if (route?.structuredDataType) {
    jsonLd.push(collectionJsonLd({ ...input, description }, siteUrl, locale, route));
  }

  return {
    title: input.title,
    description,
    canonical,
    ogImage,
    ogImageAlt,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogType,
    robots: noIndex ? 'noindex, nofollow' : 'index, follow',
    themeColor: SITE_THEME_COLOR,
    author: SITE_AUTHOR,
    locale: getSiteOgLocale(locale),
    alternateLocale: getSiteOgLocale(alternateLocaleCode),
    lang: locale,
    alternates: {
      en: enCanonical,
      es: esCanonical,
      xDefault: enCanonical,
    },
    siteName: SITE_NAME,
    twitterCard: 'summary_large_image',
    twitterSite: TWITTER_HANDLE,
    twitterCreator: TWITTER_HANDLE,
    world: input.world,
    jsonLd,
  };
}

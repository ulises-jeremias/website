import { en } from './en.js';
import { es } from './es.js';
import { type CanonicalStatus, DEFAULT_LOCALE, type Locale, type UiDictionary } from './types.js';

const DICTIONARIES: Record<Locale, UiDictionary> = { en, es };

export function isLocale(value: string | undefined | null): value is Locale {
  return value === 'en' || value === 'es';
}

export function getLocaleFromPath(pathname: string): Locale {
  const pathOnly = pathname.split(/[?#]/, 1)[0] || '/';
  return /^\/es(\/|$)/.test(pathOnly) ? 'es' : DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  const match = pathname.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const rawPath = match?.[1] ?? '/';
  const query = match?.[2] ?? '';
  const hash = match?.[3] ?? '';

  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const stripped = normalized.replace(/^\/es(?=\/|$)/, '') || '/';
  return `${stripped}${query}${hash}`;
}

export function localizePath(path: string, locale: Locale): string {
  if (!path) return locale === 'es' ? '/es/' : '/';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }

  const clean = stripLocalePrefix(path);
  const match = clean.match(/^([^?#]*)(\?[^#]*)?(#.*)?$/);
  const rawPath = match?.[1] ?? '/';
  const query = match?.[2] ?? '';
  const hash = match?.[3] ?? '';

  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  if (locale === 'en') {
    return `${normalized}${query}${hash}`;
  }

  const esPath = normalized === '/' ? '/es/' : `/es${normalized}`;
  return `${esPath}${query}${hash}`;
}

export function getAlternatePath(pathname: string): { locale: Locale; href: string } {
  const current = getLocaleFromPath(pathname);
  const target: Locale = current === 'en' ? 'es' : 'en';
  const strippedBase = stripLocalePrefix(pathname).split(/[?#]/, 1)[0] || '/';
  const nextPath = strippedBase === '/404' || strippedBase === '/404.html' ? '/' : pathname;
  return {
    locale: target,
    href: localizePath(nextPath, target),
  };
}

export function t(locale: Locale = DEFAULT_LOCALE): UiDictionary {
  return DICTIONARIES[locale] ?? en;
}

export interface StatusDisplayOptions {
  isArchived?: boolean;
  repoOnly?: boolean;
}

export function getStatusLabel(
  status: CanonicalStatus,
  options: StatusDisplayOptions = {},
  locale: Locale = DEFAULT_LOCALE,
): string {
  const dict = t(locale).statuses;
  if (status === 'absorbed' && options.isArchived) {
    return dict.archivedAbsorbed;
  }
  if (status === 'absorbed') {
    return dict.absorbed;
  }
  if (status === 'archived') {
    return dict.archived;
  }
  if (options.repoOnly) {
    return dict.repository;
  }
  return dict.ownWebsite;
}

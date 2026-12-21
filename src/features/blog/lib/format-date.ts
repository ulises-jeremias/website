import type { Locale } from '@/i18n';

/** Format calendar dates in the timezone used by ISO date-only content. */
export function formatBlogDate(date: Date, month: 'short' | 'long' = 'long', locale: Locale = 'en'): string {
  return date.toLocaleDateString(locale === 'es' ? 'es-AR' : 'en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC',
  });
}

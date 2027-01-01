/**
 * Helpers for llmstxt.org v2.1 Markdown mirror discovery.
 */

export const LLMS_TXT_PATH = '/llms.txt';
export const LLMS_FULL_TXT_PATH = '/llms-full.txt';

/** Map a built HTML route path to its clean Markdown mirror path. */
export function getMarkdownPath(pathname: string): string {
  const clean = (pathname.split(/[?#]/, 1)[0] || '/').replace(/\/{2,}/g, '/');
  if (clean === '/' || clean === '') return '/index.md';
  if (clean === '/es' || clean === '/es/') return '/es/index.md';
  if (clean.endsWith('/index.html')) {
    const dir = clean.slice(0, -'/index.html'.length);
    return dir === '' ? '/index.md' : `${dir}.md`;
  }
  if (clean.endsWith('.html')) {
    return `${clean.slice(0, -'.html'.length)}.md`;
  }
  const trimmed = clean.endsWith('/') ? clean.slice(0, -1) : clean;
  return `${trimmed}.md`;
}

/** Build an absolute Markdown mirror URL for a given route path. */
export function getMarkdownUrl(pathname: string, siteUrl: string): string {
  const origin = new URL(siteUrl).origin;
  return `${origin}${getMarkdownPath(pathname)}`;
}

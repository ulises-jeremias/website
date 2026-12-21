/**
 * O-17 — Internal & outbound link integrity
 *
 * 1. Verifies every internal href rendered on every EN & ES primary route
 *    resolves with HTTP 2xx against the production build.
 * 2. Asserts zero occurrences of retired 404 URLs anywhere in built dist/ HTML.
 * 3. Verifies every unique outbound https:// URL across dist/*.html live
 *    (respecting lychee.toml exclusions).
 */
import { expect, test } from '@playwright/test';
import path from 'node:path';
import { loadLycheeExcludes, scanDistHtml, verifyOutboundUrls } from '../../scripts/check-outbound-links.mjs';

const PRIMARY_ROUTES = [
  '/',
  '/about',
  '/agentic',
  '/dotfiles',
  '/agentic-workstation',
  '/agent-toolkit',
  '/v',
  '/create-awesome',
  '/community',
  '/blog',
  '/projects',
  '/open-source',
  '/agentic-harness',
  '/hornero-os',
  '/sponsor',
  '/404.html',
  '/es/',
  '/es/about',
  '/es/agentic',
  '/es/dotfiles',
  '/es/agentic-workstation',
  '/es/agent-toolkit',
  '/es/v',
  '/es/create-awesome',
  '/es/community',
  '/es/blog',
  '/es/projects',
  '/es/open-source',
  '/es/agentic-harness',
  '/es/hornero-os',
  '/es/sponsor',
] as const;

test.describe('Link integrity', () => {
  test('all internal hrefs on every EN and ES primary route resolve with HTTP 2xx', async ({ page, request }) => {
    const checked = new Set<string>();
    const failures: string[] = [];

    for (const route of PRIMARY_ROUTES) {
      await page.goto(route);

      const hrefs = await page
        .locator('a[href]')
        .evaluateAll<string[], HTMLAnchorElement>((anchors) => [
          ...new Set(
            anchors
              .map((a) => a.getAttribute('href') ?? '')
              .filter((h) => h.startsWith('/') && !h.startsWith('//') && h !== '/404'),
          ),
        ]);

      for (const href of hrefs) {
        const cleanPath = href.split('#')[0] || '/';
        if (route === '/404.html' && cleanPath === '/es/404') continue;
        if (checked.has(cleanPath)) continue;
        checked.add(cleanPath);

        const response = await request.get(cleanPath, { failOnStatusCode: false });
        if (response.status() >= 400) {
          failures.push(`${cleanPath} (found on ${route}) → HTTP ${response.status()}`);
        }
      }
    }

    expect(failures, failures.length > 0 ? `Broken internal links:\n${failures.join('\n')}` : '').toHaveLength(0);
  });

  test('built HTML contains zero retired 404 URLs and valid outbound https:// links', async () => {
    test.setTimeout(120_000);
    const root = process.cwd();
    const distDir = path.join(root, 'dist');
    const { retiredMatches, outboundUrls } = await scanDistHtml(distDir);

    expect(
      retiredMatches,
      retiredMatches.length > 0
        ? `Retired 404 URLs found:\n${retiredMatches.map((m) => `${m.pattern} in ${m.file}`).join('\n')}`
        : '',
    ).toEqual([]);

    expect(outboundUrls.size).toBeGreaterThan(0);

    const excludes = await loadLycheeExcludes(path.join(root, 'lychee.toml'));
    const verification = await verifyOutboundUrls(outboundUrls, { excludes });
    expect(
      verification.failures,
      verification.failures.length > 0
        ? `Broken outbound URLs:\n${verification.failures.map((f) => `${f.url} → ${f.error ?? `HTTP ${f.status}`}`).join('\n')}`
        : '',
    ).toEqual([]);
  });
});

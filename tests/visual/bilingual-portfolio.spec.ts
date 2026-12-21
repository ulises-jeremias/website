import { expect, type Page, test } from '@playwright/test';

const KEY_ROUTES = ['/', '/projects', '/hornero-os', '/v', '/agentic', '/about', '/open-source', '/sponsor'] as const;

const MEDIA_ROUTES = [
  '/',
  '/es/',
  '/projects',
  '/es/projects',
  '/hornero-os',
  '/es/hornero-os',
  '/v',
  '/es/v',
  '/agentic',
  '/es/agentic',
  '/dotfiles',
  '/es/dotfiles',
  '/agent-toolkit',
  '/es/agent-toolkit',
  '/create-awesome',
  '/es/create-awesome',
] as const;

function expectedEsPath(enRoute: string): string {
  return enRoute === '/' ? '/es/' : `/es${enRoute}`;
}

async function attachErrorCollectors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (error) => {
    pageErrors.push(error.message);
  });

  return { consoleErrors, pageErrors };
}

test.describe('Bilingual EN <-> ES portfolio contract', () => {
  for (const route of KEY_ROUTES) {
    test(`switches EN <-> ES via .site-header__lang on ${route}`, async ({ page }) => {
      const { consoleErrors, pageErrors } = await attachErrorCollectors(page);
      await page.setViewportSize({ width: 1440, height: 1100 });
      await page.goto(route);

      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      const toEs = page.locator('.site-header__lang');
      await expect(toEs).toHaveText('ES');
      await expect(toEs).toHaveAttribute('hreflang', 'es');
      await expect(toEs).toHaveAttribute('lang', 'es');

      await toEs.click();
      const esPath = expectedEsPath(route);
      await expect(page).toHaveURL(new RegExp(`${esPath.replaceAll('/', '\\/')}/?$`));
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');

      const toEn = page.locator('.site-header__lang');
      await expect(toEn).toHaveText('EN');
      await expect(toEn).toHaveAttribute('hreflang', 'en');
      await expect(toEn).toHaveAttribute('lang', 'en');

      await toEn.click();
      const enPattern = route === '/' ? /\/$/ : new RegExp(`${route.replaceAll('/', '\\/')}/?$`);
      await expect(page).toHaveURL(enPattern);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test('renders localized Spanish navigation, status badges, and outbound CTAs', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1100 });
    await page.goto('/es/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    const desktopNav = page.locator('.site-header__desktop-nav');
    for (const label of ['Proyectos', 'Código abierto', 'Sobre mí', 'Apoyar']) {
      await expect(desktopNav).toContainText(label);
    }

    await page.goto('/es/projects');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');

    const badgesText = await page.locator('[data-testid="project-status-badge"]').allTextContents();
    const normalized = badgesText.map((text) => text.trim());
    expect(normalized).toContain('Sitio propio');
    expect(normalized).toContain('Archivado');
    expect(normalized).toContain('Absorbido');
    expect(normalized).toContain('Archivado · Absorbido');
    expect(normalized).toContain('Repositorio');

    for (const url of [
      'https://www.veasel.dev',
      'https://www.horneroos.com',
      'https://vlang-science.github.io/',
      'https://vulpi-apps.github.io/',
      'https://www.agent-toolkit.io',
      'https://gura.netlify.app/',
    ]) {
      await expect(page.locator(`a[href="${url}"]`).first()).toBeVisible();
    }

    await page.goto('/es/agentic-workstation');
    await expect(page.locator('[data-testid="project-status-badge"]').first()).toContainText('Archivado · Absorbido');
    await expect(page.locator('a[href="https://www.agent-toolkit.io"]').first()).toBeVisible();

    await page.goto('/es/agentic-harness');
    await expect(page.locator('[data-testid="project-status-badge"]').first()).toContainText('Absorbido');
    await expect(page.locator('a[href="https://www.veasel.dev"]').first()).toBeVisible();
  });

  test('verifies all rendered images load cleanly on key EN and ES pages', async ({ page }) => {
    test.setTimeout(90_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1100 });

    for (const route of MEDIA_ROUTES) {
      const { consoleErrors, pageErrors } = await attachErrorCollectors(page);
      await page.goto(route);

      const images = page.locator('img');
      const count = await images.count();
      expect(count, `${route} should render images`).toBeGreaterThan(0);

      for (let i = 0; i < count; i += 1) {
        const img = images.nth(i);
        const isVisible = await img.isVisible();
        if (!isVisible) continue;
        await img.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await expect
          .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
            message: `Image #${i} on ${route} failed to load`,
          })
          .toBe(true);
      }

      expect(consoleErrors, `${route} console errors`).toEqual([]);
      expect(pageErrors, `${route} page errors`).toEqual([]);
    }
  });

  for (const viewport of [
    { width: 1440, height: 1100 },
    { width: 390, height: 844 },
    { width: 320, height: 844 },
  ]) {
    test(`keeps zero horizontal overflow and zero console errors at ${viewport.width}px across EN & ES`, async ({
      page,
    }) => {
      test.setTimeout(90_000);
      await page.setViewportSize(viewport);
      await page.emulateMedia({ reducedMotion: 'reduce' });

      for (const route of KEY_ROUTES.flatMap((r) => [r, expectedEsPath(r)])) {
        const { consoleErrors, pageErrors } = await attachErrorCollectors(page);
        await page.goto(route);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(overflow, `${route} overflowed horizontally at ${viewport.width}px`).toBe(false);

        if (viewport.width === 320) {
          const compactLinks = page.locator('.site-header__compact-nav a');
          const linkCount = await compactLinks.count();
          expect(linkCount).toBe(4);
          for (const link of await compactLinks.all()) {
            const box = await link.boundingBox();
            expect(box?.width ?? 0, `${route} compact nav width at 320px`).toBeGreaterThanOrEqual(44);
            expect(box?.height ?? 0, `${route} compact nav height at 320px`).toBeGreaterThanOrEqual(44);
          }

          const langSwitch = page.locator('.site-header__lang');
          const langBox = await langSwitch.boundingBox();
          expect(langBox?.width ?? 0, `${route} lang switcher width at 320px`).toBeGreaterThanOrEqual(44);
          expect(langBox?.height ?? 0, `${route} lang switcher height at 320px`).toBeGreaterThanOrEqual(44);
        }

        expect(consoleErrors, `${route} console errors at ${viewport.width}px`).toEqual([]);
        expect(pageErrors, `${route} page errors at ${viewport.width}px`).toEqual([]);
      }
    });
  }

  test('verifies JSON-LD inLanguage metadata across EN and ES routes', async ({ page }) => {
    const targets = [
      { route: '/', expectedLang: 'en' },
      { route: '/es/', expectedLang: 'es' },
      { route: '/about', expectedLang: 'en' },
      { route: '/es/about', expectedLang: 'es' },
      { route: '/sponsor', expectedLang: 'en' },
      { route: '/es/sponsor', expectedLang: 'es' },
    ] as const;

    for (const target of targets) {
      await page.goto(target.route);
      const blocks = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((scripts) => scripts.map((s) => JSON.parse(s.textContent ?? '{}') as Record<string, unknown>));
      expect(blocks.length, `${target.route} should include JSON-LD`).toBeGreaterThan(0);

      for (const block of blocks) {
        const items = Array.isArray(block['@graph']) ? (block['@graph'] as Record<string, unknown>[]) : [block];
        for (const item of items) {
          const type = String(item['@type'] ?? '');
          if (['WebSite', 'WebPage', 'ProfilePage', 'CollectionPage', 'ItemList'].includes(type)) {
            expect(item.inLanguage, `${target.route} JSON-LD ${type} inLanguage`).toBe(target.expectedLang);
          }
        }
      }
    }
  });

  test('prevents English UI strings from leaking onto /es/ routes', async ({ page }) => {
    const checks = [
      { route: '/es/', forbidden: ['(opens in new tab)', 'Edges describe responsibility'] },
      { route: '/es/hornero-os', forbidden: ['(opens in new tab)'] },
      { route: '/es/v', forbidden: ['(opens in new tab)', 'Site ↗', 'Canonical V websites'] },
      { route: '/es/dotfiles', forbidden: ['(opens in new tab)', '02A · SHELL RUNNING'] },
      { route: '/es/agent-toolkit', forbidden: ['(opens in new tab)', 'Reusable capability units'] },
      { route: '/es/create-awesome', forbidden: ['(opens in new tab)', 'Catalog totals'] },
      { route: '/es/blog', forbidden: ['(opens in new tab)', 'Explore projects'] },
    ] as const;

    for (const check of checks) {
      await page.goto(check.route);
      const bodyText = await page.evaluate(() => document.body.textContent ?? '');
      for (const needle of check.forbidden) {
        expect(bodyText, `${check.route} leaked English string "${needle}"`).not.toContain(needle);
      }
    }
  });

  test('keeps /es/ compact navigation links separated at 320px without label collision', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto('/es/');

    const boxes = await page
      .locator('.site-header__compact-nav a')
      .evaluateAll((links) => links.map((a) => a.getBoundingClientRect()));
    expect(boxes).toHaveLength(4);
    for (let i = 0; i < boxes.length - 1; i += 1) {
      expect(boxes[i + 1]!.left, `compact nav gap between link ${i} and ${i + 1}`).toBeGreaterThan(boxes[i]!.right);
    }
  });

  test('matches unaccented search queries like "cientifico" on /es/projects/', async ({ page }) => {
    await page.goto('/es/projects/');
    const query = page.locator('[data-projects-query]');
    await query.fill('cientifico');
    const visibleRows = page.locator('[data-projects-row]:visible');
    await expect(visibleRows.first()).toBeVisible();
    expect(await visibleRows.count()).toBeGreaterThanOrEqual(1);
    const texts = await visibleRows.allTextContents();
    expect(texts.join(' ')).toContain('Vlang Science');
  });
});

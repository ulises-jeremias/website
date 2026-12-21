import { expect, type Page, test } from '@playwright/test';

const responsiveViewports = [
  { width: 320, height: 844 },
  { width: 390, height: 844 },
  { width: 768, height: 900 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1100 },
] as const;

const expectedCards = [
  {
    id: 'node',
    title: 'Create Awesome Node App',
    website: 'https://create-awesome-node-app.vercel.app',
    repo: 'https://github.com/Create-Node-App/create-node-app',
  },
  {
    id: 'python',
    title: 'Create Awesome Python App',
    website: 'https://create-awesome-python-app.vercel.app',
    repo: 'https://github.com/Create-Python-App/create-python-app',
  },
  {
    id: 'v',
    title: 'Create Awesome V App',
    website: 'https://create-awesome-vlang-app.vercel.app',
    repo: 'https://github.com/Create-Vlang-App/create-vlang-app',
  },
  {
    id: 'rust',
    title: 'Create Awesome Rust App',
    website: null,
    repo: 'https://github.com/Create-Rust-App/create-rust-app',
  },
] as const;

async function expectPageToFit(page: Page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    body: document.body.scrollWidth,
    document: document.documentElement.scrollWidth,
  }));

  expect(
    Math.max(dimensions.body, dimensions.document),
    `Create Awesome must fit the ${dimensions.viewport}px viewport`,
  ).toBeLessThanOrEqual(dimensions.viewport + 1);
}

test.describe('Create Awesome 4-card variants, catalog ledger, and lineage', () => {
  for (const viewport of responsiveViewports) {
    test(`keeps all 4 Create Awesome portals, lineage, and distribution channels in bounds at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto('/create-awesome');

      const variants = page.locator('[data-testid="ca-variants"]');
      await expect(variants).toBeVisible();
      await expect(variants.locator('.ca-variants__item')).toHaveCount(4);

      for (const card of expectedCards) {
        const cardEl = variants.locator(`#${card.id}`);
        await expect(cardEl).toContainText(card.title);
        if (card.website) {
          await expect(cardEl.locator(`a[href="${card.website}"]`).first()).toBeVisible();
        }
        await expect(cardEl.locator(`a[href="${card.repo}"]`)).toBeVisible();
      }

      // Never link dead create-awesome-rust-app.vercel.app anywhere on /create-awesome.
      await expect(page.locator('a[href*="create-awesome-rust-app.vercel.app"]')).toHaveCount(0);
      await expect(page.locator('.ca-world__lineage')).toContainText('Archived · Absorbed');
      await expect(page.locator('.ca-world__lineage a[href*="react-webpack-starter"]')).toBeVisible();
      await expect(page.locator('.ca-world__channels > li')).toHaveCount(4);
      await expect(page.locator('.ca-world__steps > li')).toHaveCount(3);

      await expectPageToFit(page);
    });
  }

  test('renders localized Spanish Create Awesome cards and lineage at /es/create-awesome', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/create-awesome');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('[data-testid="ca-variants"]')).toContainText('Sitio propio');
    await expect(page.locator('.ca-world__lineage')).toContainText('Archivado · Absorbido');
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('keeps all family portals, catalog totals, and dock links visible without JavaScript', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/create-awesome');

      await expect(page.locator('.ca-world__hero-ledger li')).toHaveCount(4);
      await expect(page.locator('[data-testid="ca-variants"] .ca-variants__item')).toHaveCount(4);
      await expect(page.locator('a[href*="create-awesome-rust-app.vercel.app"]')).toHaveCount(0);
      await expectPageToFit(page);
    });
  });
});

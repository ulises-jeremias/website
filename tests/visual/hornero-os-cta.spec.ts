import { expect, test } from '@playwright/test';

test.describe('HorneroOS canonical portal and v0.3.0 story', () => {
  test('puts horneroos.com primary and exposes v0.3.0 editions, captures, and lineage', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/hornero-os');

    const officialSite = page.locator('.hos-hero .hos-cta--primary');
    await expect(officialSite).toBeVisible();
    await expect(officialSite).toHaveAttribute('href', 'https://www.horneroos.com');
    await expect(officialSite).toHaveAttribute('target', '_blank');

    await expect(page.locator('.hos-hero a[href="https://www.horneroos.com/try"]')).toBeVisible();
    await expect(page.locator('.hos-hero a[href="https://www.horneroos.com/editions"]')).toBeVisible();
    await expect(page.locator('.hos-hero .hos-cta--quiet')).toHaveAttribute(
      'href',
      'https://github.com/HorneroOS/hornero',
    );

    await expect(page.locator('.hos-hero')).toContainText('Own website');
    await expect(page.locator('.hos-status')).toContainText('v0.3.0');
    await expect(page.locator('.hos-editions > li')).not.toHaveCount(0);
    await expect(page.locator('.hos-capture img')).not.toHaveCount(0);

    const predecessor = page.locator('.hos-predecessor');
    await expect(predecessor).toContainText('Royal-Linux/hornero');
    await expect(predecessor).toContainText('Archived · Absorbed');
    await expect(predecessor.locator('a[href*="Royal-Linux/hornero"]')).toBeVisible();

    await expect(page.locator('.hos-portal a[href="https://www.horneroos.com"]')).toBeVisible();
    await expect(page.locator('.hos-portal a[href="https://www.horneroos.com/docs"]')).toBeVisible();
    await expect(page.locator('.hos-portal a[href="https://github.com/HorneroOS"]')).toBeVisible();
  });

  test('renders localized Spanish HorneroOS portal and lineage at /es/hornero-os', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/hornero-os');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('.hos-hero')).toContainText('Sitio propio');
    await expect(page.locator('.hos-hero .hos-cta--primary')).toHaveAttribute('href', 'https://www.horneroos.com');
    await expect(page.locator('.hos-predecessor')).toContainText('Archivado · Absorbido');
  });

  test('retains all CTAs, captures, and lineage without JavaScript across narrow viewports', async ({ browser }) => {
    for (const width of [320, 390]) {
      const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 844 } });
      const page = await context.newPage();
      await page.goto('/hornero-os/');

      await expect(page.locator('.hos-hero .hos-cta--primary')).toBeVisible();
      await expect(page.locator('.hos-capture img')).not.toHaveCount(0);
      await expect(page.locator('.hos-predecessor')).toBeVisible();

      for (const link of await page.locator('.hos-actions a').all()) {
        const bounds = await link.boundingBox();
        expect(bounds?.height ?? 0).toBeGreaterThanOrEqual(44);
      }

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
      await context.close();
    }
  });
});

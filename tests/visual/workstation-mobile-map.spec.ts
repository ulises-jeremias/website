import { expect, test } from '@playwright/test';

const viewports = [320, 390, 680] as const;

test.describe('Agentic Workstation archived & absorbed lineage', () => {
  for (const width of viewports) {
    test(`keeps archived banner, diagram, and successor routes readable at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/agentic-workstation');

      const banner = page.locator('.ws-map__banner');
      await expect(banner).toBeVisible();
      await expect(banner).toContainText('Archived · Absorbed');
      await expect(banner).toContainText('HorneroConfig & Agent Toolkit');

      await expect(page.locator('.ws-map__diagram-card')).toBeVisible();
      await expect(page.locator('.ws-map__svg')).toHaveAttribute('aria-hidden', 'true');
      await expect(page.locator('.ws-map__health')).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
    });
  }

  test('renders localized Spanish archived badge at /es/agentic-workstation', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/agentic-workstation');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('.ws-map__banner')).toContainText('Archivado · Absorbido');
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('keeps the archived workstation diagram and successor destinations intact at 390px', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/agentic-workstation');

      await expect(page.locator('.ws-map__banner')).toBeVisible();
      await expect(page.locator('.ws-map__svg')).toBeVisible();
      await expect(page.locator('.ws-map__health-list > li')).not.toHaveCount(0);
    });
  });
});

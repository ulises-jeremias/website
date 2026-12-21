import { expect, test } from '@playwright/test';

test.describe('V & Native Systems static assets and layout', () => {
  test.use({ javaScriptEnabled: false });

  for (const width of [320, 390, 1440]) {
    test(`keeps all Vlang Science, Vulpi, RxV, and license content readable without JS at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/v');

      await expect(page.locator('#vlang-science')).toBeVisible();
      await expect(page.locator('#vulpi')).toBeVisible();
      await expect(page.locator('#rxv')).toBeVisible();
      await expect(page.locator('#cmathl')).toHaveCount(0);
      await expect(page.locator('#v-upstream')).toBeVisible();
      await expect(page.locator('.v-lab__licenses')).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
    });
  }
});

import { expect, test } from '@playwright/test';

test.describe('Vulpi & VTL portals on /v', () => {
  test('renders Vulpi 3D captures and VTL Vlang Science module links cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/v');

    await expect(page.locator('#vlang-science a[href*="vtl"]').first()).toBeVisible();

    const vulpiImages = page.locator('.v-lab__vulpi-media img');
    await expect(vulpiImages).toHaveCount(2);
    for (let i = 0; i < 2; i += 1) {
      const img = vulpiImages.nth(i);
      await img.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});

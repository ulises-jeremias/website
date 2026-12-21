import { expect, test } from '@playwright/test';

test.describe('Vlang Science & VSL canonical links', () => {
  test('links VSL and Vlang Science modules cleanly with valid SVG logos and zero overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/v');

    const vslLink = page.locator('#vlang-science a[href*="vsl"]').first();
    await expect(vslLink).toBeVisible();

    const logos = page.locator('.v-lab__science-logo');
    const logoCount = await logos.count();
    expect(logoCount).toBeGreaterThan(0);

    for (let i = 0; i < logoCount; i += 1) {
      const img = logos.nth(i);
      await img.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});

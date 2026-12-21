import { expect, test } from '@playwright/test';

test.describe('V & Native Systems source fidelity (Dec 2026 audit)', () => {
  test('surfaces Vlang Science, Vulpi, RxV, archived cmathl, and verified vlang-science URLs without retired vlang/vsl or vlang/vtl links', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/v');

    const lab = page.locator('[data-v-lab]');
    await expect(lab).toBeVisible();

    await expect(lab.locator('.v-lab__portal-summary')).toContainText('Vlang Science');
    await expect(lab.locator('.v-lab__portal-summary')).toContainText('Vulpi');
    await expect(lab.locator('.v-lab__portal-summary')).toContainText('RxV');

    await expect(lab.locator('#vlang-science a[href="https://vlang-science.github.io/"]').first()).toBeVisible();
    await expect(lab.locator('#vlang-science a[href="https://github.com/vlang-science"]')).toBeVisible();
    await expect(lab.locator('.v-lab__science-card')).not.toHaveCount(0);

    await expect(lab.locator('#vulpi a[href="https://vulpi-apps.github.io/"]')).toBeVisible();
    await expect(lab.locator('#vulpi a[href="https://github.com/vulpi-apps/vulpi"]')).toBeVisible();
    await expect(lab.locator('.v-lab__vulpi-media img')).toHaveCount(2);

    await expect(lab.locator('#rxv a[href="https://ulises-jeremias.github.io/rxv/"]')).toBeVisible();
    await expect(lab.locator('#cmathl')).toContainText('Archived');
    await expect(lab.locator('#cmathl a[href="https://vlang-science.github.io/vsl/"]').first()).toBeVisible();

    await expect(lab.locator('a[href*="github.com/vlang/vsl"]')).toHaveCount(0);
    await expect(lab.locator('a[href*="github.com/vlang/vtl"]')).toHaveCount(0);
    await expect(lab.locator('.vf-dock__code')).toContainText('uses: vlang/setup-v@v1.7');
    await expect(lab.locator('.v-lab__licenses')).toContainText('CC0 1.0');
  });

  test('renders localized Spanish V & Native Systems portals and status badges at /es/v', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/v');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('#vlang-science')).toContainText('Sitio propio');
    await expect(page.locator('#cmathl')).toContainText('Archivado');
  });
});

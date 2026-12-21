import { expect, test } from '@playwright/test';

test.describe('agent-toolkit flagship', () => {
  test('desktop capability nexus, runtime surfaces, and canonical portal links', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/agent-toolkit');

    const headings = page.locator('h1');
    await expect(headings.first()).toContainText('Agent Toolkit');
    await expect(page.locator('.atk-nexus')).toBeVisible();
    await expect(page.locator('.atk-nexus')).toContainText('Own website');
    await expect(page.locator('.atk-nexus a[href="https://www.agent-toolkit.io"]').first()).toBeVisible();
    await expect(page.locator('.atk-nexus a[href="https://www.veasel.dev"]').first()).toBeVisible();

    await expect(page.locator('.atk-surfaces')).toBeVisible();
    await expect(page.locator('.atk-surfaces__item')).not.toHaveCount(0);
    await expect(page.locator('.atk-surfaces__portal a[href="https://www.agent-toolkit.io"]')).toBeVisible();
  });

  test('mobile recomposed toolkit preserves zero horizontal overflow at 390px and 320px', async ({ page }) => {
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/agent-toolkit');

      await expect(page.locator('.atk-nexus')).toBeVisible();
      await expect(page.locator('.atk-surfaces')).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
    }
  });

  test('renders localized Spanish Agent Toolkit page at /es/agent-toolkit', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/agent-toolkit');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('.atk-nexus')).toContainText('Sitio propio');
    await expect(page.locator('.atk-surfaces__portal a[href="https://www.agent-toolkit.io"]')).toBeVisible();
  });
});

import { expect, test } from '@playwright/test';

test.describe('Agentic Harness absorbed status & .veasel/ starter bridge', () => {
  test('surfaces the Absorbed badge, Veasel Code successor CTAs, and PersistenceCore diagram', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/agentic-harness');

    const banner = page.locator('.ah-banner');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Absorbed');
    await expect(banner).toContainText('Veasel Code (.veasel/)');

    await expect(page.locator('.ah-hero__actions a[href="https://www.veasel.dev"]')).toBeVisible();
    await expect(page.locator('.ah-hero__actions a[href="https://www.agent-toolkit.io"]')).toBeVisible();
    await expect(page.locator('.ah-hero__actions a[href*="agentic-harness"]')).toBeVisible();

    const scene = page.locator('[data-persistence-core]');
    await expect(scene).toBeVisible();
    await expect(scene.locator('svg')).toBeVisible();
    await expect(scene).toContainText('AGENTS.md');
    await expect(scene).toContainText('.veasel/project.json');
    await expect(scene).toContainText('.veasel/memory.md');
    await expect(scene).toContainText('VEASEL CODE');
  });

  test('renders localized Spanish status and links at /es/agentic-harness', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/agentic-harness');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('.ah-banner')).toContainText('Absorbido');
    await expect(page.locator('.ah-banner')).toContainText('Veasel Code (.veasel/)');
    await expect(page.locator('[data-persistence-core]')).toContainText('VEASEL CODE');
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('keeps the complete PersistenceCore diagram and successor links usable at 320px', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 844 });
      await page.goto('/agentic-harness');

      await expect(page.locator('.ah-banner')).toBeVisible();
      await expect(page.locator('[data-persistence-core] svg')).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
    });
  });
});

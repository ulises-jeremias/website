import { expect, test } from '@playwright/test';

test.describe('Agentic Engineering overview (Veasel Code + Agent Toolkit)', () => {
  for (const viewport of [
    { name: 'desktop', width: 1440, height: 1000 },
    { name: 'tablet', width: 1024, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    test(`keeps the masthead and dual-plane cards composed at ${viewport.name}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/agentic');

      await expect(page.getByRole('heading', { level: 1 })).toContainText('Veasel Code & Agent Toolkit');
      await expect(page.locator('.agentic-page__lead')).toBeVisible();
      await expect(page.locator('.agentic-page__echo-grid > *')).toHaveCount(2);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      );
      expect(overflow).toBe(false);
    });
  }

  test('presents Veasel Code, Agent Toolkit, real captures, and active stack on desktop', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1100 });
    await page.goto('/agentic');

    const flagships = page.locator('.agentic-page__flagships');
    await expect(flagships).toContainText('Veasel Code');
    await expect(flagships).toContainText('Agent Toolkit');
    await expect(flagships).toContainText('Own website');
    await expect(flagships.locator('a[href="https://www.veasel.dev"]').first()).toBeVisible();
    await expect(flagships.locator('a[href="https://www.agent-toolkit.io"]').first()).toBeVisible();
    await expect(flagships.locator('a[href="/agent-toolkit"]').first()).toBeVisible();

    const stripImages = page.locator('.agentic-page__veasel-strip img');
    await expect(stripImages).toHaveCount(2);

    const stack = page.locator('.agentic-page__lineage');
    await expect(stack.locator('.agentic-page__stack-item')).toHaveCount(3);
    await expect(stack.locator('a[href="/agentic-harness"]')).toHaveCount(0);
    await expect(stack.locator('a[href="/agentic-workstation"]')).toHaveCount(0);

    await expect(page.getByRole('heading', { name: 'Current precedence chain' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Start with the need you have' })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);
  });

  test('keeps dual planes and entry paths stacked cleanly without JavaScript at 320px', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 844 } });
    const page = await context.newPage();
    await page.goto('/agentic');

    const cards = page.locator('.agentic-page__echo-grid > *');
    await expect(cards).toHaveCount(2);

    const tops = await cards.evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().top));
    expect(tops[0]).toBeLessThan(tops[1]!);

    await expect(page.getByRole('heading', { name: 'Start with the need you have' })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow).toBe(false);
    await context.close();
  });

  test('renders localized Spanish agentic overview at /es/agentic', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/es/agentic');

    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('.agentic-page__flagships')).toContainText('Sitio propio');
    await expect(page.locator('.agentic-page__lineage')).toContainText('Veasel Code');
    await expect(page.getByRole('heading', { name: 'Empezá por la necesidad concreta' })).toBeVisible();
  });
});

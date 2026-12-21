import { expect, test } from '@playwright/test';

test.describe('Responsive system maps', () => {
  test('stacks the Agentic Engineering echo cards cleanly at tablet and mobile widths', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const width of [768, 390]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/agentic');

      const cards = page.locator('.agentic-page__echo-grid > *');
      await expect(cards).toHaveCount(2);
      const boxes = await cards.evaluateAll((elements) => elements.map((el) => el.getBoundingClientRect()));
      if (width === 390) {
        expect(boxes[1]!.top).toBeGreaterThanOrEqual(boxes[0]!.bottom - 1);
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
    }
  });

  test('fits the three verified Dotfiles facts to the available width', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const [width, columns] of [
      [390, 1],
      [768, 3],
    ]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('/dotfiles');

      const facts = page.locator('.dotfiles-narrative__facts');
      await expect(facts.locator('[role="listitem"]')).toHaveCount(3);
      const columnCount = await facts.evaluate(
        (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length,
      );
      expect(columnCount).toBe(columns);
    }
  });
});

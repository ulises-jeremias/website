import { expect, type Page, test } from '@playwright/test';

const viewports = [
  { width: 320, height: 800 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 900 },
  { width: 1024, height: 900 },
  { width: 1440, height: 1100 },
] as const;

async function expectPageAndElementsToFit(page: Page, selectors: string[]) {
  const result = await page.evaluate((requiredSelectors) => {
    const viewportWidth = document.documentElement.clientWidth;
    const elements = requiredSelectors.flatMap((selector) => [...document.querySelectorAll(selector)]);
    const offenders = elements
      .filter((element) => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
      })
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          id: element.id,
          className: element.getAttribute('class'),
          left: Number(rect.left.toFixed(2)),
          right: Number(rect.right.toFixed(2)),
          width: Number(rect.width.toFixed(2)),
          text: (element.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 120),
        };
      })
      .filter((entry) => entry.left < -1 || entry.right > viewportWidth + 1 || entry.width > viewportWidth + 1);

    return {
      viewportWidth,
      bodyScrollWidth: document.body.scrollWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
      offenders,
    };
  }, selectors);

  expect(
    Math.max(result.bodyScrollWidth, result.documentScrollWidth),
    `page scroll width must fit ${result.viewportWidth}px: ${JSON.stringify(result)}`,
  ).toBeLessThanOrEqual(result.viewportWidth + 1);
  expect(result.offenders, `required elements must fit: ${JSON.stringify(result.offenders)}`).toEqual([]);
}

test.describe('PR 1 correctness baseline', () => {
  for (const viewport of viewports) {
    test(`Workstation archived portal and diagram reflow at ${viewport.width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize(viewport);
      await page.goto('/agentic-workstation');

      await expectPageAndElementsToFit(page, [
        '.ws-map',
        '.ws-map__banner',
        '.ws-map__diagram-card',
        '.ws-map__health',
        '.ws-map__health-list',
      ]);
    });

    test(`Create Awesome cards, ledger, and channels reflow at ${viewport.width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize(viewport);
      await page.goto('/create-awesome');

      await expect(page.locator('[data-testid="ca-variants"] .ca-variants__item')).toHaveCount(4);
      await expectPageAndElementsToFit(page, [
        '[data-ca-world]',
        '.ca-world__hero',
        '.ca-world__hero-ledger',
        '[data-testid="ca-variants"]',
        '.ca-world__lineage',
        '.ca-world__fold',
        '.ca-world__channels',
      ]);
    });
  }
});

test.describe('PR 1 no-JavaScript baseline', () => {
  test.use({ javaScriptEnabled: false });

  for (const viewport of viewports) {
    test(`Create Awesome and Workstation stay truthful without JavaScript at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/create-awesome');

      await expect(page.locator('.ca-world__hero-ledger li')).toHaveCount(4);
      await expect(page.locator('[data-testid="ca-variants"] .ca-variants__item')).toHaveCount(4);
      await expect(page.locator('a[href*="create-awesome-rust-app.vercel.app"]')).toHaveCount(0);
      await expectPageAndElementsToFit(page, ['[data-ca-world]', '[data-testid="ca-variants"]', '.ca-world__fold']);

      await page.goto('/agentic-workstation');
      await expect(page.locator('.ws-map__banner')).toContainText('Archived · Absorbed');
      await expectPageAndElementsToFit(page, ['.ws-map', '.ws-map__banner', '.ws-map__health']);
    });
  }
});

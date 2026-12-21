import { expect, test } from '@playwright/test';

test('every Create Awesome family visual asset loads as a valid image', async ({ page }) => {
  await page.goto('/create-awesome');

  const illustrations = page.locator('[data-testid="ca-variants"] img');
  await expect(illustrations).toHaveCount(4);

  for (const img of await illustrations.all()) {
    await img.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

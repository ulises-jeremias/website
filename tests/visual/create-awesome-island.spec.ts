import { expect, test } from '@playwright/test';

test('Create Awesome brand showcase renders cleanly on the homepage and Work map', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.goto('/');

  const createSection = page.locator('#ecosystem-create-awesome');
  await createSection.scrollIntoViewIfNeeded();
  await expect(createSection).toBeVisible();

  const logoImg = createSection.locator('.eco-ca__logos img').first();
  await expect
    .poll(() => logoImg.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0))
    .toBe(true);

  const pythonTab = createSection.getByRole('tab', { name: 'Python' });
  await pythonTab.click();
  await expect(pythonTab).toHaveAttribute('aria-selected', 'true');
  await expect(createSection.locator('.eco-ca__panel.is-active .eco-ca__cmd')).toContainText(
    'create-awesome-python-app',
  );

  await page.goto('/projects/');
  const workIsland = page.locator('.archipelago__link[href="/create-awesome"]');
  await workIsland.scrollIntoViewIfNeeded();
  const workImage = workIsland.locator('img');
  await expect(workImage).toHaveAttribute('src', '/assets/nest/island-assembly-workshop-sm.webp');
  await expect
    .poll(() => workImage.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0))
    .toBe(true);
  await expect(workIsland).toHaveScreenshot('create-awesome-island-work-desktop.png');
});

import { expect, test } from '@playwright/test';

const ECOSYSTEM_IDS = ['veasel-agentic', 'hornero', 'vulpi', 'v-science', 'create-awesome', 'nanlabs'] as const;

test.describe('homepage visual coverage', () => {
  test('renders editorial hero and all six brand-aware ecosystem chapters with real imagery', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('Ulises Jeremias');
    await expect(page.locator('.editorial-hero')).toBeVisible();

    for (const id of ECOSYSTEM_IDS) {
      const section = page.locator(`#ecosystem-${id}`);
      await section.scrollIntoViewIfNeeded();
      await expect(section, `ecosystem chapter ${id} should be visible`).toBeVisible();
    }

    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThanOrEqual(20);
    for (let i = 0; i < count; i += 1) {
      const img = images.nth(i);
      if (!(await img.isVisible())) continue;
      await img.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
          message: `Homepage image #${i} failed to load`,
        })
        .toBe(true);
    }
  });

  test('switches Veasel surfaces and Create Awesome language tabs cleanly', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');

    const veasel = page.locator('#ecosystem-veasel-agentic');
    await veasel.scrollIntoViewIfNeeded();
    const worldTab = veasel.getByRole('tab', { name: 'World' });
    await worldTab.click();
    await expect(worldTab).toHaveAttribute('aria-selected', 'true');

    const create = page.locator('#ecosystem-create-awesome');
    await create.scrollIntoViewIfNeeded();
    for (const [label, expectedCmd] of [
      ['Node.js', 'awesome-node-app'],
      ['Python', 'create-awesome-python-app'],
      ['V', 'create-vlang-app'],
      ['Rust', 'create-awesome-rust-app'],
    ] as const) {
      const tab = create.getByRole('tab', { name: label });
      await tab.click();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(create.locator('.eco-ca__panel.is-active .eco-ca__cmd')).toContainText(expectedCmd);
    }
  });

  test('shows interconnected ecosystem map, emerging systems, upstream ledger, and connect band', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto('/');

    await expect(page.locator('.eco-map')).toBeVisible();
    expect(await page.locator('.eco-map__card').count()).toBeGreaterThanOrEqual(6);
    await expect(page.locator('.eco-emerging')).toBeVisible();
    await expect(page.locator('.eco-upstream')).toBeVisible();
    await expect(page.locator('.eco-connect')).toBeVisible();
  });

  test('keeps homepage readable and navigable without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    try {
      await page.goto('/');
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Ulises Jeremias');
      for (const id of ECOSYSTEM_IDS) {
        await expect(page.locator(`#ecosystem-${id}`)).toBeVisible();
      }
      await expect(page.locator('.eco-map')).toBeVisible();
      await expect(page.locator('.eco-connect')).toBeVisible();
    } finally {
      await context.close();
    }
  });

  for (const viewport of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 },
    { name: 'narrow', width: 320, height: 844 },
  ]) {
    test(`keeps zero horizontal overflow at ${viewport.name} (${viewport.width}px)`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto('/');

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${viewport.width}px`).toBe(false);
    });
  }

  test('desktop editorial composition snapshot', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page).toHaveScreenshot('home-desktop.png', { maxDiffPixelRatio: 0.04 });
  });

  test('mobile editorial composition snapshot', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await expect(page).toHaveScreenshot('home-mobile.png', { maxDiffPixelRatio: 0.04 });
  });
});

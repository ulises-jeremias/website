import { expect, test } from '@playwright/test';

test.describe('Dotfiles resilient media and copy behavior', () => {
  test('serves responsive WebP sources and keeps gallery metadata synchronized', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/dotfiles');

    const galleryMain = page.locator('[data-gallery-main]');
    const smartColors = page.locator('.df-color-flow');
    await expect(smartColors).toBeVisible();
    await expect(smartColors.getByRole('heading', { name: 'One wallpaper, a synchronized desktop' })).toBeVisible();
    await expect(smartColors.locator('.df-color-flow__route')).toHaveCount(2);
    await expect(galleryMain).toHaveAttribute('srcset', /\.webp 320w.+\.webp 1440w/);
    await expect(galleryMain).toHaveAttribute('sizes');

    for (const thumbnail of await page.locator('.df-gallery__thumb img').all()) {
      await expect(thumbnail).toHaveAttribute('srcset', /\.webp 320w.+\.webp 1440w/);
      await expect(thumbnail).toHaveAttribute('sizes', '160px');
    }

    await page.locator('[data-gallery-id="spotlight-dark"]').click();
    await expect(galleryMain).toHaveAttribute('src', /screenshot-spotlight-dark-1440\.webp$/);
    await expect(galleryMain).toHaveAttribute('srcset', /screenshot-spotlight-dark-320\.webp 320w/);
    await expect(page.locator('[data-gallery-caption]')).toHaveText(
      'Historical X11 generation (2021) — dark spotlight launcher',
    );
  });

  test('reports successful review-command copy', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (value: string) => {
            Reflect.set(window, '__copiedReview', value);
          },
        },
      });
    });
    await page.goto('/dotfiles');

    const copy = page.getByRole('button', { name: 'Copy review command' });
    await expect(copy).toBeVisible();
    await copy.click();
    await expect(page.locator('[data-df-copy-status]')).toHaveText('Command copied.');
    await expect.poll(() => page.evaluate(() => Reflect.get(window, '__copiedReview'))).toContain('chezmoi diff');
  });

  test('reports clipboard failure with a manual recovery path', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async () => Promise.reject(new Error('clipboard denied')) },
      });
    });
    await page.goto('/dotfiles');

    await page.getByRole('button', { name: 'Copy review command' }).click();
    await expect(page.locator('[data-df-copy-status]')).toHaveText('Copy failed.');
  });
});

test.describe('Dotfiles no-JavaScript copy fallback', () => {
  test.use({ javaScriptEnabled: false });

  test('does not expose an inert copy action', async ({ page }) => {
    await page.goto('/dotfiles');
    await expect(page.getByRole('button', { name: 'Copy review command' })).toHaveCount(0);
    await expect(page.locator('[data-df-review-command]')).toBeVisible();
  });
});

test.describe('Mobile navigation no-JavaScript fallback', () => {
  test.use({ javaScriptEnabled: false });

  test('keeps compact route links usable and hides the inert drawer trigger', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    await expect(page.locator('.mobile-nav__trigger')).toBeHidden();
    const compactNav = page.locator('.site-header__compact-nav');
    await expect(compactNav).toBeVisible();
    await expect(compactNav.getByRole('link').first()).toHaveAttribute('href', /^\//);
  });
});

test('loads Vlang Science logos and Vulpi 3D captures cleanly on /v', async ({ page }) => {
  await page.goto('/v');

  const vulpiImages = page.locator('.v-lab__vulpi-media img');
  await expect(vulpiImages).toHaveCount(2);
  for (const img of await vulpiImages.all()) {
    await img.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  }

  const scienceLogos = page.locator('.v-lab__science-logo');
  await expect(scienceLogos).not.toHaveCount(0);
  await scienceLogos.first().evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect
    .poll(() => scienceLogos.first().evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
    .toBe(true);
});

test('V portal CTAs meet touch-target height requirements', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/v/');

  const primaryBtn = page.locator('.v-lab__btn--primary').first();
  await expect(primaryBtn).toBeVisible();
  const box = await primaryBtn.boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
});

test.describe('Projects shareable filters', () => {
  test('restores query state and announces filtered result counts', async ({ page }) => {
    await page.goto('/projects?q=agent');

    const query = page.locator('[data-projects-query]');
    const status = page.locator('[data-projects-status]');
    await expect(query).toHaveValue('agent');
    await expect(status).toHaveText(/^[1-9]\d* projects? shown\.$/);

    const visibleRows = page.locator('[data-projects-row]:visible');
    expect(await visibleRows.count()).toBeGreaterThan(0);
    for (const row of await visibleRows.all()) {
      await expect(row).toHaveAttribute('data-search', /agent/i);
    }

    await query.fill('no-project-matches-this-query');
    await expect(status).toHaveText('0 projects shown.');
    await expect(page.locator('[data-projects-empty]')).toBeVisible();
    await expect(page).toHaveURL(/q=no-project-matches-this-query/);

    await page.reload();
    await expect(query).toHaveValue('no-project-matches-this-query');
    await expect(status).toHaveText('0 projects shown.');
  });
});

test.describe('Create Awesome 4-card overview & distribution channels', () => {
  test('renders 4 language variant cards, catalog ledger, and 0 dead Rust vercel URLs', async ({ page }) => {
    await page.goto('/create-awesome');

    await expect(page.locator('.ca-world__hero-ledger li')).toHaveCount(4);
    await expect(page.locator('[data-testid="ca-variants"] .ca-variants__item')).toHaveCount(4);
    await expect(page.locator('.ca-world__channels > li')).toHaveCount(4);
    await expect(page.locator('a[href*="create-awesome-rust-app.vercel.app"]')).toHaveCount(0);
    await expect(page.locator('.ca-world__lineage')).toContainText('Archived · Absorbed');
  });

  test('does not trap Create Awesome cards or channels in an internal horizontal overflow at 390px', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/create-awesome');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});

import { expect, test } from '@playwright/test';

test('V portals and upstream cards expose verified contribution and repository paths', async ({ page }) => {
  await page.goto('/v');

  const lab = page.locator('[data-v-lab]');
  await expect(lab.locator('#vlang-science a[href="https://vlang-science.github.io/"]').first()).toBeVisible();
  await expect(lab.locator('#vlang-science a[href="https://github.com/vlang-science"]')).toBeVisible();
  await expect(lab.locator('#vulpi a[href="https://github.com/vulpi-apps/vulpi"]')).toBeVisible();
  await expect(lab.locator('#rxv a[href="https://github.com/ulises-jeremias/rxv"]')).toBeVisible();
  await expect(lab.locator('#v-upstream a[href*="github.com/vlang/"]')).not.toHaveCount(0);
  await expect(lab.locator('a[href*="github.com/vlang/vsl"]')).toHaveCount(0);
  await expect(lab.locator('a[href*="github.com/vlang/vtl"]')).toHaveCount(0);
});

test('HorneroConfig publishes upstream review and safety practices', async ({ page }) => {
  await page.goto('/dotfiles');

  await expect(page.getByRole('button', { name: 'Copy review command' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Review before applying' })).toBeVisible();
  await expect(page.getByText(/Contributions use temporary HOME and isolated XDG directories/i)).toBeVisible();
  await expect(
    page.getByText(/Shared source avoids secrets, personal credentials, generated caches, and host-specific values/i),
  ).toBeVisible();
  await expect(page.getByText(/tests must not apply to a live account/i)).toBeVisible();
  await expect(page.getByText(/Package installation does not apply this source automatically/)).toBeVisible();
  await expect(page.getByText(/14 themes|Smart Colors pipeline|curl -fsSL/)).toHaveCount(0);
});

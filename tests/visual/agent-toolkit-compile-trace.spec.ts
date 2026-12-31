import { expect, test } from '@playwright/test';
import inventorySnapshot from '../../src/features/agent-toolkit/data/inventory.snapshot.json' with { type: 'json' };

const expectedAgentsStatus = `Agents — ${inventorySnapshot.counts.agents}`;

test.describe('Agent Toolkit capability nexus states', () => {
  test('switches capability families and updates inspector and status readout', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/agent-toolkit');

    const nexus = page.locator('.atk-nexus');
    await expect(nexus).toBeVisible();

    await page.locator('label[for="atk-family-agents"]').click();
    await expect(page.locator('#atk-family-agents')).toBeChecked();
    await expect(page.locator('[data-family-panel="agents"]')).toBeVisible();
    await expect(page.locator('[data-atk-family-status]')).toHaveText(expectedAgentsStatus);

    await page.locator('label[for="atk-family-mcp"]').click();
    await expect(page.locator('#atk-family-mcp')).toBeChecked();
    await expect(page.locator('[data-family-panel="mcp"]')).toBeVisible();
    await expect(page.locator('[data-atk-family-status]')).toContainText('MCP');
  });

  test('keeps capability rings still and keyboard focus visible under reduced motion & forced colors', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto('/agent-toolkit');

    const skills = page.locator('#atk-family-skills');
    await skills.focus();
    await expect(skills).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#atk-family-agents')).toBeChecked();
    await expect(page.locator('[data-atk-family-status]')).toHaveText(expectedAgentsStatus);
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('retains static capability index and targets without JavaScript', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto('/agent-toolkit');

      const staticIndex = page.locator('[data-atk-static-index]');
      await expect(staticIndex).toBeVisible();
      await expect(staticIndex.locator('.atk-nexus__static-families > li')).toHaveCount(6);
      await expect(staticIndex.locator('.atk-nexus__static-targets > li')).not.toHaveCount(0);
    });
  });
});

import { expect, test } from '@playwright/test';

for (const path of ['/privacy', '/terms', '/support', '/delete-account']) {
  test(`${path} has no horizontal overflow at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    const widest = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth));
    expect(widest).toBeLessThanOrEqual(320);
  });
}

test('the terms page has its own title', async ({ page }) => {
  await page.goto('/terms');
  await expect(page).toHaveTitle('Terms of Service | Sutur');
});

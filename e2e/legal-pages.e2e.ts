import { expect, test } from '@playwright/test';

for (const path of ['/privacy', '/terms', '/support', '/delete-account']) {
  test(`${path} has no horizontal overflow at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    // The page clips horizontal overflow (.sx{overflow-x:clip}), so scrollWidth never grows. Measure the elements.
    const rightmost = await page.evaluate(() => Math.max(...[...document.querySelectorAll('main *')].map((el) => el.getBoundingClientRect().right)));
    expect(rightmost).toBeLessThanOrEqual(320);
  });
}

test('the terms page has its own title', async ({ page }) => {
  await page.goto('/terms');
  await expect(page).toHaveTitle('Terms of Service | Sutur');
});

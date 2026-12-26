import { expect, test } from '@playwright/test';

test('refresh does not make the page jump', async ({ page }) => {
  // If the app saves data, seed it here with page.addInitScript so there is something to draw.
  // The script is held back so the browser paints the bare HTML first, as it can on a real refresh.
  await page.route('**/*.js', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.continue();
  });
  await page.goto('/');
  await page.reload();
  await expect(page.locator('main')).toBeVisible();
  const shift = await page.evaluate(() => new Promise<number>((resolve) => {
    let total = 0;
    new PerformanceObserver((entries) => {
      for (const entry of entries.getEntries()) total += (entry as unknown as { value: number }).value;
    }).observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => resolve(total), 300);
  }));
  expect(shift).toBeLessThan(0.01);
});

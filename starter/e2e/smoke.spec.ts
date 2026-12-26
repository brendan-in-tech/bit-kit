import { expect, test } from '@playwright/test';
import { APP_NAME } from '../src/config.ts';

test('keyboard journey, invalid input, reset, layout and requests', async ({ page, baseURL }, info) => {
  const requests: string[] = [];
  const problems: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));

  await page.goto('/');
  await expect(page).toHaveTitle(APP_NAME);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(APP_NAME);

  const input = page.getByLabel('Title');
  const result = page.locator('#result');
  const alert = page.getByRole('alert');

  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(alert).toHaveText('Enter a title.');
  await expect(input).toHaveAttribute('aria-invalid', 'true');

  await page.keyboard.type('Hello World');
  await page.keyboard.press('Enter');
  await expect(result).toHaveText('hello-world');
  await expect(alert).toBeEmpty();
  await expect(input).toHaveAttribute('aria-invalid', 'false');
  await page.screenshot({ path: info.outputPath('screen.png'), fullPage: true });

  await page.keyboard.press('Tab'); // Make slug
  await page.keyboard.press('Tab'); // Reset
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('');
  await expect(result).toBeEmpty();
  await expect(input).toBeFocused();

  await page.setViewportSize({ width: 320, height: 640 });
  await input.fill('x'.repeat(200));
  await input.press('Enter');
  await expect(alert).toContainText('characters or fewer');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

  expect(requests.filter((url) => !url.startsWith(`${baseURL}/`) && !url.startsWith('data:'))).toEqual([]);
  expect(problems).toEqual([]);
});

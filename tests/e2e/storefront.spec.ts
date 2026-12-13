import { expect, test } from '@playwright/test';

test.describe('The Bahar Foods Phase 01 Storefront', () => {
  test('root redirects to default Marathi locale and renders hero', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/mr$/);
    await expect(page.locator('h1')).toContainText('अस्सल चवीची बहार.');
  });

  test('language switcher navigates between Marathi and English', async ({ page }) => {
    await page.goto('/mr');
    await page.getByRole('button', { name: /Switch language to English/i }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator('h1')).toContainText('A Celebration of Authentic Taste.');
  });

  test('admin route redirects unauthenticated users to login', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login/);
  });
});

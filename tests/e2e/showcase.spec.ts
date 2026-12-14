import { expect, test } from '@playwright/test';

test('shop visit, gift reveal, featured selection and direct shopping', async ({ page }) => {
  await page.goto('/en');
  const visit = page.getByRole('button', { name: 'Visit Bahar' });
  await visit.click();
  const dialog = page.getByRole('dialog', { name: 'Visit Bahar' });
  await expect(dialog.getByRole('heading')).toHaveText('Welcome to Bahar Hotel');
  await dialog.getByRole('button', { name: 'Open the box' }).click();
  const heading = dialog.getByRole('heading');
  await expect(heading).toBeVisible();
  const first = await heading.innerText();
  const next = dialog.getByRole('button', { name: 'Next product' });
  if (await next.count()) {
    await next.click();
    await expect(heading).not.toHaveText(first);
    await dialog.getByRole('button', { name: 'Previous product' }).click();
    await expect(heading).toHaveText(first);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(visit).toBeFocused();
  await page.getByRole('link', { name: 'Shop the collection' }).click();
  await expect(page).toHaveURL(/\/en\/shop$/);
});

test('Marathi gift box works with reduced motion and links to the product', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/mr');
  await page.getByRole('button', { name: 'पेटी उघडा' }).click();
  const box = page.getByRole('dialog');
  await expect(box.locator('.paper i').first()).toHaveCSS('animation-name', 'none');
  await box.getByRole('link').click();
  await expect(page).toHaveURL(/\/mr\/product\//);
});

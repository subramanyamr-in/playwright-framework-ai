import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test('has title', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  // add a comment to explain what the next line does
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

import { test, expect } from '@playwright/test';

test.describe('Layout Verification', () => {
  // Log in as a standard user before each test in this file
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL('/inventory.html');
  });

  test('should display the correct header elements', async ({ page }) => {
    await expect(page.locator('.app_logo')).toBeVisible();
    await expect(page.locator('#react-burger-menu-btn')).toBeVisible();
    await expect(page.locator('.shopping_cart_link')).toBeVisible();
  });

  test('should display the correct footer elements', async ({ page }) => {
    const footer = page.locator('.footer');
    await expect(footer.locator('.social_twitter a')).toHaveAttribute('href', 'https://twitter.com/saucelabs');
    await expect(footer.locator('.social_facebook a')).toHaveAttribute('href', 'https://www.facebook.com/saucelabs');
    await expect(footer.locator('.social_linkedin a')).toHaveAttribute('href', 'https://www.linkedin.com/company/sauce-labs/');
    await expect(footer.locator('.footer_copy')).toContainText('© 2025 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy');
  });
});

import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  // Log in before each test
  test.beforeEach(async ({ page }) => {
    const loginButton = page.locator('[data-test="login-button"]');

    await page.goto('/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.waitForTimeout(1000); // Pause to see the username typed

    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.waitForTimeout(1000); // Pause to see the password typed

    await loginButton.hover(); // Move mouse over the login button
    await page.waitForTimeout(500); // Pause to see the hover effect
    await loginButton.click();
  });

  test('should display products on the inventory page', async ({ page }) => {
    await expect(page).toHaveURL('/inventory.html');
    const productCount = await page.locator('.inventory_item').count();
    expect(productCount).toBeGreaterThan(0);
    await page.waitForTimeout(1000); // Pause to observe the inventory page
  });

  test('should be able to add an item to the cart', async ({ page }) => {
    const addToCartButton = page.locator('.inventory_item button').first();

    // Check cart is initially empty
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
    await page.waitForTimeout(1000);

    // Add first item to cart
    await addToCartButton.hover(); // Move mouse over the "Add to cart" button
    await page.waitForTimeout(500);
    await addToCartButton.click();

    // Check that the cart badge shows "1"
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.waitForTimeout(1000); // Pause to see the cart badge update
  });

  test('should be able to logout successfully', async ({ page }) => {
    const burgerMenuButton = page.locator('#react-burger-menu-btn');
    const logoutLink = page.locator('#logout_sidebar_link');

    await burgerMenuButton.hover();
    await page.waitForTimeout(500);
    await burgerMenuButton.click();

    await page.waitForTimeout(1000); // Pause to see the sidebar menu

    await logoutLink.hover();
    await page.waitForTimeout(500);
    await logoutLink.click();

    await expect(page).toHaveURL('/');
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await page.waitForTimeout(1000); // Pause to see the final login page
  });

  test('should show the correct item in the cart after adding it', async ({ page }) => {
    const firstItem = page.locator('.inventory_item').first();
    const itemName = await firstItem.locator('.inventory_item_name').innerText();
    const addToCartButton = firstItem.locator('button');
    const cartLink = page.locator('.shopping_cart_link');

    // Add item to cart
    await addToCartButton.hover();
    await page.waitForTimeout(500);
    await addToCartButton.click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await page.waitForTimeout(1000);

    // Go to cart
    await cartLink.hover();
    await page.waitForTimeout(500);
    await cartLink.click();
    await expect(page).toHaveURL('/cart.html');
    await page.waitForTimeout(1000);

    // Verify item is in the cart
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.inventory_item_name')).toHaveText(itemName);
    await page.waitForTimeout(1000);
  });
});

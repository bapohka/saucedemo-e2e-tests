import { test, expect } from '@playwright/test';

test.describe('Product Purchase Flow', () => {
  let firstItemName: string;
  let secondItemName: string;

  // Log in as a standard user before the tests
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL('/inventory.html');
  });

  test('should allow a user to sort, add items, and complete a purchase', async ({ page }) => {
    // 1. Sort on: Price (low to high)
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    await expect(page.locator('[data-test="active-option"]')).toHaveText('Price (low to high)');

    // Check that the first product has the lowest price and the last has the highest
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));
    const minPrice = Math.min(...numericPrices);
    const maxPrice = Math.max(...numericPrices);
    expect(numericPrices[0]).toBe(minPrice);
    expect(numericPrices[numericPrices.length - 1]).toBe(maxPrice);

    // 2. Add the last product to the cart
    const inventoryItemsLowToHigh = await page.locator('.inventory_item').all();
    const lastItem = inventoryItemsLowToHigh[inventoryItemsLowToHigh.length - 1];
    firstItemName = await lastItem.locator('.inventory_item_name').innerText();
    await lastItem.locator('button:has-text("Add to cart")').click();

    // 3. Sort on: Name (A to Z)
    await page.locator('[data-test="product-sort-container"]').selectOption('az');
    await expect(page.locator('[data-test="active-option"]')).toHaveText('Name (A to Z)');

    // 4. Add the top-right product to the cart (assuming 2 columns, this is the 2nd item)
    const inventoryItemsAZ = await page.locator('.inventory_item').all();
    const topRightItem = inventoryItemsAZ[1];
    secondItemName = await topRightItem.locator('.inventory_item_name').innerText();
    await topRightItem.locator('button:has-text("Add to cart")').click();

    // 5. Proceed to checkout
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL('/cart.html');
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL('/checkout-step-one.html');

    // 6. Fill out customer details
    await page.locator('[data-test="firstName"]').fill('Test');
    await page.locator('[data-test="lastName"]').fill('User');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL('/checkout-step-two.html');

    // 7. Verify that the items to purchase match the ones put in the cart
    const cartItemNames = await page.locator('.inventory_item_name').allInnerTexts();
    expect(cartItemNames).toHaveLength(2);
    expect(cartItemNames).toContain(firstItemName);
    expect(cartItemNames).toContain(secondItemName);

    // 8. Verify that the purchase was successful
    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL('/checkout-complete.html');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    await expect(page.locator('.pony_express')).toBeVisible();
  });
});

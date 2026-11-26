import { expect, test } from '@playwright/test';

test('a shopper selects a variant, adds it to the cart and checks the cart', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Achilles Pro - Genuine Suede X Leather Sneakers' })
  ).toBeVisible();

  const size40 = page.getByRole('button', { name: '40', exact: true });
  await size40.click();
  await expect(size40).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'Add To Cart' }).click();
  await expect(page.getByText('✓ Added to Cart')).toBeVisible();

  const cartButton = page.getByRole('button', { name: /Cart, 1 items?/ });
  await expect(cartButton).toBeVisible();
  await cartButton.click();

  const drawer = page.getByRole('complementary', { name: 'Your cart' });
  await expect(drawer).toBeVisible();
  await expect(drawer).toContainText('Achilles Pro');
  await expect(drawer).toContainText('Total');

  await drawer.getByRole('button', { name: /Increase quantity/ }).click();
  await expect(page.getByRole('button', { name: /Cart, 2 items?/ })).toBeVisible();

  await drawer.getByRole('button', { name: /Remove Achilles Pro/ }).click();
  await expect(drawer.getByText('Your cart is empty.')).toBeVisible();
});

test('the gallery supports keyboard navigation', async ({ page }) => {
  await page.goto('/');

  const gallery = page.getByRole('group', { name: 'Product image gallery' });
  const mainImage = gallery.locator('img').first();
  const before = await mainImage.getAttribute('src');

  await gallery.focus();
  await gallery.press('ArrowRight');

  await expect(mainImage).not.toHaveAttribute('src', before ?? '');
});

test('products can be compared from the recommendations', async ({ page }) => {
  await page.goto('/');

  const compareButton = page
    .getByRole('region', { name: 'Related Product' })
    .getByRole('button', { name: /Add Wide Leg Cropped Jeans, Denim to comparison/ })
    .first();
  await compareButton.click();

  await expect(page.getByText('1 product selected to compare')).toBeVisible();
  await page.getByRole('button', { name: 'Compare now' }).click();
  await expect(page.getByRole('dialog', { name: 'Compare products' })).toBeVisible();
});

import { expect, test } from '@playwright/test';
import { productFixture } from '../src/data/product.fixture';

// The recorded fixture has no stock; purchase flows need a stocked copy.
const stockedFixture = {
  ...productFixture,
  variants: productFixture.variants?.map((variant) => ({ ...variant, quantity: 5 })) ?? null,
};

// The recorded response keeps E2E independent of the live EasyOrders API.
test.beforeEach(async ({ page }) => {
  await page.route(/\/products\/slug\/clear-theme\//, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(stockedFixture),
    });
  });
});

test('a shopper selects a variant, adds it to the cart and checks the cart', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Achilles Pro - Genuine Suede X Leather Sneakers' })
  ).toBeVisible();

  const size40 = page.getByRole('button', { name: '40', exact: true });
  await size40.click();
  await expect(size40).toHaveAttribute('aria-pressed', 'true');

  await page.getByRole('button', { name: 'Add To Cart' }).click();

  const drawer = page.getByRole('dialog', { name: 'Your cart' });
  await expect(drawer).toBeVisible();
  await expect(drawer).toContainText('Achilles Pro');
  await expect(drawer).toContainText('Total');
  await expect(page.getByRole('button', { name: /Cart, 1 items?/ })).toBeVisible();

  await drawer.getByRole('button', { name: /Increase quantity/ }).click();
  await expect(page.getByRole('button', { name: /Cart, 2 items?/ })).toBeVisible();

  await drawer.getByRole('button', { name: /Remove Achilles Pro/ }).click();
  await expect(drawer.getByText('Your cart is empty.')).toBeVisible();

  await drawer.getByRole('button', { name: 'Close cart' }).click();
  await expect(drawer).not.toBeVisible();
});

test('the quantity stepper respects min/max and carries the count to the cart', async ({ page }) => {
  await page.goto('/');

  const stepper = page.getByRole('spinbutton');
  const increase = page.getByRole('button', { name: 'Increase quantity', exact: true });

  await expect(stepper).toHaveAttribute('aria-valuemin', '1');
  await expect(stepper).toHaveAttribute('aria-valuemax', '5');
  await expect(page.getByRole('status')).toContainText('Only 5 left');

  for (let click = 0; click < 4; click += 1) {
    await increase.click();
  }

  await expect(stepper).toHaveText('5');
  await expect(increase).toBeDisabled();

  await page.getByRole('button', { name: 'Add To Cart' }).click();
  await expect(page.getByRole('button', { name: /Cart, 5 items?/ })).toBeVisible();
});

test('the selected variant price is shown in the product info and cart', async ({ page }) => {
  await page.route(/\/products\/slug\/clear-theme\//, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        ...stockedFixture,
        variants: stockedFixture.variants?.map((variant) =>
          variant.id === '53a8fbf4-f306-4dec-882a-8fc7aa97e5d5'
            ? { ...variant, price: 250, sale_price: 0 }
            : variant
        ) ?? null,
      }),
    });
  });

  await page.goto('/');

  await expect(page.getByText(/160/).first()).toBeVisible();

  await page.getByRole('button', { name: '40', exact: true }).click();

  await expect(page.getByText(/250/).first()).toBeVisible();
  await expect(page.getByText(/160/)).toHaveCount(0);

  await page.getByRole('button', { name: 'Add To Cart' }).click();
  await expect(page.getByRole('dialog', { name: 'Your cart' })).toContainText('250');
});

test('zero-quantity variants are disabled even when orders are not blocked', async ({ page }) => {
  await page.route(/\/products\/slug\/clear-theme\//, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(productFixture),
    });
  });

  await page.goto('/');

  const size42 = page.getByRole('button', { name: '42', exact: true });
  await expect(size42).toBeDisabled();

  await page.getByRole('button', { name: 'black', exact: true }).click();
  await expect(size42).toBeEnabled();

  await page.getByRole('button', { name: 'brown', exact: true }).click();

  await expect(size42).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Add To Cart' })).toBeEnabled();
});

test('the gallery supports keyboard navigation', async ({ page }) => {
  await page.goto('/');

  const gallery = page.getByRole('group', { name: 'Product image gallery' });
  const mainImage = gallery.locator('img').first();
  const thumbnails = page.getByRole('button', { name: /^View image/ });
  const before = await mainImage.getAttribute('src');

  await expect(mainImage).toHaveAttribute('loading', 'eager');
  await expect(thumbnails).toHaveCount(5);
  await expect(thumbnails.nth(0).locator('img')).toHaveAttribute('loading', 'eager');
  await expect(thumbnails.nth(1).locator('img')).toHaveAttribute('loading', 'eager');
  await expect(thumbnails.nth(2).locator('img')).toHaveAttribute('loading', 'lazy');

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

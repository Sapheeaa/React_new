import { test, expect } from '@playwright/test';

test.describe('Корзина', () => {
  test('добавляет товар в корзину', async ({ page }) => {
    await page.goto('/');
    const addButton = page.getByRole('button', { name: 'Add to cart' }).first();
    await expect(addButton).toBeVisible();

    await addButton.click();

    await expect(page.locator('header')).toContainText('1');

    await page.getByRole('button', { name: 'Your cart' }).click();
    await expect(page.getByText('Your cart')).toBeVisible();
    await expect(page.getByText('Subtotal')).toBeVisible();
  });

  test('изменяет количество товара', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.getByRole('button', { name: 'Your cart' }).click();

    await page
      .getByRole('button', { name: /Увеличить количество/ })
      .first()
      .click();
    await expect(page.getByText('2 items')).toBeVisible();

    await page
      .getByRole('button', { name: /Уменьшить количество/ })
      .first()
      .click();
    await expect(page.getByText('1 item')).toBeVisible();
  });

  test('корзина сохраняется при перезагрузке', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'add to cart' }).first().click();

    await page.reload();

    await expect(page.locator('header')).toContainText('1');
    await page.getByRole('button', { name: 'Your cart' }).click();
    await expect(page.getByText('Subtotal')).toBeVisible();
  });

  test('корзина сохраняется при открытии/закрытии корзины', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Add to cart' }).first().click();

    await page.getByRole('button', { name: 'Your cart' }).click();
    await expect(page.getByText('Your cart')).toBeVisible();

    await page.getByRole('button', { name: /Закрыть корзину/ }).click();
    await expect(page.getByText('Your cart')).not.toBeVisible();

    await expect(page.locator('header')).toContainText('1');
  });
});

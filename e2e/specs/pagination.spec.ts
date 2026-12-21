import { test, expect } from '@playwright/test';
import { CharactersPage } from '../pages/CharactersPage';
import { mockApi } from '../fixtures';

test('pagination changes URL and back returns to first page', async ({ page }) => {
  await mockApi(page);
  const catalog = new CharactersPage(page);

  await catalog.goto(1);
  await catalog.clickNext();
  await expect(page).toHaveURL(/page=2/);
  await expect(page.getByRole('link', { name: 'Summer Smith' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Rick Sanchez' })).toHaveCount(0);

  await page.goBack();
  await expect(page).toHaveURL(/page=1/);
  await expect(page.getByRole('link', { name: 'Rick Sanchez' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Morty Smith' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Summer Smith' })).toHaveCount(0);
});

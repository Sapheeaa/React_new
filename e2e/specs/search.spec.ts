import { test, expect } from '@playwright/test';
import { CharactersPage } from '../pages/CharactersPage';
import { mockApi } from '../fixtures';

test('search updates URL and resets page to 1', async ({ page }) => {
  await mockApi(page);
  const catalog = new CharactersPage(page);

  await catalog.goto(2);
  await catalog.fillSearch('rick');

  await expect(page).toHaveURL(/search=rick/);
  await expect(page).toHaveURL(/page=1/);
});

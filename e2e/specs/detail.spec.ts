import { test, expect } from '@playwright/test';
import { CharactersPage } from '../pages/CharactersPage';
import { mockApi } from '../fixtures';

test('open and close detail preserves page and search', async ({ page }) => {
  await mockApi(page);
  const catalog = new CharactersPage(page);

  await catalog.goto(1);
  await catalog.openCharacter('Rick Sanchez');
  await expect(page).toHaveURL(/characters\/1/);
  await expect(page.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  await catalog.closeDetail();
  await expect(page).toHaveURL(/characters\?page=1/);
});

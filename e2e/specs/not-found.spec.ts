import { test, expect } from '@playwright/test';

test('unknown route shows 404 page', async ({ page }) => {
  await page.goto('/unknown');
  await expect(page.getByText('404')).toBeVisible();
  await expect(page.getByRole('link', { name: /go back to catalog/i })).toBeVisible();
});

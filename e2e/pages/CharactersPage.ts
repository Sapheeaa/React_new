import type { Page } from '@playwright/test';

export class CharactersPage {
  constructor(private page: Page) {}

  async goto(pageNumber = 1, search = '') {
    const query = new URLSearchParams({ page: String(pageNumber) });
    if (search) query.set('search', search);
    await this.page.goto(`/characters?${query.toString()}`);
  }

  async clickNext() {
    await this.page.getByRole('button', { name: 'Next' }).click();
  }

  async clickPrev() {
    await this.page.getByRole('button', { name: 'Prev' }).click();
  }

  async fillSearch(value: string) {
    await this.page.getByRole('searchbox').fill(value);
  }

  async openCharacter(name: string) {
    await this.page.getByRole('link', { name }).click();
  }

  async closeDetail() {
    await this.page.getByRole('button', { name: '×' }).click();
  }
}

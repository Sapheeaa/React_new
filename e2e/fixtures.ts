import type { Page } from '@playwright/test';

export const mockCharactersPage1 = {
  info: { count: 2, pages: 2, next: 'next', prev: null },
  results: [
    {
      id: 1,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      image: 'https://example.com/rick.jpg',
      location: { name: 'Earth' },
      episode: ['e1'],
    },
    {
      id: 2,
      name: 'Morty Smith',
      status: 'Alive',
      species: 'Human',
      image: 'https://example.com/morty.jpg',
      location: { name: 'Earth' },
      episode: ['e1'],
    },
  ],
};

export const mockCharactersPage2 = {
  info: { count: 2, pages: 2, next: null, prev: 'prev' },
  results: [
    {
      id: 3,
      name: 'Summer Smith',
      status: 'Alive',
      species: 'Human',
      image: 'https://example.com/summer.jpg',
      location: { name: 'Earth' },
      episode: ['e2'],
    },
  ],
};

export const mockCharacter = mockCharactersPage1.results[0];

export async function mockApi(page: Page) {
  await page.route('**/character?*', (route) => {
    const url = new URL(route.request().url());
    const pageNum = url.searchParams.get('page');
    const name = url.searchParams.get('name');

    if (name) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          info: { count: 1, pages: 1, next: null, prev: null },
          results: [mockCharacter],
        }),
      });
    }

    if (pageNum === '2') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockCharactersPage2),
      });
    }

    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockCharactersPage1),
    });
  });

  await page.route('**/character/*', (route) => {
    const url = route.request().url();
    if (url.includes('9999')) {
      return route.fulfill({ status: 404, body: '{}' });
    }
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockCharacter),
    });
  });
}

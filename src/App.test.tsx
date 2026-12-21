import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App', () => {
  it('renders navigation link without reaching the external API', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          info: { count: 0, pages: 0, next: null, prev: null },
          results: [],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    render(
      <MemoryRouter initialEntries={['/characters?page=1&search=rick']}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
    await screen.findByText('No characters found for "rick".');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1&name=rick',
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
  });
});

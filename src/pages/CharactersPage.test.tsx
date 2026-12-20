import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as hook from '../hooks/useCharacters';
import CharactersPage from './CharactersPage';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CharactersPage', () => {
  it('shows loading state', () => {
    vi.spyOn(hook, 'useCharacters').mockReturnValue({
      characters: [],
      info: null,
      isLoading: true,
      error: null,
    });

    render(
      <MemoryRouter initialEntries={['/characters?page=1']}>
        <Routes>
          <Route path="/characters" element={<CharactersPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('shows error state', () => {
    vi.spyOn(hook, 'useCharacters').mockReturnValue({
      characters: [],
      info: null,
      isLoading: false,
      error: 'Failed to load',
    });

    render(
      <MemoryRouter initialEntries={['/characters?page=1']}>
        <Routes>
          <Route path="/characters" element={<CharactersPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Failed to load')).toBeInTheDocument();
  });

  it('renders characters list and page info', () => {
    vi.spyOn(hook, 'useCharacters').mockReturnValue({
      characters: [
        {
          id: 1,
          name: 'Rick Sanchez',
          status: 'Alive',
          species: 'Human',
          image: 'img',
          location: { name: 'Earth' },
          episode: [],
        },
      ],
      info: { count: 1, pages: 42, next: 'next', prev: null },
      isLoading: false,
      error: null,
    });

    render(
      <MemoryRouter initialEntries={['/characters?page=1']}>
        <Routes>
          <Route path="/characters" element={<CharactersPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText(/page 1 of 42/i)).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useSearchParams } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as hook from '../hooks/useCharacters';
import CharactersPage from './CharactersPage';

function CurrentQuery() {
  const [searchParams] = useSearchParams();
  return <output data-testid="current-query">{searchParams.toString()}</output>;
}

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
      pageNotFound: false,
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
      pageNotFound: false,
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
      pageNotFound: false,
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

  it('shows a no-matches message without pagination', () => {
    vi.spyOn(hook, 'useCharacters').mockReturnValue({
      characters: [],
      info: { count: 0, pages: 0, next: null, prev: null },
      isLoading: false,
      error: null,
      pageNotFound: false,
    });

    render(
      <MemoryRouter initialEntries={['/characters?page=1&search=nonexistentxyz123']}>
        <Routes>
          <Route path="/characters" element={<CharactersPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText(/no characters found for "nonexistentxyz123"/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Next' })).not.toBeInTheDocument();
  });

  it('lets the user return from an unavailable page while preserving search', async () => {
    vi.spyOn(hook, 'useCharacters').mockReturnValue({
      characters: [],
      info: null,
      isLoading: false,
      error: null,
      pageNotFound: true,
    });

    render(
      <MemoryRouter initialEntries={['/characters?page=999&search=rick']}>
        <Routes>
          <Route
            path="/characters"
            element={
              <>
                <CharactersPage />
                <CurrentQuery />
              </>
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Page 999 is not available.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Return to page 1' }));
    expect(screen.getByTestId('current-query')).toHaveTextContent('page=1&search=rick');
  });

  it('updates pagination, preserves search, and disables boundary buttons', async () => {
    vi.spyOn(hook, 'useCharacters').mockImplementation((page) => ({
      characters: [
        {
          id: page,
          name: page === 1 ? 'Rick Sanchez' : 'Summer Smith',
          status: 'Alive',
          species: 'Human',
          image: 'img',
          location: { name: 'Earth' },
          episode: [],
        },
      ],
      info: { count: 2, pages: 2, next: null, prev: null },
      isLoading: false,
      error: null,
      pageNotFound: false,
    }));

    render(
      <MemoryRouter initialEntries={['/characters?page=1&search=rick']}>
        <Routes>
          <Route
            path="/characters"
            element={
              <>
                <CharactersPage />
                <CurrentQuery />
              </>
            }
          />
        </Routes>
      </MemoryRouter>,
    );

    const user = userEvent.setup();
    const prev = screen.getByRole('button', { name: 'Prev' });
    const next = screen.getByRole('button', { name: 'Next' });

    expect(prev).toBeDisabled();
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    await user.click(next);

    expect(screen.getByTestId('current-query')).toHaveTextContent('page=2&search=rick');
    expect(screen.getByText('Summer Smith')).toBeInTheDocument();
    expect(prev).toBeEnabled();
    expect(next).toBeDisabled();

    await user.click(prev);
    expect(screen.getByTestId('current-query')).toHaveTextContent('page=1&search=rick');
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(prev).toBeDisabled();
  });
});

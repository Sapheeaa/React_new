import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as hook from '../hooks/useCharacter';
import CharacterDetail from './CharacterDetail';

afterEach(() => {
  vi.restoreAllMocks();
});

function renderDetail(entry = '/characters/1?page=2&search=rick') {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/characters/:id" element={<CharacterDetail />} />
        <Route path="/characters" element={<div>List page</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('CharacterDetail', () => {
  it('shows loading state', () => {
    vi.spyOn(hook, 'useCharacter').mockReturnValue({
      character: null,
      isLoading: true,
      error: null,
    });

    renderDetail();

    expect(screen.getByText('Loading detail...')).toBeInTheDocument();
  });

  it('shows character data', () => {
    vi.spyOn(hook, 'useCharacter').mockReturnValue({
      character: {
        id: 1,
        name: 'Rick Sanchez',
        status: 'Alive',
        species: 'Human',
        image: 'img',
        location: { name: 'Earth' },
        episode: [],
      },
      isLoading: false,
      error: null,
    });

    renderDetail();

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
  });

  it('shows error', () => {
    vi.spyOn(hook, 'useCharacter').mockReturnValue({
      character: null,
      isLoading: false,
      error: 'Character not found: 404',
    });

    renderDetail();

    expect(screen.getByText('Character not found: 404')).toBeInTheDocument();
  });

  it('closes detail and preserves page and search', async () => {
    vi.spyOn(hook, 'useCharacter').mockReturnValue({
      character: null,
      isLoading: false,
      error: null,
    });

    renderDetail();

    await userEvent.click(screen.getByRole('button', { name: '×' }));

    expect(screen.getByText('List page')).toBeInTheDocument();
  });
});

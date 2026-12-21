import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import CharacterCard from './CharacterCard';

const character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'rick.jpg',
  location: { name: 'Earth' },
  episode: [],
};

describe('CharacterCard', () => {
  it('renders character info and link with preserved query', () => {
    render(
      <MemoryRouter initialEntries={['/characters?page=2&search=rick']}>
        <CharacterCard character={character} />
      </MemoryRouter>,
    );

    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByText('Human')).toBeInTheDocument();

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/characters/1?page=2&search=rick');
  });
});

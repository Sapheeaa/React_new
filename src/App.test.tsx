import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './App';

describe('App', () => {
  it('renders navigation link', () => {
    render(
      <MemoryRouter initialEntries={['/characters?page=1']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
  });
});

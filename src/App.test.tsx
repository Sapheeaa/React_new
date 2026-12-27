import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './app';
import { UI_TEXT } from './constants/ui';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve([]),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the starting heading', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: UI_TEXT.appTitle })).toBeInTheDocument();
    expect(await screen.findByText(UI_TEXT.emptyProducts)).toBeInTheDocument();
  });
});

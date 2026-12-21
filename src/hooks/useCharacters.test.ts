import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as api from '../api/rickMorty';
import { useCharacters } from './useCharacters';

const mockData = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [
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
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useCharacters', () => {
  it('loads characters and info on success', async () => {
    vi.spyOn(api, 'fetchCharacters').mockResolvedValue(mockData);

    const { result } = renderHook(() => useCharacters(1, 'rick'));

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.characters).toEqual(mockData.results);
    expect(result.current.info).toEqual(mockData.info);
    expect(result.current.error).toBeNull();
  });

  it('sets error on failure', async () => {
    vi.spyOn(api, 'fetchCharacters').mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBe('Network error');
  });

  it('exposes an unavailable page separately from a network error', async () => {
    vi.spyOn(api, 'fetchCharacters').mockRejectedValue(new api.CharacterPageNotFoundError(999));

    const { result } = renderHook(() => useCharacters(999, ''));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.pageNotFound).toBe(true);
    expect(result.current.error).toBeNull();
  });

  it('ignores AbortError', async () => {
    const abortError = new Error('aborted');
    abortError.name = 'AbortError';
    vi.spyOn(api, 'fetchCharacters').mockRejectedValue(abortError);

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeNull();
  });
});

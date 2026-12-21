import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as api from '../api/rickMorty';
import { useCharacter } from './useCharacter';

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'img',
  location: { name: 'Earth' },
  episode: [],
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useCharacter', () => {
  it('does nothing when id is undefined', () => {
    const fetchSpy = vi.spyOn(api, 'fetchCharacter');

    const { result } = renderHook(() => useCharacter(undefined));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(result.current.character).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it('loads character on success', async () => {
    vi.spyOn(api, 'fetchCharacter').mockResolvedValue(mockCharacter);

    const { result } = renderHook(() => useCharacter('1'));

    await waitFor(() => expect(result.current.character).toEqual(mockCharacter));
    expect(result.current.error).toBeNull();
  });

  it('sets error on failure', async () => {
    vi.spyOn(api, 'fetchCharacter').mockRejectedValue(new Error('Not found'));

    const { result } = renderHook(() => useCharacter('9999'));

    await waitFor(() => expect(result.current.error).toBe('Not found'));
  });
});

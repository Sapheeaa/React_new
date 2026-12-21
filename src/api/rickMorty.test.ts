import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCharacter, fetchCharacters } from './rickMorty';

const mockCharacter = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
  location: { name: 'Earth' },
  episode: ['https://rickandmortyapi.com/api/episode/1'],
};
const mockCharacterResponse = {
  info: { count: 1, pages: 1, next: null, prev: null },
  results: [mockCharacter],
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe('rickAndMorty API', () => {
  it('fetchCharacters builds URL with page and name and returns data', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(mockCharacterResponse), { status: 200 }));
    const data = await fetchCharacters(2, 'rick');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=2&name=rick',
      expect.objectContaining({ signal: undefined }),
    );
    expect(data).toEqual(mockCharacterResponse);
  });

  it('fetchCharacters omits name when search is empty', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(mockCharacterResponse), { status: 200 }));

    await fetchCharacters(1, '');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?page=1',
      expect.objectContaining({ signal: undefined }),
    );
  });

  it('fetchCharacters treats a search 404 as no matches', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 404 }));

    await expect(fetchCharacters(1, 'nonexistentxyz123')).resolves.toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });
  });

  it('fetchCharacters distinguishes an unavailable page from a network failure', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('', { status: 404 }));

    await expect(fetchCharacters(999, '')).rejects.toThrow('Page 999 is not available');

    fetchMock.mockRejectedValue(new TypeError('Network unavailable'));
    await expect(fetchCharacters(1, '')).rejects.toThrow('Network unavailable');
  });

  it('fetchCharacter returns one character', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(mockCharacter), { status: 200 }));

    const character = await fetchCharacter('1');
    expect(character).toEqual(mockCharacter);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/1',
      expect.objectContaining({ signal: undefined }),
    );
  });

  it('fetchCharacter returns throws on 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 404 }));

    await expect(fetchCharacter('565464575')).rejects.toThrow('Character not found: 404');
  });
});

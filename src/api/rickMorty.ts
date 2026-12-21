import type { Character, CharactersResponse } from '../types';

const BASE_URL = 'https://rickandmortyapi.com/api';

export class CharacterPageNotFoundError extends Error {
  constructor(page: number) {
    super(`Page ${page} is not available`);
    this.name = 'CharacterPageNotFoundError';
  }
}

export async function fetchCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set('name', search);

  const responce = await fetch(`${BASE_URL}/character?${params}`, { signal });
  if (!responce.ok) {
    if (responce.status === 404 && search) {
      return {
        info: { count: 0, pages: 0, next: null, prev: null },
        results: [],
      };
    }
    if (responce.status === 404 && page > 1) {
      throw new CharacterPageNotFoundError(page);
    }
    throw new Error(`Failed to load characters: ${responce.status}`);
  }
  return responce.json();
}

export async function fetchCharacter(id: string, signal?: AbortSignal): Promise<Character> {
  const responce = await fetch(`${BASE_URL}/character/${id}`, { signal });
  if (!responce.ok) {
    throw new Error(`Character not found: ${responce.status}`);
  }
  return responce.json();
}

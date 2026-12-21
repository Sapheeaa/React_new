import { useEffect, useState } from 'react';
import { CharacterPageNotFoundError, fetchCharacters } from '../api/rickMorty';
import type { Character, Info } from '../types';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pageNotFound, setPageNotFound] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    // oxlint-disable-next-line react/set-state-in-effect
    setIsLoading(true);
    // oxlint-disable-next-line react/set-state-in-effect
    setError(null);
    // oxlint-disable-next-line react/set-state-in-effect
    setPageNotFound(false);

    fetchCharacters(page, search, controller.signal)
      .then((data) => {
        setCharacters(data.results);
        setInfo(data.info);
      })
      .catch((err) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        if (err instanceof CharacterPageNotFoundError) {
          setPageNotFound(true);
          return;
        }
        setError(err instanceof Error ? err.message : 'Uncnown error');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, search]);
  return { characters, info, isLoading, error, pageNotFound };
}

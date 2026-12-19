import { useEffect, useState } from 'react';
import { fetchCharacter } from '../api/rickMorty';
import type { Character } from '../types';

export function useCharacter(id: string | undefined) {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      // oxlint-disable-next-line react/set-state-in-effect
      setCharacter(null);
      return;
    }

    const controller = new AbortController();
    // oxlint-disable-next-line react/set-state-in-effect
    setCharacter(null);
    setIsLoading(true);
    setError(null);

    fetchCharacter(id, controller.signal)
      .then(setCharacter)
      .catch((err) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Unknown error');
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });
    return () => controller.abort();
  }, [id]);

  return { character, isLoading, error };
}

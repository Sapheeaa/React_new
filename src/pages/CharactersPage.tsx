import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { useCharacters } from '../hooks/useCharacters';
import { getPage, getSearch, buildQuery } from '../utils/searchParams';

function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (!searchParams.has('page')) {
      setSearchParams(buildQuery(1, getSearch(searchParams)), { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const page = getPage(searchParams);
  const search = getSearch(searchParams);

  const { characters, info, isLoading, error } = useCharacters(page, search);
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <div>
        Page {page} of {info?.pages}
      </div>
      <ul>
        {characters.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
      <Outlet />
    </div>
  );
}
export default CharactersPage;

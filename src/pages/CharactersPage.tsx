import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { useCharacters } from '../hooks/useCharacters';
import { getPage, getSearch, buildQuery } from '../utils/searchParams';
import CharacterCard from '../components/CharacterCard';
import Pagination from '../components/Pagination';
import SearchInput from '../components/SearchInput';

function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const raw = searchParams.get('page');
    const parsed = Number(raw);
    const isValidPage = !isNaN(parsed) && parsed > 0 && Number.isInteger(parsed);
    if (!isValidPage) {
      setSearchParams(buildQuery(1, getSearch(searchParams)), { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const page = getPage(searchParams);
  const search = getSearch(searchParams);

  const { characters, info, isLoading, error, pageNotFound } = useCharacters(page, search);

  function onSearchChange(value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set('search', value);
    } else {
      next.delete('search');
    }
    next.set('page', '1');
    setSearchParams(next);
  }

  function returnToFirstPage() {
    const next = new URLSearchParams(searchParams);
    next.set('page', '1');
    setSearchParams(next);
  }

  return (
    <div className="catalog-layout">
      <div>
        <div className="catalog-header">
          <h1 className="catalog-title">Characters</h1>
          <span className="catalog-badge">RICK & MORTY</span>
        </div>

        <SearchInput value={search} onChange={onSearchChange} />

        {isLoading && <div>Loading...</div>}
        {error && <div role="alert">{error}</div>}

        {pageNotFound && (
          <div>
            <output>Page {page} is not available.</output>
            <button onClick={returnToFirstPage}>Return to page 1</button>
          </div>
        )}

        {!isLoading && !error && !pageNotFound && (
          <div>
            {characters.length === 0 ? (
              <output>
                {search ? `No characters found for "${search}".` : 'No characters found.'}
              </output>
            ) : (
              <div className="cards-grid">
                {characters.map((c) => (
                  <CharacterCard key={c.id} character={c} />
                ))}
              </div>
            )}

            {info && info.pages > 0 && <Pagination page={page} pages={info.pages} />}
          </div>
        )}
      </div>

      <Outlet />
    </div>
  );
}
export default CharactersPage;

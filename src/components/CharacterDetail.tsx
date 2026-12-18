import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useCharacter } from '../hooks/useCharacter';

function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { character, isLoading, error } = useCharacter(id);

  function close() {
    const query = searchParams.toString();
    navigate(`/characters${query ? `?${query}` : ''}`);
  }
  return (
    <div>
      <button onClick={close}>×</button>
      {isLoading && <div>Loading detail...</div>}
      {error && <div>{error}</div>}
      {character && (
        <div>
          <h2>{character.name}</h2>
          <p>{character.status}</p>
          <p>{character.species}</p>
        </div>
      )}{' '}
    </div>
  );
}

export default CharacterDetail;

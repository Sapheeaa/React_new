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
    <div className="detail-panel">
      <div className="detail-header">
        <span>CHARACTER DETAILS</span>
        <button className="detail-close" onClick={close}>
          ×
        </button>
      </div>
      {isLoading && <div>Loading detail...</div>}
      {error && <div>{error}</div>}
      {character && (
        <div>
          <img src={character.image} alt={character.name} />
          <h2 className="detail-name">{character.name}</h2>

          <div className="detail-row">
            <span>Status</span>
            <span>{character.status}</span>
          </div>
          <div className="detail-row">
            <span>Species</span>
            <span>{character.species}</span>
          </div>
          <div className="detail-row">
            <span>Location</span>
            <span>{character.location.name}</span>
          </div>
          <div className="detail-row">
            <span>Episodes</span>
            <span>{character.episode.length}</span>
          </div>
        </div>
      )}{' '}
    </div>
  );
}

export default CharacterDetail;

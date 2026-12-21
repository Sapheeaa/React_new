import { Link, useSearchParams } from 'react-router-dom';
import type { CharacterCardProps } from '../types';

function CharacterCard({ character }: CharacterCardProps) {
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  const to = `/characters/${character.id}${query ? `?${query}` : ''}`;
  return (
    <Link to={to} className="character-card">
      <img src={character.image} alt={character.name} />
      <div className="character-card-body">
        <div className="character-card-name">{character.name}</div>
        <div className="character-card-meta">
          <span className={`status-dot ${character.status.toLowerCase()}`} />
          <span>{character.status}</span>
          <span>·</span>
          <span>{character.species}</span>
        </div>
      </div>
    </Link>
  );
}
export default CharacterCard;

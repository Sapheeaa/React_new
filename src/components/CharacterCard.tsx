import { Link, useSearchParams } from 'react-router-dom';
import type { CharacterCardProps } from '../types';

function CharacterCard({ character }: CharacterCardProps) {
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  const to = `/characters/${character.id}${query ? `?${query}` : ''}`;
  return (
    <Link to={to}>
      <div>
        <img src={character.image} alt={character.name} width={80} />
        <div>{character.name}</div>
        <div>{character.status}</div>
        <div>{character.species}</div>
      </div>
    </Link>
  );
}
export default CharacterCard;

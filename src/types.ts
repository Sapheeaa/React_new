export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  location: { name: string };
  episode: string[];
}

export interface Info {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface CharactersResponse {
  info: Info;
  results: Character[];
}

export interface CharacterCardProps {
  character: Character;
}

export interface CharacterDetailProps {}

export interface PaginationProps {
  page: number;
  pages: number;
}

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

import type { SearchInputProps } from '../types';

function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="search-wrapper">
      <input
        className="search-input"
        type="search"
        placeholder="Search characters..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchInput;

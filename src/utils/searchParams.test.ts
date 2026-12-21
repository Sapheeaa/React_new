import { describe, expect, it } from 'vitest';
import { buildQuery, getPage, getSearch } from './searchParams';

describe('searchParams', () => {
  it('getPage returns 1 for missing, invalid, negative or fractional values', () => {
    expect(getPage(new URLSearchParams('page=5'))).toBe(5);
    expect(getPage(new URLSearchParams('page=0'))).toBe(1);
    expect(getPage(new URLSearchParams('page=-1'))).toBe(1);
    expect(getPage(new URLSearchParams('page=1.5'))).toBe(1);
    expect(getPage(new URLSearchParams('page=abc'))).toBe(1);
    expect(getPage(new URLSearchParams(''))).toBe(1);
  });

  it('buildQuery always includes page and search parameters', () => {
    expect(buildQuery(1, '')).toBe('page=1');
    expect(buildQuery(3, 'search')).toBe('page=3&search=search');
  });

  it('getSearch returns the search parameter', () => {
    expect(getSearch(new URLSearchParams('search=rick'))).toBe('rick');
    expect(getSearch(new URLSearchParams(''))).toBe('');
  });
});

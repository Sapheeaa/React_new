export function getPage(searchParams: URLSearchParams): number {
  const raw = searchParams.get('page');
  const parsed = Number(raw);
  if (!raw || Number.isNaN(parsed) || parsed < 1) return 1;
  return Math.floor(parsed);
}
export function getSearch(searchParams: URLSearchParams): string {
  return searchParams.get('search') ?? '';
}

export function buildQuery(page: number, search: string): string {
  const params = new URLSearchParams();
  params.set('page', String(page));
  if (search) params.set('search', search);
  return params.toString();
}

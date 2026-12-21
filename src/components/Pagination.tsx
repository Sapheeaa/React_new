import { useNavigate, useSearchParams } from 'react-router-dom';
import type { PaginationProps } from '../types';

function Pagination({ page, pages }: PaginationProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  function goToPage(nextPage: number) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    navigate(`?${next.toString()}`);
  }

  return (
    <div className="pagination">
      <button onClick={() => goToPage(page - 1)} disabled={page <= 1}>
        Prev
      </button>

      <span>
        Page {page} of {pages}
      </span>

      <button onClick={() => goToPage(page + 1)} disabled={page >= pages}>
        Next
      </button>
    </div>
  );
}

export default Pagination;

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return <div className="pagination">
    <button type="button" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
    {pages.map((page) => <button type="button" key={page} className={currentPage === page ? 'page-number current' : 'page-number'} onClick={() => onPageChange(page)} aria-current={currentPage === page ? 'page' : undefined}>{page}</button>)}
    <button type="button" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
  </div>;
}

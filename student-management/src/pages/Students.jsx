import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import StudentCard from '../components/StudentCard';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 5;

export default function Students({ students, favorites, onToggleFavorite, favoritesOnly = false }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get('name') || '');
  const [major, setMajor] = useState(searchParams.get('major') || 'All');
  const [sortOrder, setSortOrder] = useState(searchParams.get('sort') || 'default');
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page')) || 1);

  useEffect(() => {
    setKeyword(searchParams.get('name') || '');
    setMajor(searchParams.get('major') || 'All');
    setSortOrder(searchParams.get('sort') || 'default');
    setCurrentPage(Number(searchParams.get('page')) || 1);
  }, [searchParams]);

  const filteredStudents = useMemo(() => {
    let result = favoritesOnly ? students.filter((student) => favorites.includes(student.id)) : [...students];
    result = result.filter((student) => student.name.toLowerCase().includes(keyword.trim().toLowerCase()));
    if (major !== 'All') result = result.filter((student) => student.major === major);
    if (sortOrder === 'low-high') result.sort((a, b) => a.gpa - b.gpa);
    if (sortOrder === 'high-low') result.sort((a, b) => b.gpa - a.gpa);
    return result;
  }, [students, favorites, favoritesOnly, keyword, major, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visibleStudents = filteredStudents.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function updateParams(nextKeyword, nextMajor, nextSort, nextPage) {
    const params = {};
    if (nextKeyword.trim()) params.name = nextKeyword.trim();
    if (nextMajor !== 'All') params.major = nextMajor;
    if (nextSort !== 'default') params.sort = nextSort;
    if (nextPage > 1) params.page = String(nextPage);
    setSearchParams(params);
  }
  function handleSearch(event) {
    const value = event.target.value;
    setKeyword(value); setCurrentPage(1); updateParams(value, major, sortOrder, 1);
  }
  function handleMajorChange(event) {
    const value = event.target.value;
    setMajor(value); setCurrentPage(1); updateParams(keyword, value, sortOrder, 1);
  }
  function handleSortChange(event) {
    const value = event.target.value;
    setSortOrder(value); setCurrentPage(1); updateParams(keyword, major, value, 1);
  }
  function handlePageChange(page) {
    setCurrentPage(page); updateParams(keyword, major, sortOrder, page);
  }

  return <main className="container students-page">
    <div className="page-heading">
      <div><p className="eyebrow">{favoritesOnly ? 'SAVED STUDENTS' : 'STUDENT DIRECTORY'}</p><h1>{favoritesOnly ? 'Favorite Students' : 'Students'}</h1><p>{favoritesOnly ? 'Your favorite student list.' : 'Search, filter and sort student information.'}</p></div>
      <div className="total-result">Total: <strong>{filteredStudents.length}</strong> students</div>
    </div>
    <section className="toolbar">
      <label className="search-box"><span>⌕</span><input type="text" value={keyword} onChange={handleSearch} placeholder="Search by name..." /></label>
      <select value={major} onChange={handleMajorChange} aria-label="Filter by major"><option value="All">All Majors</option><option value="SE">SE</option><option value="BA">BA</option><option value="MC">MC</option></select>
      <select value={sortOrder} onChange={handleSortChange} aria-label="Sort by GPA"><option value="default">Default (Original Order)</option><option value="low-high">GPA: Low to High</option><option value="high-low">GPA: High to Low</option></select>
    </section>
    {visibleStudents.length > 0 ? <section className="student-grid">{visibleStudents.map((student) => <StudentCard key={student.id} student={student} isFavorite={favorites.includes(student.id)} onToggleFavorite={onToggleFavorite} />)}</section> : <div className="empty-state"><h2>No students found</h2><p>Try changing your search keyword or filter.</p></div>}
    <div className="pagination-row"><Pagination currentPage={safePage} totalPages={totalPages} onPageChange={handlePageChange} /><span className="page-summary">Page {safePage} of {totalPages}</span></div>
  </main>;
}

import { useEffect, useState } from 'react';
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

  let filteredStudents = favoritesOnly
    ? students.filter((student) => favorites.includes(student.id))
    : [...students];

  filteredStudents = filteredStudents.filter((student) =>
    student.name.toLowerCase().includes(keyword.toLowerCase())
  );

  if (major !== 'All') filteredStudents = filteredStudents.filter((student) => student.major === major);

  if (sortOrder === 'low-high') filteredStudents = [...filteredStudents].sort((a, b) => a.gpa - b.gpa);
  if (sortOrder === 'high-low') filteredStudents = [...filteredStudents].sort((a, b) => b.gpa - a.gpa);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const currentStudents = filteredStudents.slice(startIndex, startIndex + PAGE_SIZE);

  function updateParams(nextKeyword, nextMajor, nextSort, nextPage) {
    const params = {};
    if (nextKeyword.trim()) params.name = nextKeyword.trim();
    if (nextMajor !== 'All') params.major = nextMajor;
    if (nextSort !== 'default') params.sort = nextSort;
    if (nextPage > 1) params.page = String(nextPage);
    setSearchParams(params);
  }

  function changeSearch(event) {
    const value = event.target.value;
    setKeyword(value);
    setCurrentPage(1);
    updateParams(value, major, sortOrder, 1);
  }

  function changeMajor(event) {
    const value = event.target.value;
    setMajor(value);
    setCurrentPage(1);
    updateParams(keyword, value, sortOrder, 1);
  }

  function changeSort(event) {
    const value = event.target.value;
    setSortOrder(value);
    setCurrentPage(1);
    updateParams(keyword, major, value, 1);
  }

  function changePage(page) {
    setCurrentPage(page);
    updateParams(keyword, major, sortOrder, page);
  }

  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <p className="text-primary fw-bold small mb-1">{favoritesOnly ? 'SAVED STUDENTS' : 'STUDENT DIRECTORY'}</p>
          <h1 className="fw-bold">{favoritesOnly ? 'Favorite Students' : 'Students'}</h1>
          <p className="text-secondary mb-0">Search, filter and sort student information.</p>
        </div>
        <span className="badge text-bg-secondary fs-6">Total: {filteredStudents.length} students</span>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6">
          <input className="form-control" type="text" value={keyword} onChange={changeSearch} placeholder="Search by name..." />
        </div>
        <div className="col-12 col-md-3">
          <select className="form-select" value={major} onChange={changeMajor}>
            <option value="All">All Majors</option>
            <option value="SE">SE</option>
            <option value="BA">BA</option>
            <option value="MC">MC</option>
          </select>
        </div>
        <div className="col-12 col-md-3">
          <select className="form-select" value={sortOrder} onChange={changeSort}>
            <option value="default">Default Order</option>
            <option value="low-high">GPA: Low to High</option>
            <option value="high-low">GPA: High to Low</option>
          </select>
        </div>
      </div>

      {currentStudents.length > 0 ? (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {currentStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isFavorite={favorites.includes(student.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="alert alert-warning">No students found. Try changing your search or filter.</div>
      )}

      <div className="d-flex flex-wrap justify-content-center align-items-center gap-3 mt-4">
        <Pagination currentPage={safePage} totalPages={totalPages} onPageChange={changePage} />
        <span className="text-secondary small">Page {safePage} of {totalPages}</span>
      </div>
    </main>
  );
}

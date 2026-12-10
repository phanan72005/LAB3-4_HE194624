import { Link } from 'react-router-dom';

export default function StudentCard({ student, isFavorite, onToggleFavorite }) {
  return <article className="student-card">
    <div className="avatar">{student.name.trim().charAt(0).toUpperCase()}</div>
    <div className="student-info">
      <h3>{student.name}</h3><p className="student-id">{student.id}</p>
      <div className="student-meta"><span className="major-tag">{student.major}</span><span className="gpa">GPA: {student.gpa.toFixed(2)}</span></div>
    </div>
    <div className="card-actions">
      <Link className="details-link" to={`/students/${student.id}`}>Details</Link>
      <button type="button" className={isFavorite ? 'favorite-button active' : 'favorite-button'} onClick={() => onToggleFavorite(student.id)}>{isFavorite ? '♥ Favorite' : '♡ Favorite'}</button>
    </div>
  </article>;
}

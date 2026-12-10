import { Link } from 'react-router-dom';

export default function StudentCard({ student, isFavorite, onToggleFavorite }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm student-card">
        <div className="card-body">
          <div className="d-flex align-items-start justify-content-between">
            <div>
              <h5 className="card-title mb-1">{student.name}</h5>
              <p className="text-secondary small mb-3">{student.id}</p>
            </div>
            <span className="badge text-bg-primary">{student.major}</span>
          </div>
          <p className="card-text mb-3">GPA: <strong>{student.gpa.toFixed(2)}</strong></p>
          <div className="d-flex gap-2">
            <Link className="btn btn-outline-primary btn-sm" to={`/students/${student.id}`}>Details</Link>
            <button
              type="button"
              className={isFavorite ? 'btn btn-danger btn-sm' : 'btn btn-outline-danger btn-sm'}
              onClick={() => onToggleFavorite(student.id)}
            >
              {isFavorite ? ' Favorite' : ' Favorite'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

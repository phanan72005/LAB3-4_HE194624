import { Link, useParams } from 'react-router-dom';

export default function StudentDetail({ students }) {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);

  if (!student) {
    return (
      <main className="container py-5">
        <div className="alert alert-warning">
          <h4>Student not found</h4>
          <p>No student has ID: {id}</p>
          <Link to="/students" className="btn btn-primary">Back to Students</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <Link to="/students" className="btn btn-outline-secondary btn-sm mb-3">← Back to Students</Link>
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <p className="text-primary fw-bold small">STUDENT INFORMATION</p>
          <h1 className="card-title">{student.name}</h1>
          <hr />
          <div className="row g-3">
            <div className="col-md-6"><span className="text-secondary">Student ID</span><p className="fw-bold">{student.id}</p></div>
            <div className="col-md-6"><span className="text-secondary">Full Name</span><p className="fw-bold">{student.name}</p></div>
            <div className="col-md-6"><span className="text-secondary">Major</span><p><span className="badge text-bg-primary">{student.major}</span></p></div>
            <div className="col-md-6"><span className="text-secondary">GPA</span><p className="fw-bold">{student.gpa.toFixed(2)}</p></div>
          </div>
        </div>
      </div>
    </main>
  );
}

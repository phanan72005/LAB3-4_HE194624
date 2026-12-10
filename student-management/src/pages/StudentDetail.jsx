import { Link, useParams } from 'react-router-dom';

export default function StudentDetail({ students }) {
  const { id } = useParams();
  const student = students.find((item) => item.id === id);
  if (!student) return <main className="container empty-state"><h2>Student not found</h2><p>No student has ID: {id}</p><Link to="/students" className="primary-link">Back to Students</Link></main>;
  return <main className="container detail-page">
    <Link to="/students" className="back-link">← Back to Students</Link>
    <section className="detail-card"><div className="detail-avatar">{student.name.charAt(0).toUpperCase()}</div><div><p className="eyebrow">STUDENT INFORMATION</p><h1>{student.name}</h1><div className="detail-list">
      <p><span>Student ID</span><strong>{student.id}</strong></p><p><span>Full Name</span><strong>{student.name}</strong></p><p><span>Major</span><strong>{student.major}</strong></p><p><span>GPA</span><strong>{student.gpa.toFixed(2)}</strong></p>
    </div></div></section>
  </main>;
}

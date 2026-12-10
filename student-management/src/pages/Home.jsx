import { Link } from 'react-router-dom';

export default function Home({ students }) {
  const totalStudents = students.length;
  const seCount = students.filter((student) => student.major === 'SE').length;
  const baCount = students.filter((student) => student.major === 'BA').length;
  const mcCount = students.filter((student) => student.major === 'MC').length;
  return <main className="container home-page">
    <section className="welcome-panel">
      <p className="eyebrow">WELCOME</p><h1>Student Management System</h1>
      <p>Manage and explore student information easily.</p>
      <div className="stats-grid">
        <div className="stat-card total"><span>Total Students</span><strong>{totalStudents}</strong></div>
        <div className="stat-card"><span>SE</span><strong>{seCount}</strong></div>
        <div className="stat-card"><span>BA</span><strong>{baCount}</strong></div>
        <div className="stat-card"><span>MC</span><strong>{mcCount}</strong></div>
      </div>
      <Link to="/students" className="primary-link">View Student List →</Link>
    </section>
  </main>;
}

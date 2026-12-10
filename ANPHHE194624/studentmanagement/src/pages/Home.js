import { Link } from 'react-router-dom';

export default function Home({ students }) {
  const totalStudents = students.length;
  const seCount = students.filter((student) => student.major === 'SE').length;
  const baCount = students.filter((student) => student.major === 'BA').length;
  const mcCount = students.filter((student) => student.major === 'MC').length;

  const stats = [
    { label: 'Total Students', value: totalStudents, color: 'primary' },
    { label: 'SE', value: seCount, color: 'success' },
    { label: 'BA', value: baCount, color: 'warning' },
    { label: 'MC', value: mcCount, color: 'info' }
  ];

  return (
    <main className="container py-5">
      <div className="p-4 p-md-5 mb-4 bg-white rounded-3 shadow-sm text-center">
        <p className="text-primary fw-bold small">WELCOME</p>
        <h1 className="display-6 fw-bold">Student Management System</h1>
        <p className="text-secondary">Manage and explore student information easily.</p>
        <div className="row row-cols-2 row-cols-md-4 g-3 my-4">
          {stats.map((item) => (
            <div className="col" key={item.label}>
              <div className={`card h-100 border-${item.color}`}>
                <div className="card-body">
                  <p className="text-secondary mb-1">{item.label}</p>
                  <h2 className="display-6 fw-bold mb-0">{item.value}</h2>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link to="/students" className="btn btn-primary">View Student List</Link>
      </div>
    </main>
  );
}

import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Navbar({ favoriteCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 px-md-5">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand fw-bold d-flex align-items-center gap-2"><img src={logo} alt="Student Management logo" style={{ width: 36, height: 36, objectFit: 'contain' }} />Student Management System</Link>
        <div className="navbar-nav ms-auto flex-row gap-2">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/students" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Students</NavLink>
          <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Favorites <span className="badge bg-light text-dark">{favoriteCount}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

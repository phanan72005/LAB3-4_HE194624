import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ favoriteCount }) {
  return <header className="navbar">
    <Link to="/" className="brand"><img src="/src/assets/logo.png" alt="" />Student Management System</Link>
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/students">Students</NavLink>
      <NavLink to="/favorites">♥ Favorites <span className="count-badge">{favoriteCount}</span></NavLink>
    </nav>
  </header>;
}

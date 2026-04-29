import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">HEROVERSE</div>
      <div className="navbar-links">
        <NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>All</NavLink>
        <NavLink to="/marvel" className={({isActive}) => isActive ? 'active' : ''}>Marvel</NavLink>
        <NavLink to="/dc" className={({isActive}) => isActive ? 'active' : ''}>DC</NavLink>
      </div>
    </nav>
  );
}

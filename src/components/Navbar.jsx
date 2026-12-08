import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="navbar">
      <h2>🎵 Kodigo Music</h2>
      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/biblioteca">Biblioteca / Agregar</Link>
      </div>
    </nav>
  );
}
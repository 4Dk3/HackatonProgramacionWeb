import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  function logout() {
    localStorage.removeItem('token');
    navigate('/login');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">Trabajos SIS</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="navMenu" className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/projects">Proyectos</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/projects/new">Nuevo proyecto</Link></li>
          </ul>
          <ul className="navbar-nav">
            {token ? (
              <li className="nav-item">
                <button className="btn btn-outline-light" onClick={logout}>Cerrar sesión</button>
              </li>
            ) : (
              <li className="nav-item"><Link className="btn btn-outline-light" to="/login">Iniciar sesión</Link></li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

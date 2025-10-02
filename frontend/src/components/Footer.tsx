import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-light text-center py-3 mt-4">
      <div className="container">
        <small>© {new Date().getFullYear()} - Trabajos de Ingeniería de Sistemas - Plantilla con Bootstrap, React y Node</small>
      </div>
    </footer>
  );
}

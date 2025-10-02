import React from 'react';

export default function CarouselSlider() {
  return (
    <div id="carouselExample" className="carousel slide mb-4">
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="https://picsum.photos/seed/1/1200/300" className="d-block w-100" alt="..."/>
          <div className="carousel-caption d-none d-md-block">
            <h5>Proyectos de Ingeniería de Sistemas</h5>
            <p>Gestión, diseño y desarrollo de soluciones de software.</p>
          </div>
        </div>
        <div className="carousel-item">
          <img src="https://picsum.photos/seed/2/1200/300" className="d-block w-100" alt="..."/>
          <div className="carousel-caption d-none d-md-block">
            <h5>Metodologías Ágiles</h5>
            <p>Scrum, Kanban y buenas prácticas en ingeniería de software.</p>
          </div>
        </div>
        <div className="carousel-item">
          <img src="https://picsum.photos/seed/3/1200/300" className="d-block w-100" alt="..."/>
          <div className="carousel-caption d-none d-md-block">
            <h5>Arquitectura y DevOps</h5>
            <p>Integración continua y despliegue automatizado.</p>
          </div>
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

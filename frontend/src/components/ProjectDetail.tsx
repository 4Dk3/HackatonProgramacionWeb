import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { Project } from '../types';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [error, setError] = useState('');

  useEffect(()=>{
    if (!id) return;
    api.getProject(Number(id)).then((p: Project)=> setProject(p)).catch(e=> setError(e.message));
  }, [id]);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!project) return <div>Cargando...</div>;

  return (
    <div className="card">
      <div className="card-body">
        <h4>{project.title}</h4>
        <p><strong>Categoría:</strong> {project.category}</p>
        <p><strong>Descripción:</strong> {project.description}</p>
        <p><strong>Fecha de entrega:</strong> {project.dueDate}</p>
        <p><strong>Creado:</strong> {new Date(project.createdAt).toLocaleString()}</p>
        <p><strong>Estado:</strong> {project.completed ? 'Completado' : 'Pendiente'}</p>
        <div>
          <Link to={`/projects/${project.id}/edit`} className="btn btn-primary me-2">Editar</Link>
          <Link to="/projects" className="btn btn-secondary">Volver</Link>
        </div>
      </div>
    </div>
  );
}

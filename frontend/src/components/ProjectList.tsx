import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Project } from '../types';

export default function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  async function load() {
    setError('');
    try {
      const res = await api.getProjects();
      setProjects(res);
    } catch (err: any) {
      setError(err.message || 'Error');
    }
  }

  useEffect(()=>{ load(); }, []);

  async function remove(id: number) {
    if (!confirm('¿Eliminar proyecto?')) return;
    try {
      await api.deleteProject(id);
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  }

  async function toggleComplete(p: Project) {
    try {
      const updated = await api.updateProject(p.id, { version: p.version, completed: !p.completed });
      setProjects(prev => prev.map(x => x.id === p.id ? updated : x));
    } catch (err: any) {
      alert('Error: ' + err.message);
    }
  }

  function exportJSON() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(projects, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = 'projects.json';
    a.click();
  }

  const categories = Array.from(new Set(projects.map(p=>p.category)));

  const filtered = projects
    .filter(p => !filter || p.title.toLowerCase().includes(filter.toLowerCase()))
    .filter(p => !categoryFilter || p.category === categoryFilter);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Proyectos</h3>
        <div>
          <Link to="/projects/new" className="btn btn-success me-2">+ Nuevo</Link>
          <button className="btn btn-outline-primary" onClick={exportJSON}>Exportar JSON</button>
        </div>
      </div>

      <div className="row mb-3">
        <div className="col-md-4">
          <input className="form-control" placeholder="Buscar por título..." value={filter} onChange={e=>setFilter(e.target.value)} />
        </div>
        <div className="col-md-3">
          <select className="form-select" value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)}>
            <option value="">Todas las categorías</option>
            {categories.map(c=> <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="col-md-5 text-end">
          <small className="text-muted">Funciones: Crear, Editar, Eliminar, Filtrar, Exportar JSON, Marcar completado.</small>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Título</th>
              <th>Categoría</th>
              <th>Vence</th>
              <th>Creado</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td><Link to={`/projects/${p.id}`}>{p.title}</Link></td>
                <td>{p.category}</td>
                <td>{p.dueDate}</td>
                <td>{new Date(p.createdAt).toLocaleString()}</td>
                <td>{p.completed ? 'Completado' : 'Pendiente'}</td>
                <td>
                  <button className="btn btn-sm btn-outline-secondary me-1" onClick={()=>toggleComplete(p)}>{p.completed ? 'Reabrir' : 'Completar'}</button>
                  <Link className="btn btn-sm btn-primary me-1" to={`/projects/${p.id}/edit`}>Editar</Link>
                  <button className="btn btn-sm btn-danger" onClick={()=>remove(p.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

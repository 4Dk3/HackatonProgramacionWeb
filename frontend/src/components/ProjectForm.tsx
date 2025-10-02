import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { Project } from '../types';

export default function ProjectForm({ editMode }: { editMode?: boolean }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [version, setVersion] = useState<number | undefined>(undefined);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const params = useParams();

  useEffect(()=>{
    if (editMode && params.id) {
      api.getProject(Number(params.id)).then((p: Project)=>{
        setTitle(p.title);
        setDescription(p.description);
        setCategory(p.category);
        setDueDate(p.dueDate.slice(0,10));
        setVersion(p.version);
      }).catch(e=> setError(e.message));
    }
  }, [editMode, params.id]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!title || !category || !dueDate) { setError('Completa los campos requeridos'); return; }
    try {
      if (editMode && params.id) {
        const payload: any = { title, description, category, dueDate };
        if (typeof version === 'number') payload.version = version;
        await api.updateProject(Number(params.id), payload);
        navigate('/projects');
      } else {
        await api.createProject({ title, description, category, dueDate });
        navigate('/projects');
      }
    } catch (err: any) {
      setError(err.message || 'Error');
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-8">
        <div className="card shadow-sm">
          <div className="card-body">
            <h4>{editMode ? 'Editar proyecto' : 'Crear nuevo proyecto'}</h4>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={submit}>
              <div className="mb-3">
                <label className="form-label">Título *</label>
                <input className="form-control" value={title} onChange={e=>setTitle(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Descripción</label>
                <textarea className="form-control" value={description} onChange={e=>setDescription(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Categoría *</label>
                <input className="form-control" value={category} onChange={e=>setCategory(e.target.value)} />
              </div>
              <div className="mb-3">
                <label className="form-label">Fecha de entrega *</label>
                <input type="date" className="form-control" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
              </div>
              <div className="d-flex justify-content-end">
                <button className="btn btn-secondary me-2" type="button" onClick={()=>navigate('/projects')}>Cancelar</button>
                <button className="btn btn-primary" type="submit">{editMode ? 'Guardar' : 'Crear'}</button>
              </div>
            </form>
            <hr />
            <small className="text-muted">Validación básica en frontend y control de concurrencia optimista con `version` en backend.</small>
          </div>
        </div>
      </div>
    </div>
  );
}

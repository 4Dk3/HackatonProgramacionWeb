import express, { Request, Response } from 'express';
import cors from 'cors';
import { Project } from './types';
import { errorHandler } from './errorHandler';

const app = express();
app.use(cors());
app.use(express.json());

const STATIC_USER = { username: 'admin', password: 'password123' };
const STATIC_TOKEN = 'STATIC_TOKEN_ABC_123';

let nextId = 1;
const projects: Project[] = [
  {
    id: nextId++,
    title: 'Proyecto de Sistemas - Gestión de Inventario',
    description: 'Sistema para controlar inventario de la empresa X.',
    category: 'Sistemas Embebidos',
    dueDate: new Date().toISOString().slice(0,10),
    createdAt: new Date().toISOString(),
    completed: false,
    version: 1
  }
];

// Simple auth middleware
function requireAuth(req: Request, res: Response, next: Function) {
  const token = (req.headers['x-api-key'] as string) || '';
  if (token !== STATIC_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Login route (static single user)
app.post('/api/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (username === STATIC_USER.username && password === STATIC_USER.password) {
    return res.json({ token: STATIC_TOKEN, user: { username } });
  }
  return res.status(401).json({ error: 'Credenciales inválidas' });
});

// Get all projects
app.get('/api/projects', requireAuth, (req: Request, res: Response) => {
  res.json(projects);
});

// Get single project
app.get('/api/projects/:id', requireAuth, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const p = projects.find(x => x.id === id);
  if (!p) return res.status(404).json({ error: 'No encontrado' });
  res.json(p);
});

// Create
app.post('/api/projects', requireAuth, (req: Request, res: Response) => {
  const { title, description, category, dueDate } = req.body;
  if (!title || !category || !dueDate) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }
  const project: Project = {
    id: nextId++,
    title,
    description: description || '',
    category,
    dueDate,
    createdAt: new Date().toISOString(),
    completed: false,
    version: 1
  };
  projects.push(project);
  res.status(201).json(project);
});

// Update with optimistic concurrency control (version)
app.put('/api/projects/:id', requireAuth, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { title, description, category, dueDate, completed, version } = req.body;
  const idx = projects.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });

  const existing = projects[idx];
  if (typeof version !== 'number' || version !== existing.version) {
    return res.status(409).json({ error: 'Version conflict. El recurso fue modificado por otro usuario.' });
  }

  // Apply update
  existing.title = title ?? existing.title;
  existing.description = description ?? existing.description;
  existing.category = category ?? existing.category;
  existing.dueDate = dueDate ?? existing.dueDate;
  existing.completed = typeof completed === 'boolean' ? completed : existing.completed;
  existing.version = existing.version + 1;
  res.json(existing);
});

// Delete
app.delete('/api/projects/:id', requireAuth, (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const idx = projects.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ error: 'No encontrado' });
  const deleted = projects.splice(idx,1)[0];
  res.json({ deleted });
});

// A simple health route
app.get('/', (req: Request, res: Response) => {
  res.send('Engineering Projects API - Express + TypeScript');
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

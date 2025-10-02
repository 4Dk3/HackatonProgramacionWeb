const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

function getToken() {
  return localStorage.getItem('token') || '';
}

async function request(path: string, opts: RequestInit = {}) {
  const headers = opts.headers ? new Headers(opts.headers as any) : new Headers();
  headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('x-api-key', token);
  opts.headers = headers;
  const res = await fetch(BASE + path, opts);
  if (!res.ok) {
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch(e){ json = { message: text }; }
    throw new Error(json.error || json.message || res.statusText);
  }
  return res.json();
}

export const api = {
  login: (username: string, password: string) => request('/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  getProjects: () => request('/projects'),
  getProject: (id: number) => request('/projects/' + id),
  createProject: (data: any) => request('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: number, data: any) => request('/projects/' + id, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id: number) => request('/projects/' + id, { method: 'DELETE' }),
};

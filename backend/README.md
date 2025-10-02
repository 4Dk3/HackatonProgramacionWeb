# Backend - Engineering Projects (Express + TypeScript)

## Requisitos
- Node.js (>=14)
- npm

## Instalación
```bash
cd backend
npm install
npm run dev   # para desarrollo (nodemon + ts-node)
# o npm start para ejecutar directamente con ts-node
```

La API corre por defecto en http://localhost:4000

Rutas principales:
- POST /api/login {username,password} -> {token}
- GET /api/projects
- POST /api/projects
- PUT /api/projects/:id
- DELETE /api/projects/:id

La API usa un usuario estático: `admin` / `password123`
Autenticación: enviar header `x-api-key: STATIC_TOKEN_ABC_123` (el token lo entrega /api/login)

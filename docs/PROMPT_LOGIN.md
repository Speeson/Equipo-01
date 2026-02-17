# Prompt Login (Token-Friendly)
## Hackatón FP RepoProjects (Angular + NodeJS + MySQL)

Copia y pega este prompt completo en tu herramienta de IA (Codeium / Copilot / Codex).

---

## PROMPT LOGIN (para Codeium/Copilot/Codex)

Estamos desarrollando la app **"Hackatón FP RepoProjects"**.

**Stack obligatorio:**
- Frontend: Angular + Angular Material + Reactive Forms
- Backend: Node.js + Express + TypeScript
- Base de datos: MySQL
- Restricción: sin ORM, usar `mysql2/promise` con queries parametrizadas

---

### OBJETIVO
Implementar autenticación completa con JWT.

---

## BASE DE DATOS

- Crear carpeta `/db` con:
  - `schema.sql`
  - `seed.sql`

### Tabla `usuarios` con campos:
- `id INT PK AI`
- `nombre VARCHAR(100)`
- `email VARCHAR(150) UNIQUE`
- `hash_password VARCHAR(255)`
- `rol ENUM('ALUMNO','DOCENTE','ADMIN')`
- `created_at DATETIME DEFAULT CURRENT_TIMESTAMP`

### Seed de usuarios
En `seed.sql` insertar 3 usuarios con password `"123456"` hasheada con bcrypt:

- `alumno@demo.com` (ALUMNO)
- `docente@demo.com` (DOCENTE)
- `admin@demo.com` (ADMIN)

---

## BACKEND (Express + TypeScript)

- Crear estructura `/backend/src`
- Usar `dotenv` y variable `JWT_SECRET`

### Endpoint login
Implementar:

**POST** `/api/auth/login`  
Body:
```json
{ "email": "...", "password": "..." }

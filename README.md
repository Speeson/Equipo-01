# Vertical C - Proyectos publicos

Aplicacion web en Node.js (>= 20.20.0) con:

- Endpoint publico `GET /api/proyectos/publicos`
- Filtros opcionales `texto`, `ciclo`, `curso`
- Pantalla de listado publico consumiendo la API

## Estructura

```text
Proyectos publicos/
  backend/
    package.json
    src/
      server.js
      data/proyectos.js
      routes/proyectosPublicos.js
  frontend/
    public/
      index.html
      styles.css
      app.js
  .gitignore
  README.md
```

## Instalacion y ejecucion

1. Entrar al backend:

```bash
cd backend
```

2. Instalar dependencias:

```bash
npm install
```

3. Levantar servidor en desarrollo:

```bash
npm run dev
```

4. Abrir en navegador:

```text
http://localhost:3000
```

## Endpoint

### Base

```http
GET /api/proyectos/publicos
```

### Filtros

```http
GET /api/proyectos/publicos?texto=app
GET /api/proyectos/publicos?ciclo=DAM
GET /api/proyectos/publicos?curso=2ASIR
GET /api/proyectos/publicos?texto=portal&ciclo=DAM&curso=1DAM
```

Solo devuelve proyectos con `estado = PUBLICADO`.

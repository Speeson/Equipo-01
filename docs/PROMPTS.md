# Guía rápida de prompts (Hackatón FP RepoProjects)

Este documento explica cómo redactar prompts efectivos para generar código con IA en el hackatón.  
El objetivo es conseguir resultados coherentes, reducir errores y minimizar consumo de tokens.

---

## 1) Principio base: un buen prompt es una especificación técnica

Un prompt no es “hazme un login”.

Un prompt correcto es como un mini-documento de análisis que define con claridad:

- Qué se quiere (objetivo)
- Qué tecnología se usa (stack exacto)
- Qué debe generar (archivos concretos)
- Qué endpoints, tablas y formatos JSON se esperan
- Qué restricciones de seguridad y validación existen
- Qué comportamiento ante errores se requiere

Si no lo especificas, la IA improvisa.  
Y la improvisación genera bugs.

---

## 2) Regla de oro: un prompt debe producir archivos, no texto

Un error típico es pedir:

> “Explícame cómo hacer un login”

Eso consume tokens y no genera nada útil.

En un hackatón hay que pedir:

- “Dame el código de estos archivos”
- “No expliques demasiado”
- “No inventes endpoints”
- “Devuelve el contenido completo del fichero”

El objetivo es generar directamente un resultado implementable.

---

## 3) Estructura recomendada de prompt (plantilla oficial)

Utiliza siempre esta plantilla.

### PLANTILLA TOKEN-FRIENDLY

#### (A) Contexto mínimo
- Proyecto: RepoProjects
- Stack: Angular + Node/Express + TypeScript + MySQL
- Sin Docker
- Windows

#### (B) Objetivo
- Qué funcionalidad exacta se va a implementar.

#### (C) Requisitos funcionales
- Flujo esperado, roles, validaciones.

#### (D) Contrato técnico
- Endpoints, JSON request/response, status codes.

#### (E) Requisitos de implementación
- Librerías permitidas, estructura de carpetas, scripts.

#### (F) Entregables
- Lista exacta de archivos que debe devolver.

#### (G) Restricciones token-friendly
- “No me expliques teoría”
- “No repitas código”
- “No generes archivos extra”

---

## 4) Qué debe tener un prompt bueno (checklist)

Un prompt bueno debe incluir:

### Obligatorio
- Stack exacto (Angular + Express TS + MySQL)
- Qué versión o estilo (Angular Material + Reactive Forms)
- Qué archivos quieres
- Endpoints con nombres exactos
- JSON de ejemplo request/response
- Tablas SQL mínimas
- Qué errores deben devolverse
- Reglas de seguridad mínimas (bcrypt + JWT + SQL parametrizado)

### Recomendable
- Nombres exactos de carpetas (`frontend`, `backend`, `db`)
- Scripts npm requeridos (`dev`, `build`, `start`)
- Reglas de validación (password mínimo, email válido)

---

## 5) Qué NO debe tener un prompt (para ahorrar tokens)

Un prompt malo consume tokens por:

### 1) Pedir explicaciones largas
Ejemplo incorrecto:

> “Explícame cómo funciona JWT, luego impleméntalo”

Correcto:

> “No expliques JWT, solo implementa el login con JWT”.

### 2) Pedir muchas opciones
Ejemplo incorrecto:

> “Dame 3 alternativas”

Eso genera texto innecesario.

### 3) No concretar archivos
Si no defines archivos, la IA responde con bloques mezclados y poco reutilizables.

### 4) Mezclar muchas features
No pedir login + CRUD + docker + deploy en un solo prompt.

Dividir por fases.

---

## 6) Técnica clave: “prompt por fases”

En vez de un prompt enorme, dividir en prompts pequeños.

Ejemplo:

- Prompt 1: base de datos + seed
- Prompt 2: backend auth
- Prompt 3: frontend login
- Prompt 4: interceptor + guard

Esto reduce tokens y mejora calidad.

---

## 7) Cómo reducir tokens en VS Code (recomendaciones reales)

### A) No pegar archivos enormes en el chat
No pegar:
- package-lock.json
- angular.json
- logs completos

Solo pegar:
- error concreto
- archivo afectado
- 20–40 líneas relevantes

---

### B) Preguntar con contexto mínimo
En vez de:

> “No funciona nada”

Decir:

> “POST /api/auth/login devuelve 500. Este es el error. Este es el código de la query.”

---

### C) Evitar “reescribe todo el proyecto”
Pedir correcciones puntuales:

- “corrige CORS”
- “corrige query parametrizada”
- “corrige middleware de roles”

---

### D) Activar autocompletado y usar chat solo para decisiones grandes
Autocompletado consume menos interacción que pedir bloques enteros en el chat.

---

### E) Trabajar con ficheros pequeños
Mejor:
- 4 archivos de 60 líneas

que:
- 1 archivo de 300 líneas

Esto mejora la legibilidad, reduce errores y reduce prompts de corrección.

---






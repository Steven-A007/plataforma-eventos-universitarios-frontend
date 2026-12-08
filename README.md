# Plataforma de Eventos Universitarios — Frontend

Aplicación web (React + Vite) del proyecto final de **Tecnologías Emergentes**. Consume la API REST del [backend](https://github.com/Steven-A007/plataforma-eventos-universitarios-backend).

| Rol | Qué puede hacer |
|---|---|
| **Estudiante** | Ver eventos, inscribirse si hay cupo, cancelar su inscripción y ver "Mis inscripciones" |
| **Organizador** | Crear, editar y eliminar sus eventos, ver los inscritos y marcar asistencia |

## Índice

1. [Tecnologías y requisitos](#1-tecnologías-y-requisitos)
2. [Instalación y ejecución](#2-instalación-y-ejecución)
3. [Variables de entorno](#3-variables-de-entorno)
4. [Usuarios de prueba](#4-usuarios-de-prueba)
5. [Levantar frontend y backend juntos](#5-levantar-frontend-y-backend-juntos)
6. [Rutas de la aplicación](#6-rutas-de-la-aplicación)
7. [Estructura del proyecto](#7-estructura-del-proyecto)
8. [Conexión con la API](#8-conexión-con-la-api)
9. [Reglas del equipo y repositorios](#9-reglas-del-equipo-y-repositorios)

---

## 1. Tecnologías y requisitos

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz |
| Vite | Servidor de desarrollo y build |
| React Router | Rutas y rutas protegidas por rol |
| ESLint | Revisión del código |

Necesitas:

- [Node.js](https://nodejs.org/) 20.19 o superior (incluye `npm`)
- Git
- El backend funcionando (requiere PostgreSQL o Docker) para tener datos reales

## 2. Instalación y ejecución

**Paso 1.** Clonar e instalar dependencias:

```bash
git clone https://github.com/Steven-A007/plataforma-eventos-universitarios-frontend.git
cd plataforma-eventos-universitarios-frontend
npm install
```

**Paso 2.** Crear el archivo `.env` a partir del ejemplo:

```bash
# Linux / macOS / Git Bash
cp .env.example .env

# Windows (CMD)
copy .env.example .env
```

**Paso 3.** Iniciar el servidor de desarrollo:

```bash
npm run dev
```

**Paso 4.** Abrir en el navegador la dirección que muestra la terminal (por defecto `http://localhost:5173`).

### Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con recarga automática |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión generada por `build` |
| `npm run lint` | Revisa el código con ESLint |

## 3. Variables de entorno

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `VITE_API_URL` | URL base de la API, **incluyendo `/api`** y sin `/` al final | `http://localhost:3000/api` |

Ejemplo de `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

- El `.env` es local y **nunca se sube al repositorio**; solo se sube `.env.example`.
- Vite lee las variables al arrancar: si cambias `.env`, detén `npm run dev` y vuelve a ejecutarlo.
- Si el backend usa otro puerto o está en un servidor, cambia aquí la URL (por ejemplo `https://mi-api.onrender.com/api`).

## 4. Usuarios de prueba

Los crea `database/seed.sql` del backend. La contraseña de ambos es `123456`.

| Rol | Nombre | Correo | Contraseña |
|---|---|---|---|
| Estudiante | Ana Mamani | `ana@correo.com` | `123456` |
| Organizador | Organizador Demo | `organizador@correo.com` | `123456` |

- El seed también carga 4 eventos. "Charla de Emprendimiento" tiene cupo 1 para probar el caso de evento lleno.
- Además se pueden crear estudiantes nuevos desde **Registrarse**.

## 5. Levantar frontend y backend juntos

Se necesitan los dos repositorios, cada uno en su carpeta y con su propia terminal.

| Repositorio | Enlace |
|---|---|
| Backend | https://github.com/Steven-A007/plataforma-eventos-universitarios-backend |
| Frontend | https://github.com/Steven-A007/plataforma-eventos-universitarios-frontend |

### 5.1 Backend (terminal 1)

Requisitos: Node.js 18 o superior y PostgreSQL (o Docker).

**Paso 1.** Clonar e instalar:

```bash
git clone https://github.com/Steven-A007/plataforma-eventos-universitarios-backend.git
cd plataforma-eventos-universitarios-backend
npm install
cp .env.example .env   # en Windows: copy .env.example .env
```

**Paso 2.** Crear la base de datos y cargar tablas y datos de prueba (primero `schema.sql`, después `seed.sql`):

```bash
createdb eventos
psql eventos -f database/schema.sql
psql eventos -f database/seed.sql
```

En Windows se usa `createdb -U postgres eventos` y `psql -U postgres -d eventos -f ...`. También se puede con Docker o pgAdmin: todas las variantes están en el [README del backend](https://github.com/Steven-A007/plataforma-eventos-universitarios-backend#readme).

> `schema.sql` borra y recrea las tablas. No lo ejecutes sobre una base con datos que quieras conservar.

**Paso 3.** Completar el `.env` del backend:

```env
PORT=3000
DATABASE_URL=postgresql://postgres:TU_CONTRASENA@localhost:5432/eventos
JWT_SECRET=una_clave_secreta
```

Si el equipo usa una base en la nube, la cadena de conexión se pide por mensaje privado: nunca se sube al repositorio.

**Paso 4.** Iniciar el servidor y comprobarlo:

```bash
npm run dev
```

Abrir `http://localhost:3000/api/health`: debe mostrar `{"ok":true}`.

### 5.2 Frontend (terminal 2)

Seguir la [sección 2](#2-instalación-y-ejecución) y verificar que `VITE_API_URL` apunte al backend (`http://localhost:3000/api` si usa el puerto 3000).

### 5.3 Probar la integración

1. Abrir `http://localhost:5173`.
2. Iniciar sesión con `ana@correo.com` / `123456`: deben aparecer los eventos reales de la base de datos.
3. Entrar a un evento e inscribirse; comprobar que aparece en **Mis inscripciones** y que el cupo baja.
4. Cerrar sesión e ingresar con `organizador@correo.com` / `123456` para ver el **Panel** del organizador.

### 5.4 Problemas frecuentes

| Síntoma | Causa probable |
|---|---|
| "No se pudo conectar con el servidor" | El backend no está encendido o `VITE_API_URL` apunta a otro puerto |
| "Correo o contraseña incorrectos" con los usuarios de prueba | No se ejecutó `database/seed.sql` en la base que usa el backend |
| Cambié `.env` y no pasa nada | Hay que reiniciar `npm run dev` |
| "Tu sesión venció" | El token dura 2 horas; hay que iniciar sesión de nuevo |

## 6. Rutas de la aplicación

| Ruta | Quién entra | Descripción |
|---|---|---|
| `/eventos` | Todos | Lista de eventos con cupos disponibles |
| `/eventos/:id` | Todos | Detalle de un evento e inscripción |
| `/login` | Todos | Iniciar sesión |
| `/registro` | Todos | Crear cuenta |
| `/mis-inscripciones` | Estudiante | Eventos en los que está inscrito |
| `/organizador` | Organizador | Panel con sus eventos |
| `/organizador/eventos/nuevo` | Organizador | Crear un evento |
| `/organizador/eventos/:id/editar` | Organizador | Editar un evento |
| `/organizador/eventos/:id/inscritos` | Organizador | Lista de inscritos y asistencia |
| `/acceso-denegado` | — | Se muestra al entrar a una ruta sin permiso |

Las rutas protegidas redirigen a `/login` si no hay sesión y a `/acceso-denegado` si el rol no corresponde.

## 7. Estructura del proyecto

```text
src/
├── api/          # Cliente HTTP: URL base, token JWT, timeout y manejo de errores
├── components/   # Componentes reutilizables (Navbar, EventCard, Button, ProtectedRoute...)
├── context/      # Estado de sesión (AuthContext / AuthProvider)
├── pages/        # Pantallas de la aplicación
├── services/     # Funciones que llaman a cada endpoint de la API
├── mocks/        # Datos de ejemplo usados durante el desarrollo
├── utils/        # Funciones auxiliares (formato de fecha, validaciones, cupos)
├── App.jsx       # Definición de rutas
└── main.jsx      # Punto de entrada
```

## 8. Conexión con la API

- Todas las peticiones pasan por `src/api/api.js`, que usa `VITE_API_URL` como URL base.
- Al iniciar sesión, el token JWT se guarda en `localStorage` y se envía en el header `Authorization: Bearer <token>`.
- Si la API responde `401` con un token enviado, se pide iniciar sesión de nuevo.
- Los errores se muestran tal como los envía el backend (campo `error`).

Contrato completo de endpoints: [`docs/acuerdos-api.md`](https://github.com/Steven-A007/plataforma-eventos-universitarios-backend/blob/main/docs/acuerdos-api.md) en el repo del backend.

## 9. Reglas del equipo y repositorios

- Ramas, commits y Pull Requests: ver [`REGLAS.md`](REGLAS.md).
- Repositorio del backend: [plataforma-eventos-universitarios-backend](https://github.com/Steven-A007/plataforma-eventos-universitarios-backend)

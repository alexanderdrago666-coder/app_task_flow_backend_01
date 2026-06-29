# TaskFlow API

API REST para la gestión de tareas construida con Express 5, TypeScript y PostgreSQL.

## Stack

- **Runtime:** Node.js con TypeScript
- **Framework:** Express 5
- **Base de datos:** PostgreSQL
- **Cliente BD:** `pg` (node-postgres) con Pool de conexiones
- **Dev server:** `ts-node-dev` con recarga automática

## Estado actual

Proyecto en fase inicial — Clase 1. Lo implementado hasta ahora:

### Infraestructura base
- Servidor Express con middlewares globales (`cors`, `json`, `urlencoded`)
- Configuración de TypeScript (`tsconfig.json`) con opciones estrictas
- Pool de conexiones a PostgreSQL reutilizable (`SRC/config/database.ts`)
- Verificación de conexión a BD al iniciar la app
- Variables de entorno vía `dotenv`
- Dependencias instaladas (`express`, `pg`, `cors`, `dotenv`, TypeScript, tipos)

### Endpoints
| Ruta | Método | Descripción |
|------|--------|-------------|
| `/` | GET | Información del proyecto |
| `/health` | GET | Health check con estado del servidor y conexión a BD |

## Cómo ejecutar

```bash
# Requisito: tener PostgreSQL corriendo y crear la base de datos
# (la conexión se define en .env)

npm install
npm run dev        # Inicia servidor con recarga automática en http://localhost:3000
```

## Variables de entorno

Crear un archivo `.env` en la raíz con:

```env
PORT=3000
DATABASE_URL=postgresql://usuario:password@localhost:5432/task_flow_backend
NODE_ENV=development
```

## Estructura del proyecto

```
taskflow-api/
├── SRC/                     # Código fuente
│   ├── index.ts             # Punto de entrada, middlewares, rutas
│   ├── config/
│   │   └── database.ts      # Pool de conexiones a PostgreSQL
│   └── routes/
│       └── health.ts        # Endpoint de health check
├── .env                     # Variables de entorno (no versionado)
├── .gitignore
├── package.json
└── tsconfig.json
```

> **Nota:** El directorio fuente usa mayúsculas (`SRC/`), no `src/`.

## Pendiente / Próximos pasos

- Crear rutas y controladores para el CRUD de tareas
- Definir el modelo de datos y migraciones
- Agregar validación de datos
- Configurar tests
- Completar `.env.example`
- Corregir dirección del directorio fuente si es necesario

# taskflow-api

Express 5 + TypeScript + PostgreSQL API.

## Source directory

The source directory is `SRC/` (uppercase), **not** `src/`.

## Commands

```bash
npm run dev      # ts-node-dev --respawn --transpile-only SRC/index.ts
npm run build    # tsc
npm start        # node dist/index.js
```

## Dev server

Hot-reloads on file changes via `ts-node-dev`. No test suite configured yet.

## Database

PostgreSQL connection via `pg.Pool` using `DATABASE_URL` env var. See `SRC/config/database.ts`.

## Env vars

| Var | Default | Required |
|-----|---------|----------|
| `PORT` | `3000` | no |
| `DATABASE_URL` | — | yes |
| `NODE_ENV` | `development` | no |

`.env.example` is empty — copy `.env` conventions from `SRC/config/database.ts`.

## Entrypoints

| File | Purpose |
|------|---------|
| `SRC/index.ts` | App bootstrap, middleware, routes, server start |
| `SRC/config/database.ts` | PostgreSQL pool creation and export |
| `SRC/routes/health.ts` | Health-check endpoint (`GET /health`) |

## Structure

```
SRC/
  index.ts
  config/
    database.ts
  routes/
    health.ts
```

## Memory Game Telegram WebApp Monorepo

This repository contains two applications:

- **backend/** – backend service built with Node.js, Fastify, and Prisma
- **frontend/** – frontend built with React, TypeScript, and Vite (Telegram WebApp)

Documentation is organized under the `docs/` directory:

- **docs/backend/** – backend architecture, data model, testing, and Telegram integration
- **docs/frontend/** – frontend architecture, Telegram WebApp integration, and screen overview

### Quick start

#### Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

For more details see `docs/backend/` and the short `backend/README.md`.

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

For more details see `docs/frontend/` and the short `frontend/README.md`.

### Structure

- `backend/` – server application (Fastify, Prisma, PostgreSQL)
- `frontend/` – client application (React + Vite) without nested `webapp` folder
- `docs/backend/` – documentation for backend domain, architecture, and API
- `docs/frontend/` – documentation for the frontend and the Telegram WebApp


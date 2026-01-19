## Memory Game Telegram WebApp монорепозиторий

В этом репозитории находятся два приложения:

- **backend/** – backend на Node.js + Fastify + Prisma
- **frontend/** – frontend на React + TypeScript + Vite (Telegram WebApp)

Документация организована в каталоге `docs/`:

- **docs/backend/** – архитектура backend, схема данных, тестирование и интеграция с Telegram
- **docs/frontend/** – архитектура фронтенда, интеграция с Telegram WebApp, обзор экранов

### Быстрый старт

#### Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

Подробнее см. `docs/backend/` и краткий `backend/README.md`.

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Подробнее см. `docs/frontend/` и краткий `frontend/README.md`.

### Структура

- `backend/` – серверное приложение (Fastify, Prisma, PostgreSQL)
- `frontend/` – клиентское приложение (React + Vite) без вложенной папки `webapp`
- `docs/backend/` – документация по домену, архитектуре и API backend
- `docs/frontend/` – документация по фронтенду и Telegram WebApp



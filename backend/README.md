# Memory Game Backend

Backend для Telegram WebApp Memory Game, построенный на Clean Architecture.

## Технологии

- Node.js + TypeScript
- Fastify
- Prisma ORM
- PostgreSQL
- grammY (Telegram validation)

## Установка

1. Установите зависимости:

```bash
npm install
```

2. Настройте переменные окружения:

```bash
cp .env.example .env
```

Заполните `.env` файл:

- `DATABASE_URL` - строка подключения к PostgreSQL
- `TELEGRAM_BOT_TOKEN` - токен Telegram бота

3. Настройте базу данных:

```bash
npx prisma generate
npx prisma migrate dev
```

## Запуск

Разработка:

```bash
npm run dev
```

Продакшн:

```bash
npm run build
npm start
```

## API Endpoints

### POST /auth/telegram

Аутентификация пользователя через Telegram WebApp.

**Request:**

```json
{
  "initData": "telegram_init_data_string"
}
```

**Response:**

```json
{
  "user": {
    "id": "user_id",
    "telegramId": "telegram_user_id"
  }
}
```

### POST /game/start

Начало игровой сессии.

**Request:**

```json
{
  "userId": "user_id",
  "difficulty": "easy"
}
```

**Response:**

```json
{
  "session": {
    "id": "session_id",
    "userId": "user_id",
    "difficulty": "easy",
    "startTime": "2024-01-01T00:00:00.000Z"
  }
}
```

### POST /game/finish

Завершение игровой сессии.

**Request:**

```json
{
  "sessionId": "session_id",
  "timeRemaining": 120,
  "movesCount": 25,
  "result": "victory"
}
```

**Response:**

```json
{
  "session": {
    "id": "session_id",
    "endTime": "2024-01-01T00:05:00.000Z",
    "result": "victory"
  },
  "result": {
    "id": "result_id",
    "timeRemaining": 120,
    "movesCount": 25
  }
}
```

## Структура проекта

```
src/
  /api            -> HTTP routes (Fastify)
  /application    -> use cases, services
  /domain         -> entities, business rules
  /infrastructure -> database, external services, Telegram validation
  /config         -> environment & app configuration
  server.ts
  app.ts
```

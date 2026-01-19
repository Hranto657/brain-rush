# Тестирование POST /auth/telegram

## Предварительные требования

1. Убедитесь, что сервер запущен:

   ```bash
   npm run dev
   ```

2. Убедитесь, что переменная окружения `TELEGRAM_BOT_TOKEN` установлена:

   ```bash
   export TELEGRAM_BOT_TOKEN="your_bot_token_here"
   # или в .env файле
   ```

3. Убедитесь, что база данных настроена и миграции применены:
   ```bash
   npm run prisma:migrate
   ```

## Способ 1: Использование скрипта генерации initData

### Шаг 1: Генерация валидного initData

Запустите скрипт генерации:

```bash
npm run test:generate-init-data
```

Скрипт запросит:

- Telegram Bot Token (или использует `TELEGRAM_BOT_TOKEN` из окружения)
- Telegram User ID
- First name
- Last name (опционально)
- Username (опционально)
- Language code (по умолчанию: en)

Скрипт выведет:

- Сгенерированный `initData`
- Готовую команду `curl`
- JSON payload для тестирования

### Шаг 2: Отправка запроса

Используйте выведенную команду `curl` или отправьте POST запрос:

```bash
curl -X POST http://localhost:3000/auth/telegram \
  -H "Content-Type: application/json" \
  -d '{"initData": "YOUR_GENERATED_INIT_DATA"}'
```

### Ожидаемый результат при успехе:

```json
{
  "user": {
    "id": 1,
    "telegramId": "123456789"
  }
}
```

### Ожидаемый результат при ошибке:

**401 Unauthorized** (невалидный initData):

```json
{
  "error": "Invalid Telegram authentication"
}
```

**400 Bad Request** (отсутствует initData):

```json
{
  "error": "initData is required"
}
```

## Способ 2: Ручная генерация initData

Если вы хотите создать initData вручную, используйте следующий алгоритм:

1. Подготовьте данные пользователя:

   ```json
   {
     "id": 123456789,
     "first_name": "Test",
     "last_name": "User",
     "username": "testuser",
     "language_code": "en"
   }
   ```

2. Создайте data-check-string:

   - Отсортируйте все поля кроме `hash` по алфавиту
   - Формат: `key=value`, разделенные `\n`
   - Пример: `auth_date=1234567890\nuser={"id":123456789,"first_name":"Test"}`

3. Вычислите secret_key:

   ```
   secret_key = HMAC-SHA256(bot_token, "WebAppData")
   ```

4. Вычислите hash:

   ```
   hash = HMAC-SHA256(data-check-string, secret_key)
   ```

5. Соберите initData:
   ```
   user=<user_json>&auth_date=<timestamp>&hash=<hash>
   ```

## Тестирование различных сценариев

### 1. Валидный initData

- Используйте скрипт генерации
- Ожидается: HTTP 200 с данными пользователя

### 2. Невалидная подпись

- Измените `hash` в initData на случайную строку
- Ожидается: HTTP 401

### 3. Устаревший auth_date

- Используйте `auth_date` старше 24 часов
- Ожидается: HTTP 401

### 4. Отсутствующий initData

- Отправьте запрос без поля `initData`
- Ожидается: HTTP 400

### 5. Отсутствующий user

- Создайте initData без поля `user`
- Ожидается: HTTP 401

### 6. Невалидный JSON в user

- Используйте некорректный JSON в поле `user`
- Ожидается: HTTP 401

## Проверка логирования

Сервер логирует следующие события:

- Предупреждение при отсутствии initData
- Предупреждение при неудачной аутентификации
- Информация об успешной аутентификации с ID пользователя

Логи выводятся в консоль при запуске сервера.

## Пример полного тестового сценария

```bash
# 1. Запустите сервер
npm run dev

# 2. В другом терминале сгенерируйте initData
npm run test:generate-init-data

# 3. Скопируйте выведенную команду curl и выполните её

# 4. Проверьте ответ сервера и логи
```

## Безопасность

Реализация включает следующие проверки безопасности:

1. ✅ Валидация подписи HMAC-SHA256 с использованием bot token
2. ✅ Проверка актуальности данных (auth_date не старше 24 часов)
3. ✅ Валидация структуры данных пользователя
4. ✅ Отклонение невалидных или подделанных данных
5. ✅ Минимальное логирование без утечки чувствительных данных

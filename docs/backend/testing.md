# Testing POST /auth/telegram

## Prerequisites

1. Make sure the server is running:

   ```bash
   npm run dev
   ```

2. Make sure the `TELEGRAM_BOT_TOKEN` environment variable is set:

   ```bash
   export TELEGRAM_BOT_TOKEN="your_bot_token_here"
   # or via .env file
   ```

3. Make sure the database is configured and migrations are applied:

   ```bash
   npm run prisma:migrate
   ```

## Method 1: Using the initData generation script

### Step 1: Generate valid initData

Run the generation script:

```bash
npm run test:generate-init-data
```

The script will ask for:

- Telegram Bot Token (or use `TELEGRAM_BOT_TOKEN` from the environment)
- Telegram User ID
- First name
- Last name (optional)
- Username (optional)
- Language code (default: en)

The script will output:

- Generated `initData`
- Ready-to-use `curl` command
- JSON payload for testing

### Step 2: Send the request

Use the generated `curl` command or send a POST request:

```bash
curl -X POST http://localhost:3000/auth/telegram \
  -H "Content-Type: application/json" \
  -d '{"initData": "YOUR_GENERATED_INIT_DATA"}'
```

### Expected result on success

```json
{
  "user": {
    "id": 1,
    "telegramId": "123456789"
  }
}
```

### Expected results on error

**401 Unauthorized** (invalid initData):

```json
{
  "error": "Invalid Telegram authentication"
}
```

**400 Bad Request** (missing initData):

```json
{
  "error": "initData is required"
}
```

## Method 2: Manual initData generation

If you want to create `initData` manually, use the following algorithm:

1. Prepare the user data:

   ```json
   {
     "id": 123456789,
     "first_name": "Test",
     "last_name": "User",
     "username": "testuser",
     "language_code": "en"
   }
   ```

2. Build the data-check-string:

   - Sort all fields except `hash` alphabetically
   - Use the `key=value` format, separated by `\n`
   - Example: `auth_date=1234567890\nuser={"id":123456789,"first_name":"Test"}`

3. Compute the `secret_key`:

   ```
   secret_key = HMAC-SHA256(bot_token, "WebAppData")
   ```

4. Compute the `hash`:

   ```
   hash = HMAC-SHA256(data-check-string, secret_key)
   ```

5. Assemble the final `initData`:

   ```
   user=<user_json>&auth_date=<timestamp>&hash=<hash>
   ```

## Testing different scenarios

### 1. Valid initData

- Use the generation script
- Expected: HTTP 200 with user data

### 2. Invalid signature

- Change `hash` in `initData` to a random string
- Expected: HTTP 401

### 3. Expired auth_date

- Use `auth_date` older than 24 hours
- Expected: HTTP 401

### 4. Missing initData

- Send a request without the `initData` field
- Expected: HTTP 400

### 5. Missing user

- Create `initData` without the `user` field
- Expected: HTTP 401

### 6. Invalid JSON in user

- Use invalid JSON in the `user` field
- Expected: HTTP 401

## Logging checks

The server logs the following events:

- Warning when `initData` is missing

- Warning when authentication fails
- Info about successful authentication with the user ID

Logs are written to the console when the server is running.

## Example end-to-end test flow

```bash
# 1. Start the server
npm run dev

# 2. In another terminal generate initData
npm run test:generate-init-data

# 3. Copy the generated curl command and execute it

# 4. Inspect the server response and logs
```

## Security

The implementation includes the following security checks:

1. ✅ HMAC-SHA256 signature validation using the bot token
2. ✅ Freshness check (`auth_date` not older than 24 hours)
3. ✅ Validation of the user data structure
4. ✅ Rejection of invalid or forged data
5. ✅ Minimal logging without leaking sensitive data

# Telegram WebApp Integration

## Environment

- App runs inside Telegram WebView
- window.Telegram.WebApp is always available

## Auth Flow

1. Read initData from Telegram WebApp
2. Send initData to POST /auth/telegram
3. Backend creates session (cookie-based)
4. Frontend relies on cookies automatically

## Rules

- Do NOT store tokens
- Do NOT parse initData manually
- Auth happens once on app load

## UX

- Call Telegram.WebApp.ready()
- Expand WebApp to full height

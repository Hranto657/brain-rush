# Telegram WebApp Flow

## Launch

- User opens the game via Telegram bot
- Telegram launches the WebApp with initData

## Authentication

- initData is sent to the backend
- Backend validates Telegram signature
- User is identified by Telegram ID

## Session Handling

- A game session is created on game start
- Session data is updated during gameplay
- Final results are saved on game completion

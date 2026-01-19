# Frontend Architecture

## Architecture Style

- Feature-oriented structure
- Clear separation of concerns

## Folder Structure

src/
app/ # App bootstrap & providers
pages/ # Screens
entities/ # Domain types
features/ # Game logic
services/ # API calls
shared/ # UI, hooks, config

## Principles

- No business logic in UI components
- API access only via services
- Telegram-specific logic only in hooks

# Product Requirements

## MVP Features

### Authentication

- User identification via Telegram ID
- No manual registration required

### Core Gameplay

- Classic memory game with pair matching
- Mobile-first interaction
- Smooth animations and sound effects

### Difficulty Levels

- Multiple difficulty levels affecting:
  - Number of cards
  - Time limits
  - Joker availability

### Timer Mechanics

- Timer starts when the game begins
- Timer pauses temporarily when a correct pair is matched

### Joker Cards

- Joker cards are part of the card deck

Rules:

- One joker + one normal card:
  - All cards are shuffled
- Two jokers opened together:
  - All cards are closed
  - All cards are shuffled

### Progress Persistence

- Store player progress and completed sessions
- Track performance per difficulty level

### Themed Card Sets

- Initial themes:
  - Dragons
  - Gods
- Card assets are loaded from Supabase Storage

## Post-MVP Features

- Global leaderboard
- Achievements system
- In-game shop
- Virtual currency earned through gameplay
- Multiplayer modes

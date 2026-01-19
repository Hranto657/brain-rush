# Game Logic

## Game Start

- User selects a difficulty level
- The game board is generated based on difficulty
- Timer starts immediately

## Card Interaction

- Player can open two cards at a time
- Cards remain open if a correct pair is matched
- Cards close if the pair is incorrect

## Timer Behavior

- Timer counts down continuously
- When a correct pair is matched:
  - Timer pauses for a short duration
- Game ends when:
  - All pairs are matched
  - Or time runs out

## Joker Behavior

- Joker cards are hidden within the deck

Rules:

- Joker + normal card:
  - Shuffle all cards while preserving matched pairs
- Joker + joker:
  - Close all open cards
  - Shuffle entire board

## Game End

- Victory: all pairs matched before time expires
- Defeat: time reaches zero
- Results are saved to the backend

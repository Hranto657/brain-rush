# Data Model

## User

- id
- telegramId
- createdAt

## GameSession

- id
- userId
- difficulty
- startTime
- endTime
- result

## GameResult

- id
- sessionId
- timeRemaining
- movesCount

## Theme

- id
- name
- assetPath

## Card

- id
- themeId
- imageUrl
- isJoker

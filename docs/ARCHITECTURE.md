# Architecture

## Overview

The project follows Clean Architecture principles with strict separation of concerns.

## Frontend Layers

- Presentation layer (React components)
- Application layer (game state, logic orchestration)
- Domain layer (game rules, entities)

## Backend Layers

- API layer (Fastify routes)
- Application layer (use cases)
- Domain layer (entities and business rules)
- Infrastructure layer (database, external services)

## Communication

- Frontend communicates with backend via REST API
- Telegram WebApp authentication data is validated server-side

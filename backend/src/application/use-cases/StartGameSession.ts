import { GameSession } from "../../domain/entities/GameSession";
import { GameDifficulty } from "../../domain/entities/GameDifficulty";
import { GameSessionRepository } from "../../infrastructure/repositories/GameSessionRepository";

export interface StartGameSessionRequest {
  userId: string;
  difficulty: string;
}

export interface StartGameSessionResponse {
  sessionId: string;
  startTime: Date;
}

export class StartGameSession {
  constructor(private readonly gameSessionRepository: GameSessionRepository) {}

  private validateDifficulty(difficulty: string): GameDifficulty {
    if (!Object.values(GameDifficulty).includes(difficulty as GameDifficulty)) {
      throw new Error(
        `Invalid difficulty: ${difficulty}. Must be one of: ${Object.values(
          GameDifficulty
        ).join(", ")}`
      );
    }
    return difficulty as GameDifficulty;
  }

  async execute(
    request: StartGameSessionRequest
  ): Promise<StartGameSessionResponse> {
    const validatedDifficulty = this.validateDifficulty(request.difficulty);

    const session = GameSession.create(request.userId, validatedDifficulty);

    const createdSession = await this.gameSessionRepository.create(session);

    return {
      sessionId: createdSession.id,
      startTime: createdSession.startTime,
    };
  }
}

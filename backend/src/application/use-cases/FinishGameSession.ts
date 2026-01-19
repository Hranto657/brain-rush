import { GameSessionResult } from "../../domain/entities/GameSessionResult";
import { GameResult } from "../../domain/entities/GameResult";
import { GameSessionRepository, GameResultRepository } from "../../infrastructure/repositories/GameSessionRepository";

export interface FinishGameSessionRequest {
  sessionId: string;
  timeRemaining: number;
  movesCount: number;
  result: GameSessionResult;
}

export interface FinishGameSessionResponse {
  session: {
    id: string;
    result: GameSessionResult;
    endTime: Date;
  };
  result: {
    movesCount: number;
    timeRemaining: number;
  };
}

export class FinishGameSession {
  constructor(
    private readonly gameSessionRepository: GameSessionRepository,
    private readonly gameResultRepository: GameResultRepository
  ) {}

  private validateResult(result: string): GameSessionResult {
    if (!Object.values(GameSessionResult).includes(result as GameSessionResult)) {
      throw new Error(`Invalid result: ${result}. Must be one of: ${Object.values(GameSessionResult).join(", ")}`);
    }
    return result as GameSessionResult;
  }

  async execute(request: FinishGameSessionRequest): Promise<FinishGameSessionResponse> {
    const session = await this.gameSessionRepository.findById(request.sessionId);

    if (!session) {
      throw new Error("Game session not found");
    }

    if (session.isFinished()) {
      throw new Error("Session cannot be finished twice");
    }

    const validatedResult = this.validateResult(request.result);
    const endTime = new Date();

    const finishedSession = session.finish(endTime, validatedResult);
    const updatedSession = await this.gameSessionRepository.update(finishedSession);

    const gameResult = GameResult.create(
      request.sessionId,
      request.timeRemaining,
      request.movesCount
    );

    const createdResult = await this.gameResultRepository.create(gameResult);

    return {
      session: {
        id: updatedSession.id,
        result: updatedSession.result!,
        endTime: updatedSession.endTime!,
      },
      result: {
        movesCount: createdResult.movesCount,
        timeRemaining: createdResult.timeRemaining,
      },
    };
  }
}


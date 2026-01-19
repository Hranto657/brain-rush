import { prisma } from "../database/prisma";
import { GameSession } from "../../domain/entities/GameSession";
import { GameDifficulty } from "../../domain/entities/GameDifficulty";
import { GameSessionResult } from "../../domain/entities/GameSessionResult";
import { GameResult } from "../../domain/entities/GameResult";

export class GameSessionRepository {
  async create(session: GameSession): Promise<GameSession> {
    const created = await prisma.gameSession.create({
      data: {
        userId: session.userId,
        difficulty: session.difficulty,
        startTime: session.startTime,
        endTime: session.endTime,
        result: session.result,
      },
    });

    return new GameSession(
      created.id,
      created.userId,
      created.difficulty as GameDifficulty,
      created.startTime,
      created.endTime,
      created.result as GameSessionResult | null
    );
  }

  async findById(id: string): Promise<GameSession | null> {
    const session = await prisma.gameSession.findUnique({
      where: { id },
    });

    if (!session) {
      return null;
    }

    return new GameSession(
      session.id,
      session.userId,
      session.difficulty as GameDifficulty,
      session.startTime,
      session.endTime,
      session.result as GameSessionResult | null
    );
  }

  async update(session: GameSession): Promise<GameSession> {
    const updated = await prisma.gameSession.update({
      where: { id: session.id },
      data: {
        endTime: session.endTime,
        result: session.result,
      },
    });

    return new GameSession(
      updated.id,
      updated.userId,
      updated.difficulty as GameDifficulty,
      updated.startTime,
      updated.endTime,
      updated.result as GameSessionResult | null
    );
  }
}

export class GameResultRepository {
  async create(result: GameResult): Promise<GameResult> {
    const created = await prisma.gameResult.create({
      data: {
        sessionId: result.sessionId,
        timeRemaining: result.timeRemaining,
        movesCount: result.movesCount,
      },
    });

    return new GameResult(
      created.id,
      created.sessionId,
      created.timeRemaining,
      created.movesCount
    );
  }
}


import { FastifyInstance } from "fastify";
import { StartGameSession } from "../../application/use-cases/StartGameSession";
import { FinishGameSession } from "../../application/use-cases/FinishGameSession";
import { GameSessionRepository, GameResultRepository } from "../../infrastructure/repositories/GameSessionRepository";
import { createTelegramAuthMiddleware } from "../middleware/telegramAuth";
import { GameDifficulty } from "../../domain/entities/GameDifficulty";
import { GameSessionResult } from "../../domain/entities/GameSessionResult";

export async function gameRoutes(fastify: FastifyInstance) {
  const gameSessionRepository = new GameSessionRepository();
  const gameResultRepository = new GameResultRepository();
  
  const startGameSession = new StartGameSession(gameSessionRepository);
  const finishGameSession = new FinishGameSession(
    gameSessionRepository,
    gameResultRepository
  );

  const telegramAuth = createTelegramAuthMiddleware();

  fastify.post<{
    Body: {
      difficulty: string;
    };
  }>("/game/start", {
    preHandler: telegramAuth,
  }, async (request, reply) => {
    if (!request.user?.id) {
      return reply.code(401).send({ error: "Unauthorized" });
    }

    const { difficulty } = request.body;

    if (!difficulty) {
      return reply.code(400).send({ 
        error: "difficulty is required" 
      });
    }

    if (typeof difficulty !== "string") {
      return reply.code(400).send({ 
        error: "difficulty must be a string" 
      });
    }

    try {
      const response = await startGameSession.execute({ 
        userId: request.user.id, 
        difficulty: difficulty as GameDifficulty 
      });

      return reply.send({
        session: {
          id: response.sessionId,
          difficulty: difficulty,
          startTime: response.startTime.toISOString(),
        },
      });
    } catch (error) {
      if (error instanceof Error && error.message.includes("Invalid difficulty")) {
        return reply.code(400).send({ error: error.message });
      }
      request.log.error(error, "Failed to start game session");
      return reply.code(500).send({ error: "Failed to start game session" });
    }
  });

  fastify.post<{
    Body: {
      sessionId: string;
      timeRemaining: number;
      movesCount: number;
      result: string;
    };
  }>("/game/finish", {
    preHandler: telegramAuth,
  }, async (request, reply) => {
    if (!request.user?.id) {
      return reply.code(401).send({ error: "Unauthorized" });
    }

    const { sessionId, timeRemaining, movesCount, result } = request.body;

    if (!sessionId) {
      return reply.code(400).send({ 
        error: "sessionId is required" 
      });
    }

    if (typeof sessionId !== "string") {
      return reply.code(400).send({ 
        error: "sessionId must be a string" 
      });
    }

    if (timeRemaining === undefined || timeRemaining === null) {
      return reply.code(400).send({ 
        error: "timeRemaining is required" 
      });
    }

    if (typeof timeRemaining !== "number" || timeRemaining < 0) {
      return reply.code(400).send({ 
        error: "timeRemaining must be a non-negative number" 
      });
    }

    if (movesCount === undefined || movesCount === null) {
      return reply.code(400).send({ 
        error: "movesCount is required" 
      });
    }

    if (typeof movesCount !== "number" || movesCount < 0) {
      return reply.code(400).send({ 
        error: "movesCount must be a non-negative number" 
      });
    }

    if (!result) {
      return reply.code(400).send({ 
        error: "result is required" 
      });
    }

    if (typeof result !== "string") {
      return reply.code(400).send({ 
        error: "result must be a string" 
      });
    }

    try {
      const response = await finishGameSession.execute({
        sessionId,
        timeRemaining,
        movesCount,
        result: result as GameSessionResult,
      });

      return reply.send({
        session: {
          id: response.session.id,
          result: response.session.result,
          endTime: response.session.endTime.toISOString(),
        },
        result: {
          movesCount: response.result.movesCount,
          timeRemaining: response.result.timeRemaining,
        },
      });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Game session not found") {
          return reply.code(404).send({ error: error.message });
        }
        if (error.message === "Session cannot be finished twice") {
          return reply.code(409).send({ error: error.message });
        }
        if (error.message.includes("Invalid result")) {
          return reply.code(400).send({ error: error.message });
        }
      }
      request.log.error(error, "Failed to finish game session");
      return reply.code(500).send({ error: "Failed to finish game session" });
    }
  });
}


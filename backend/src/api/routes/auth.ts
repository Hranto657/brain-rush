import { FastifyInstance } from "fastify";
import { AuthenticateTelegramUser } from "../../application/use-cases/AuthenticateTelegramUser";
import { TelegramValidator } from "../../infrastructure/telegram/validator";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";
import { config } from "../../config/env";
import { createTelegramAuthMiddleware } from "../middleware/telegramAuth";

declare module "@fastify/secure-session" {
  interface SessionData {
    userId: string;
  }
}

export async function authRoutes(fastify: FastifyInstance) {
  const telegramValidator = new TelegramValidator(config.telegram.botToken);
  const userRepository = new UserRepository();
  const authenticateTelegramUser = new AuthenticateTelegramUser(
    telegramValidator,
    userRepository
  );
  const telegramAuth = createTelegramAuthMiddleware();

  fastify.post<{
    Body: {
      initData: string;
    };
  }>("/auth/telegram", async (request, reply) => {
    const { initData } = request.body;

    if (!initData) {
      request.log.warn("POST /auth/telegram: initData is missing");
      return reply.code(400).send({ error: "initData is required" });
    }

    const user = await authenticateTelegramUser.execute(initData);

    if (!user) {
      request.log.warn("POST /auth/telegram: authentication failed");
      return reply.code(401).send({ error: "Invalid Telegram authentication" });
    }

    request.log.info(
      `POST /auth/telegram: authenticated user ${user.id} (telegramId: ${user.telegramId})`
    );

    request.session.set("userId", user.id);

    return reply.send({
      user: {
        id: user.id,
        telegramId: user.telegramId,
      },
    });
  });

  fastify.get(
    "/auth/me",
    { preHandler: telegramAuth },
    async (request, reply) => {
      if (!request.user?.id) {
        return reply.code(401).send({ error: "Unauthorized" });
      }

      const user = await userRepository.findById(request.user.id);

      if (!user) {
        request.session.delete();
        return reply.code(401).send({ error: "Unauthorized" });
      }

      return reply.send({
        user: {
          id: user.id,
          telegramId: user.telegramId,
        },
      });
    }
  );

  fastify.post("/auth/logout", async (request, reply) => {
    request.session.delete();
    reply.clearCookie("session", { path: "/" });
    return reply.code(204).send();
  });

  /**
   * curl -i -c cookies.txt -X POST http://localhost:3000/auth/telegram \
   *   -H "Content-Type: application/json" \
   *   -d "{\"initData\":\"<telegram_init_data>\"}"
   *
   * curl -i -b cookies.txt http://localhost:3000/auth/me
   * curl -i -b cookies.txt -X POST http://localhost:3000/auth/logout
   */
}

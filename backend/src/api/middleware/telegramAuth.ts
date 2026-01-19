import { FastifyRequest, FastifyReply } from "fastify";
import { TelegramValidator } from "../../infrastructure/telegram/validator";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";
import { config } from "../../config/env";

declare module "@fastify/secure-session" {
  interface SessionData {
    userId: string;
  }
}

declare module "fastify" {
  interface FastifyRequest {
    user?: {
      id: string;
    };
  }
}

export function createTelegramAuthMiddleware() {
  const telegramValidator = new TelegramValidator(config.telegram.botToken);
  const userRepository = new UserRepository();

  return async function telegramAuth(
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<void> {
    const userId = request.session.get("userId");

    if (userId && typeof userId === "string") {
      const user = await userRepository.findById(userId);

      if (user) {
        request.user = {
          id: user.id,
        };
        return;
      }
    }

    const body = request.body as { initData?: string } | undefined;
    const headers = request.headers as { "x-telegram-init-data"?: string };

    const initData = body?.initData || headers["x-telegram-init-data"];

    if (!initData) {
      return reply
        .code(401)
        .send({ error: "Telegram authentication required" });
    }

    const telegramUser = telegramValidator.validateInitData(initData);

    if (!telegramUser) {
      return reply.code(401).send({ error: "Invalid Telegram authentication" });
    }

    const user = await userRepository.findOrCreate(telegramUser.id.toString());

    request.session.set("userId", user.id);

    request.user = {
      id: user.id,
    };
  };
}

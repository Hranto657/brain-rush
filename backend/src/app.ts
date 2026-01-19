import Fastify from "fastify";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import secureSession from "@fastify/secure-session";
import { authRoutes } from "./api/routes/auth";
import { gameRoutes } from "./api/routes/game";
import { config } from "./config/env";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  await app.register(cors, {
    origin: true,
    credentials: true,
  });

  await app.register(cookie);

  const sessionKey = Buffer.from(
    config.session.secret.padEnd(32, "0").slice(0, 32),
    "utf-8"
  );

  await app.register(secureSession, {
    key: sessionKey,
    cookie: {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    },
  });

  await app.register(authRoutes);
  await app.register(gameRoutes);

  return app;
}

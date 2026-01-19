/// <reference types="node" />

export const config = {
  database: {
    url: process.env.DATABASE_URL || "",
  },
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN || "",
  },
  server: {
    port: parseInt(process.env.PORT || "3000", 10),
    host: process.env.HOST || "0.0.0.0",
  },
  session: {
    secret:
      process.env.SESSION_SECRET ||
      "change-me-to-a-random-secret-key-min-32-chars",
  },
};

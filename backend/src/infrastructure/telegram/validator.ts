import { validateWebAppData } from "@grammyjs/validator";

export interface TelegramInitData {
  query_id?: string;
  user?: string;
  auth_date: string;
  hash: string;
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export class TelegramValidator {
  private readonly MAX_AUTH_AGE_SECONDS = 24 * 60 * 60; // 24 hours

  constructor(private readonly botToken: string) {
    if (!botToken) {
      throw new Error("TELEGRAM_BOT_TOKEN is required");
    }
  }

  validateInitData(initData: string): TelegramUser | null {
    if (!initData || typeof initData !== "string") {
      return null;
    }

    try {
      const params = new URLSearchParams(initData);

      const isValid = validateWebAppData(this.botToken, params);
      if (!isValid) {
        return null;
      }

      const authDateStr = params.get("auth_date");
      if (!authDateStr) {
        return null;
      }

      const authDate = parseInt(authDateStr, 10);
      if (isNaN(authDate)) {
        return null;
      }

      const currentTime = Math.floor(Date.now() / 1000);
      const age = currentTime - authDate;

      if (age < 0 || age > this.MAX_AUTH_AGE_SECONDS) {
        return null;
      }

      const userParam = params.get("user");
      if (!userParam) {
        return null;
      }

      const user: TelegramUser = JSON.parse(userParam);

      if (!user || typeof user.id !== "number" || !user.first_name) {
        return null;
      }

      return user;
    } catch (error) {
      return null;
    }
  }
}

#!/usr/bin/env node
/// <reference types="node" />

import * as crypto from "crypto";
import * as readline from "readline";

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

function generateInitData(botToken: string, user: TelegramUser): string {
  const secretKey = crypto
    .createHmac("sha256", "WebAppData")
    .update(botToken)
    .digest();

  const authDate = Math.floor(Date.now() / 1000);
  const userJson = JSON.stringify(user);

  const dataCheckString = [`auth_date=${authDate}`, `user=${userJson}`].join(
    "\n"
  );

  const hash = crypto
    .createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest("hex");

  const params = new URLSearchParams({
    user: userJson,
    auth_date: authDate.toString(),
    hash: hash,
  });

  return params.toString();
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const question = (query: string): Promise<string> => {
    return new Promise((resolve) => rl.question(query, resolve));
  };

  try {
    console.log("=== Telegram WebApp initData Generator ===\n");

    const botToken =
      process.env.TELEGRAM_BOT_TOKEN ||
      (await question("Enter your Telegram Bot Token: "));
    if (!botToken) {
      console.error("Error: Bot token is required");
      process.exit(1);
    }

    const userIdStr = await question(
      "Enter Telegram User ID (e.g., 123456789): "
    );
    const userId = parseInt(userIdStr, 10);
    if (isNaN(userId)) {
      console.error("Error: Invalid user ID");
      process.exit(1);
    }

    const firstName =
      (await question("Enter first name (e.g., John): ")) || "Test";
    const lastName =
      (await question("Enter last name (optional, press Enter to skip): ")) ||
      undefined;
    const username =
      (await question("Enter username (optional, press Enter to skip): ")) ||
      undefined;
    const languageCode =
      (await question("Enter language code (optional, default: en): ")) || "en";

    const user: TelegramUser = {
      id: userId,
      first_name: firstName,
      ...(lastName && { last_name: lastName }),
      ...(username && { username: username }),
      language_code: languageCode,
    };

    const initData = generateInitData(botToken, user);

    console.log("\n=== Generated initData ===\n");
    console.log(initData);
    console.log("\n=== cURL command ===\n");
    console.log(
      `curl -X POST http://localhost:3000/auth/telegram \\\n` +
        `  -H "Content-Type: application/json" \\\n` +
        `  -d '{"initData": "${initData}"}'`
    );
    console.log("\n=== JSON payload ===\n");
    console.log(JSON.stringify({ initData }, null, 2));
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  } finally {
    rl.close();
  }
}

main();

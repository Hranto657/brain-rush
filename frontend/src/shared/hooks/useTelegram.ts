import { useEffect, useState } from "react";

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe?: unknown;
  ready: () => void;
  expand?: () => void;
  close?: () => void;
  platform?: string;
  colorScheme?: "light" | "dark";
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

interface UseTelegramResult {
  webApp: TelegramWebApp | null;
  initData: string | null;
  isReady: boolean;
}

export const useTelegram = (): UseTelegramResult => {
  const [webApp, setWebApp] = useState<TelegramWebApp | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const tg = window.Telegram?.WebApp;
    if (!tg) {
      console.warn("Telegram WebApp SDK not found in window.Telegram");
      return;
    }

    tg.ready();

    if (typeof tg.expand === "function") {
      tg.expand();
    }

    Promise.resolve().then(() => {
      setWebApp(tg);
      setIsReady(true);
    });
  }, []);

  return {
    webApp,
    initData: webApp?.initData ?? null,
    isReady,
  };
};

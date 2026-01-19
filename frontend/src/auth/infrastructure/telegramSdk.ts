interface TelegramWebApp {
  initData: string;
}

interface TelegramWindow {
  Telegram?: {
    WebApp?: TelegramWebApp;
  };
}

const getWindow = (): TelegramWindow | undefined => {
  if (typeof window === "undefined") {
    return undefined;
  }
  return window as TelegramWindow;
};

export const telegramSdk = {
  getInitData(): string | null {
    const tg = getWindow()?.Telegram?.WebApp;
    const initData = tg?.initData;

    if (initData && initData.trim().length > 0) {
      return initData;
    }

    const devInitData = import.meta.env.VITE_DEV_INIT_DATA as
      | string
      | undefined;

    return devInitData && devInitData.trim().length > 0
      ? devInitData
      : null;
  },
};


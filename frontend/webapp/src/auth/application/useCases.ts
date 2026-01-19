import type { AuthUser } from "../domain/user";
import type { AuthApi } from "../infrastructure/authApi";
import { telegramSdk } from "../infrastructure/telegramSdk";
import { HttpError } from "../infrastructure/authApi";

export interface BootstrapResult {
  user: AuthUser | null;
  status: "authenticated" | "unauthenticated";
}

const isUnauthorized = (error: unknown): boolean => {
  return error instanceof HttpError && error.status === 401;
};

export const refreshMe = (authApi: AuthApi, signal?: AbortSignal) => {
  return authApi.getMe(signal);
};

export const logoutUser = (authApi: AuthApi, signal?: AbortSignal) => {
  return authApi.logout(signal);
};

export const loginWithTelegram = async (
  authApi: AuthApi,
  initData?: string,
  signal?: AbortSignal
): Promise<AuthUser> => {
  const data = initData ?? telegramSdk.getInitData();

  if (!data) {
    throw new Error("initData is required to login");
  }

  return authApi.login(data, signal);
};

export const bootstrapAuth = async (
  authApi: AuthApi,
  signal?: AbortSignal
): Promise<BootstrapResult> => {
  try {
    const user = await authApi.getMe(signal);
    return { user, status: "authenticated" };
  } catch (error) {
    if (!isUnauthorized(error)) {
      throw error;
    }

    const initData = telegramSdk.getInitData();
    if (!initData) {
      return { user: null, status: "unauthenticated" };
    }

    try {
      const user = await authApi.login(initData, signal);
      return { user, status: "authenticated" };
    } catch (loginError) {
      if (isUnauthorized(loginError)) {
        return { user: null, status: "unauthenticated" };
      }
      throw loginError;
    }
  }
};


import { apiFetch } from "../../services/apiClient";
import type { AuthUser } from "../domain/user";

type AuthResponse = { user: AuthUser };

export class HttpError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export interface AuthApi {
  getMe: (signal?: AbortSignal) => Promise<AuthUser>;
  login: (initData: string, signal?: AbortSignal) => Promise<AuthUser>;
  logout: (signal?: AbortSignal) => Promise<void>;
}

const parseAuthResponse = async (response: Response): Promise<AuthUser> => {
  if (!response.ok) {
    throw new HttpError("Auth request failed", response.status);
  }

  const data = (await response.json()) as AuthResponse;
  return data.user;
};

export const createAuthApi = (): AuthApi => ({
  getMe: async (signal) => {
    const response = await apiFetch("/auth/me", {
      method: "GET",
      signal,
    });
    return parseAuthResponse(response);
  },
  login: async (initData, signal) => {
    const response = await apiFetch("/auth/telegram", {
      method: "POST",
      body: JSON.stringify({ initData }),
      signal,
    });
    return parseAuthResponse(response);
  },
  logout: async (signal) => {
    const response = await apiFetch("/auth/logout", {
      method: "POST",
      signal,
    });

    if (!response.ok) {
      throw new HttpError("Logout failed", response.status);
    }
  },
});


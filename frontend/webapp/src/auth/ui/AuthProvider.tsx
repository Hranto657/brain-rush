import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { AuthStatus, AuthUser } from "../domain/user";
import { createAuthApi } from "../infrastructure/authApi";
import {
  bootstrapAuth,
  loginWithTelegram,
  logoutUser,
  refreshMe,
} from "../application/useCases";
import { AuthContext, type AuthContextValue } from "./AuthContext";

const authApi = createAuthApi();

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("idle");
  const requestIdRef = useRef(0);

  const applyState = useCallback((id: number, updater: () => void) => {
    if (requestIdRef.current === id) {
      updater();
    }
  }, []);

  const bootstrap = useCallback(() => {
    const controller = new AbortController();
    const id = ++requestIdRef.current;
    setStatus("loading");

    void bootstrapAuth(authApi, controller.signal)
      .then((result) => {
        applyState(id, () => {
          setUser(result.user);
          setStatus(result.status);
        });
      })
      .catch((error) => {
        applyState(id, () => {
          console.error("[Auth] bootstrap error", error);
          setUser(null);
          setStatus("error");
        });
      });

    return () => controller.abort();
  }, [applyState]);

  const login = useCallback(
    async (initData?: string) => {
      const controller = new AbortController();
      const id = ++requestIdRef.current;
      setStatus("loading");

      try {
        const loggedUser = await loginWithTelegram(
          authApi,
          initData,
          controller.signal
        );
        applyState(id, () => {
          setUser(loggedUser);
          setStatus("authenticated");
        });
      } catch (error) {
        applyState(id, () => {
          console.error("[Auth] login error", error);
          setStatus("error");
        });
        throw error;
      }
    },
    [applyState]
  );

  const logout = useCallback(async () => {
    const controller = new AbortController();
    const id = ++requestIdRef.current;
    setStatus("loading");

    try {
      await logoutUser(authApi, controller.signal);
      applyState(id, () => {
        setUser(null);
        setStatus("unauthenticated");
      });
    } catch (error) {
      applyState(id, () => {
        console.error("[Auth] logout error", error);
        setStatus("error");
      });
      throw error;
    }
  }, [applyState]);

  const refresh = useCallback(async () => {
    const controller = new AbortController();
    const id = ++requestIdRef.current;
    setStatus("loading");

    try {
      const me = await refreshMe(authApi, controller.signal);
      applyState(id, () => {
        setUser(me);
        setStatus("authenticated");
      });
    } catch (error) {
      applyState(id, () => {
        console.error("[Auth] refresh error", error);
        setStatus("error");
      });
      throw error;
    }
  }, [applyState]);

  useEffect(() => {
    const abortBootstrap = bootstrap();
    return () => {
      abortBootstrap?.();
    };
  }, [bootstrap]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading",
      login,
      logout,
      refresh,
    }),
    [user, status, login, logout, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

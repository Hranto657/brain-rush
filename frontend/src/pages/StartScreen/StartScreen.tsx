import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/ui/useAuth";
import { DebugAuthPanel } from "../DebugAuthPanel";

type LocationState = {
  from?: string;
};

export const StartScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { status, isAuthenticated, isLoading, login } = useAuth();
  const fromPath =
    (location.state as LocationState | null | undefined)?.from ?? null;

  const handleLogin = useCallback(async () => {
    if (isLoading) return;
    try {
      await login();
      if (fromPath) {
        navigate(fromPath, { replace: true });
      }
    } catch (error) {
      console.error("[StartScreen] login failed", error);
    }
  }, [fromPath, isLoading, login, navigate]);

  const handleStart = () => {
    navigate("/difficulty");
  };

  const showLoginBlock = status === "unauthenticated" || status === "error";

  return (
    <main className="screen start-screen">
      <div className="screen__content">
        <h1 className="screen__title">Memory Game</h1>
        <p className="screen__subtitle">
          Minimalist memory game for Telegram
        </p>
        <button
          className="btn btn-primary"
          onClick={handleStart}
          disabled={!isAuthenticated || isLoading}
        >
          {isLoading ? "Loading..." : "Start"}
        </button>
        {showLoginBlock && (
          <>
            <p className="screen__hint">
              Open the app in Telegram or sign in.
            </p>
            <button
              className="btn btn-secondary"
              onClick={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>
          </>
        )}
        {isLoading && (
          <p className="screen__hint">Authorizing via Telegram...</p>
        )}
      </div>
      {import.meta.env.DEV && <DebugAuthPanel />}
    </main>
  );
};

import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo } from "react";
import { finishGame, type FinishGamePayload } from "../../services/game.api";

type ResultState = FinishGamePayload;

export const ResultScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = useMemo(() => {
    return (location.state || {}) as Partial<ResultState>;
  }, [location.state]);

  useEffect(() => {
    if (!state.sessionId) return;

    finishGame({
      sessionId: state.sessionId,
      timeRemaining: state.timeRemaining ?? 0,
      movesCount: state.movesCount ?? 0,
      result: state.result ?? "abandoned",
    }).catch((error) => {
      console.error("Ошибка завершения игры", error);
    });
  }, [state.sessionId, state.timeRemaining, state.movesCount, state.result]);

  const handleRestart = () => {
    navigate("/", { replace: true });
  };

  return (
    <main className="screen result-screen">
      <div className="screen__content">
        <h1 className="screen__title">Результат</h1>
        <p className="screen__subtitle">
          Игровые результаты будут отображаться здесь.
        </p>
        <button className="btn btn-primary" onClick={handleRestart}>
          Сыграть ещё раз
        </button>
      </div>
    </main>
  );
};

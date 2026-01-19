import { useLocation, useNavigate } from "react-router-dom";
import type { DifficultyId } from "../DifficultyScreen/DifficultyScreen";
import { useEffect, useState } from "react";
import { startGame, type StartGameSession } from "../../services/game.api";

interface LocationState {
  difficulty?: DifficultyId;
}

export const GameScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state || {}) as LocationState;
  const [session, setSession] = useState<StartGameSession | null>(null);

  useEffect(() => {
    if (!state.difficulty) {
      navigate("/", { replace: true });
      return;
    }

    startGame(state.difficulty)
      .then((created) => setSession(created))
      .catch((error) => {
        console.error("Ошибка старта игры", error);
      });
  }, [state.difficulty, navigate]);

  const handleFinish = () => {
    if (!session) {
      navigate("/", { replace: true });
      return;
    }

    navigate("/result", {
      replace: true,
      state: {
        sessionId: session.id,
        movesCount: 0,
        timeRemaining: 0,
        result: "abandoned" as const,
      },
    });
  };

  return (
    <main className="screen game-screen">
      <div className="screen__content">
        <h1 className="screen__title">Игра</h1>
        <p className="screen__subtitle">
          Игровая логика будет добавлена позже.
        </p>
        <button
          className="btn btn-primary"
          onClick={handleFinish}
          disabled={!session}
        >
          Завершить (заглушка)
        </button>
      </div>
    </main>
  );
};

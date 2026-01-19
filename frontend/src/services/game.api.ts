import type { DifficultyId } from "../pages/DifficultyScreen/DifficultyScreen";
import { apiFetch } from "./apiClient";

export interface StartGameSession {
  id: string;
  difficulty: DifficultyId;
  startTime: string;
}

interface StartGameResponse {
  session: StartGameSession;
}

export interface FinishGamePayload {
  sessionId: string;
  timeRemaining: number;
  movesCount: number;
  result: "victory" | "defeat" | "abandoned";
}

interface FinishGameResponse {
  session: {
    id: string;
    result: FinishGamePayload["result"];
    endTime: string;
  };
  result: {
    movesCount: number;
    timeRemaining: number;
  };
}

export const startGame = async (
  difficulty: DifficultyId,
): Promise<StartGameSession> => {
  const response = await apiFetch("/game/start", {
    method: "POST",
    body: JSON.stringify({ difficulty }),
  });

  if (!response.ok) {
    throw new Error(`Failed to start game: ${response.status}`);
  }

  const data = (await response.json()) as StartGameResponse;
  return data.session;
};

export const finishGame = async (
  payload: FinishGamePayload,
): Promise<FinishGameResponse> => {
  const response = await apiFetch("/game/finish", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to finish game: ${response.status}`);
  }

  return response.json() as Promise<FinishGameResponse>;
};


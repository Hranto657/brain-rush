import { GameDifficulty } from "./GameDifficulty";
import { GameSessionResult } from "./GameSessionResult";

export class GameSession {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly difficulty: GameDifficulty,
    public readonly startTime: Date,
    public readonly endTime: Date | null,
    public readonly result: GameSessionResult | null
  ) {
    if (!startTime) {
      throw new Error("GameSession must have startTime");
    }
  }

  static create(
    userId: string,
    difficulty: GameDifficulty,
    id?: string,
    startTime?: Date
  ): GameSession {
    return new GameSession(
      id || "",
      userId,
      difficulty,
      startTime || new Date(),
      null,
      null
    );
  }

  finish(endTime: Date, result: GameSessionResult): GameSession {
    if (this.result !== null) {
      throw new Error("Session cannot be finished twice");
    }

    return new GameSession(
      this.id,
      this.userId,
      this.difficulty,
      this.startTime,
      endTime,
      result
    );
  }

  isFinished(): boolean {
    return this.result !== null && this.endTime !== null;
  }
}


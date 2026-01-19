export class GameResult {
  constructor(
    public readonly id: string,
    public readonly sessionId: string,
    public readonly timeRemaining: number,
    public readonly movesCount: number
  ) {
    if (timeRemaining < 0) {
      throw new Error("timeRemaining must be non-negative");
    }
    if (movesCount < 0) {
      throw new Error("movesCount must be non-negative");
    }
  }

  static create(
    sessionId: string,
    timeRemaining: number,
    movesCount: number,
    id?: string
  ): GameResult {
    return new GameResult(
      id || "",
      sessionId,
      timeRemaining,
      movesCount
    );
  }
}


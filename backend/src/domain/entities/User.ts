export class User {
  constructor(
    public readonly id: string,
    public readonly telegramId: string,
    public readonly createdAt: Date
  ) {}

  static create(telegramId: string, id?: string, createdAt?: Date): User {
    return new User(
      id || "",
      telegramId,
      createdAt || new Date()
    );
  }
}


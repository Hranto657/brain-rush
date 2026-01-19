import { prisma } from "../database/prisma";
import { User } from "../../domain/entities/User";

export class UserRepository {
  async findByTelegramId(telegramId: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { telegramId },
    });

    if (!user) {
      return null;
    }

    return new User(user.id, user.telegramId, user.createdAt);
  }

  async create(telegramId: string): Promise<User> {
    const user = await prisma.user.create({
      data: {
        telegramId,
      },
    });

    return new User(user.id, user.telegramId, user.createdAt);
  }

  async findOrCreate(telegramId: string): Promise<User> {
    const existing = await this.findByTelegramId(telegramId);
    
    if (existing) {
      return existing;
    }

    return this.create(telegramId);
  }

  async findById(id: string): Promise<User | null> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return null;
    }

    return new User(user.id, user.telegramId, user.createdAt);
  }
}


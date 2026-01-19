import { TelegramValidator } from "../../infrastructure/telegram/validator";
import { UserRepository } from "../../infrastructure/repositories/UserRepository";
import { User } from "../../domain/entities/User";

export class AuthenticateTelegramUser {
  constructor(
    private readonly telegramValidator: TelegramValidator,
    private readonly userRepository: UserRepository
  ) {}

  async execute(initData: string): Promise<User | null> {
    const telegramUser = this.telegramValidator.validateInitData(initData);

    if (!telegramUser) {
      return null;
    }

    const user = await this.userRepository.findOrCreate(
      telegramUser.id.toString()
    );

    return user;
  }
}


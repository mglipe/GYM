import type { InterfaceUserRepository } from "@/repositories/interface-user-repository.ts";
import { hash } from "argon2";
import { UserAlreadyExistsError } from "./errors/user-already-exists-error.ts";
import type { User } from "prisma/generate/prisma/index.js";

interface RegisterServicesRequest {
  nome: string;
  email: string;
  senha: string;
}

interface RegisterServicesResponse {
  user: User;
}

export class RegisterServices {
  constructor(private userRepository: InterfaceUserRepository) {}

  async execute({
    nome,
    email,
    senha,
  }: RegisterServicesRequest): Promise<RegisterServicesResponse> {
    const senha_hash = await hash(senha);

    const userWithSameEmail = await this.userRepository.findByEmail(email);

    if (userWithSameEmail) {
      throw new UserAlreadyExistsError();
    }

    const user = await this.userRepository.create({
      nome,
      email,
      senha_hash,
    });

    return { user };
  }
}

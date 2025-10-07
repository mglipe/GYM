import type { InterfaceUserRepository } from "@/repositories/interface-user-repository.ts";
import { InvalidCredentialError } from "./errors/invalid-creadentials-error.ts";
import { verify } from "argon2";
import type { User } from "prisma/generate/prisma/index.js";

interface AuthenticationServiceRequest {
  email: string;
  senha: string;
}

interface AuthenticationServiceResponse {
  user: User;
}

export class AuthenticationServices {
  constructor(private userRepository: InterfaceUserRepository) {}

  async execute({
    email,
    senha,
  }: AuthenticationServiceRequest): Promise<AuthenticationServiceResponse> {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new InvalidCredentialError();
    }

    const doesPasswordMatches = await verify(user.senha_hash, senha);

    if (!doesPasswordMatches) {
      throw new InvalidCredentialError();
    }

    return {
      user,
    };
  }
}

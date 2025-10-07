import type { Prisma, User } from "prisma/generate/prisma/index.js";
import type { InterfaceUserRepository } from "../interface-user-repository.ts";
import { randomUUID } from "node:crypto";
export class InMemoryUserRepository implements InterfaceUserRepository {
  public items: User[] = [];

  async findById(userId: string) {
    const user = this.items.find((item) => item.id === userId);

    if (!user) {
      return null;
    }

    return user;
  }

  async findByEmail(email: string) {
    const user = this.items.find((item) => item.email === email);

    if (!user) {
      return null;
    }

    return user;
  }

  async create(data: Prisma.UserCreateInput) {
    const user = {
      id: randomUUID(),
      nome: data.nome,
      email: data.email,
      senha_hash: data.senha_hash,
      criado_em: new Date(),
    };

    this.items.push(user);

    return user;
  }
}

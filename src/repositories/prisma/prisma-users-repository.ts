import { prisma } from "@/lib/prisma.ts";
import { Prisma, type User } from "prisma/generate/prisma/index.js";
import type { InterfaceUserRepository } from "../interface-user-repository.ts";

export class PrismaUsersRepository implements InterfaceUserRepository {
  async findById(userId: string): Promise<User | null> {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      return null;
    }

    return user;
  }

  async create(data: Prisma.UserCreateInput) {
    const user = await prisma.user.create({
      data,
    });

    return user;
  }

  async findByEmail(email: string) {
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    return user;
  }
}

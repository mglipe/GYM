import type { Prisma, User } from "prisma/generate/prisma/index.js";

export interface InterfaceUserRepository {
  findById(userId: string): Promise<User | null>;
  create(data: Prisma.UserCreateInput): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
}

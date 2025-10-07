import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository.ts";
import { RegisterServices } from "../register.ts";

export function makeRegisterServices() {
  const prismaUserRepository = new PrismaUsersRepository();
  const registerServices = new RegisterServices(prismaUserRepository);

  return registerServices;
}

import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository.ts";
import { AuthenticationServices } from "../authentication.ts";

// only instace dependences class
export function makeAuthenticationServices() {
  const prismaUserRepository = new PrismaUsersRepository();
  const authenticationServices = new AuthenticationServices(
    prismaUserRepository
  );

  return authenticationServices;
}

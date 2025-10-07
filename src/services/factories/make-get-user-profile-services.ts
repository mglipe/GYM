import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository.ts";
import { GetUserProfileServices } from "../get-user-profile.ts";

// only instace dependences class
export function makeGetUSerProfileServices() {
  const prismaUserRepository = new PrismaUsersRepository();
  const authenticationServices = new GetUserProfileServices(
    prismaUserRepository
  );

  return authenticationServices;
}

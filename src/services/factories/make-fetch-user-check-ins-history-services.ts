import { PrismaCheckInRepository } from "@/repositories/prisma/prisma-check-in-repository.ts";
import { fetchUserCheckInsHistoryServices } from "../fetch-user-check-ins-history.ts";

// only instace dependences class
export function makeFetchUserCheckInsHistoryServices() {
  const prismaCheckInRepository = new PrismaCheckInRepository();

  const fetchUsersCheckInsHistoryServices =
    new fetchUserCheckInsHistoryServices(prismaCheckInRepository);

  return fetchUsersCheckInsHistoryServices;
}

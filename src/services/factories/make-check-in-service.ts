import { PrismaCheckInRepository } from "@/repositories/prisma/prisma-check-in-repository.ts";
import { checkInsServices } from "../check-in.ts";
import { PrismaGymRepository } from "@/repositories/prisma/prisma-gym-repository.ts";

// only instace dependences class
export function makeCheckInSevrvices() {
  const prismaCheckInRepository = new PrismaCheckInRepository();
  const prismaGymRepository = new PrismaGymRepository();
  const checkInServices = new checkInsServices(
    prismaCheckInRepository,
    prismaGymRepository
  );

  return checkInServices;
}

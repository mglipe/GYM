import { PrismaCheckInRepository } from "@/repositories/prisma/prisma-check-in-repository.ts";
import { ValidatecheckInsServices } from "../validate-check-in.ts";

// only instace dependences class
export function makeValidateCheckInServices() {
  const prismaCheckInRepository = new PrismaCheckInRepository();

  const validateCheckInServices = new ValidatecheckInsServices(
    prismaCheckInRepository
  );

  return validateCheckInServices;
}

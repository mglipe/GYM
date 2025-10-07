import { CreateGymServices } from "../create-gym.ts";
import { PrismaGymRepository } from "@/repositories/prisma/prisma-gym-repository.ts";

// only instace dependences class
export function makeCreateGymSevrvices() {
  const prismaGymRepository = new PrismaGymRepository();
  const createGymServices = new CreateGymServices(prismaGymRepository);

  return createGymServices;
}

import { SearchGymServices } from "../search-gyms.ts";
import { PrismaGymRepository } from "@/repositories/prisma/prisma-gym-repository.ts";

// only instace dependences class
export function makeSearchGymsSevrvices() {
  const prismaGymRepository = new PrismaGymRepository();
  const searchGymsServices = new SearchGymServices(prismaGymRepository);

  return searchGymsServices;
}

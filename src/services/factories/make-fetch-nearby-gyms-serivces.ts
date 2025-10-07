import { FetchNearbyGymsServices } from "../fetch-nearby-gyms.ts";
import { PrismaGymRepository } from "@/repositories/prisma/prisma-gym-repository.ts";

// only instace dependences class
export function makeFetchNearbyGymsServices() {
  const prismaGymRepository = new PrismaGymRepository();
  const fetchNearbyServices = new FetchNearbyGymsServices(prismaGymRepository);

  return fetchNearbyServices;
}

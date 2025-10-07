import type { InterfaceGymRepository } from "@/repositories/interface-gym-repository.ts";
import type { Gym } from "prisma/generate/prisma/index.js";

interface fetchNearbyGymsServicesRequest {
  userLatitude: number;
  userLongitude: number;
}

interface fetchNearbyGymsServicesResponse {
  gyms: Gym[];
}

export class FetchNearbyGymsServices {
  constructor(private gymRepository: InterfaceGymRepository) {}

  async execute({
    userLatitude,
    userLongitude,
  }: fetchNearbyGymsServicesRequest): Promise<fetchNearbyGymsServicesResponse> {
    const gyms = await this.gymRepository.findManyNearby({
      userLatitude,
      userLongitude,
    });

    return { gyms };
  }
}

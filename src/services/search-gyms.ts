import type { InterfaceGymRepository } from "@/repositories/interface-gym-repository.ts";
import type { Gym } from "prisma/generate/prisma/index.js";

interface SearchGymServicesRequest {
  query: string;
  page: number;
}

interface SearchGymServicesResponse {
  gym: Gym[];
}

export class SearchGymServices {
  constructor(private gymRepository: InterfaceGymRepository) {}

  async execute({
    query,
    page,
  }: SearchGymServicesRequest): Promise<SearchGymServicesResponse> {
    const gym = await this.gymRepository.searchManyGyms(query, page);

    return { gym };
  }
}

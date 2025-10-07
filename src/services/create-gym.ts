import type { InterfaceGymRepository } from "@/repositories/interface-gym-repository.ts";
import type { Gym } from "prisma/generate/prisma/index.js";

interface CreateGymServicesRequest {
  titulo: string;
  descricao: string | null;
  telefone: string | null;
  latitude: number;
  logitude: number;
}

interface CreateGymServicesResponse {
  gym: Gym;
}

export class CreateGymServices {
  constructor(private gymRepository: InterfaceGymRepository) {}

  async execute({
    titulo,
    descricao,
    telefone,
    latitude,
    logitude,
  }: CreateGymServicesRequest): Promise<CreateGymServicesResponse> {
    const gym = await this.gymRepository.create({
      titulo,
      descricao,
      telefone,
      latitude,
      logitude,
    });

    return { gym };
  }
}

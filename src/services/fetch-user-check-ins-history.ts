import type { InterfaceCheckInRepository } from "@/repositories/interface-checkin-repository.ts";
import type { CheckIns } from "prisma/generate/prisma/index.js";

interface fetchUserCheckInsHistoryServicesRequest {
  usuario_id: string;
  page: number;
}

interface fetchUserCheckInsHistoryServicesResponse {
  checkIns: CheckIns[];
}

export class fetchUserCheckInsHistoryServices {
  constructor(private checkInRepository: InterfaceCheckInRepository) {}

  async execute({
    usuario_id,
    page,
  }: fetchUserCheckInsHistoryServicesRequest): Promise<fetchUserCheckInsHistoryServicesResponse> {
    const checkIns = await this.checkInRepository.findManyUserById(
      usuario_id,
      page
    );

    return { checkIns };
  }
}

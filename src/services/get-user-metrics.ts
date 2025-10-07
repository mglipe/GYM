import type { InterfaceCheckInRepository } from "@/repositories/interface-checkin-repository.ts";

interface getUserMetricsServicesRequest {
  usuario_id: string;
}

interface getUserMetricsServicesResponse {
  checkInsCount: number;
}

export class GetUserMetricsServices {
  constructor(private checkInRepository: InterfaceCheckInRepository) {}

  async execute({
    usuario_id,
  }: getUserMetricsServicesRequest): Promise<getUserMetricsServicesResponse> {
    const checkInsCount = await this.checkInRepository.countByUserId(
      usuario_id
    );

    return { checkInsCount };
  }
}

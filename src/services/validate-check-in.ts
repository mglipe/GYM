import type { InterfaceCheckInRepository } from "@/repositories/interface-checkin-repository.ts";

import type { CheckIns } from "prisma/generate/prisma/index.js";
import { ResourceNotFoundError } from "./errors/resource-not-found-error.ts";
import { getDistanceInMinutesFromCheckInCreate } from "@/utils/get-distance-time-between-create-check-in-and-validate.ts";
import { LateCheckInValidateError } from "./errors/late-check-in-validate-error.ts";

interface ValidatecheckInsServicesRequest {
  checkIn_id: string;
}

interface ValidatecheckInsServicesResponse {
  checkIn: CheckIns;
}

export class ValidatecheckInsServices {
  constructor(private checkInRepository: InterfaceCheckInRepository) {}

  async execute({
    checkIn_id,
  }: ValidatecheckInsServicesRequest): Promise<ValidatecheckInsServicesResponse> {
    const checkIn = await this.checkInRepository.findById(checkIn_id);

    if (!checkIn) {
      throw new ResourceNotFoundError();
    }

    checkIn.validado_em = new Date();
    const doesPermissionMakeCheckIn =
      getDistanceInMinutesFromCheckInCreate(checkIn);

    if (!doesPermissionMakeCheckIn) {
      throw new LateCheckInValidateError();
    }

    await this.checkInRepository.save(checkIn);

    return { checkIn };
  }
}

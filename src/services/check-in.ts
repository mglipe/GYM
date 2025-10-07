import type { InterfaceCheckInRepository } from "@/repositories/interface-checkin-repository.ts";
import type { InterfaceGymRepository } from "@/repositories/interface-gym-repository.ts";
import type { CheckIns } from "prisma/generate/prisma/index.js";
import { ResourceNotFoundError } from "./errors/resource-not-found-error.ts";
import { getDistanceBetweenCoordinates } from "@/utils/get-distance-between-coordinates.ts";
import { MaxDistanceError } from "./errors/max-distance-error.ts";
import { MaxNumberCheckInsError } from "./errors/max-number-of-check-ins-error.ts";

interface checkInsServicesRequest {
  usuario_id: string;
  academia_id: string;
  userLatitude: number;
  userLongitude: number;
}

interface checkInsServicesResponse {
  checkIn: CheckIns;
}

export class checkInsServices {
  constructor(
    private checkInRepository: InterfaceCheckInRepository,
    private gymRepository: InterfaceGymRepository
  ) {}

  async execute({
    usuario_id,
    academia_id,
    userLatitude,
    userLongitude,
  }: checkInsServicesRequest): Promise<checkInsServicesResponse> {
    const gym = await this.gymRepository.findById(academia_id);

    if (!gym) {
      throw new ResourceNotFoundError();
    }

    //calculate distance between user and gym
    const distance = getDistanceBetweenCoordinates(
      {
        latitude: userLatitude,
        longitude: userLongitude,
      },
      {
        latitude: gym.latitude.toNumber(),
        longitude: gym.logitude.toNumber(),
      }
    );

    const MAX_DISTANCE_IN_KILOMETERS = 0.1;

    if (distance > MAX_DISTANCE_IN_KILOMETERS) {
      throw new MaxDistanceError();
    }

    const checkInOnSameDay = await this.checkInRepository.findUserIdByDate(
      usuario_id,
      new Date()
    );

    if (checkInOnSameDay) {
      throw new MaxNumberCheckInsError();
    }

    const checkIn = await this.checkInRepository.create({
      academia_id,
      usuario_id,
    });

    return { checkIn };
  }
}

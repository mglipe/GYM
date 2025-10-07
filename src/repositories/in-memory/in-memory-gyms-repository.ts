import type { Gym, Prisma } from "prisma/generate/prisma/index.js";
import type {
  FindManyNearbyParams,
  InterfaceGymRepository,
} from "../interface-gym-repository.ts";
import { randomUUID } from "node:crypto";
import { Decimal } from "@prisma/client/runtime/index-browser";
import { getDistanceBetweenCoordinates } from "@/utils/get-distance-between-coordinates.ts";

export class InMemoryGymRepository implements InterfaceGymRepository {
  public items: Gym[] = [];

  async create(data: Prisma.GymCreateInput) {
    //prisma doesn't accept undefined
    const gym = {
      id: data.id ?? randomUUID(),
      titulo: data.titulo,
      descricao: data.descricao ?? null,
      telefone: data.telefone ?? null,
      latitude: new Decimal(data.latitude.toString()),
      logitude: new Decimal(data.logitude.toString()),
    };
    this.items.push(gym);

    return gym;
  }

  async findById(gymId: string) {
    const gym = this.items.find((item) => item.id === gymId);

    if (!gym) {
      return null;
    }

    return gym;
  }

  async searchManyGyms(query: string, page: number) {
    const gyms = this.items
      .filter((item) => item.titulo.includes(query))
      .slice((page - 1) * 20, page * 20);

    return gyms;
  }

  async findManyNearby(params: FindManyNearbyParams) {
    const gyms = this.items.filter((item) => {
      const distance = getDistanceBetweenCoordinates(
        {
          latitude: params.userLatitude,
          longitude: params.userLongitude,
        },
        {
          latitude: item.latitude.toNumber(),
          longitude: item.logitude.toNumber(),
        }
      );
      const DISTANCE_IN_KILOMETER = 10;

      return distance < DISTANCE_IN_KILOMETER;
    });

    return gyms;
  }
}

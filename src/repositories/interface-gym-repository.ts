import type { Gym, Prisma } from "prisma/generate/prisma/index.js";

export interface FindManyNearbyParams {
  userLatitude: number;
  userLongitude: number;
}

export interface InterfaceGymRepository {
  findById(gymId: string): Promise<Gym | null>;
  create(data: Prisma.GymCreateInput): Promise<Gym>;
  searchManyGyms(query: string, page: number): Promise<Gym[]>;
  findManyNearby(params: FindManyNearbyParams): Promise<Gym[]>;
}

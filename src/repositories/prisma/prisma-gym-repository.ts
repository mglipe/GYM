import { prisma } from "@/lib/prisma.ts";
import { Prisma, type Gym } from "prisma/generate/prisma/index.js";
import type {
  FindManyNearbyParams,
  InterfaceGymRepository,
} from "../interface-gym-repository.ts";

export class PrismaGymRepository implements InterfaceGymRepository {
  async create(data: Prisma.GymCreateInput) {
    const gym = await prisma.gym.create({ data });
    return gym;
  }

  async findById(gymId: string) {
    const gym = await prisma.gym.findUnique({ where: { id: gymId } });

    if (!gym) {
      return null;
    }
    return gym;
  }

  async findManyNearby({ userLatitude, userLongitude }: FindManyNearbyParams) {
    const gyms = await prisma.$queryRaw<Gym[]>`
      SELECT * FROM academias WHERE (6371 * acos( cos( radians(${userLatitude})) * cos( radians(latitude)) * cos( radians(logitude) - radians(${userLongitude})) + sin( radians(${userLatitude})) * sin( radians(latitude)))) <= 10
    `;

    return gyms;
  }

  async searchManyGyms(query: string, page: number) {
    const gyms = await prisma.gym.findMany({
      where: { titulo: { contains: query, mode: "insensitive" } },
      take: 20,
      skip: (page - 1) * 20,
    });

    return gyms;
  }
}

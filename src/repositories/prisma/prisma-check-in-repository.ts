import { prisma } from "@/lib/prisma.ts";
import type { Prisma, CheckIns } from "prisma/generate/prisma/index.js";
import type { InterfaceCheckInRepository } from "../interface-checkin-repository.ts";
import dayjs from "dayjs";

export class PrismaCheckInRepository implements InterfaceCheckInRepository {
  async create(data: Prisma.CheckInsUncheckedCreateInput) {
    const checkIn = await prisma.checkIns.create({ data });

    return checkIn;
  }
  async findUserIdByDate(userId: string, date: Date) {
    const startOfTheDay = dayjs(date).startOf("date");
    const endOfTheDay = dayjs(date).endOf("date");

    const checkIn = await prisma.checkIns.findFirst({
      where: {
        usuario_id: userId,
        criado_em: {
          gte: startOfTheDay.toDate(),
          lte: endOfTheDay.toDate(),
        },
      },
    });

    return checkIn;
  }
  async findManyUserById(userId: string, page: number) {
    const checkIns = await prisma.checkIns.findMany({
      where: { usuario_id: userId },
      skip: (page - 1) * 20,
      take: 20,
      orderBy: {
        criado_em: "desc",
      },
    });
    return checkIns;
  }
  async countByUserId(userId: string) {
    const allCheckIns = await prisma.checkIns.count({ where: { id: userId } });
    return allCheckIns;
  }
  async findById(checkInId: string) {
    const checkIn = await prisma.checkIns.findUnique({
      where: { id: checkInId },
    });

    return checkIn;
  }
  async save(checkIn: CheckIns) {
    const checkInUpdated = await prisma.checkIns.update({
      data: checkIn,
      where: { id: checkIn.id },
    });
    return checkInUpdated;
  }
}

import type { CheckIns, Prisma } from "prisma/generate/prisma/index.js";
import type { InterfaceCheckInRepository } from "../interface-checkin-repository.ts";
import { randomUUID } from "node:crypto";
import dayjs from "dayjs";

export class InMemoryCheckInRepository implements InterfaceCheckInRepository {
  public items: CheckIns[] = [];

  //package dayjs for worked with date
  async findUserIdByDate(userId: string, date: Date) {
    const startOfTheDay = dayjs(date).startOf("date");
    const endOfTheDay = dayjs(date).endOf("date");

    const checkIn = this.items.find((checkin) => {
      const checkInDate = dayjs(checkin.criado_em);
      const isOnSameDate =
        checkInDate.isAfter(startOfTheDay) && checkInDate.isBefore(endOfTheDay);

      return checkin.usuario_id === userId && isOnSameDate;
    });

    if (!checkIn) {
      return null;
    }

    return checkIn;
  }

  async create(data: Prisma.CheckInsUncheckedCreateInput) {
    const checkin = {
      id: data.id ?? randomUUID(),
      criado_em: new Date(),
      validado_em: data.validado_em ? new Date(data.validado_em) : null,
      usuario_id: data.usuario_id,
      academia_id: data.academia_id,
    };

    this.items.push(checkin);

    return checkin;
  }

  async findManyUserById(userId: string, page: number) {
    const checkIns = this.items
      .filter((item) => item.usuario_id === userId)
      .slice((page - 1) * 20, page * 20);

    return checkIns;
  }

  async countByUserId(userId: string) {
    const checkInsCount = this.items.filter(
      (item) => item.usuario_id === userId
    );

    return checkInsCount.length;
  }

  async findById(checkInId: string) {
    const checkIn = this.items.find((item) => item.id === checkInId);

    if (!checkIn) {
      return null;
    }
    return checkIn;
  }

  //can be better
  async save(checkIn: CheckIns) {
    const checkInIndex = this.items.findIndex((item) => item.id === checkIn.id);

    if (checkInIndex >= 0) {
      this.items[checkInIndex] = checkIn;
    }

    return checkIn;
  }
}

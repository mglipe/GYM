import type { CheckIns, Prisma } from "prisma/generate/prisma/index.js";

export interface InterfaceCheckInRepository {
  create(data: Prisma.CheckInsUncheckedCreateInput): Promise<CheckIns>;
  findUserIdByDate(userId: string, date: Date): Promise<CheckIns | null>;
  findManyUserById(userId: string, page: number): Promise<CheckIns[]>;
  countByUserId(userId: string): Promise<number>;
  findById(checkInId: string): Promise<CheckIns | null>;
  save(checkIn: CheckIns): Promise<CheckIns>;
}

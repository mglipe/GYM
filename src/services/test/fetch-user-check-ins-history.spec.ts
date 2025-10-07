import { test, describe, expect, beforeEach } from "vitest";
import { fetchUserCheckInsHistoryServices } from "@/services/fetch-user-check-ins-history.ts";
import { InMemoryCheckInRepository } from "@/repositories/in-memory/in-memory-checkin-repository.ts";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository.ts";

//in memory-database
let checkInRepository: InMemoryCheckInRepository;
let gymRepository: InMemoryGymRepository;
//main variable it've named using patter test SUT(System under test)
let sut: fetchUserCheckInsHistoryServices;

describe("Fetch user check-ins history services", () => {
  beforeEach(async () => {
    checkInRepository = new InMemoryCheckInRepository();
    gymRepository = new InMemoryGymRepository();
    sut = new fetchUserCheckInsHistoryServices(
      checkInRepository,
      gymRepository
    );
  });

  test("Should be able to fetch check-ins history", async () => {
    await checkInRepository.create({
      academia_id: "gym-01",
      usuario_id: "user-01",
    });

    await checkInRepository.create({
      academia_id: "gym-02",
      usuario_id: "user-01",
    });

    const { checkIns } = await sut.execute({
      usuario_id: "user-01",
      page: 1,
    });

    expect(checkIns).toHaveLength(2);
    expect(checkIns).toEqual([
      expect.objectContaining({ academia_id: "gym-01" }),
      expect.objectContaining({ academia_id: "gym-02" }),
    ]);
  });

  test("Should be able to fetch paginated check-ins history", async () => {
    for (let i = 1; i <= 22; i++) {
      await checkInRepository.create({
        academia_id: `gym-${i}`,
        usuario_id: "user-01",
      });
    }

    const { checkIns } = await sut.execute({
      usuario_id: "user-01",
      page: 2,
    });

    expect(checkIns).toHaveLength(2);
    expect(checkIns).toEqual([
      expect.objectContaining({ academia_id: "gym-21" }),
      expect.objectContaining({ academia_id: "gym-22" }),
    ]);
  });
});

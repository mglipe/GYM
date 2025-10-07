import { test, describe, expect, beforeEach } from "vitest";
import { GetUserMetricsServices } from "@/services/get-user-metrics.ts";
import { InMemoryCheckInRepository } from "@/repositories/in-memory/in-memory-checkin-repository.ts";

//in memory-database
let checkInRepository: InMemoryCheckInRepository;

//main variable it've named using patter test SUT(System under test)
let sut: GetUserMetricsServices;

describe("get user metrics services", () => {
  beforeEach(async () => {
    checkInRepository = new InMemoryCheckInRepository();
    sut = new GetUserMetricsServices(checkInRepository);
  });

  test("Should be able to get check-ins count from metrics", async () => {
    await checkInRepository.create({
      academia_id: "gym-01",
      usuario_id: "user-01",
    });

    await checkInRepository.create({
      academia_id: "gym-02",
      usuario_id: "user-01",
    });

    const { checkInsCount } = await sut.execute({
      usuario_id: "user-01",
    });

    expect(checkInsCount).toEqual(2);
  });
});

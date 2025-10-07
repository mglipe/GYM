import { test, describe, expect, beforeEach, vi, afterEach } from "vitest";
import { ValidatecheckInsServices } from "@/services/validate-check-in.ts";
import { InMemoryCheckInRepository } from "@/repositories/in-memory/in-memory-checkin-repository.ts";
import { ResourceNotFoundError } from "@/services/errors/resource-not-found-error.ts";
import { LateCheckInValidateError } from "@/services/errors/late-check-in-validate-error.ts";
//in memory-database
let checkInRepository: InMemoryCheckInRepository;
//main variable it've named using patter test SUT(System under test)
let sut: ValidatecheckInsServices;

describe("Check-in services", () => {
  beforeEach(async () => {
    checkInRepository = new InMemoryCheckInRepository();
    sut = new ValidatecheckInsServices(checkInRepository);

    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("Should be able to validate the check in ", async () => {
    const check_In = await checkInRepository.create({
      id: "checkin-01",
      usuario_id: "user-01",
      academia_id: "gym-01",
      criado_em: new Date(),
    });

    const { checkIn } = await sut.execute({
      checkIn_id: check_In.id,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  test("Should not be able to validate inexistent check-in ", async () => {
    await expect(() =>
      sut.execute({
        checkIn_id: "inexistent-check-in-id",
      })
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });

  test("Should not be able to validate check-in after 20 minutes of its creation", async () => {
    vi.setSystemTime(new Date(2022, 0, 1, 8, 0, 0));
    const check_In = await checkInRepository.create({
      id: "checkin-01",
      usuario_id: "user-01",
      academia_id: "gym-01",
    });

    vi.setSystemTime(new Date(2022, 0, 1, 8, 21, 0));
    await expect(() =>
      sut.execute({
        checkIn_id: check_In.id,
      })
    ).rejects.toBeInstanceOf(LateCheckInValidateError);
  });
});

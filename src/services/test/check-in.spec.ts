import { test, describe, expect, beforeEach, vi, afterEach } from "vitest";
import { checkInsServices } from "@/services/check-in.ts";
import { InMemoryCheckInRepository } from "@/repositories/in-memory/in-memory-checkin-repository.ts";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository.ts";
import { Decimal } from "prisma/generate/prisma/runtime/index-browser.js";
import { MaxDistanceError } from "@/services/errors/max-distance-error.ts";
import { MaxNumberCheckInsError } from "@/services/errors/max-number-of-check-ins-error.ts";
//in memory-database
let checkInRepository: InMemoryCheckInRepository;
let gymRepository: InMemoryGymRepository;
//main variable it've named using patter test SUT(System under test)
let sut: checkInsServices;

describe("Check-in services", () => {
  beforeEach(async () => {
    checkInRepository = new InMemoryCheckInRepository();
    gymRepository = new InMemoryGymRepository();
    sut = new checkInsServices(checkInRepository, gymRepository);

    gymRepository.create({
      id: "the same id academia",
      titulo: "Javascript academia",
      descricao: "",
      telefone: "",
      latitude: 0,
      logitude: 0,
    });

    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test("Should be able to check in", async () => {
    vi.setSystemTime(new Date(2022, 0, 1, 8, 0, 0));

    const { checkIn } = await sut.execute({
      academia_id: "the same id academia",
      usuario_id: "the same id usuario",
      userLatitude: 0,
      userLongitude: 0,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  //ciclo do TDD estado red, faço funcionar green, refatoro refactor
  //sempre que trabalhar com datas em testes, uma solução para evitar problemas, é utilizar mocking
  test("Should not be able to check in twice in the same day", async () => {
    await sut.execute({
      academia_id: "the same id academia",
      usuario_id: "the same id usuario",
      userLatitude: 0,
      userLongitude: 0,
    });

    await expect(() =>
      sut.execute({
        academia_id: "the same id academia",
        usuario_id: "the same id usuario",
        userLatitude: 0,
        userLongitude: 0,
      })
    ).rejects.toBeInstanceOf(MaxNumberCheckInsError);
  });

  test("Should able to check in twice in the different days", async () => {
    await sut.execute({
      academia_id: "the same id academia",
      usuario_id: "the same id usuario",
      userLatitude: 0,
      userLongitude: 0,
    });

    vi.setSystemTime(new Date(2022, 0, 2, 8, 0, 0));

    const { checkIn } = await sut.execute({
      academia_id: "the same id academia",
      usuario_id: "the same id usuario",
      userLatitude: 0,
      userLongitude: 0,
    });

    expect(checkIn.id).toEqual(expect.any(String));
  });

  test("Should not be able to check in on distance gym", async () => {
    gymRepository.items.push({
      id: "the same id academia",
      titulo: "Javascript academia",
      descricao: "",
      telefone: "",
      latitude: new Decimal(-5.0074716),
      logitude: new Decimal(-42.7880184),
    });

    await expect(() =>
      sut.execute({
        academia_id: "the same id academia",
        usuario_id: "the same id usuario",
        userLatitude: -5.0331648,
        userLongitude: -42.8146688,
      })
    ).rejects.toBeInstanceOf(MaxDistanceError);
  });
});

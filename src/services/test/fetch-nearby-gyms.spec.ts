import { test, describe, expect, beforeEach } from "vitest";
import { FetchNearbyGymsServices } from "@/services/fetch-nearby-gyms.ts";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository.ts";
//in memory-database

let gymRepository: InMemoryGymRepository;
//main variable it've named using patter test SUT(System under test)
let sut: FetchNearbyGymsServices;

describe("Fetch nearby gyms services", () => {
  beforeEach(async () => {
    gymRepository = new InMemoryGymRepository();
    sut = new FetchNearbyGymsServices(gymRepository);

    gymRepository.create({
      id: "near gym",
      titulo: "Javascript academia",
      descricao: "",
      telefone: "",
      latitude: -5.0364416,
      logitude: -42.8146688,
    });
  });

  test("Should be able to fetch near gyms", async () => {
    gymRepository.create({
      id: "far gym",
      titulo: "Javascript academia",
      descricao: "",
      telefone: "",
      latitude: -4.983139,
      logitude: -42.7764334,
    });

    const { gyms } = await sut.execute({
      userLatitude: -5.0292596,
      userLongitude: -42.811021,
    });

    expect(gyms).toHaveLength(1);
  });

  //ciclo do TDD estado red, faço funcionar green, refatoro refactor
  //sempre que trabalhar com datas em testes, uma solução para evitar problemas, é utilizar mocking
});

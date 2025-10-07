import { test, describe, expect, beforeEach } from "vitest";
import { SearchGymServices } from "@/services/search-gyms.ts";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository.ts";

//in memory-database
let gymRepository: InMemoryGymRepository;
//main variable it've named using patter test SUT(System under test)
let sut: SearchGymServices;

describe("Search gyms services", () => {
  beforeEach(async () => {
    gymRepository = new InMemoryGymRepository();
    sut = new SearchGymServices(gymRepository);
  });

  test("Should be able to search for gym", async () => {
    await gymRepository.create({
      titulo: "javascript GYM",
      descricao: "",
      telefone: "",
      latitude: 0,
      logitude: 0,
    });

    await gymRepository.create({
      titulo: "typescript GYM",
      descricao: "",
      telefone: "",
      latitude: 0,
      logitude: 0,
    });

    const { gym } = await sut.execute({
      query: "javascript GYM",
      page: 1,
    });
    expect(gym).toHaveLength(1);
    expect(gym).toEqual([
      expect.objectContaining({ titulo: "javascript GYM" }),
    ]);
  });

  test("Should be able to paginate when you search  gym", async () => {
    for (let i = 1; i <= 22; i++) {
      await gymRepository.create({
        titulo: `javascript GYM ${i}`,
        descricao: "",
        telefone: "",
        latitude: 0,
        logitude: 0,
      });
    }

    const { gym } = await sut.execute({
      query: "javascript",
      page: 2,
    });
    console.log(gym);
    expect(gym).toHaveLength(2);
    expect(gym).toEqual([
      expect.objectContaining({ titulo: "javascript GYM 21" }),
      expect.objectContaining({ titulo: "javascript GYM 22" }),
    ]);
  });
});

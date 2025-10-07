import { test, describe, expect, beforeEach } from "vitest";
import { CreateGymServices } from "@/services/create-gym.ts";
import { InMemoryGymRepository } from "@/repositories/in-memory/in-memory-gyms-repository.ts";

//in-memeory database
let gymRepository: InMemoryGymRepository;
let sut: CreateGymServices;
describe("Create Gym services", () => {
  beforeEach(() => {
    gymRepository = new InMemoryGymRepository();
    sut = new CreateGymServices(gymRepository);
  });
  test("Should be able to create gym", async () => {
    const { gym } = await sut.execute({
      titulo: "javascript Gym",
      descricao: "",
      telefone: "",
      latitude: 0,
      logitude: 0,
    });

    expect(gym.id).toEqual(expect.any(String));
  });
});

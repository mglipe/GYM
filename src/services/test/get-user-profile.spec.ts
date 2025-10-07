import { test, describe, expect, beforeEach } from "vitest";
import { GetUserProfileServices } from "@/services/get-user-profile.ts";
import { faker } from "@faker-js/faker";
import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-users-repository.ts";
import { hash } from "argon2";
import { ResourceNotFoundError } from "@/services/errors/resource-not-found-error.ts";

//in memory-database
let userRepository: InMemoryUserRepository;
//main variable it've named using patter test SUT(System under test)
let sut: GetUserProfileServices;

describe("Get profile user services", () => {
  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    sut = new GetUserProfileServices(userRepository);
  });
  test("Should be able to get user profile", async () => {
    const senhaBeforeHash = "123456";
    const email = "marcelogarcia@gmail.com";

    const { id } = await userRepository.create({
      nome: faker.person.fullName(),
      email: email,
      senha_hash: await hash(senhaBeforeHash),
    });

    const { user } = await sut.execute({
      userId: id,
    });

    expect(user.id).toEqual(expect.any(String));
    expect(user.nome).toEqual(expect.any(String));
  });

  test("Should not be able to get profile with wrong id", async () => {
    const senhaBeforeHash = "123456";
    const email = "marcelogarcia@gmail.com";
    await userRepository.create({
      nome: faker.person.fullName(),
      email: email,
      senha_hash: await hash(senhaBeforeHash),
    });

    await expect(() =>
      sut.execute({
        userId: "wrong-id",
      })
    ).rejects.toBeInstanceOf(ResourceNotFoundError);
  });
});

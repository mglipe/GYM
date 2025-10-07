import { test, describe, expect, beforeEach } from "vitest";
import { AuthenticationServices } from "../authentication.ts";
import { faker } from "@faker-js/faker";
import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-users-repository.ts";
import { hash } from "argon2";
import { InvalidCredentialError } from "@/services/errors/invalid-creadentials-error.ts";

//in memory-database
let userRepository: InMemoryUserRepository;
//main variable it've named using patter test SUT(System under test)
let sut: AuthenticationServices;

describe("Authentication services", () => {
  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    sut = new AuthenticationServices(userRepository);
  });
  test("Should be able to authentication", async () => {
    const senhaBeforeHash = "123456";
    const email = "marcelogarcia@gmail.com";

    await userRepository.create({
      nome: faker.person.fullName(),
      email: email,
      senha_hash: await hash(senhaBeforeHash),
    });

    const { user } = await sut.execute({
      email: email,
      senha: senhaBeforeHash,
    });

    expect(user.id).toEqual(expect.any(String));
  });

  test("E-mail must be registered", async () => {
    const senhaBeforeHash = "123456";

    await expect(() =>
      sut.execute({
        email: faker.internet.email(),
        senha: senhaBeforeHash,
      })
    ).rejects.toBeInstanceOf(InvalidCredentialError);
  });

  test("Should not be able to authenticate with wrong password", async () => {
    const senhaBeforeHash = "123456";
    const email = "marcelogarcia@gmail.com";
    await userRepository.create({
      nome: faker.person.fullName(),
      email: email,
      senha_hash: await hash(senhaBeforeHash),
    });

    await expect(() =>
      sut.execute({
        email: email,
        senha: "1234567",
      })
    ).rejects.toBeInstanceOf(InvalidCredentialError);
  });
});

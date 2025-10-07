import { test, describe, expect, beforeEach } from "vitest";
import { RegisterServices } from "../register.ts";
import { verify } from "argon2";
import { faker } from "@faker-js/faker";
import { InMemoryUserRepository } from "@/repositories/in-memory/in-memory-users-repository.ts";
import { UserAlreadyExistsError } from "../errors/user-already-exists-error.ts";

//in-memeory database
let userRepository: InMemoryUserRepository;
let sut: RegisterServices;
describe("Register services", () => {
  beforeEach(() => {
    userRepository = new InMemoryUserRepository();
    sut = new RegisterServices(userRepository);
  });
  test("Should be able to register", async () => {
    const senhaBeforeHash = "123456";

    const { user } = await sut.execute({
      nome: faker.person.fullName(),
      email: faker.internet.email(),
      senha: senhaBeforeHash,
    });

    expect(user.id).toEqual(expect.any(String));
  });

  test("Should hash user password upon registration", async () => {
    const senhaBeforeHash = "123456";

    const { user } = await sut.execute({
      nome: faker.person.fullName(),
      email: faker.internet.email(),
      senha: senhaBeforeHash,
    });
    const isPasswordCorrectlyHashed = await verify(
      user.senha_hash,
      senhaBeforeHash
    );

    expect(isPasswordCorrectlyHashed).toBe(true);
  });

  test("E-mail haven't must be sent twice", async () => {
    const email = "marcelogarcia@gmail.com";

    await sut.execute({
      nome: faker.person.fullName(),
      email,
      senha: "123456",
    });

    await expect(() =>
      sut.execute({
        nome: faker.person.fullName(),
        email,
        senha: "123456",
      })
    ).rejects.toBeInstanceOf(UserAlreadyExistsError);
  });
});

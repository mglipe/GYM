import request from "supertest";
import { app } from "@/app.ts";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import { faker } from "@faker-js/faker";

describe("Register (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });
  test("should be able to register", async () => {
    const response = await request(app.server).post("/users").send({
      nome: faker.person.firstName(),
      email: faker.internet.email(),
      senha: "12345678",
    });

    expect(response.statusCode).toEqual(201);
  });
});

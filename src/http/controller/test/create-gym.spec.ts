import request from "supertest";
import { app } from "@/app.ts";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

describe("Gym (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });
  test("should be able to create a gym", async () => {
    await request(app.server).post("/users").send({
      nome: "jonh",
      email: "jonh@gmail.com",
      senha: "12345678",
    });

    const authResponse = await request(app.server).post("/sessions").send({
      email: "jonh@gmail.com",
      senha: "12345678",
    });

    const { token } = authResponse.body;

    const response = await request(app.server)
      .post("/gym")
      .set("Authorization", `Bearer ${token}`)
      .send({
        titulo: "JavaScript GYM",
        descricao: "acadmia para devs",
        telefone: "(00)00000-0000",
        latitude: -4.6338113,
        logitude: -41.3845738,
      });

    expect(response.statusCode).toEqual(201);
    expect(response.body).toEqual({
      gymId: expect.any(String),
    });
  });
});

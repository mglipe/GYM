import request from "supertest";
import { app } from "@/app.ts";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

describe("Register (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });
  test("should be able to authenticate", async () => {
    await request(app.server).post("/users").send({
      nome: "jonh",
      email: "jonh@gmail.com",
      senha: "12345678",
    });

    const response = await request(app.server).post("/sessions").send({
      email: "jonh@gmail.com",
      senha: "12345678",
    });

    expect(response.statusCode).toEqual(200);
    expect(response.body).toEqual({
      token: expect.any(String),
    });
  });
});

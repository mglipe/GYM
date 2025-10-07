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
  test("should be able to get user profile", async () => {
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
      .get("/me")
      .set("Authorization", `Bearer ${token}`)
      .send();

    expect(response.statusCode).toEqual(200);
    expect(response.body.user).toEqual(
      expect.objectContaining({
        email: "jonh@gmail.com",
      })
    );
  });
});

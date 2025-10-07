import request from "supertest";
import { app } from "@/app.ts";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import jwt from "jsonwebtoken";
describe("Register (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });
  test("should be able to get user metrics", async () => {
    const authResponse = await request(app.server).post("/sessions").send({
      email: "jonh@gmail.com",
      senha: "12345678",
    });

    const { token } = authResponse.body;

    await request(app.server)
      .get("/me")
      .set("Authorization", `Bearer ${token}`)
      .send();

    const payload = jwt.decode(token);

    const response = await request(app.server)
      .get("/user-metrics")
      .set("Authorization", `Bearer ${token}`)
      .send({ usuario_id: payload?.sub });

    expect(response.statusCode).toEqual(200);
    expect(response.body).toEqual(
      expect.objectContaining({
        checkInsCount: expect.any(Number),
      })
    );
  });
});

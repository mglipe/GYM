import type { FastifyInstance } from "fastify";
import { fetchNearbyGyms } from "./fetch-nearby-gym.ts";
import { checkIn } from "./check-in.ts";
import { fetchUserCheckInHistory } from "./fetch-user-check-in-history.ts";
import { verifyJWT } from "@/http/middlware/verify-jwt.ts";
import { createGym } from "./create-gym.ts";

export function gymRoutes(app: FastifyInstance) {
  app.addHook("onRequest", verifyJWT);

  app.post("/nearby-gyms", fetchNearbyGyms);
  app.post("/checkin", checkIn);
  app.get("/checkins-history/:id", fetchUserCheckInHistory);
  /**manager */
  app.post("/gym", createGym);
}

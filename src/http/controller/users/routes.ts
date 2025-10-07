import type { FastifyInstance } from "fastify";
import { register } from "./register.ts";
import { authentication } from "./authentication.ts";
import { getUserProfile } from "./get-user-profile.ts";
import { verifyJWT } from "../../middlware/verify-jwt.ts";
import { getUserMetrics } from "./get-user-metrics.ts";

export async function userRoutes(app: FastifyInstance) {
  app.post("/users", register);
  app.post("/sessions", authentication);

  /**Authenticated */
  app.get("/me", { onRequest: [verifyJWT] }, getUserProfile);
  app.get("/user-metrics", { onRequest: [verifyJWT] }, getUserMetrics);
}

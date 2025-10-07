import { PrismaCheckInRepository } from "@/repositories/prisma/prisma-check-in-repository.ts";

import { GetUserMetricsServices } from "../get-user-metrics.ts";

// only instace dependences class
export function makeGetUserMetricsServices() {
  const prismaCehckInRepository = new PrismaCheckInRepository();
  const getUserMetricsServices = new GetUserMetricsServices(
    prismaCehckInRepository
  );

  return getUserMetricsServices;
}

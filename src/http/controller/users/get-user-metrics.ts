import { makeGetUserMetricsServices } from "@/services/factories/make-get-user-metrics-services.ts";
import type { FastifyRequest, FastifyReply } from "fastify";

export async function getUserMetrics(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const getUserMetrics = makeGetUserMetricsServices();
  const usuario_id = request.user.sub;

  const { checkInsCount } = await getUserMetrics.execute({ usuario_id });

  return reply.status(200).send({
    checkInsCount,
  });
}

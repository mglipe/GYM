import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";
import { ResourceNotFoundError } from "@/services/errors/resource-not-found-error.ts";
import { makeCheckInSevrvices } from "@/services/factories/make-check-in-service.ts";
import { MaxDistanceError } from "@/services/errors/max-distance-error.ts";
import { MaxNumberCheckInsError } from "@/services/errors/max-number-of-check-ins-error.ts";

export async function checkIn(request: FastifyRequest, reply: FastifyReply) {
  const getProfileSchemaUser = z.object({
    usuario_id: z.string(),
    academia_id: z.string(),
    userLatitude: z.number(),
    userLongitude: z.number(),
  });

  const { academia_id, usuario_id, userLatitude, userLongitude } =
    getProfileSchemaUser.parse(request.body);

  const checkInServices = makeCheckInSevrvices();

  try {
    await checkInServices.execute({
      academia_id,
      usuario_id,
      userLatitude,
      userLongitude,
    });
    return reply.status(200).send();
  } catch (err) {
    if (
      err instanceof ResourceNotFoundError ||
      err instanceof MaxDistanceError ||
      err instanceof MaxNumberCheckInsError
    ) {
      return reply.status(err.statusCode).send({ message: err.message });
    }

    throw err;
  }
}

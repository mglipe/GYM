import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";
import { UserAlreadyExistsError } from "@/services/errors/user-already-exists-error.ts";
import { makeFetchNearbyGymsServices } from "@/services/factories/make-fetch-nearby-gyms-serivces.ts";

export async function fetchNearbyGyms(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const schemaUser = z.object({
    userLatitude: z.coerce.number(),
    userLongitude: z.coerce.number(),
  });

  const { userLatitude, userLongitude } = schemaUser.parse(request.body);

  const fetchNearbyGymServices = makeFetchNearbyGymsServices();

  try {
    const { gyms } = await fetchNearbyGymServices.execute({
      userLatitude,
      userLongitude,
    });
    return reply.status(201).send({ gyms });
  } catch (err) {
    if (err instanceof UserAlreadyExistsError) {
      return reply.status(409).send({ message: err.message });
    }

    throw err;
  }
}

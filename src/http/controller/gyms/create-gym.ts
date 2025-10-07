import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";
import { makeCreateGymSevrvices } from "@/services/factories/make-create-gym-services.ts";

export async function createGym(request: FastifyRequest, reply: FastifyReply) {
  const schemaUser = z.object({
    titulo: z.string(),
    descricao: z.string().nullable(),
    telefone: z.string().nullable(),
    latitude: z.coerce.number().refine((value) => {
      return Math.abs(value) <= 90;
    }),
    logitude: z.coerce.number().refine((value) => {
      return Math.abs(value) <= 180;
    }),
  });

  const { titulo, descricao, telefone, latitude, logitude } = schemaUser.parse(
    request.body
  );

  const createGymServices = makeCreateGymSevrvices();

  const { gym } = await createGymServices.execute({
    titulo,
    descricao,
    telefone,
    latitude,
    logitude,
  });

  return reply.status(201).send({ gymId: gym.id });
}

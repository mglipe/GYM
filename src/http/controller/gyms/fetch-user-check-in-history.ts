import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";
import { UserAlreadyExistsError } from "@/services/errors/user-already-exists-error.ts";
import { makeFetchUserCheckInsHistoryServices } from "@/services/factories/make-fetch-user-check-ins-history-services.ts";

//verify if this way work with swagger integreation

export async function fetchUserCheckInHistory(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const schemaUser = z.object({
    usuario_id: z.string(),
  });

  const schemaPage = z.object({
    page: z.coerce.number(),
  });

  const { usuario_id } = schemaUser.parse(request.params);
  const { page } = schemaPage.parse(request.query);
  console.log(usuario_id);

  const fetchUserCheckInsHistory = makeFetchUserCheckInsHistoryServices();

  try {
    const { checkIns } = await fetchUserCheckInsHistory.execute({
      usuario_id,
      page,
    });
    return reply.status(200).send({ checkIns });
  } catch (err) {
    if (err instanceof UserAlreadyExistsError) {
      return reply.status(409).send({ message: err.message });
    }

    throw err;
  }
}

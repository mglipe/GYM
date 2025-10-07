import { makeGetUSerProfileServices } from "@/services/factories/make-get-user-profile-services.ts";
import type { FastifyRequest, FastifyReply } from "fastify";

export async function getUserProfile(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const getUserProfile = makeGetUSerProfileServices();

  const { user } = await getUserProfile.execute({ userId: request.user.sub });

  return reply.status(200).send({
    user: {
      ...user,
      senha_hash: undefined,
    },
  });
}

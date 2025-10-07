import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";
import { InvalidCredentialError } from "@/services/errors/invalid-creadentials-error.ts";
import { makeAuthenticationServices } from "@/services/factories/make-authentication-services.ts";

export async function authentication(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const authenticationSchemaUser = z.object({
    email: z.email(),
    //add regex with rules like capsLk, number and special character
    senha: z.string().min(8).max(16),
  });

  const { email, senha } = authenticationSchemaUser.parse(request.body);

  const authenticationServices = makeAuthenticationServices();

  try {
    const { user } = await authenticationServices.execute({ email, senha });

    const token = await reply.jwtSign({}, { sign: { sub: user.id } });
    return reply.status(200).send({ token });
  } catch (err) {
    if (err instanceof InvalidCredentialError) {
      return reply.status(409).send({ message: err.message });
    }

    throw err;
  }
}

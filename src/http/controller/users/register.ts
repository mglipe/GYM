import { z } from "zod";
import type { FastifyRequest, FastifyReply } from "fastify";
import { UserAlreadyExistsError } from "@/services/errors/user-already-exists-error.ts";
import { makeRegisterServices } from "@/services/factories/make-register-services.ts";

//verify if this way work with swagger integreation

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const schemaUser = z.object({
    nome: z.string(),
    email: z.email(),
    //add regex with rules like capsLk, number and special character
    senha: z.string().min(8).max(16),
  });

  const { nome, email, senha } = schemaUser.parse(request.body);

  const registerServices = makeRegisterServices();

  try {
    const { user } = await registerServices.execute({ nome, email, senha });
    return reply.status(201).send({ userId: user.id });
  } catch (err) {
    if (err instanceof UserAlreadyExistsError) {
      return reply.status(409).send({ message: err.message });
    }

    throw err;
  }
}

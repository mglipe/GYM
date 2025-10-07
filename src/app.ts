import fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { userRoutes } from "./http/controller/users/routes.ts";
import { ZodError } from "zod";
import fastifyJwt from "@fastify/jwt";
import { env } from "./env/index.ts";
import { gymRoutes } from "./http/controller/gyms/routes.ts";

export const app = fastify().withTypeProvider<ZodTypeProvider>();

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
});

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(userRoutes);
app.register(gymRoutes);

app.setErrorHandler((error, _request, reply) => {
  if (error instanceof ZodError) {
    return reply
      .status(400)
      .send({ message: "Validation error", issues: error.format() });
  }

  if (env.NODE_ENV !== "production") {
    console.error(error);
  } else {
    //send error for observability Datalog/NewRelic/Sentry
  }

  return reply.status(500).send({ message: "Internal Server Error" });
});

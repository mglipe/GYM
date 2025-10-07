import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";
import z from "zod";
//it's not work
dotenvExpand.expand(dotenv.config());

//cria a validação
const envSchema = z.object({
  NODE_ENV: z.enum(["dev", "production", "test"]).default("dev"),
  //coerce recebe algum tipo de dado e converte para o tipo definido
  PORT: z.coerce.number().default(3333),
  POSTGRE_HOSTNAME: z.string(),
  POSTGRES_PORT_NUMBER: z.coerce.number(),
  POSTGRES_USER: z.string(),
  POSTGRES_PASSWORD: z.string(),
  POSTGRES_DB: z.string(),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string(),
});

//executar a validação aonde estão os meus objetos
const _env = envSchema.safeParse(process.env);

if (_env.success === false) {
  console.error("❌ Invalid enviroment variable", _env.error.format());

  throw new Error("Invalid enviroment variable");
}

//traz os dados da minha variável de ambiente
export const env = _env.data;

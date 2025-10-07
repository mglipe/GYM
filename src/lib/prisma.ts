import { PrismaClient } from "../../prisma/generate/prisma/client.js";
import { env } from "@/env/index.ts";

export const prisma = new PrismaClient({
  log: env.NODE_ENV === "dev" ? ["query"] : [],
});

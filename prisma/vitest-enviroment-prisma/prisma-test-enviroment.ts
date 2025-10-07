import "dotenv/config";
import type { Environment } from "vitest/environments";
import { env } from "@/env/index.ts";
import { randomUUID } from "node:crypto";
import { execSync } from "node:child_process";
import { prisma } from "@/lib/prisma.ts";

function generateDatabase(schema: string) {
  if (!env.DATABASE_URL) {
    throw new Error("Please provide a DATABASE_URL");
  }

  const url = new URL(env.DATABASE_URL);

  url.searchParams.set("schemas", schema);

  return url.toString();
}

export default <Environment>{
  name: "prisma",
  transformMode: "ssr",

  async setup() {
    //execute at the same time test end2end
    //create test database
    const schema = randomUUID();
    const databaseURL = generateDatabase(schema);

    env.DATABASE_URL = databaseURL;
    console.log("env: ", env.DATABASE_URL);

    execSync("npm run db:migrate");

    return {
      async teardown() {
        //after execute test end2end, this function is executed
        //delete test database
        await prisma.$executeRawUnsafe(
          `DROP SCHEMA IF EXISTS "${schema}" CASCADE`
        );

        console.log("database deleted with success");
        await prisma.$disconnect();
      },
    };
  },
};

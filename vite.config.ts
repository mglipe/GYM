import { defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";

//plugin allow vitest use globally import
export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    dir: "src",
    workspace: [
      {
        //extends all set up global, only add other set up
        extends: true,
        test: {
          name: "unit",
          dir: "src/services/test",
        },
      },
      {
        extends: true,
        test: {
          name: "e2e",
          dir: "src/http/controller/test",
          environment:
            "./prisma/vitest-enviroment-prisma/prisma-test-enviroment.ts",
          sequence: {
            concurrent: false,
          },
          isolate: true,
        },
      },
    ],
  },
});

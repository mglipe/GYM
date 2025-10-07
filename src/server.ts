import { app } from "./app.ts";
import { env } from "./env/index.ts";
app
  .listen({
    host: "0.0.0.0", //app acessível por front-end ou outras aplicações
    port: env.PORT,
  })
  .then(() => {
    console.log("🟢 server running");
  });

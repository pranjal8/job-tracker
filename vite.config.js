import process from "node:process";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// Runs the /api functions during `npm run dev`. Vercel does this itself in production.
function devApi() {
  return {
    name: "dev-api",
    configureServer(server) {
      // Makes .env values available to server code as process.env
      Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ""));

      server.middlewares.use("/api", async (req, res) => {
        // Inside this function, req.url no longer starts with "/api"
        let file = "applications/[id].ts";
        if (req.url === "/applications") file = "applications/index.ts";
        if (req.url === "/analyze") file = "analyze.ts";

        const handlers = await server.ssrLoadModule(`/api/${file}`);
        const handler = handlers[req.method]; // GET, POST, PATCH or DELETE
        if (!handler) {
          res.statusCode = 405; // method not allowed
          return res.end();
        }

        const chunks = []; // the request body arrives in pieces
        for await (const chunk of req) chunks.push(chunk);

        const response = await handler(
          new Request(`http://localhost${req.originalUrl}`, {
            method: req.method,
            headers: req.headers,
            body: chunks.length ? new Blob(chunks) : undefined,
          }),
        );
        res.statusCode = response.status;
        res.setHeader("content-type", "application/json");
        res.end(await response.text());
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
});

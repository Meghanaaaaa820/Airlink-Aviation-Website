
import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Keep the existing API routes.
app.use("/api", router);

// Serve the Vite frontend in production.
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const frontendDir = path.resolve(
  currentDir,
  "../../..",
  "artifacts",
  "airlink-aviation",
  "dist",
  "public",
);

if (existsSync(path.join(frontendDir, "index.html"))) {
  app.use(express.static(frontendDir));

  // Return the frontend for browser routes, but not unknown API endpoints.
  app.get("/{*path}", (req, res, next) => {
    if (req.path.startsWith("/api/") || req.path === "/api") {
      return next();
    }

    res.sendFile(path.join(frontendDir, "index.html"));
  });
} else {
  logger.warn({ frontendDir }, "Frontend build directory not found");
}

export default app;

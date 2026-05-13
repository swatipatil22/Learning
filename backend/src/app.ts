import cors from "cors";
import express from "express";
import { apiRouter } from "./routes/api.routes.js";
import { healthRouter } from "./routes/health.routes.js";

export function createApp() {
  const app = express();
  app.use(cors({ origin: true }));
  app.use(express.json());
  app.use(healthRouter);
  app.use(apiRouter);
  return app;
}

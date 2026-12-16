import { sql } from "drizzle-orm";
import { Elysia } from "elysia";
import { db } from "./db";

const port = Number(process.env.PORT) || 3000;

const app = new Elysia()
  .get("/", () => ({
    status: "ok",
    message: "ElysiaJS + Drizzle + MySQL server is running",
  }))
  .get("/health", async ({ set }) => {
    if (!process.env.DATABASE_URL) {
      set.status = 503;
      return {
        status: "error",
        database: "unconfigured",
        message: "DATABASE_URL is not configured",
      };
    }

    try {
      await db.execute(sql`SELECT 1`);
      return {
        status: "ok",
        database: "connected",
      };
    } catch (error) {
      set.status = 503;
      return {
        status: "error",
        database: "disconnected",
        message: error instanceof Error ? error.message : "Database connection failed",
      };
    }
  })
  .listen(port);

console.log(`Server running at http://${app.server?.hostname}:${app.server?.port}`);

export { app };

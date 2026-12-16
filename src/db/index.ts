import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

// Avoid passing an empty string to mysql2's URL parser when DATABASE_URL is unset.
export const pool = databaseUrl
  ? mysql.createPool(databaseUrl)
  : mysql.createPool({});

export const db = drizzle({
  client: pool,
  schema,
  mode: "default",
});

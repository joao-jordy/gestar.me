import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://gestarme:gestarme@127.0.0.1:5432/gestarme";

const client = postgres(connectionString, {
  ssl: process.env.DATABASE_SSL === "true" ? "require" : undefined,
  max: 5,
});

export const db = drizzle(client, { schema });

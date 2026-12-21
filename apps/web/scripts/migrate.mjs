import fs from "node:fs/promises";
import path from "node:path";
import postgres from "postgres";

const connectionString =
  process.env.DATABASE_DIRECT_URL ??
  process.env.DATABASE_URL ??
  "postgresql://gestarme:gestarme@127.0.0.1:5432/gestarme";

const sql = postgres(connectionString, {
  ssl: process.env.DATABASE_SSL === "true" ? "require" : undefined,
  max: 1,
});

await sql`
  CREATE TABLE IF NOT EXISTS schema_migrations (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )
`;

const migrationsDir = path.resolve(process.cwd(), "migrations");
const files = (await fs.readdir(migrationsDir))
  .filter((file) => /^\d+.*\.sql$/.test(file))
  .sort();

for (const file of files) {
  const match = /^(\d+)_/.exec(file);
  if (!match) continue;

  const id = Number(match[1]);
  const applied = await sql`SELECT 1 FROM schema_migrations WHERE id = ${id}`;
  if (applied.length > 0) continue;

  const statements = await fs.readFile(path.join(migrationsDir, file), "utf8");
  await sql.begin(async (tx) => {
    await tx.unsafe(statements);
    await tx`
      INSERT INTO schema_migrations (id, name)
      VALUES (${id}, ${file})
    `;
  });
  console.log(`Applied ${file}`);
}

await sql.end();

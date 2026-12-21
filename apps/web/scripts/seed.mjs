import postgres from "postgres";
import bcrypt from "bcryptjs";

const connectionString =
  process.env.DATABASE_DIRECT_URL ??
  process.env.DATABASE_URL ??
  "postgresql://gestarme:gestarme@127.0.0.1:5432/gestarme";
const email = process.env.GESTARME_SEED_EMAIL;
const password = process.env.GESTARME_SEED_PASSWORD;
const role = process.env.GESTARME_SEED_ROLE ?? "ROLE_ADMIN";

if (!email || !password) {
  console.log("Seed skipped: set GESTARME_SEED_EMAIL and GESTARME_SEED_PASSWORD.");
  process.exit(0);
}

const sql = postgres(connectionString, {
  ssl: process.env.DATABASE_SSL === "true" ? "require" : undefined,
  max: 1,
});

const passwordHash = await bcrypt.hash(password, 12);
await sql`
  INSERT INTO usuarios (nome, email, password_hash, role)
  VALUES ('Administrador', ${email}, ${passwordHash}, ${role})
  ON CONFLICT (email) DO UPDATE
  SET nome = EXCLUDED.nome,
      password_hash = EXCLUDED.password_hash,
      role = EXCLUDED.role,
      updated_at = NOW()
`;

console.log(`Seeded administrator ${email}`);
await sql.end();

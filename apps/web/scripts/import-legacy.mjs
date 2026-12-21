import fs from "node:fs/promises";
import postgres from "postgres";

const file = process.argv[2];
const dryRun = process.argv.includes("--dry-run");

if (!file) {
  console.error("Usage: npm run db:import -- <export.json> [--dry-run]");
  process.exit(2);
}

const connectionString =
  process.env.DATABASE_DIRECT_URL ??
  process.env.DATABASE_URL ??
  "postgresql://gestarme:gestarme@127.0.0.1:5432/gestarme";

const sql = postgres(connectionString, {
  ssl: process.env.DATABASE_SSL === "true" ? "require" : undefined,
  max: 1,
});

const source = JSON.parse(await fs.readFile(file, "utf8"));
const gestantes = Array.isArray(source.gestantes) ? source.gestantes : [];

if (dryRun) {
  console.log(JSON.stringify({ gestantes: gestantes.length }, null, 2));
  await sql.end();
  process.exit(0);
}

const [batch] = await sql`
  INSERT INTO import_batches (name, source, status)
  VALUES (${`Legacy import ${new Date().toISOString()}`}, ${file}, 'running')
  RETURNING id
`;

let imported = 0;
let skipped = 0;

for (const gestante of gestantes) {
  const externalId = String(gestante.externalId ?? gestante.id ?? gestante.cpf);
  try {
    const alreadyImported = await sql`
      SELECT 1
      FROM import_records
      WHERE entity_type = 'gestante'
        AND external_id = ${externalId}
        AND status = 'imported'
    `;
    if (alreadyImported.length > 0) {
      skipped += 1;
      continue;
    }
    if (!gestante.fullName || !gestante.cpf || !gestante.rg || !gestante.birthDate ||
        !gestante.email || !gestante.mobile || !gestante.postalCode || !gestante.city ||
        !gestante.profession || !gestante.occupation) {
      throw new Error("Required legacy fields are missing");
    }

    const [target] = await sql`
      INSERT INTO gestantes (
        nome_completo, cpf, rg, data_nascimento, email, celular,
        telefone_fixo, logradouro, numero, complemento, bairro, cep, cidade,
        profissao, ocupacao, nivel_escolaridade, estado_civil, tipo_sanguineo,
        uf, plano_saude
      )
      VALUES (
        ${gestante.fullName}, ${gestante.cpf}, ${gestante.rg},
        ${new Date(`${gestante.birthDate}T12:00:00.000Z`)},
        ${gestante.email}, ${gestante.mobile},
        ${gestante.landline || null}, ${gestante.street || null},
        ${gestante.number || null}, ${gestante.complement || null},
        ${gestante.neighborhood || null}, ${gestante.postalCode},
        ${gestante.city}, ${gestante.profession}, ${gestante.occupation},
        ${gestante.educationLevel || null}, ${gestante.maritalStatus || null},
        ${gestante.bloodType || null}, ${gestante.state || null},
        ${gestante.healthPlan || null}
      )
      ON CONFLICT (cpf) DO UPDATE SET
        nome_completo = EXCLUDED.nome_completo,
        rg = EXCLUDED.rg,
        data_nascimento = EXCLUDED.data_nascimento,
        email = EXCLUDED.email,
        celular = EXCLUDED.celular,
        updated_at = NOW()
      RETURNING id
    `;

    for (const gestacao of gestante.gestacoes ?? []) {
      await sql`
        INSERT INTO gestacoes (
          gestante_id,
          data_ultima_menstruacao,
          data_parto_provavel,
          data_parto_ultrassom,
          observacao
        )
        VALUES (
          ${target.id},
          ${gestacao.lastMenstrualPeriod ? new Date(`${gestacao.lastMenstrualPeriod}T12:00:00.000Z`) : null},
          ${gestacao.probableDeliveryDate ? new Date(`${gestacao.probableDeliveryDate}T12:00:00.000Z`) : null},
          ${gestacao.ultrasoundDeliveryDate ? new Date(`${gestacao.ultrasoundDeliveryDate}T12:00:00.000Z`) : null},
          ${gestacao.observation || null}
        )
      `;
    }

    await sql`
      INSERT INTO import_records (
        batch_id, entity_type, external_id, target_id, status
      )
      VALUES (${batch.id}, 'gestante', ${externalId}, ${target.id}, 'imported')
    `;
    imported += 1;
  } catch (error) {
    await sql`
      INSERT INTO import_records (
        batch_id, entity_type, external_id, status, error
      )
      VALUES (
        ${batch.id}, 'gestante', ${externalId}, 'failed',
        ${error instanceof Error ? error.message : String(error)}
      )
    `;
    skipped += 1;
  }
}

await sql`
  UPDATE import_batches
  SET status = 'completed',
      completed_at = NOW(),
      summary = ${JSON.stringify({ imported, skipped })}
  WHERE id = ${batch.id}
`;

console.log(JSON.stringify({ batchId: batch.id, imported, skipped }));
await sql.end();

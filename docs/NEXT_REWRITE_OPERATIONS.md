# Next.js rewrite: operations and migration

## Local run

```bash
docker start gestarme-postgres || docker run -d --name gestarme-postgres \
  -e POSTGRES_USER=gestarme \
  -e POSTGRES_PASSWORD=gestarme \
  -e POSTGRES_DB=gestarme \
  -p 127.0.0.1:5432:5432 postgres:18-alpine

cd apps/web
cp .env.example .env.local
npm ci
npm run db:migrate
npm run db:seed
npm run dev
```

Open `http://127.0.0.1:3000`.

## Docker Compose

```bash
./scripts/run-next-docker.sh
```

Docker Compose applies migrations before starting the standalone Next server.

## Database migration

Migrations are ordered SQL files in `apps/web/migrations/` and tracked in `schema_migrations`.

```bash
cd apps/web
DATABASE_DIRECT_URL='<Neon direct endpoint>' npm run db:migrate
```

Always use the direct Neon connection for migrations. Never use the transaction-pooler endpoint for Liquibase or migration scripts.

## Legacy data import

The importer does not infer legacy clinical mappings. It accepts an explicit JSON export:

```json
{
  "gestantes": [
    {
      "externalId": "legacy-001",
      "fullName": "Maria de Teste",
      "cpf": "52998224725",
      "rg": "1234567",
      "birthDate": "1990-05-10",
      "email": "maria@example.com",
      "mobile": "11999999999",
      "postalCode": "01001000",
      "city": "São Paulo",
      "profession": "Advogada",
      "occupation": "Autônoma",
      "gestacoes": []
    }
  ]
}
```

Dry-run and import:

```bash
cd apps/web
npm run db:import -- ./scripts/legacy-import.example.json --dry-run
DATABASE_DIRECT_URL='<Neon direct endpoint>' npm run db:import -- ./export.json
```

Before an actual import:

1. Obtain controller approval and a synthetic/exported-data inventory.
2. Map every legacy ID and relationship explicitly.
3. Normalize CPF and CEP.
4. Run on a branch or snapshot and reconcile counts.
5. Review failures in `import_records`.
6. Sign off the migration with the data controller and clinical owner.

Do not include real patient data in repository fixtures or prompt output.

## Neon

Create the PostgreSQL project in `AWS South America (São Paulo), aws-sa-east-1`.

Set application and migration secrets:

```text
DATABASE_URL=<Neon pooled connection>
DATABASE_DIRECT_URL=<Neon direct connection>
SESSION_SECRET=<32+ character random secret>
```

Use `DATABASE_URL` for normal app traffic and `DATABASE_DIRECT_URL` for migrations.

Before production:

- Enable TLS and required account IP allowlists.
- Review Neon DPA, subprocessor and data-residency terms.
- Confirm backup/PITR retention.
- Set project spending and consumption limits.
- Create a separate production database, not a Free preview branch.

## GCP Cloud Run

Create secrets:

```bash
printf '%s' '<pooled URL>' | gcloud secrets create gestarme-database-url --data-file=-
printf '%s' '<direct URL>' | gcloud secrets create gestarme-database-direct-url --data-file=-
openssl rand -base64 48 | gcloud secrets create gestarme-session-secret --data-file=-
```

Build and deploy:

```bash
PROJECT_ID=<project> REGION=southamerica-east1 ./scripts/deploy-gcp.sh
```

The script:

1. Builds and pushes the container.
2. Runs migrations through a Cloud Run Job.
3. Deploys the application with secret-backed environment variables.

The deploy script requires an existing Artifact Registry repository named `gestarme` and the three secrets above.

## Production gates

- Use a real SSO/identity provider or reviewed user provisioning.
- Define all staff roles and record-level access.
- Add field-change audit retention and export controls.
- Test restore/PITR before data cutover.
- Add RPO/RTO, incident contacts and LGPD data-subject request processes.
- Do not expose real patient records through a preview, test or PWA cache.

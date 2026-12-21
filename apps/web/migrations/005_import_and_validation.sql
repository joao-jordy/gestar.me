CREATE TABLE IF NOT EXISTS import_batches (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  source VARCHAR(120) NOT NULL,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  status VARCHAR(30) NOT NULL DEFAULT 'running',
  summary JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS import_records (
  id SERIAL PRIMARY KEY,
  batch_id INTEGER NOT NULL REFERENCES import_batches(id) ON DELETE CASCADE,
  entity_type VARCHAR(80) NOT NULL,
  external_id VARCHAR(120) NOT NULL,
  target_id INTEGER,
  status VARCHAR(30) NOT NULL,
  error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (batch_id, entity_type, external_id)
);

ALTER TABLE gestantes
  ADD CONSTRAINT gestantes_cpf_digits_check
  CHECK (cpf ~ '^[0-9.()-]+$');

ALTER TABLE bebes
  ADD CONSTRAINT bebes_gestational_age_check
  CHECK (idade_gestacional_semanas IS NULL OR idade_gestacional_semanas BETWEEN 20 AND 45),
  ADD CONSTRAINT bebes_weight_check
  CHECK (peso_em_gramas IS NULL OR peso_em_gramas BETWEEN 1 AND 10000),
  ADD CONSTRAINT bebes_height_check
  CHECK (altura_em_centimetros IS NULL OR altura_em_centimetros BETWEEN 1 AND 100),
  ADD CONSTRAINT bebes_capurro_check
  CHECK (capurro_semanas IS NULL OR capurro_semanas BETWEEN 20 AND 45);

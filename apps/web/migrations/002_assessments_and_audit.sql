CREATE TABLE IF NOT EXISTS graus_parentesco (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(80) NOT NULL UNIQUE,
  descricao TEXT
);

CREATE TABLE IF NOT EXISTS antecedentes_saude (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL UNIQUE,
  descricao TEXT
);

CREATE TABLE IF NOT EXISTS avaliacao_antecedentes (
  id SERIAL PRIMARY KEY,
  avaliacao_id INTEGER NOT NULL REFERENCES avaliacoes_gestacao(id) ON DELETE CASCADE,
  antecedente_id INTEGER NOT NULL REFERENCES antecedentes_saude(id) ON DELETE CASCADE,
  grau_parentesco_id INTEGER NOT NULL REFERENCES graus_parentesco(id) ON DELETE RESTRICT,
  UNIQUE (avaliacao_id, antecedente_id, grau_parentesco_id)
);

CREATE TABLE IF NOT EXISTS audit_events (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id INTEGER,
  actor_email VARCHAR(254),
  action VARCHAR(80) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(80) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO graus_parentesco (nome, descricao) VALUES
  ('1º grau', 'Pai, mãe e filhos'),
  ('2º grau', 'Irmãos, avós e netos'),
  ('3º grau', 'Tios, sobrinhos, bisavós e bisnetos')
ON CONFLICT (nome) DO NOTHING;

INSERT INTO antecedentes_saude (nome, descricao) VALUES
  ('Hipertensão arterial', 'Antecedente familiar de hipertensão arterial'),
  ('Diabetes tipo I', 'Antecedente familiar de diabetes tipo I'),
  ('Diabetes tipo II', 'Antecedente familiar de diabetes tipo II'),
  ('Cardiopatia', 'Antecedente familiar cardíaco'),
  ('Asma', 'Antecedente familiar de asma'),
  ('Bronquite asmática', 'Antecedente familiar de bronquite asmática'),
  ('Gravidez gemelar', 'Antecedente familiar de gravidez gemelar')
ON CONFLICT (nome) DO NOTHING;

CREATE INDEX IF NOT EXISTS avaliacao_antecedentes_assessment_idx
  ON avaliacao_antecedentes(avaliacao_id);
CREATE INDEX IF NOT EXISTS audit_events_entity_idx
  ON audit_events(entity_type, entity_id);

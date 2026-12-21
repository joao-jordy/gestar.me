CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'ROLE_USER',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gestantes (
  id SERIAL PRIMARY KEY,
  data_cadastro TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  nome_completo VARCHAR(80) NOT NULL,
  cpf VARCHAR(14) NOT NULL UNIQUE,
  rg VARCHAR(15) NOT NULL,
  data_nascimento TIMESTAMPTZ NOT NULL,
  email VARCHAR(254) NOT NULL,
  celular VARCHAR(20) NOT NULL,
  telefone_fixo VARCHAR(20),
  logradouro VARCHAR(120),
  numero VARCHAR(20),
  complemento VARCHAR(80),
  bairro VARCHAR(80),
  cep VARCHAR(10) NOT NULL,
  cidade VARCHAR(80) NOT NULL,
  profissao VARCHAR(120) NOT NULL,
  ocupacao VARCHAR(120) NOT NULL,
  nivel_escolaridade VARCHAR(120),
  estado_civil VARCHAR(120),
  tipo_sanguineo VARCHAR(30),
  uf VARCHAR(2),
  plano_saude VARCHAR(120),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gestacoes (
  id SERIAL PRIMARY KEY,
  gestante_id INTEGER NOT NULL REFERENCES gestantes(id) ON DELETE CASCADE,
  data_ultima_menstruacao TIMESTAMPTZ,
  data_parto_provavel TIMESTAMPTZ,
  data_parto_ultrassom TIMESTAMPTZ,
  observacao TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS avaliacoes_gestacao (
  id SERIAL PRIMARY KEY,
  gestacao_id INTEGER NOT NULL REFERENCES gestacoes(id) ON DELETE CASCADE,
  data_avaliacao TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  observacao TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bebes (
  id SERIAL PRIMARY KEY,
  gestacao_id INTEGER NOT NULL REFERENCES gestacoes(id) ON DELETE CASCADE,
  nome VARCHAR(120),
  idade_gestacional_semanas INTEGER,
  peso_em_gramas INTEGER,
  altura_em_centimetros INTEGER,
  tipo_sanguineo VARCHAR(30),
  sexo VARCHAR(30),
  apgar VARCHAR(40),
  capurro_semanas INTEGER,
  clampeamento_intervalo_minutos INTEGER,
  observacao TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS registros_parto (
  id SERIAL PRIMARY KEY,
  gestacao_id INTEGER NOT NULL REFERENCES gestacoes(id) ON DELETE CASCADE,
  bebe_id INTEGER NOT NULL REFERENCES bebes(id) ON DELETE CASCADE,
  data_parto TIMESTAMPTZ,
  duracao_em_horas INTEGER,
  via_desejada VARCHAR(80),
  via_realizada VARCHAR(80),
  posicao VARCHAR(80),
  local_nascimento VARCHAR(80),
  hospital VARCHAR(120),
  doula VARCHAR(120),
  obstetra VARCHAR(120),
  pediatra VARCHAR(120),
  observacao TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS gestantes_full_name_idx ON gestantes(nome_completo);
CREATE INDEX IF NOT EXISTS gestantes_cpf_idx ON gestantes(cpf);
CREATE INDEX IF NOT EXISTS gestacoes_gestante_idx ON gestacoes(gestante_id);
CREATE INDEX IF NOT EXISTS avaliacoes_gestacao_idx ON avaliacoes_gestacao(gestacao_id);
CREATE INDEX IF NOT EXISTS bebes_gestacao_idx ON bebes(gestacao_id);
CREATE INDEX IF NOT EXISTS registros_gestacao_idx ON registros_parto(gestacao_id);
CREATE INDEX IF NOT EXISTS registros_bebe_idx ON registros_parto(bebe_id);

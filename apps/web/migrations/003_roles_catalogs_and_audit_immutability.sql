ALTER TABLE usuarios
  ADD COLUMN IF NOT EXISTS ativo BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE usuarios
  DROP CONSTRAINT IF EXISTS usuarios_role_check;

ALTER TABLE usuarios
  ADD CONSTRAINT usuarios_role_check
  CHECK (role IN (
    'ROLE_USER',
    'ROLE_ADMIN',
    'ROLE_SECRETARIA',
    'ROLE_ESPECIALISTA',
    'ROLE_GESTOR'
  ));

CREATE TABLE IF NOT EXISTS catalogos (
  id SERIAL PRIMARY KEY,
  tipo VARCHAR(80) NOT NULL,
  nome VARCHAR(120) NOT NULL,
  codigo VARCHAR(30),
  descricao TEXT,
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (tipo, nome)
);

CREATE INDEX IF NOT EXISTS catalogos_kind_name_idx
  ON catalogos(tipo, nome);

INSERT INTO catalogos (tipo, nome, descricao) VALUES
  ('estado_civil', 'Solteira', NULL),
  ('estado_civil', 'Casada', NULL),
  ('estado_civil', 'União Estável', NULL),
  ('estado_civil', 'Divorciada', NULL),
  ('estado_civil', 'Viúva', NULL),
  ('nivel_escolaridade', 'Fundamental', NULL),
  ('nivel_escolaridade', 'Médio', NULL),
  ('nivel_escolaridade', 'Técnico', NULL),
  ('nivel_escolaridade', 'Superior', NULL),
  ('nivel_escolaridade', 'Pós-Graduação', NULL),
  ('nivel_escolaridade', 'Mestrado', NULL),
  ('nivel_escolaridade', 'Doutorado', NULL),
  ('sexo', 'Masculino', NULL),
  ('sexo', 'Feminino', NULL),
  ('tipo_sanguineo', 'A-', 'Tipo A RH negativo'),
  ('tipo_sanguineo', 'A+', 'Tipo A RH positivo'),
  ('tipo_sanguineo', 'B-', 'Tipo B RH negativo'),
  ('tipo_sanguineo', 'B+', 'Tipo B RH positivo'),
  ('tipo_sanguineo', 'AB-', 'Tipo AB RH negativo'),
  ('tipo_sanguineo', 'AB+', 'Tipo AB RH positivo'),
  ('tipo_sanguineo', 'O-', 'Tipo O RH negativo'),
  ('tipo_sanguineo', 'O+', 'Tipo O RH positivo'),
  ('via_de_parto', 'Cesárea', NULL),
  ('via_de_parto', 'Parto normal', NULL),
  ('posicao_de_parto', 'Litotômica', NULL),
  ('posicao_de_parto', 'Lateral', NULL),
  ('posicao_de_parto', 'Em pé', NULL),
  ('posicao_de_parto', 'Sentada em banqueta', NULL),
  ('posicao_de_parto', 'Semissentada', NULL),
  ('posicao_de_parto', 'Quatro apoios', NULL),
  ('posicao_de_parto', 'De cócoras', NULL),
  ('local_de_nascimento', 'Maternidade', NULL),
  ('local_de_nascimento', 'Hospital', NULL),
  ('local_de_nascimento', 'Residência', NULL),
  ('local_de_nascimento', 'Outros', NULL),
  ('aspecto_recem_nascido', 'Oxigênio inalatório', NULL),
  ('aspecto_recem_nascido', 'Ventilação com pressão positiva', NULL),
  ('aspecto_recem_nascido', 'Manobra de ressuscitação', NULL),
  ('aspecto_recem_nascido', 'Mamou na primeira hora de vida', NULL),
  ('aspecto_recem_nascido', 'Icterícia nas primeiras 48 horas', NULL),
  ('aspecto_recem_nascido', 'Indicação de fototerapia', NULL),
  ('aspecto_recem_nascido', 'Contato pele a pele', NULL),
  ('aspecto_recem_nascido', 'Clampeamento tardio', NULL),
  ('aspecto_recem_nascido', 'Clampeamento imediato', NULL),
  ('aspecto_recem_nascido', 'Internação em UTI neonatal', NULL),
  ('intercorrencia_gestacao', 'Perda de sangue', NULL),
  ('intercorrencia_gestacao', 'Infecção urinária', NULL),
  ('intercorrencia_gestacao', 'Infecção vaginal', NULL),
  ('intercorrencia_gestacao', 'Hiperemese gravídica', NULL),
  ('intercorrencia_gestacao', 'Hipertensão anterior à gestação', NULL),
  ('intercorrencia_parto', 'Com indução', NULL),
  ('intercorrencia_parto', 'Início espontâneo', NULL),
  ('intercorrencia_parto', 'Bolsa rota espontânea', NULL),
  ('intercorrencia_parto', 'Bolsa rompida artificialmente', NULL),
  ('intercorrencia_parto', 'Episiotomia', NULL),
  ('intercorrencia_parto', 'Laceração grau I', NULL),
  ('intercorrencia_parto', 'Laceração grau II', NULL),
  ('intercorrencia_parto', 'Laceração grau III', NULL),
  ('intercorrencia_parto', 'Laceração grau IV', NULL),
  ('indicacao_cesarea', 'Placenta prévia', NULL),
  ('indicacao_cesarea', 'Bebê em situação transversa', NULL),
  ('indicacao_cesarea', 'Herpes ativa', NULL),
  ('indicacao_cesarea', 'Ausência de dilatação', NULL),
  ('indicacao_cesarea', 'Desproporção céfalo-pélvica', NULL),
  ('indicacao_cesarea', 'Parada de progressão', NULL),
  ('indicacao_cesarea', 'Sofrimento fetal agudo', NULL),
  ('indicacao_cesarea', 'Mãe HIV positivo', NULL),
  ('indicacao_cesarea', 'Eclâmpsia', NULL),
  ('indicacao_cesarea', 'Prolapso de cordão', NULL),
  ('indicacao_cesarea', 'Descolamento prematuro de placenta', NULL),
  ('indicacao_cesarea', 'Hemorragia', NULL),
  ('indicacao_cesarea', 'Ligadura de trompas', NULL),
  ('indicacao_cesarea', 'Bolsa rota', NULL),
  ('indicacao_cesarea', 'Circular de cordão', NULL)
ON CONFLICT (tipo, nome) DO NOTHING;

CREATE OR REPLACE FUNCTION prevent_audit_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'audit_events are append-only';
END;
$$;

DROP TRIGGER IF EXISTS audit_events_no_update ON audit_events;
CREATE TRIGGER audit_events_no_update
BEFORE UPDATE OR DELETE ON audit_events
FOR EACH ROW EXECUTE FUNCTION prevent_audit_mutation();

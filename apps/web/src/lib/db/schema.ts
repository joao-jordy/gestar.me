import { index, integer, pgTable, serial, text, timestamp, varchar, bigint, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("usuarios", {
  id: serial("id").primaryKey(),
  name: varchar("nome", { length: 120 }).notNull(),
  email: varchar("email", { length: 254 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 100 }).notNull(),
  role: varchar("role", { length: 30 }).notNull().default("ROLE_USER"),
  active: boolean("ativo").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const catalogs = pgTable(
  "catalogos",
  {
    id: serial("id").primaryKey(),
    kind: varchar("tipo", { length: 80 }).notNull(),
    name: varchar("nome", { length: 120 }).notNull(),
    code: varchar("codigo", { length: 30 }),
    description: text("descricao"),
    active: boolean("ativo").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("catalogos_kind_name_idx").on(table.kind, table.name),
  ],
);

export const gestantes = pgTable(
  "gestantes",
  {
    id: serial("id").primaryKey(),
    registrationDate: timestamp("data_cadastro", { withTimezone: true }).notNull().defaultNow(),
    fullName: varchar("nome_completo", { length: 80 }).notNull(),
    cpf: varchar("cpf", { length: 14 }).notNull().unique(),
    rg: varchar("rg", { length: 15 }).notNull(),
    birthDate: timestamp("data_nascimento", { withTimezone: true }).notNull(),
    email: varchar("email", { length: 254 }).notNull(),
    mobile: varchar("celular", { length: 20 }).notNull(),
    landline: varchar("telefone_fixo", { length: 20 }),
    street: varchar("logradouro", { length: 120 }),
    number: varchar("numero", { length: 20 }),
    complement: varchar("complemento", { length: 80 }),
    neighborhood: varchar("bairro", { length: 80 }),
    postalCode: varchar("cep", { length: 10 }).notNull(),
    city: varchar("cidade", { length: 80 }).notNull(),
    profession: varchar("profissao", { length: 120 }).notNull(),
    occupation: varchar("ocupacao", { length: 120 }).notNull(),
    educationLevel: varchar("nivel_escolaridade", { length: 120 }),
    maritalStatus: varchar("estado_civil", { length: 120 }),
    bloodType: varchar("tipo_sanguineo", { length: 30 }),
    state: varchar("uf", { length: 2 }),
    healthPlan: varchar("plano_saude", { length: 120 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("gestantes_full_name_idx").on(table.fullName),
    index("gestantes_cpf_idx").on(table.cpf),
  ],
);

export const gestacoes = pgTable(
  "gestacoes",
  {
    id: serial("id").primaryKey(),
    gestanteId: integer("gestante_id").notNull(),
    lastMenstrualPeriod: timestamp("data_ultima_menstruacao", { withTimezone: true }),
    probableDeliveryDate: timestamp("data_parto_provavel", { withTimezone: true }),
    ultrasoundDeliveryDate: timestamp("data_parto_ultrassom", { withTimezone: true }),
    observation: text("observacao"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("gestacoes_gestante_idx").on(table.gestanteId)],
);

export const avaliacoesGestacao = pgTable(
  "avaliacoes_gestacao",
  {
    id: serial("id").primaryKey(),
    gestacaoId: integer("gestacao_id").notNull(),
    assessmentDate: timestamp("data_avaliacao", { withTimezone: true }).notNull().defaultNow(),
    notes: text("observacao"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("avaliacoes_gestacao_idx").on(table.gestacaoId)],
);

export const bebês = pgTable(
  "bebes",
  {
    id: serial("id").primaryKey(),
    gestacaoId: integer("gestacao_id").notNull(),
    name: varchar("nome", { length: 120 }),
    gestationalAgeWeeks: integer("idade_gestacional_semanas"),
    weightGrams: integer("peso_em_gramas"),
    heightCm: integer("altura_em_centimetros"),
    bloodType: varchar("tipo_sanguineo", { length: 30 }),
    sex: varchar("sexo", { length: 30 }),
    apgar: varchar("apgar", { length: 40 }),
    capurroWeeks: integer("capurro_semanas"),
    cordClampingMinutes: integer("clampeamento_intervalo_minutos"),
    observation: text("observacao"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("bebes_gestacao_idx").on(table.gestacaoId)],
);

export const registrosParto = pgTable(
  "registros_parto",
  {
    id: serial("id").primaryKey(),
    gestacaoId: integer("gestacao_id").notNull(),
    bebeId: integer("bebe_id").notNull(),
    birthDate: timestamp("data_parto", { withTimezone: true }),
    durationHours: integer("duracao_em_horas"),
    desiredRoute: varchar("via_desejada", { length: 80 }),
    performedRoute: varchar("via_realizada", { length: 80 }),
    position: varchar("posicao", { length: 80 }),
    birthLocation: varchar("local_nascimento", { length: 80 }),
    hospitalName: varchar("hospital", { length: 120 }),
    doulaName: varchar("doula", { length: 120 }),
    obstetricianName: varchar("obstetra", { length: 120 }),
    pediatricianName: varchar("pediatra", { length: 120 }),
    observation: text("observacao"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("registros_gestacao_idx").on(table.gestacaoId),
    index("registros_bebe_idx").on(table.bebeId),
  ],
);

export const grausParentesco = pgTable("graus_parentesco", {
  id: serial("id").primaryKey(),
  name: varchar("nome", { length: 80 }).notNull().unique(),
  description: text("descricao"),
});

export const antecedentesSaude = pgTable("antecedentes_saude", {
  id: serial("id").primaryKey(),
  name: varchar("nome", { length: 120 }).notNull().unique(),
  description: text("descricao"),
});

export const avaliacaoAntecedentes = pgTable(
  "avaliacao_antecedentes",
  {
    id: serial("id").primaryKey(),
    assessmentId: integer("avaliacao_id").notNull(),
    antecedentId: integer("antecedente_id").notNull(),
    kinshipDegreeId: integer("grau_parentesco_id").notNull(),
  },
  (table) => [
    index("avaliacao_antecedentes_assessment_idx").on(table.assessmentId),
  ],
);

export const auditEvents = pgTable(
  "audit_events",
  {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    actorId: integer("actor_id"),
    actorEmail: varchar("actor_email", { length: 254 }),
    action: varchar("action", { length: 80 }).notNull(),
    entityType: varchar("entity_type", { length: 80 }).notNull(),
    entityId: varchar("entity_id", { length: 80 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("audit_events_entity_idx").on(table.entityType, table.entityId),
  ],
);

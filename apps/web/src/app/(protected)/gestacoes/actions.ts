"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import {
  bebês,
  avaliacoesGestacao,
  avaliacaoAntecedentes,
  gestacoes,
  gestantes,
  registrosParto,
} from "@/lib/db/schema";
import { bebeSchema, gestacaoSchema, registroPartoSchema } from "@/lib/validations/gestacao";
import { assessmentSchema } from "@/lib/validation/assessment";
import { recordAudit } from "@/lib/audit";
import { requireClinicalWrite } from "@/lib/auth/authorization";

function dateValue(value: string | undefined) {
  return value ? new Date(`${value}T12:00:00.000Z`) : null;
}

export async function createGestacao(gestanteId: number, formData: FormData) {
  const session = await requireClinicalWrite();
  const [gestante] = await db.select({ id: gestantes.id }).from(gestantes).where(eq(gestantes.id, gestanteId)).limit(1);
  if (!gestante) throw new Error("Gestante não encontrada");
  const input = gestacaoSchema.parse({
    lastMenstrualPeriod: String(formData.get("lastMenstrualPeriod") ?? ""),
    probableDeliveryDate: String(formData.get("probableDeliveryDate") ?? ""),
    ultrasoundDeliveryDate: String(formData.get("ultrasoundDeliveryDate") ?? ""),
    observation: String(formData.get("observation") ?? ""),
  });
  const [created] = await db.insert(gestacoes).values({
    gestanteId,
    lastMenstrualPeriod: dateValue(input.lastMenstrualPeriod),
    probableDeliveryDate: dateValue(input.probableDeliveryDate),
    ultrasoundDeliveryDate: dateValue(input.ultrasoundDeliveryDate),
    observation: input.observation || null,
  }).returning({ id: gestacoes.id });
  await recordAudit(session, "CREATE", "GESTACAO", created.id);
  revalidatePath(`/gestantes/${gestanteId}`);
  redirect(`/gestantes/${gestanteId}`);
}

export async function createBebe(gestacaoId: number, formData: FormData) {
  const session = await requireClinicalWrite();
  const numberValue = (name: string) => {
    const value = String(formData.get(name) ?? "").trim();
    return value || undefined;
  };
  const input = bebeSchema.parse({
    name: String(formData.get("name") ?? ""),
    gestationalAgeWeeks: numberValue("gestationalAgeWeeks"),
    weightGrams: numberValue("weightGrams"),
    heightCm: numberValue("heightCm"),
    bloodType: String(formData.get("bloodType") ?? ""),
    sex: String(formData.get("sex") ?? ""),
    apgar: String(formData.get("apgar") ?? ""),
    capurroWeeks: numberValue("capurroWeeks"),
    cordClampingMinutes: numberValue("cordClampingMinutes"),
    observation: String(formData.get("observation") ?? ""),
  });
  const [created] = await db.insert(bebês).values({
    gestacaoId,
    name: input.name || null,
    gestationalAgeWeeks: input.gestationalAgeWeeks,
    weightGrams: input.weightGrams,
    heightCm: input.heightCm,
    bloodType: input.bloodType || null,
    sex: input.sex || null,
    apgar: input.apgar || null,
    capurroWeeks: input.capurroWeeks,
    cordClampingMinutes: input.cordClampingMinutes,
    observation: input.observation || null,
  }).returning({ id: bebês.id });
  await recordAudit(session, "CREATE", "BEBE", created.id);
  revalidatePath(`/gestacoes/${gestacaoId}`);
  redirect(`/gestacoes/${gestacaoId}`);
}

export async function createRegistroParto(gestacaoId: number, formData: FormData) {
  const session = await requireClinicalWrite();
  const numberValue = (name: string) => {
    const value = String(formData.get(name) ?? "").trim();
    return value || undefined;
  };
  const input = registroPartoSchema.parse({
    bebeId: String(formData.get("bebeId") ?? ""),
    birthDate: String(formData.get("birthDate") ?? ""),
    durationHours: numberValue("durationHours"),
    desiredRoute: String(formData.get("desiredRoute") ?? ""),
    performedRoute: String(formData.get("performedRoute") ?? ""),
    position: String(formData.get("position") ?? ""),
    birthLocation: String(formData.get("birthLocation") ?? ""),
    hospitalName: String(formData.get("hospitalName") ?? ""),
    doulaName: String(formData.get("doulaName") ?? ""),
    obstetricianName: String(formData.get("obstetricianName") ?? ""),
    pediatricianName: String(formData.get("pediatricianName") ?? ""),
    observation: String(formData.get("observation") ?? ""),
  });
  const [babyInGestacao] = await db
    .select({ id: bebês.id, gestacaoId: bebês.gestacaoId })
    .from(bebês)
    .where(eq(bebês.id, input.bebeId))
    .limit(1);
  if (!babyInGestacao || babyInGestacao.gestacaoId !== gestacaoId) {
    throw new Error("O bebê não pertence a esta gestação");
  }
  const [created] = await db.insert(registrosParto).values({
    gestacaoId,
    bebeId: input.bebeId,
    birthDate: dateValue(input.birthDate),
    durationHours: input.durationHours,
    desiredRoute: input.desiredRoute || null,
    performedRoute: input.performedRoute || null,
    position: input.position || null,
    birthLocation: input.birthLocation || null,
    hospitalName: input.hospitalName || null,
    doulaName: input.doulaName || null,
    obstetricianName: input.obstetricianName || null,
    pediatricianName: input.pediatricianName || null,
    observation: input.observation || null,
  }).returning({ id: registrosParto.id });
  await recordAudit(session, "CREATE", "REGISTRO_PARTO", created.id);
  revalidatePath(`/gestacoes/${gestacaoId}`);
  redirect(`/gestacoes/${gestacaoId}`);
}

export async function createAssessment(gestacaoId: number, formData: FormData) {
  const session = await requireClinicalWrite();
  const input = assessmentSchema.parse({
    assessmentDate: String(formData.get("assessmentDate") ?? ""),
    notes: String(formData.get("notes") ?? ""),
    antecedentId: String(formData.get("antecedentId") ?? ""),
    kinshipDegreeId: String(formData.get("kinshipDegreeId") ?? ""),
  });

  const [assessment] = await db.insert(avaliacoesGestacao).values({
    gestacaoId,
    assessmentDate: new Date(`${input.assessmentDate}T12:00:00.000Z`),
    notes: input.notes || null,
  }).returning({ id: avaliacoesGestacao.id });

  await db.insert(avaliacaoAntecedentes).values({
    assessmentId: assessment.id,
    antecedentId: input.antecedentId,
    kinshipDegreeId: input.kinshipDegreeId,
  });

  await recordAudit(session, "CREATE", "AVALIACAO_GESTACAO", assessment.id);
  revalidatePath(`/gestacoes/${gestacaoId}`);
  redirect(`/gestacoes/${gestacaoId}`);
}

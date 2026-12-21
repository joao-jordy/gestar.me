"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { bebês, gestacoes, registrosParto } from "@/lib/db/schema";
import { bebeSchema, gestacaoSchema, registroPartoSchema } from "@/lib/validations/gestacao";

async function requireUser() {
  const session = await getSession();
  if (!session) throw new Error("Não autorizado");
  return session;
}

function dateValue(value: string | undefined) {
  return value ? new Date(`${value}T12:00:00.000Z`) : null;
}

export async function createGestacao(gestanteId: number, formData: FormData) {
  await requireUser();
  const input = gestacaoSchema.parse({
    lastMenstrualPeriod: String(formData.get("lastMenstrualPeriod") ?? ""),
    probableDeliveryDate: String(formData.get("probableDeliveryDate") ?? ""),
    ultrasoundDeliveryDate: String(formData.get("ultrasoundDeliveryDate") ?? ""),
    observation: String(formData.get("observation") ?? ""),
  });
  await db.insert(gestacoes).values({
    gestanteId,
    lastMenstrualPeriod: dateValue(input.lastMenstrualPeriod),
    probableDeliveryDate: dateValue(input.probableDeliveryDate),
    ultrasoundDeliveryDate: dateValue(input.ultrasoundDeliveryDate),
    observation: input.observation || null,
  });
  revalidatePath(`/gestantes/${gestanteId}`);
  redirect(`/gestantes/${gestanteId}`);
}

export async function createBebe(gestacaoId: number, formData: FormData) {
  await requireUser();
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
  await db.insert(bebês).values({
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
  });
  revalidatePath(`/gestacoes/${gestacaoId}`);
  redirect(`/gestacoes/${gestacaoId}`);
}

export async function createRegistroParto(gestacaoId: number, formData: FormData) {
  await requireUser();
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
  await db.insert(registrosParto).values({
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
  });
  revalidatePath(`/gestacoes/${gestacaoId}`);
  redirect(`/gestacoes/${gestacaoId}`);
}

"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { gestantes } from "@/lib/db/schema";
import { gestanteSchema } from "@/lib/validations/gestante";
import { recordAudit } from "@/lib/audit";

function formValue(formData: FormData, name: string) {
  return String(formData.get(name) ?? "");
}

function parseGestante(formData: FormData) {
  return gestanteSchema.parse({
    fullName: formValue(formData, "fullName"),
    cpf: formValue(formData, "cpf"),
    rg: formValue(formData, "rg"),
    birthDate: formValue(formData, "birthDate"),
    email: formValue(formData, "email"),
    mobile: formValue(formData, "mobile"),
    landline: formValue(formData, "landline"),
    street: formValue(formData, "street"),
    number: formValue(formData, "number"),
    complement: formValue(formData, "complement"),
    neighborhood: formValue(formData, "neighborhood"),
    postalCode: formValue(formData, "postalCode"),
    city: formValue(formData, "city"),
    profession: formValue(formData, "profession"),
    occupation: formValue(formData, "occupation"),
    educationLevel: formValue(formData, "educationLevel"),
    maritalStatus: formValue(formData, "maritalStatus"),
    bloodType: formValue(formData, "bloodType"),
    state: formValue(formData, "state"),
    healthPlan: formValue(formData, "healthPlan"),
  });
}

function values(input: ReturnType<typeof gestanteSchema.parse>) {
  return {
    fullName: input.fullName,
    cpf: input.cpf,
    rg: input.rg,
    birthDate: new Date(`${input.birthDate}T12:00:00.000Z`),
    email: input.email,
    mobile: input.mobile,
    landline: input.landline || null,
    street: input.street || null,
    number: input.number || null,
    complement: input.complement || null,
    neighborhood: input.neighborhood || null,
    postalCode: input.postalCode,
    city: input.city,
    profession: input.profession,
    occupation: input.occupation,
    educationLevel: input.educationLevel || null,
    maritalStatus: input.maritalStatus || null,
    bloodType: input.bloodType || null,
    state: input.state || null,
    healthPlan: input.healthPlan || null,
  };
}

async function requireUser() {
  const session = await getSession();
  if (!session) throw new Error("Não autorizado");
  return session;
}

export async function createGestante(formData: FormData) {
  const session = await requireUser();
  const input = parseGestante(formData);
  const [created] = await db.insert(gestantes).values(values(input)).returning({ id: gestantes.id });
  await recordAudit(session, "CREATE", "GESTANTE", created.id);
  revalidatePath("/gestantes");
  redirect("/gestantes");
}

export async function updateGestante(id: number, formData: FormData) {
  const session = await requireUser();
  const input = parseGestante(formData);
  await db
    .update(gestantes)
    .set({ ...values(input), updatedAt: new Date() })
    .where(eq(gestantes.id, id));
  await recordAudit(session, "UPDATE", "GESTANTE", id);
  revalidatePath("/gestantes");
  redirect("/gestantes");
}

export async function deleteGestante(id: number) {
  const session = await requireUser();
  if (session.role !== "ROLE_ADMIN") throw new Error("Permissão insuficiente");
  await db.delete(gestantes).where(eq(gestantes.id, id));
  await recordAudit(session, "DELETE", "GESTANTE", id);
  revalidatePath("/gestantes");
  redirect("/gestantes");
}

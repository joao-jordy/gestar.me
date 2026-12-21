import { z } from "zod";
import { isValidCpf, normalizeCep, normalizeCpf } from "@/lib/validation/brazil";

export const gestanteSchema = z.object({
  fullName: z.string().trim().min(3).max(80),
  cpf: z
    .string()
    .trim()
    .refine(isValidCpf, "CPF inválido")
    .transform(normalizeCpf),
  rg: z.string().trim().min(3).max(15),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  email: z.string().trim().email().max(254),
  mobile: z.string().trim().min(8).max(20),
  landline: z.string().trim().max(20).optional().default(""),
  street: z.string().trim().max(120).optional().default(""),
  number: z.string().trim().max(20).optional().default(""),
  complement: z.string().trim().max(80).optional().default(""),
  neighborhood: z.string().trim().max(80).optional().default(""),
  postalCode: z
    .string()
    .trim()
    .transform(normalizeCep)
    .refine((value) => /^\d{5}-\d{3}$/.test(value), "CEP inválido"),
  city: z.string().trim().min(2).max(80),
  profession: z.string().trim().min(2).max(120),
  occupation: z.string().trim().min(2).max(120),
  educationLevel: z.string().trim().max(120).optional().default(""),
  maritalStatus: z.string().trim().max(120).optional().default(""),
  bloodType: z.string().trim().max(30).optional().default(""),
  state: z.string().trim().length(2).optional().or(z.literal("")).default(""),
  healthPlan: z.string().trim().max(120).optional().default(""),
});

export type GestanteInput = z.infer<typeof gestanteSchema>;

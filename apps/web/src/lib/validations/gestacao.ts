import { z } from "zod";

export const gestacaoSchema = z.object({
  lastMenstrualPeriod: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  probableDeliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  ultrasoundDeliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  observation: z.string().max(5000).optional().default(""),
});

export const bebeSchema = z.object({
  name: z.string().max(120).optional().default(""),
  gestationalAgeWeeks: z.coerce.number().int().min(20).max(45).optional(),
  weightGrams: z.coerce.number().int().min(1).max(10000).optional(),
  heightCm: z.coerce.number().int().min(1).max(100).optional(),
  bloodType: z.string().max(30).optional().default(""),
  sex: z.string().max(30).optional().default(""),
  apgar: z.string().max(40).optional().default(""),
  capurroWeeks: z.coerce.number().int().min(20).max(45).optional(),
  cordClampingMinutes: z.coerce.number().int().min(0).max(1000).optional(),
  observation: z.string().max(5000).optional().default(""),
});

export const registroPartoSchema = z.object({
  bebeId: z.coerce.number().int().positive(),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  durationHours: z.coerce.number().int().min(0).max(168).optional(),
  desiredRoute: z.string().max(80).optional().default(""),
  performedRoute: z.string().max(80).optional().default(""),
  position: z.string().max(80).optional().default(""),
  birthLocation: z.string().max(80).optional().default(""),
  hospitalName: z.string().max(120).optional().default(""),
  doulaName: z.string().max(120).optional().default(""),
  obstetricianName: z.string().max(120).optional().default(""),
  pediatricianName: z.string().max(120).optional().default(""),
  observation: z.string().max(5000).optional().default(""),
});

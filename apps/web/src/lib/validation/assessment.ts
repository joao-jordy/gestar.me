import { z } from "zod";

export const assessmentSchema = z.object({
  assessmentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string().max(5000).optional().default(""),
  antecedentId: z.coerce.number().int().positive(),
  kinshipDegreeId: z.coerce.number().int().positive(),
});

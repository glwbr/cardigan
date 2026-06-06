import { z } from "zod";

import { ZPetSpeciesSchema } from "./pet-species.enum";
import { ZPetStatusSchema } from "./pet-status.enum";

export const ZPetSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(1).max(120),
  status: ZPetStatusSchema,
  species: ZPetSpeciesSchema,
  birthDate: z.iso.date(),
  weightKg: z.number().min(0).optional(),
  ownerName: z.string().trim().min(1).max(120),
  ownerEmail: z.email(),
});

export type TPet = z.infer<typeof ZPetSchema>;

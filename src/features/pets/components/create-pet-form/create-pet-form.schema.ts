import { z } from "zod";

import { ZPetSpeciesSchema } from "../../model/pet-species.enum";
import { ZPetStatusSchema } from "../../model/pet-status.enum";

export const ZCreatePetBasicsSchema = z.object({
  name: z.string().trim().min(1).max(120),
  species: ZPetSpeciesSchema,
});

export const ZCreatePetDetailsSchema = z.object({
  birthDate: z.iso.date(),
  status: ZPetStatusSchema,
});

export const ZCreatePetOwnerSchema = z.object({
  ownerName: z.string().trim().min(1).max(120),
  ownerEmail: z.email(),
});

export const ZCreatePetFormSchema = ZCreatePetBasicsSchema.extend(ZCreatePetDetailsSchema.shape).extend(
  ZCreatePetOwnerSchema.shape,
);

export type TCreatePetFormValue = z.infer<typeof ZCreatePetFormSchema>;

export const ZCreatePetReviewSchema = ZCreatePetFormSchema;

import { z } from "zod";

export const ZPetDetailsParamsSchema = z.object({
  petId: z.uuid(),
});

export type TPetDetailsParams = z.infer<typeof ZPetDetailsParamsSchema>;

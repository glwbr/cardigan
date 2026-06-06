import { z } from "zod";

import { ZPetStatusSchema } from "../../model/pet-status.enum";

export const ZPetFormSchema = z.object({
  name: z.string().trim().min(1).max(120),
  status: ZPetStatusSchema,
});

export type TPetFormValue = z.infer<typeof ZPetFormSchema>;

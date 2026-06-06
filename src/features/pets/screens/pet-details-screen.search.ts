import { z } from "zod";

export const ZPetDetailsTabSchema = z.enum(["overview", "history"]);

export const ZPetDetailsSearchSchema = z.object({
  tab: ZPetDetailsTabSchema.default("overview"),
});

export type TPetDetailsSearch = z.infer<typeof ZPetDetailsSearchSchema>;

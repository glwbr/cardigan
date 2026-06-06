import { z } from "zod";

export const ZPetStatusSchema = z.enum(["active", "pending", "archived"]);

export type TPetStatus = z.infer<typeof ZPetStatusSchema>;

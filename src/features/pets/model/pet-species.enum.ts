import { z } from "zod";

export const ZPetSpeciesSchema = z.enum(["dog", "cat", "rabbit", "other"]);

export type TPetSpecies = z.infer<typeof ZPetSpeciesSchema>;

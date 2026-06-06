import { z } from "zod";

export const ZIdParamSchema = z.object({
  id: z.uuid(),
});

export type TIdParam = z.infer<typeof ZIdParamSchema>;

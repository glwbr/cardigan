import { z } from "zod";

const ZEnvSchema = z.object({
  API_BASE_URL: z.url().default("http://localhost:3000/api"),
});

export type TEnv = z.infer<typeof ZEnvSchema>;

export const env: TEnv = ZEnvSchema.parse({
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
});

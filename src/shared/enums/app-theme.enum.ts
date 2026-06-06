import { z } from "zod";

export const ZAppThemeSchema = z.enum(["light", "dark"]);

export type TAppTheme = z.infer<typeof ZAppThemeSchema>;

import React from "react";
import { z } from "zod";

const THEME_STORAGE_KEY = "theme";

export const ZThemeSchema = z.enum(["light", "dark"]);
export type TTheme = z.infer<typeof ZThemeSchema>;

const readInitialTheme = (): TTheme => {
  if (typeof document === "undefined") {
    return "light";
  }
  const attr = document.documentElement.getAttribute("data-theme");
  const parsed = ZThemeSchema.safeParse(attr);
  return parsed.success ? parsed.data : "light";
};

/**
 * Reads / writes the `data-theme` attribute on <html> and persists the choice
 * to localStorage. The initial value is set by the inline script in index.html
 * (avoids FOUC on first paint).
 */
export const useTheme = () => {
  const [theme, setThemeState] = React.useState<TTheme>(readInitialTheme);

  const setTheme = React.useCallback((next: TTheme) => {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* localStorage unavailable — ignore */
    }
    setThemeState(next);
  }, []);

  const toggle = React.useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return { theme, setTheme, toggle };
};

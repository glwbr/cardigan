import { Moon, Sun } from "lucide-react";

import * as m from "@/generated/paraglide/messages.js";

import { Button } from "../button/button";

import { useTheme } from "./use-theme";

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? m.theme_switch_to_light() : m.theme_switch_to_dark();

  return (
    <Button aria-label={label} onClick={toggle} size="icon" title={label} type="button" variant="ghost">
      {isDark ? <Sun aria-hidden="true" className="h-4 w-4" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
    </Button>
  );
};

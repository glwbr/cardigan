import type { QueryClient } from "@tanstack/react-query";
import { Link, Outlet, createRootRouteWithContext } from "@tanstack/react-router";

import * as m from "@/generated/paraglide/messages.js";
import { getLocale } from "@/shared/i18n/routing";
import { PawMark } from "@/shared/ui/brand/paw-mark";
import { LanguageSwitcher } from "@/shared/ui/language-switcher/language-switcher";
import { ThemeToggle } from "@/shared/ui/theme-toggle/theme-toggle";
import { Toaster } from "@/shared/ui/toast/toast";

type TRouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<TRouterContext>()({
  beforeLoad: () => {
    document.documentElement.lang = getLocale();
  },
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-105 bg-[radial-gradient(ellipse_60%_60%_at_top,oklch(0.72_0.18_45/0.18),transparent_60%),radial-gradient(ellipse_40%_40%_at_80%_10%,oklch(0.78_0.14_190/0.18),transparent_60%)]"
      />

      <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link
            className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
            to="/"
          >
            <PawMark className="h-6 w-6 text-primary" />
            {m.app_title()}
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <Outlet />

      <Toaster />
    </div>
  );
}

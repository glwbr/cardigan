import type React from "react";

import { cn } from "@/shared/lib/cn";

type TPageShellProps = {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
};

export const PageShell = ({ children, className, title, description, actions }: TPageShellProps) => {
  const hasHeader = Boolean(title || description || actions);

  return (
    <main className={cn("mx-auto max-w-5xl px-4 py-10", className)}>
      {hasHeader && (
        <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-1">
            {title && <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>}
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </header>
      )}
      {children}
    </main>
  );
};

import type React from "react";

import { cn } from "@/shared/lib/cn";

type TDivProps = React.HTMLAttributes<HTMLDivElement>;

export const Card = ({ className, ...props }: TDivProps) => (
  <div
    className={cn(
      "rounded-lg border border-border bg-card text-card-foreground shadow-card transition-[box-shadow,transform]",
      className,
    )}
    {...props}
  />
);

export const CardHeader = ({ className, ...props }: TDivProps) => (
  <div className={cn("flex flex-col gap-1.5 p-6 pb-3", className)} {...props} />
);

type THeadingProps = React.HTMLAttributes<HTMLHeadingElement>;

export const CardTitle = ({ className, ...props }: THeadingProps) => (
  <h3 className={cn("text-lg font-semibold leading-none tracking-tight text-card-foreground", className)} {...props} />
);

export const CardDescription = ({ className, ...props }: TDivProps) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props} />
);

export const CardContent = ({ className, ...props }: TDivProps) => (
  <div className={cn("p-6 pt-0", className)} {...props} />
);

export const CardFooter = ({ className, ...props }: TDivProps) => (
  <div className={cn("flex items-center p-6 pt-0", className)} {...props} />
);

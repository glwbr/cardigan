import type React from "react";

import { cn } from "@/shared/lib/cn";

type TFormMessageProps = {
  id?: string;
  children?: React.ReactNode;
  className?: string;
};

export const FormMessage = ({ id, children, className }: TFormMessageProps) => {
  if (!children) return null;

  return (
    <p className={cn("text-xs text-destructive", className)} id={id} role="alert">
      {children}
    </p>
  );
};

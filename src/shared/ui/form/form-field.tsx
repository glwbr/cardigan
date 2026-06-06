import type React from "react";

import { cn } from "@/shared/lib/cn";

type TFormFieldProps = {
  children: React.ReactNode;
  className?: string;
};

export const FormField = ({ children, className }: TFormFieldProps) => {
  return <div className={cn("grid gap-1.5", className)}>{children}</div>;
};

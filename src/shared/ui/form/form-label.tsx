import type React from "react";

import { cn } from "@/shared/lib/cn";

type TFormLabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const FormLabel = ({ className, ...props }: TFormLabelProps) => {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: htmlFor is passed via spread props
    <label className={cn("text-sm font-medium text-foreground", className)} {...props} />
  );
};

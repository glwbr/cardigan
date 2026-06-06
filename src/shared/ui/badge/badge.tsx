import type { VariantProps } from "class-variance-authority";
import type React from "react";

import { cn } from "@/shared/lib/cn";

import { badgeVariants } from "./badge.variants";

type TBadgeProps = React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export const Badge = ({ className, variant, ...props }: TBadgeProps) => (
  <span className={cn(badgeVariants({ variant, className }))} {...props} />
);

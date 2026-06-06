import type React from "react";

import { cn } from "@/shared/lib/cn";

type TSkeletonProps = React.HTMLAttributes<HTMLDivElement>;

export const Skeleton = ({ className, ...props }: TSkeletonProps) => (
  <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-muted/70", className)} {...props} />
);

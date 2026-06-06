import { Slot } from "@radix-ui/react-slot";
import type { VariantProps } from "class-variance-authority";
import type React from "react";

import { cn } from "@/shared/lib/cn";

import { buttonVariants } from "./button.variants";

type TButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

export const Button = ({ className, variant, size, asChild = false, ...props }: TButtonProps) => {
  const Component = asChild ? Slot : "button";

  return <Component className={cn(buttonVariants({ variant, size, className }))} {...props} />;
};

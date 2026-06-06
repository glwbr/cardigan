import { cn } from "@/shared/lib/cn";

type TSpinnerProps = {
  className?: string;
};

export const Spinner = ({ className }: TSpinnerProps) => {
  return (
    <div
      aria-label="Loading"
      className={cn("h-6 w-6 animate-spin rounded-full border-2 border-border border-t-primary", className)}
      role="status"
    />
  );
};

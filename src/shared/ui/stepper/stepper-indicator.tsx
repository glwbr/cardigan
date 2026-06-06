import { cn } from "@/shared/lib/cn";
import { useStepperContext } from "./stepper-context";

type TStepperIndicatorProps = {
  readonly className?: string;
  readonly onStepClick?: (stepId: string) => void;
};

type TStepVisualStatus = "past" | "active" | "upcoming";

const statusStyles: Record<TStepVisualStatus, string> = {
  past: "border-primary bg-primary/10 text-primary",
  active: "border-primary bg-primary text-primary-foreground",
  upcoming: "border-border bg-card text-muted-foreground",
};

export const StepperIndicator = ({ className, onStepClick }: TStepperIndicatorProps) => {
  const { state, goTo } = useStepperContext();

  const handleClick = (stepId: string) => {
    if (onStepClick) {
      onStepClick(stepId);
      return;
    }
    void goTo(stepId);
  };

  return (
    <ol aria-label="Progress" className={cn("flex items-center gap-2", className)}>
      {state.steps.map((step, index) => {
        const status: TStepVisualStatus =
          index < state.currentIndex ? "past" : index === state.currentIndex ? "active" : "upcoming";
        const isActive = status === "active";

        return (
          <li key={step.id} className="flex items-center gap-2">
            <button
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                statusStyles[status],
              )}
              onClick={() => handleClick(step.id)}
              type="button"
            >
              {status === "past" ? "✓" : index + 1}
            </button>
            <span className={cn("text-sm", isActive ? "font-medium text-foreground" : "text-muted-foreground")}>
              {step.label}
            </span>
            {index < state.steps.length - 1 && <span aria-hidden="true" className="h-px w-6 bg-border sm:w-10" />}
          </li>
        );
      })}
    </ol>
  );
};

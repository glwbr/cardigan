import { Button } from "@/shared/ui/button/button";
import { useStepperContext } from "./stepper-context";

type TStepperControlsProps = {
  readonly onFinish?: () => void | Promise<void>;
  readonly nextLabel?: string;
  readonly backLabel?: string;
  readonly finishLabel?: string;
  readonly isSubmitting?: boolean;
  readonly className?: string;
};

export const StepperControls = ({
  onFinish,
  nextLabel = "Next",
  backLabel = "Back",
  finishLabel = "Submit",
  isSubmitting,
  className,
}: TStepperControlsProps) => {
  const { state, next, back } = useStepperContext();

  const handleNext = () => {
    if (state.isLast) {
      void onFinish?.();
      return;
    }
    void next();
  };

  const handleBack = () => {
    void back();
  };

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-2">
        <Button disabled={!state.canGoBack || isSubmitting} onClick={handleBack} type="button" variant="outline">
          {backLabel}
        </Button>
        <Button disabled={isSubmitting} onClick={handleNext} type="button">
          {state.isLast ? finishLabel : nextLabel}
        </Button>
      </div>
    </div>
  );
};

import type React from "react";

import { useStepperContext } from "./stepper-context";

type TStepperContentProps = {
  readonly stepId: string;
  readonly children: React.ReactNode;
  readonly keepMounted?: boolean;
  readonly className?: string;
};

export const StepperContent = ({ stepId, children, keepMounted = false, className }: TStepperContentProps) => {
  const { state } = useStepperContext();
  const isActive = state.currentStepId === stepId;

  if (!isActive && !keepMounted) return null;

  return (
    <section
      aria-hidden={!isActive}
      className={className}
      data-state={isActive ? "active" : "inactive"}
      hidden={!isActive}
      id={`stepper-panel-${stepId}`}
      role="tabpanel"
    >
      {children}
    </section>
  );
};

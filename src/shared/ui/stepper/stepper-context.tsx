import React from "react";

import type { TStepperApi } from "./stepper.types";

type TStepperContextValue = TStepperApi<string>;

const StepperContext = React.createContext<TStepperContextValue | null>(null);

type TStepperProviderProps<TId extends string> = {
  readonly api: TStepperApi<TId>;
  readonly children: React.ReactNode;
};

export const StepperProvider = <TId extends string>({ api, children }: TStepperProviderProps<TId>) => {
  return <StepperContext.Provider value={api as unknown as TStepperContextValue}>{children}</StepperContext.Provider>;
};

export const useStepperContext = <TId extends string = string>(): TStepperApi<TId> => {
  const ctx = React.useContext(StepperContext);
  if (!ctx) {
    throw new Error("useStepperContext must be used inside a <StepperProvider>.");
  }
  return ctx as unknown as TStepperApi<TId>;
};

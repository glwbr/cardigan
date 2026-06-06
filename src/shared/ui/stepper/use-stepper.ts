import React from "react";

import type {
  TStepperApi,
  TStepperChangeSource,
  TStepperState,
  TStepperStep,
  TUseStepperConfig,
} from "./stepper.types";

const indexOfStep = <TId extends string>(steps: ReadonlyArray<TStepperStep<TId>>, id: TId): number =>
  steps.findIndex((s) => s.id === id);

const clampIndex = (index: number, total: number): number => Math.max(0, Math.min(index, total - 1));

const stepAt = <TId extends string>(steps: ReadonlyArray<TStepperStep<TId>>, index: number): TStepperStep<TId> => {
  const step = steps[index];
  if (!step) {
    throw new Error(`useStepper: no step at index ${index} (steps length: ${steps.length}).`);
  }
  return step;
};

export const useStepper = <TId extends string>(config: TUseStepperConfig<TId>): TStepperApi<TId> => {
  const { steps, canExitStep, onStepChange } = config;
  if (steps.length === 0) {
    throw new Error("useStepper requires at least one step.");
  }

  const isControlled = config.mode === "controlled";
  const firstStep = stepAt(steps, 0);

  const [internalStepId, setInternalStepId] = React.useState<TId>(() => {
    if (config.mode !== "uncontrolled") return firstStep.id;
    if (!config.defaultStepId) return firstStep.id;
    return indexOfStep(steps, config.defaultStepId) >= 0 ? config.defaultStepId : firstStep.id;
  });

  const rawCurrentId = isControlled ? config.currentStepId : internalStepId;
  const rawIndex = indexOfStep(steps, rawCurrentId);

  if (isControlled && rawIndex < 0) {
    throw new Error(`useStepper: controlled currentStepId "${rawCurrentId}" is not in steps.`);
  }

  const currentIndex = rawIndex >= 0 ? rawIndex : 0;
  const currentStep = stepAt(steps, currentIndex);
  const currentStepId = currentStep.id;

  const commit = React.useCallback(
    (nextId: TId, source: TStepperChangeSource, fromId: TId) => {
      if (!isControlled) setInternalStepId(nextId);
      onStepChange?.(nextId, { source, from: fromId, to: nextId });
    },
    [isControlled, onStepChange],
  );

  const navigateTo = React.useCallback(
    async (targetIndex: number, source: TStepperChangeSource) => {
      const to = clampIndex(targetIndex, steps.length);
      const fromId = currentStepId;
      const toId = stepAt(steps, to).id;

      if (fromId === toId) return;

      if (canExitStep) {
        const allowed = await canExitStep({ from: fromId, to: toId });
        if (!allowed) return;
      }

      commit(toId, source, fromId);
    },
    [canExitStep, commit, currentStepId, steps],
  );

  const next = React.useCallback(async () => {
    await navigateTo(currentIndex + 1, "next");
  }, [currentIndex, navigateTo]);

  const back = React.useCallback(async () => {
    await navigateTo(currentIndex - 1, "back");
  }, [currentIndex, navigateTo]);

  const goTo = React.useCallback(
    async (id: TId) => {
      const idx = indexOfStep(steps, id);
      if (idx < 0) return;
      await navigateTo(idx, "goTo");
    },
    [navigateTo, steps],
  );

  const state = React.useMemo<TStepperState<TId>>(() => {
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === steps.length - 1;
    return {
      steps,
      currentStepId,
      currentIndex,
      isFirst,
      isLast,
      canGoBack: !isFirst,
      canGoNext: !isLast,
    };
  }, [currentIndex, currentStepId, steps]);

  return React.useMemo<TStepperApi<TId>>(() => ({ state, next, back, goTo }), [back, goTo, next, state]);
};

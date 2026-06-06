import { useStore } from "@tanstack/react-form";
import React from "react";

import { useAppForm } from "@/shared/forms/create-app-form";
import { useStepper } from "@/shared/ui/stepper";

import {
  type TCreatePetStepId,
  createPetFormDefaultValues,
  createPetFormSteps,
  createPetFormValidators,
  createPetStepSliceSchemas,
} from "../components/create-pet-form/create-pet-form.constants";
import { useCreatePet } from "./use-create-pet";

type TUseCreatePetFormOptions = {
  readonly initialStepId?: TCreatePetStepId;
  readonly onStepChange?: (id: TCreatePetStepId) => void;
  readonly onSubmitted?: () => void;
};

const stepIndex = (id: TCreatePetStepId): number => createPetFormSteps.findIndex((s) => s.id === id);

export const useCreatePetForm = (options: TUseCreatePetFormOptions = {}) => {
  const { initialStepId, onStepChange, onSubmitted } = options;
  const createPet = useCreatePet();

  const form = useAppForm({
    defaultValues: createPetFormDefaultValues,
    validators: createPetFormValidators,
    onSubmit: async ({ value }) => {
      await createPet.mutateAsync({ data: value });
      onSubmitted?.();
    },
  });

  const canExitStep = React.useCallback(
    ({ from, to }: { from: TCreatePetStepId; to: TCreatePetStepId }) => {
      if (stepIndex(to) <= stepIndex(from)) return true;
      const schema = createPetStepSliceSchemas[from];
      const values = form.store.state.values;
      return schema.safeParse(values).success;
    },
    [form],
  );

  const stepper = useStepper<TCreatePetStepId>({
    mode: "uncontrolled",
    steps: createPetFormSteps,
    defaultStepId: initialStepId,
    canExitStep,
    onStepChange: (nextId) => onStepChange?.(nextId),
  });

  const values = useStore(form.store, (state) => state.values);

  const submit = React.useCallback(async () => {
    await form.handleSubmit();
  }, [form]);

  return {
    form,
    stepper,
    submit,
    values,
    isSubmitting: createPet.isPending,
  };
};

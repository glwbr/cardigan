import { useAppForm } from "@/shared/forms/create-app-form";

import { petFormDefaultValues, petFormValidators } from "../components/pet-form/pet-form.constants";

// we should probably receive the default values as a prop to the hook
export const usePetForm = () => {
  return useAppForm({
    defaultValues: petFormDefaultValues,
    validators: petFormValidators,
    onSubmit: async ({ value }) => {
      // Replace with actual mutation when backend is available
      // biome-ignore lint/suspicious/noConsole: demo-only logging
      console.log("Form submitted:", value);
    },
  });
};

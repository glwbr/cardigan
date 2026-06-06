import { useAppForm } from "@/shared/forms/create-app-form";

import { petFormValidators } from "../components/pet-form/pet-form.constants";
import type { TPet } from "../model/pet.schema";
import { useUpdatePet } from "./use-update-pet";

export const usePetForm = (pet: TPet) => {
  const updatePet = useUpdatePet(pet.id);

  return useAppForm({
    defaultValues: { name: pet.name, status: pet.status },
    validators: petFormValidators,
    onSubmit: async ({ value }) => {
      await updatePet.mutateAsync({ petId: pet.id, data: value });
    },
  });
};

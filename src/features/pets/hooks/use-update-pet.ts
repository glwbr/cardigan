import { useQueryClient } from "@tanstack/react-query";

import {
  getListPetsQueryKey,
  getShowPetByIdQueryKey,
  useUpdatePet as useGeneratedUpdatePet,
} from "@/generated/orval/pets/pets";
import { toast } from "@/shared/ui/toast/toast";

export const useUpdatePet = (petId: string) => {
  const queryClient = useQueryClient();

  return useGeneratedUpdatePet<unknown>({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPetsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getShowPetByIdQueryKey(petId) });
        toast.success("Pet updated successfully");
      },
      onError: (error) => {
        toast.error(error instanceof Error ? error.message : "Failed to update pet");
      },
    },
  });
};

import { useQueryClient } from "@tanstack/react-query";

import { getListPetsQueryKey, useCreatePet as useGeneratedCreatePet } from "@/generated/orval/pets/pets";
import { toast } from "@/shared/ui/toast/toast";

export const useCreatePet = () => {
  const queryClient = useQueryClient();

  return useGeneratedCreatePet({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPetsQueryKey() });
        toast.success("Pet created successfully");
      },
      onError: (error) => {
        toast.error(error instanceof Error ? error.message : "Failed to create pet");
      },
    },
  });
};

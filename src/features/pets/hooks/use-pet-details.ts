import { useShowPetById } from "@/generated/orval/pets/pets";
import { toPet } from "../model/pet.mapper";

export const usePetDetails = (petId: string) => {
  return useShowPetById(petId, {
    query: {
      select: (data) => toPet(data),
    },
  });
};

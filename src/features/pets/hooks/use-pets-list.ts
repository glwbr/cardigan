import { keepPreviousData } from "@tanstack/react-query";
import { useListPets } from "@/generated/orval/pets/pets";
import { toPetList } from "../model/pet.mapper";

const EMPTY_PET_LIST = { items: [] };

export const usePetsList = () => {
  return useListPets(undefined, {
    query: {
      select: (data) => toPetList(data.items),
      // we need to provide an stable reference to the initial data
      initialData: EMPTY_PET_LIST,
      placeholderData: keepPreviousData,
    },
  });
};

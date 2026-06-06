import * as m from "@/generated/paraglide/messages.js";

import type { TPetSpecies } from "./pet-species.enum";

export const PET_SPECIES_ICON: Record<TPetSpecies, string> = {
  dog: "🐕",
  cat: "🐈",
  rabbit: "🐇",
  other: "🐾",
};

export const getPetSpeciesLabel = (species: TPetSpecies): string => {
  switch (species) {
    case "dog":
      return m.pets_species_dog();
    case "cat":
      return m.pets_species_cat();
    case "rabbit":
      return m.pets_species_rabbit();
    case "other":
      return m.pets_species_other();
  }
};

import { createFileRoute } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";

import { PetDetailsScreen } from "@/features/pets/screens/pet-details-screen";
import { ZPetDetailsParamsSchema } from "@/features/pets/screens/pet-details-screen.params";
import { ZPetDetailsSearchSchema } from "@/features/pets/screens/pet-details-screen.search";
import { getShowPetByIdQueryOptions } from "@/generated/orval/pets/pets";

export const Route = createFileRoute("/pets/$petId")({
  params: {
    parse: (input) => ZPetDetailsParamsSchema.parse(input),
    stringify: (input) => input,
  },
  validateSearch: zodValidator(ZPetDetailsSearchSchema),
  loader: ({ context, params }) => context.queryClient.ensureQueryData(getShowPetByIdQueryOptions(params.petId)),
  component: PetDetailsScreen,
});

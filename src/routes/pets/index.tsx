import { createFileRoute } from "@tanstack/react-router";

import { PetsListScreen } from "@/features/pets/screens/pets-list-screen";
import { getListPetsQueryOptions } from "@/generated/orval/pets/pets";

export const Route = createFileRoute("/pets/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(getListPetsQueryOptions()),
  component: PetsListScreen,
});

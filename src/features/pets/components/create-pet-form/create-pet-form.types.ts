import type { useCreatePetForm } from "../../hooks/use-create-pet-form";

export type TCreatePetFormApi = ReturnType<typeof useCreatePetForm>["form"];

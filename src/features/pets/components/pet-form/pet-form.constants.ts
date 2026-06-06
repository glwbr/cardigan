import { ZPetStatusSchema } from "../../model/pet-status.enum";
import type { TPetFormValue } from "./pet-form.schema";
import { ZPetFormSchema } from "./pet-form.schema";

export const petFormDefaultValues: TPetFormValue = {
  name: "",
  status: ZPetStatusSchema.enum.active,
};

export const petFormValidators = {
  onChange: ZPetFormSchema,
};

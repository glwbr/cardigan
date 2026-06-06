import type { z } from "zod";

import type { TStepperStep } from "@/shared/ui/stepper";

import { ZPetSpeciesSchema } from "../../model/pet-species.enum";
import { ZPetStatusSchema } from "../../model/pet-status.enum";
import {
  type TCreatePetFormValue,
  ZCreatePetBasicsSchema,
  ZCreatePetDetailsSchema,
  ZCreatePetFormSchema,
  ZCreatePetOwnerSchema,
  ZCreatePetReviewSchema,
} from "./create-pet-form.schema";

export const createPetFormDefaultValues: TCreatePetFormValue = {
  name: "",
  species: ZPetSpeciesSchema.enum.dog,
  birthDate: "",
  status: ZPetStatusSchema.enum.active,
  ownerName: "",
  ownerEmail: "",
};

export const createPetFormValidators = {
  onSubmit: ZCreatePetFormSchema,
};

export const ZCreatePetStepIdSchema = ["basics", "details", "owner", "review"] as const;

export type TCreatePetStepId = (typeof ZCreatePetStepIdSchema)[number];

export const createPetFormSteps: ReadonlyArray<TStepperStep<TCreatePetStepId>> = [
  { id: "basics", label: "Basics" },
  { id: "details", label: "Details" },
  { id: "owner", label: "Owner" },
  { id: "review", label: "Review" },
];

export const createPetStepSliceSchemas: Record<TCreatePetStepId, z.ZodType> = {
  basics: ZCreatePetBasicsSchema,
  details: ZCreatePetDetailsSchema,
  owner: ZCreatePetOwnerSchema,
  review: ZCreatePetReviewSchema,
};

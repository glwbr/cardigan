import * as m from "@/generated/paraglide/messages.js";

import { ZPetSpeciesSchema } from "../../../model/pet-species.enum";
import type { TCreatePetFormApi } from "../create-pet-form.types";

type TBasicsStepProps = {
  readonly form: TCreatePetFormApi;
};

export const BasicsStep = ({ form }: TBasicsStepProps) => {
  return (
    <div className="grid gap-4">
      <form.AppField name="name" children={(field) => <field.TextField label={m.pets_fields_name()} />} />
      <form.AppField
        name="species"
        children={(field) => (
          <field.SelectField
            label={m.pets_fields_species()}
            options={ZPetSpeciesSchema.options.map((value) => ({
              label: value,
              value,
            }))}
          />
        )}
      />
    </div>
  );
};

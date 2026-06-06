import * as m from "@/generated/paraglide/messages.js";

import { ZPetStatusSchema } from "../../../model/pet-status.enum";
import type { TCreatePetFormApi } from "../create-pet-form.types";

type TDetailsStepProps = {
  readonly form: TCreatePetFormApi;
};

export const DetailsStep = ({ form }: TDetailsStepProps) => {
  return (
    <div className="grid gap-4">
      <form.AppField
        name="birthDate"
        children={(field) => <field.TextField label={m.pets_fields_birth_date()} type="date" />}
      />
      <form.AppField
        name="status"
        children={(field) => (
          <field.SelectField
            label={m.pets_fields_status()}
            options={ZPetStatusSchema.options.map((value) => ({
              label: value,
              value,
            }))}
          />
        )}
      />
    </div>
  );
};

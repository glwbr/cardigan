import * as m from "@/generated/paraglide/messages.js";

import type { TCreatePetFormApi } from "../create-pet-form.types";

type TOwnerStepProps = {
  readonly form: TCreatePetFormApi;
};

export const OwnerStep = ({ form }: TOwnerStepProps) => {
  return (
    <div className="grid gap-4">
      <form.AppField name="ownerName" children={(field) => <field.TextField label={m.pets_fields_owner_name()} />} />
      <form.AppField
        name="ownerEmail"
        children={(field) => <field.TextField label={m.pets_fields_owner_email()} type="email" />}
      />
    </div>
  );
};

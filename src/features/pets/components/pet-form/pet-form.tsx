import * as m from "@/generated/paraglide/messages.js";
import { Button } from "@/shared/ui/button/button";

import type { usePetForm } from "../../hooks/use-pet-form";
import { ZPetStatusSchema } from "../../model/pet-status.enum";

type TPetFormApi = ReturnType<typeof usePetForm>;

type TPetFormProps = {
  form: TPetFormApi;
};

export const PetForm = ({ form }: TPetFormProps) => {
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <form.AppField name="name" children={(field) => <field.TextField label={m.pets_fields_name()} />} />

      <form.AppField
        name="status"
        children={(field) => (
          <field.SelectField
            label={m.pets_fields_status()}
            options={ZPetStatusSchema.options.map((status) => ({
              label: status,
              value: status,
            }))}
          />
        )}
      />

      <div className="flex justify-end">
        <Button type="submit">{m.common_save()}</Button>
      </div>
    </form>
  );
};

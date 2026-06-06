import * as m from "@/generated/paraglide/messages.js";

import type { TCreatePetFormValue } from "../create-pet-form.schema";

type TReviewStepProps = {
  readonly values: TCreatePetFormValue;
};

const Row = ({ label, value }: { readonly label: string; readonly value: string }) => (
  <div className="flex gap-2 text-sm">
    <dt className="min-w-32 font-medium text-muted-foreground">{label}</dt>
    <dd className="text-foreground">{value}</dd>
  </div>
);

export const ReviewStep = ({ values }: TReviewStepProps) => {
  return (
    <div className="grid gap-3">
      <p className="text-sm text-muted-foreground">{m.pets_review_summary()}</p>
      <dl className="grid gap-2 rounded-lg border border-border bg-card p-4">
        <Row label={m.pets_fields_name()} value={values.name} />
        <Row label={m.pets_fields_species()} value={values.species} />
        <Row label={m.pets_fields_birth_date()} value={values.birthDate} />
        <Row label={m.pets_fields_status()} value={values.status} />
        <Row label={m.pets_fields_owner_name()} value={values.ownerName} />
        <Row label={m.pets_fields_owner_email()} value={values.ownerEmail} />
      </dl>
    </div>
  );
};

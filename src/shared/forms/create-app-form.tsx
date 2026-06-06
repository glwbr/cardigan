import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

import { SelectField } from "@/shared/ui/form/select-field";
import { TextField } from "@/shared/ui/form/text-field";

export const { fieldContext, formContext, useFieldContext, useFormContext } = createFormHookContexts();

export const { useAppForm } = createFormHook({
  fieldComponents: {
    TextField,
    SelectField,
  },
  formComponents: {},
  fieldContext,
  formContext,
});

import type React from "react";

import { useFieldContext } from "@/shared/forms/create-app-form";
import { getFieldErrors } from "@/shared/lib/get-field-errors";
import { Input } from "@/shared/ui/input/input";

import { FormField } from "./form-field";
import { FormLabel } from "./form-label";
import { FormMessage } from "./form-message";

type TTextFieldProps = {
  label: string;
  placeholder?: string;
  type?: React.HTMLInputTypeAttribute;
};

export const TextField = ({ label, placeholder, type = "text" }: TTextFieldProps) => {
  const field = useFieldContext<string>();
  const errorMessage = getFieldErrors(field.state.meta.errors);
  const errorId = `${field.name}-error`;

  return (
    <FormField>
      <FormLabel htmlFor={field.name}>{label}</FormLabel>
      <Input
        aria-describedby={errorMessage ? errorId : undefined}
        aria-invalid={!!errorMessage}
        id={field.name}
        name={field.name}
        placeholder={placeholder}
        type={type}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
      />
      <FormMessage id={errorId}>{errorMessage}</FormMessage>
    </FormField>
  );
};

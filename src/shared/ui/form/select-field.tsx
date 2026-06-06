import { useFieldContext } from "@/shared/forms/create-app-form";
import { getFieldErrors } from "@/shared/lib/get-field-errors";
import { Select } from "@/shared/ui/select/select";

import { FormField } from "./form-field";
import { FormLabel } from "./form-label";
import { FormMessage } from "./form-message";

type TSelectOption = {
  label: string;
  value: string;
};

type TSelectFieldProps = {
  label: string;
  options: Array<TSelectOption>;
  placeholder?: string;
};

export const SelectField = ({ label, options, placeholder }: TSelectFieldProps) => {
  const field = useFieldContext<string>();
  const errorMessage = getFieldErrors(field.state.meta.errors);
  const errorId = `${field.name}-error`;

  return (
    <FormField>
      <FormLabel htmlFor={field.name}>{label}</FormLabel>
      <Select
        aria-describedby={errorMessage ? errorId : undefined}
        aria-invalid={!!errorMessage}
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
      >
        {placeholder && (
          <option disabled value="">
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      <FormMessage id={errorId}>{errorMessage}</FormMessage>
    </FormField>
  );
};

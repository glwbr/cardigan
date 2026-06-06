# Form Guidelines

> Project-wide baseline lives in [AGENTS.md](../../AGENTS.md). This file focuses narrowly on TanStack Form composition.

## Composition Model

Use TanStack Form through the app-level composition layer:
- `useAppForm` from `@/shared/forms/create-app-form.tsx`
- Reusable field components: `TextField`, `SelectField`
- Never repeat raw `useForm` setup across features.

## File Split Pattern

For each feature form, create:
- `<name>-form.schema.ts` — Zod schema and inferred type
- `<name>-form.constants.ts` — default values and validators as named exports
- `<name>-form.tsx` — component receiving the form API as a prop
- `use-<name>-form.ts` — hook orchestrating `useAppForm` with defaults and validators

## Rules

- Keep default values in named exports, not inline in useAppForm.
- Keep validators in named exports, not inline in useAppForm.
- Use `useAppForm` instead of raw `useForm`.
- Prefer shared app field components (`TextField`, `SelectField`) over per-form raw field rendering.
- Keep form orchestration in hooks.
- Keep field composition in components.

## Accessibility

- Form fields include `aria-invalid` linked to error state.
- Form fields include `aria-describedby` linking to the error message element.
- Error messages use `role="alert"` for screen reader announcements.

## Constants Pattern

```ts
export const petFormDefaultValues: TPetFormValue = {
  name: "",
  status: ZPetStatusSchema.enum.active,
};

export const petFormValidators = {
  onChange: ZPetFormSchema,
};
```

For an edit form that mutates an existing entity, seed `defaultValues` from the entity instead of a static constant (see `features/pets/hooks/use-pet-form.ts`).

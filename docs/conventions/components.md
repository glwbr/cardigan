# Component Rules

> Project-wide baseline lives in [AGENTS.md](../../AGENTS.md). This file focuses narrowly on component authoring conventions.

## Shared UI Components (`shared/ui/`)

Must be fully generic. No feature or domain knowledge. Examples:

- Button, Input, Select, Dialog, Badge, Table primitives
- Spinner, ErrorFallback, NotFound (boundary components)
- Reusable form field components (TextField, SelectField)
- Toast (via sonner)

## Feature Components (`features/<feature>/components/`)

May use business language but must remain presentational. Examples:

- `PetCard`, `PetForm`, `PetStatusBadge`

## Presentational Component Rules

- Components render typed props — define a `T<Name>Props` type.
- Components must NOT fetch data (no `useQuery`, no `fetch`).
- Components must NOT import from `generated/` directly.
- Components must NOT know raw DTO shapes.
- Components must NOT own domain normalization logic.
- Components receive domain-typed data from hooks or screens.

## Pattern

```tsx
type TPetCardProps = {
  pet: TPet;
  onOpen?: (petId: string) => void;
};

export const PetCard = ({ pet, onOpen }: TPetCardProps) => {
  return (
    <article className="rounded-lg border p-4">
      <h3>{pet.name}</h3>
      <button type="button" onClick={() => onOpen?.(pet.id)}>
        Open
      </button>
    </article>
  );
};
```

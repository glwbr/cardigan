# Naming Conventions

> Project-wide baseline lives in [AGENTS.md](../../AGENTS.md). This file focuses narrowly on naming.

## Files and Folders

Use kebab-case for ALL files and folders. Examples:

- `pet-card.tsx`
- `pet-form.schema.ts`
- `pet-form.constants.ts`
- `pet-status.enum.ts`
- `create-app-form.tsx`

## Schemas

Prefix with `Z`, suffix with `Schema`:

- `ZPetSchema`
- `ZPetFormSchema`
- `ZPetDetailsSearchSchema`

## Types

Prefix with `T`, inferred from schemas:

- `TPet` (from `z.infer<typeof ZPetSchema>`)
- `TPetFormValue`
- `TPetDetailsSearch`

Never handwrite duplicate types when a schema already exists. Always use `z.infer<typeof ZSomeSchema>`.

## Enums

Use native `z.enum()`:

```ts
import { z } from "zod";

export const ZPetStatusSchema = z.enum(["active", "pending", "archived"]);
export type TPetStatus = z.infer<typeof ZPetStatusSchema>;
```

Access via `ZPetStatusSchema.enum.active`, `ZPetStatusSchema.options`, and use `ZPetStatusSchema` directly as a Zod schema.

Avoid ad hoc string unions in feature code.

## React Imports

Use the `React` namespace — never destructure hooks or APIs from `"react"`:

- `import React from "react"` then `React.useState()`, `React.useEffect()`, `React.forwardRef()`
- For type-only files: `import type React from "react"` then `React.ReactNode`, `React.HTMLAttributes`, etc.

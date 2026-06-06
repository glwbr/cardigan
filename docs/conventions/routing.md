# Routing Rules

> Project-wide baseline lives in [AGENTS.md](../../AGENTS.md). This file focuses narrowly on TanStack Router conventions.

## Route File Structure

Route files must be thin. Their only job is:

1. Register the route
2. Validate path params via Zod schema
3. Validate search params via `zodValidator`
4. Add a `loader` for data prefetching when needed
5. Point to the screen component

## Required Validations

Every route must validate:

- Path params — using a Zod schema in the `params.parse` option
- Search params — using `zodValidator()` from `@tanstack/zod-adapter` in `validateSearch`

## Route File Pattern

```ts
import { createFileRoute } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";

export const Route = createFileRoute("/pets/$petId")({
  params: {
    parse: (input) => ZPetDetailsParamsSchema.parse(input),
    stringify: (input) => input,
  },
  validateSearch: zodValidator(ZPetDetailsSearchSchema),
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(
      getShowPetByIdQueryOptions(params.petId),
    ),
  component: PetDetailsScreen,
});
```

## Router Context

The root route uses `createRootRouteWithContext<TRouterContext>()` to receive `queryClient` from the app layer. All routes can access `context.queryClient` in their `loader` functions.

## Default Boundary Components

The router is configured with default components:

- `defaultPendingComponent` — shown during route transitions and loader execution
- `defaultErrorComponent` — shown when a loader or component throws
- `defaultNotFoundComponent` — shown for unmatched routes

## Rules

- Never parse route params manually inside screens or components.
- Defaults belong in schemas (use `.default()` in Zod).
- Search param typing must be schema-derived.
- Param and search schemas live in the feature's `screens/` directory next to the screen file.
- Route loaders use `ensureQueryData` with generated query options for prefetching.

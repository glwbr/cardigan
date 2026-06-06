# Frontend Architecture Guidelines

## 1. Purpose

This document defines the default architecture, code organization, and implementation conventions for new React repositories.

It is designed to support:

- production readiness
- maintainability
- type safety
- schema-first validation
- reusable UI primitives
- clear separation between domain, orchestration, and presentation

These guidelines assume the following stack:

- React + TypeScript
- TanStack Router
- TanStack Query
- TanStack Form
- Zod v4
- Orval (with custom `httpClient` mutator)
- Tailwind CSS
- Radix UI primitives
- MSW (Mock Service Worker)
- sonner (toast notifications)

## 2. Architecture Principles

### 2.1 Schema-first development

- Zod is the source of truth for validation and typing.
- All app-facing types must be inferred from schemas.
- External input is never trusted without validation.

### 2.2 Stable references over inline configuration

- Prefer named exports for defaults, validators, enum option lists, and reusable objects.
- Avoid inline object and function declarations when a stable, reusable reference is more appropriate.
- Prefer stable generated references from Orval over recreating query keys, query functions, hooks, or options.

### 2.3 Separation of concerns

- Model defines domain rules.
- Generated API contracts define transport-facing operations.
- Hooks orchestrate behavior (including query composition and mutation side effects).
- Components render UI.
- Routes define navigation concerns and data prefetching.

### 2.4 Feature-first organization

- Business logic lives inside feature modules.
- Shared code remains generic and reusable.
- Cross-feature dependencies should be minimized.

### 2.5 Generated contracts are the API base layer

- Orval-generated clients, query functions, query options, query keys, and hooks are the API contract layer.
- The custom `httpClient` mutator handles base URL, error throwing, no-content responses, and auth.
- Do not recreate generated React Query helpers when Orval already provides them.
- Feature code may adapt generated artifacts only when adding domain parsing, normalization, or application-specific composition.
- UI should not import generated code directly.

### 2.6 Form composition over ad hoc field wiring

- TanStack Form should be used through a reusable composition layer.
- Reusable field components, form components, and form hooks should be standardized through `shared/forms/`.
- Prefer `useAppForm` and shared field/form primitives over repeating raw `<form.Field>` implementations in each feature.

## 3. Repository Structure

```text
src/
  app/
    bootstrap/
      bootstrap-app.tsx
    providers/
      app-query-provider.tsx
      app-router-provider.tsx
    router/
      index.ts
    styles/
      globals.css

  routes/
    __root.tsx
    index.tsx
    pets/
      index.tsx
      $petId.tsx

  shared/
    api/
      http-client.ts
    config/
      env.ts
    enums/
      app-theme.enum.ts
    forms/
      create-app-form.tsx
    lib/
      cn.ts
      get-field-errors.ts
    schemas/
      common/
        id-param.schema.ts
    ui/
      button/
        button.tsx
        button.variants.ts
      error-fallback/
        error-fallback.tsx
      form/
        form-field.tsx
        form-label.tsx
        form-message.tsx
        text-field.tsx
        select-field.tsx
      input/
        input.tsx
      not-found/
        not-found.tsx
      page-shell/
        page-shell.tsx
      select/
        select.tsx
      spinner/
        spinner.tsx
      toast/
        toast.tsx

  features/
    pets/
      components/
        pet-card/
          pet-card.tsx
        pet-form/
          pet-form.constants.ts
          pet-form.schema.ts
          pet-form.tsx
      hooks/
        use-create-pet.ts
        use-pet-details.ts
        use-pet-form.ts
        use-pets-list.ts
      model/
        pet-status.enum.ts
        pet.schema.ts
        pet.mapper.ts
      screens/
        pet-details-screen.tsx
        pet-details-screen.params.ts
        pet-details-screen.search.ts
        pets-list-screen.tsx

  generated/
    orval/
      pets/
        pets.ts
        pets.zod.ts
      model/

  mocks/
    browser.ts
    handlers/
      index.ts
      pets.handlers.ts
    data/
      pets.data.ts

main.tsx
```

## 4. Layer Responsibilities

### 4.1 `app/`

App wiring only.

Use this layer for:

- providers (QueryClient, RouterProvider)
- router setup (with `queryClient` context)
- global styles
- app bootstrap

Do not place feature business logic or form composition here.

### 4.2 `routes/`

Routing concerns only.

Use this layer for:

- route registration
- route params validation
- route search validation
- data prefetching via `loader` with `ensureQueryData`
- screen composition

Keep route files thin.

### 4.3 `shared/`

Generic cross-app utilities and primitives.

Use this layer for:

- generic UI primitives (Button, Input, Select, Spinner, ErrorFallback, NotFound, Toast)
- environment access (`env.ts` with Zod validation)
- generic schemas
- utility helpers
- API client setup (`http-client.ts` custom mutator)
- form composition setup (`shared/forms/create-app-form.tsx`)
- reusable form field components

`shared` must not depend on `features`.

### 4.4 `features/<feature>/model`

Feature domain source of truth.

Use this layer for:

- enums
- schemas
- inferred types
- mappers
- pure domain helpers

### 4.5 `generated/`

Generated contract layer.

Use this layer for:

- Orval-generated clients
- generated query functions
- generated query options
- generated query keys
- generated React Query hooks
- generated Zod/OpenAPI artifacts

Do not edit generated files manually.

### 4.6 `features/<feature>/hooks`

Stateful orchestration.

Use this layer for:

- form orchestration
- domain-specific composition around generated hooks (using `select` to flatten responses)
- mutation wrappers with query invalidation and toast feedback
- derived interaction logic
- reusable feature behaviors

### 4.7 `features/<feature>/components`

Feature UI only.

Use this layer for:

- rendering typed props
- composing reusable form fields
- reusable business-aware UI fragments

Do not perform network access directly in presentational components.

### 4.8 `features/<feature>/screens`

Screen-level composition.

Use this layer for:

- composing route state, hooks, and components
- page-level loading and error states
- navigation-driven rendering

### 4.9 `mocks/`

MSW mock layer.

Use this layer for:

- `browser.ts` — MSW worker setup for browser
- `handlers/` — request handlers per feature
- `data/` — mock data using generated types (NOT feature types)

## 5. Naming Conventions

### 5.1 File and folder naming

Use kebab-case for all files and folders.

Examples:

- `pet-card.tsx`
- `pet-form.schema.ts`
- `pet-form.constants.ts`
- `pet-status.enum.ts`
- `create-app-form.tsx`

### 5.2 Schema naming

Schemas must follow this pattern:

```ts
ZFooSchema;
```

Examples:

- `ZPetSchema`
- `ZPetFormSchema`
- `ZPetDetailsSearchSchema`

### 5.3 Type naming

Types must be inferred from schemas and follow this pattern:

```ts
TFoo;
```

Examples:

- `TPet`
- `TPetFormValue`
- `TPetDetailsSearch`

### 5.4 Enum naming

Use native `z.enum()` for all enum definitions:

```ts
import { z } from "zod";

export const ZPetStatusSchema = z.enum(["active", "pending", "archived"]);
export type TPetStatus = z.infer<typeof ZPetStatusSchema>;
```

Access:

- `ZPetStatusSchema.enum.active` — typed constant value
- `ZPetStatusSchema.options` — readonly tuple for select fields, iteration
- `ZPetStatusSchema` — the Zod schema itself for validation and composition

## 6. Type and Schema Rules

### 6.1 Always infer from schemas

Do not handwrite duplicate types when a schema already exists.

Preferred pattern:

```ts
import { z } from "zod";

export const ZPetSchema = z.object({
  id: z.uuid(),
  name: z.string().trim().min(1).max(120),
});

export type TPet = z.infer<typeof ZPetSchema>;
```

### 6.2 Validate at boundaries

Always validate:

- route params
- route search params
- form values
- API payloads where domain safety matters
- persisted browser data
- config payloads

### 6.3 Use enum-backed schemas

Avoid ad hoc string unions in feature code.

Use native `z.enum()`:

```ts
import { z } from "zod";

export const ZPetStatusSchema = z.enum(["active", "pending", "archived"]);
export type TPetStatus = z.infer<typeof ZPetStatusSchema>;
```

## 7. Routing Guidelines

All routes must validate both:

- path params
- search params

### 7.1 Route params schema

```ts
import { z } from "zod";

export const ZPetDetailsParamsSchema = z.object({
  petId: z.uuid(),
});

export type TPetDetailsParams = z.infer<typeof ZPetDetailsParamsSchema>;
```

### 7.2 Route search schema

```ts
import { z } from "zod";

export const ZPetDetailsTabSchema = z.enum(["overview", "history"]);

export const ZPetDetailsSearchSchema = z.object({
  tab: ZPetDetailsTabSchema.default("overview"),
});

export type TPetDetailsSearch = z.infer<typeof ZPetDetailsSearchSchema>;
```

### 7.3 Route file pattern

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

### 7.4 Route rules

- Never parse route params manually inside screens or components.
- Defaults belong in schemas.
- Search param typing must be schema-derived.
- Route loaders use `ensureQueryData` with generated query options for prefetching.

## 8. Orval Guidelines

Orval is the generated API contract layer.

### 8.1 Custom HTTP client mutator

Orval uses a custom `httpClient` function from `src/shared/api/http-client.ts`:

- Prepends `env.API_BASE_URL` to all request URLs
- Throws `ApiError` for non-OK responses (enabling React Query's `isError`)
- Handles no-content responses (204, 205, 304)
- Provides an injection point for auth headers

### 8.2 Use generated artifacts as the primary contract

Prefer generated:

- operation functions
- query option builders
- query keys
- hooks

over recreating them locally.

### 8.3 Do not rebuild what Orval already generates

Do not create manual wrappers whose only purpose is to reproduce:

- generated `queryKey`
- generated `queryFn`
- generated hook signatures
- generated query options

Only adapt generated artifacts when you are adding real application value, such as:

- `select` to flatten response shapes for screen consumption
- domain parsing with Zod
- mapping DTOs into domain models
- centralized mutation success handling, invalidation, and toast feedback
- screen-specific composition

### 8.4 Do not import generated code directly into presentational UI

Allowed import flow:

- `generated -> hooks/screens`
- `generated -> feature composition hooks`
- `generated -> routes` (for query options in loaders)
- `hooks/screens -> components`

Avoid:

- `generated -> presentational components`

### 8.5 Orval configuration

```ts
import { defineConfig } from "orval";

export default defineConfig({
  api: {
    input: { target: "./openapi/openapi.yaml" },
    output: {
      target: "./src/generated/orval/pets-api.ts",
      schemas: "./src/generated/orval/model",
      client: "react-query",
      httpClient: "fetch",
      mode: "tags-split",
      override: {
        mutator: {
          path: "./src/shared/api/http-client.ts",
          name: "httpClient",
        },
        query: { useQuery: true, useInfinite: true },
      },
    },
  },
  apiZod: {
    input: { target: "./openapi/openapi.yaml" },
    output: {
      target: "./src/generated/orval/pets-api.zod.ts",
      client: "zod",
      mode: "tags-split",
      fileExtension: ".zod.ts",
    },
  },
});
```

### 8.6 Always regenerate after spec changes

Whenever `openapi/openapi.yaml` is modified, run `pnpm generate`. Treat regeneration as part of the same workflow as editing the spec.

### 8.7 Feature hook pattern

Feature hooks flatten the Orval response envelope using `select`:

```ts
export const usePetsList = () => {
  return useListPets(undefined, {
    query: {
      select: (response) => response.data.items,
    },
  });
};
```

Mutation hooks wrap generated mutations with invalidation and toast:

```ts
export const useCreatePet = () => {
  const queryClient = useQueryClient();
  return useGeneratedCreatePet({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPetsQueryKey() });
        toast.success("Pet created successfully");
      },
      onError: (error) => {
        toast.error(
          error instanceof Error ? error.message : "Failed to create pet",
        );
      },
    },
  });
};
```

## 9. Form Guidelines

Use TanStack Form for all forms.

### 9.1 Form composition model

TanStack Form should be used through the shared composition layer at `src/shared/forms/create-app-form.tsx`.

The preferred pattern is:

- define app form contexts once
- define reusable app field components once
- expose `useAppForm`
- compose feature forms from reusable field primitives

### 9.2 Form file split

Recommended feature structure:

- `pet-form.schema.ts`
- `pet-form.constants.ts`
- `pet-form.tsx`
- `use-pet-form.ts`

Recommended shared structure:

- `shared/forms/create-app-form.tsx`
- `shared/ui/form/text-field.tsx`
- `shared/ui/form/select-field.tsx`
- optional shared wrappers such as `form-label.tsx`, `form-message.tsx`, `form-field.tsx`

### 9.3 Schema example

```ts
import { z } from "zod";
import { ZPetStatusSchema } from "../../model/pet-status.enum";

export const ZPetFormSchema = z.object({
  name: z.string().trim().min(1).max(120),
  status: ZPetStatusSchema,
});

export type TPetFormValue = z.infer<typeof ZPetFormSchema>;
```

### 9.4 Stable constants example

```ts
import { ZPetStatusSchema } from "../../model/pet-status.enum";
import { ZPetFormSchema, type TPetFormValue } from "./pet-form.schema";

export const petFormDefaultValues: TPetFormValue = {
  name: "",
  status: ZPetStatusSchema.enum.active,
};

export const petFormValidators = {
  onChange: ZPetFormSchema,
};
```

### 9.5 App form composition example

```tsx
import { createFormHook, createFormHookContexts } from "@tanstack/react-form";

import { TextField } from "@/shared/ui/form/text-field";
import { SelectField } from "@/shared/ui/form/select-field";

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm } = createFormHook({
  fieldComponents: { TextField, SelectField },
  formComponents: {},
  fieldContext,
  formContext,
});
```

### 9.6 Hook example

```ts
import { useAppForm } from "@/shared/forms/create-app-form";

import {
  petFormDefaultValues,
  petFormValidators,
} from "../components/pet-form/pet-form.constants";

export const usePetForm = () => {
  return useAppForm({
    defaultValues: petFormDefaultValues,
    validators: petFormValidators,
    onSubmit: async ({ value }) => console.log(value),
  });
};
```

### 9.7 Form accessibility

All form fields must include:

- `aria-invalid` linked to error state
- `aria-describedby` linking to the error message element
- Error messages must use `role="alert"` for screen reader announcements

### 9.8 Form rules

- Keep default values in named exports.
- Keep validators in named exports.
- Use `useAppForm` instead of repeating raw `useForm` setup across features.
- Prefer shared app field components over per-form raw field rendering.
- Keep form orchestration in hooks.
- Keep field composition in components.
- Do not inline large validators or defaults inside `useAppForm`.

## 10. Component Guidelines

### 10.1 Shared UI components

Shared UI components must be generic.

Examples:

- Button, Input, Select
- Spinner, ErrorFallback, NotFound
- Dialog, Badge, Table primitives
- Reusable form field components
- Toast (via sonner)

### 10.2 Feature components

Feature components may use business language but should still be presentational.

### 10.3 Component rules

- Components render typed props.
- Components should not fetch data.
- Components should not know raw DTO shapes.
- Components should not own domain normalization logic.

### 10.4 Stepper pattern

Workflow primitives like the Stepper split headless logic from presentation:

- **Headless hook** (`shared/ui/stepper/use-stepper.ts`) owns step state. It is generic over a string step-id union (`useStepper<TId>`), takes `steps` carrying `id` / `label` / `optional`, and exposes `next` / `back` / `goTo` plus derived state (`currentStepId`, `currentIndex`, `isFirst`, `isLast`). Controlled and uncontrolled modes are a discriminated union (`mode: "controlled" | "uncontrolled"`) so impossible prop combinations fail at compile time.
- **Dumb compound components** (`StepperProvider`, `StepperIndicator`, `StepperContent`, `StepperControls`) read the API from context and only render — they hold no state.
- A feature wires the two together in its form hook + screen (see the `features/pets` create flow). Guard transitions with `canExitStep` to, for example, validate the current step before advancing.

## 11. Screen Guidelines

Screens compose:

- route state
- generated query hooks or feature composition hooks
- presentational components

### 11.1 Screen rules

- Screens may consume generated hooks directly when no additional adaptation is needed.
- Screens may consume feature hooks when composition or domain mapping adds value.
- Screens may handle loading, empty, and error states (though default boundary components handle most cases).
- Screens should avoid owning domain definitions.

## 12. API Mocking (MSW)

MSW intercepts requests at the network level (Service Worker in browser, Node interceptors in tests).

### 12.1 What it enables

- **Dev without backend** — app uses real Orval-generated fetch calls; MSW intercepts and returns mock data
- **Vitest** — same handlers via `setupServer` in Node.js; test real hook behavior
- **Storybook** — `msw-storybook-addon` defines per-story handlers
- **Switch to real backend** — don't start the worker; zero app code changes

### 12.2 Structure

```
src/mocks/
  browser.ts          — setupWorker(handlers)
  handlers/
    index.ts          — re-exports all handlers
    pets.handlers.ts  — GET /pets, GET /pets/:petId, POST /pets
  data/
    pets.data.ts      — mock data (using generated types)
```

### 12.3 Rules

- Mock data files must NOT import from `features/` — use generated types from `@/generated/orval/model`
- When adding a new API endpoint, add a corresponding MSW handler
- The worker starts conditionally in `main.tsx` (only in DEV mode)

## 13. Environment Variables

- All environment variables are defined and validated in `src/shared/config/env.ts` via Zod.
- Never access `import.meta.env` directly — import `env` from `@/shared/config/env`.
- `env.ts` is the single source of truth for both runtime validation and type safety.
- See `.env.example` for required variables.

## 14. Stable Reference Policy

Prefer named exports for any reusable reference that would otherwise be recreated inline.

Apply this rule to:

- form default values
- form validators
- route schemas
- route default values
- enum option arrays
- mappers
- shared option factories
- generated query helpers referenced by name

## 15. Import Direction Rules

Allowed:

- `app -> routes, shared`
- `routes -> features, shared, generated` (for query options in loaders)
- `features -> shared, generated`
- `screens -> generated` when using generated hooks directly
- `mocks -> generated` (for types only)

Avoid:

- `shared -> features`
- `shared -> routes`
- `components -> generated`
- `mocks -> features`
- cross-feature internal imports unless intentionally promoted

## 16. Inline Comment Conventions

Use inline markers intentionally and keep them grep-friendly. Every inline comment begins with a tag.

### 16.1 `TODO(scope):`

Actionable follow-up or known debt. Include a short scope and phrase it as a specific action:

```ts
// TODO(pets): switch to an update mutation when PATCH /pets/{petId} is available.
```

### 16.2 `NOTE:`

Non-actionable rationale explaining an intentional choice — the "why", not future work:

```ts
// NOTE: body wasn't JSON or was empty — fall back to status text.
```

### 16.3 `FIXME(scope):`

Use sparingly, for clearly broken or risky behavior that should be corrected soon.

## 17. JSDoc Guidelines

TypeScript types remain the source of truth for signatures. Use JSDoc to add semantic context that types do not capture.

### 17.1 When to add JSDoc

- Exported helpers in `shared/` and feature `model/` or `lib/` modules
- Functions where edge cases, assumptions, or behavior are not obvious from names and types

### 17.2 What to include

- A concise summary sentence
- `@param` / `@returns` when they improve readability for consumers
- Behavioral details ("why" / constraints) rather than restating type annotations

### 17.3 Avoid

- Boilerplate that only duplicates an obvious signature
- Large explanatory blocks for trivial logic

## 18. Testing Guidance

### 18.1 Model tests

Test: schemas, mappers, pure helpers, enum behavior

### 18.2 Hook tests

Test: orchestration, form behavior, generated hook composition, derived state

### 18.3 Component tests

Test: rendering, user interaction, accessibility behaviors, callback wiring, form field behavior

### 18.4 Screen tests

Test: loading states, error states, navigation triggers, screen composition

### 18.5 End-to-end tests

Test: critical flows, routing, create/update/delete flows, permissions-sensitive flows

## 19. Adoption Checklist

When starting a new feature, confirm all of the following:

- Enum values use native `z.enum()` with `ZFooSchema` naming
- Zod schemas exist before inferred types
- Route params and search are validated
- Route loaders prefetch data via `ensureQueryData`
- Form defaults and validators are stable references
- `useAppForm` is used for feature forms
- Form fields have proper `aria-*` accessibility attributes
- Reusable field components are preferred over repeated raw field wiring
- Generated Orval artifacts are reused instead of recreated
- Feature hooks use `select` to flatten response shapes
- Mutation hooks invalidate queries and show toast feedback
- UI components do not import generated code directly
- Screens compose hooks and presentational components
- MSW handlers exist for new endpoints
- Files use kebab-case

## 20. Foundations Checklist

Rules that apply to every change, not just new features. These are the "how to do things properly" invariants that the repo is meant to demonstrate. See [AGENTS.md](../AGENTS.md#foundations-checklist) for the canonical list — keep the two in sync.

- **Generated code lives in `src/generated/`.** Orval output and `routeTree.gen.ts` are committed; Paraglide i18n ships its own `.gitignore`, is **not** committed, and compiles on `postinstall`/`build`. Never edit by hand. Regenerate via `pnpm generate` (Orval) / `pnpm paraglide:compile` (Paraglide).
- **Unwrapped API responses.** `src/shared/api/http-client.ts` returns the parsed body as `T` (no `{ data, status, headers }` wrapper). `orval.config.ts` keeps `fetch.includeHttpResponseReturnType: false` so generated functions are typed `Promise<Schema>` directly.
- **Domain boundary validation.** Feature query hooks parse transport DTOs into domain types via `to<Entity>` / `to<Entity>List` mappers in `features/<feature>/model/`. Domain schemas in `features/<feature>/model/*.schema.ts` are the source of truth; the mapper Zod-parses DTOs so schema drift surfaces at runtime as `isError` in React Query. Pure passthrough re-exports of generated hooks are discouraged.
- **No parked dead code.** Unused mappers, hooks, components, or messages are deleted, not left around "just in case".
- **Single AI conventions source.** `AGENTS.md` is the one source of truth for AI coding assistants. `CLAUDE.md` imports it via `@AGENTS.md` so Claude Code loads the same rules; other agents read `AGENTS.md` directly. No per-tool rule duplication.
- **Token-only UI.** Components reference semantic design tokens (`bg-background`, `text-foreground`, `border-border`, `bg-primary`, `text-muted-foreground`, `shadow-card`, ...) — never raw Tailwind palette classes (`neutral-*`, `red-500`, ...) or hex values. Tokens live in `src/app/styles/globals.css` under `@theme`.
- **Primitive authoring pattern.** `shared/ui/` primitives use CVA + Radix + `cn`. Variants go in `<name>.variants.ts`; components stay small and forward `className`. Feature components compose primitives and stay presentational (no network access).
- **Dark mode is first-class.** Toggled via `data-theme="dark"` on `<html>`. The inline script in `index.html` sets the initial value before hydration to avoid FOUC. Every new surface is verified in both themes.

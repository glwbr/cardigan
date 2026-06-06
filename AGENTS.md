# Project Conventions for AI Agents

This file encodes the conventions from [GUIDELINES.md](./docs/GUIDELINES.md) for AI coding assistants (Cursor, Claude Code, Codex, Copilot, etc.). Follow these rules when generating or modifying code in this repository.

## Stack

- React 19 + TypeScript (strict mode)
- TanStack Router (file-based routing via Vite plugin)
- TanStack Query (server state)
- TanStack Form (form composition via `useAppForm`)
- Zod v4 (schema-first validation — source of truth for all types)
- Orval (API client generation from OpenAPI, custom `httpClient` mutator)
- Tailwind CSS v4
- Radix UI primitives
- Biome (linting + formatting — no ESLint, no Prettier)
- MSW (Mock Service Worker — network-level API mocking for dev/test)
- sonner (toast notifications)

## Tooling

- Package manager: pnpm (managed by mise-en-place, see `mise.toml`)
- Lint/format: `pnpm lint` (check), `pnpm format` (auto-fix) — both use Biome
- API codegen: `pnpm generate` — runs Orval against `openapi/openapi.yaml`
- Path alias: `@/` maps to `src/`
- Zod import: `import { z } from "zod"`

## Architecture Layers

```
src/
  app/        → Wiring only (providers, router, styles)
  routes/     → Route registration + validation + loaders (keep thin)
  shared/     → Generic UI, schemas, utilities, forms, API client (must NOT import features/)
  features/   → Feature modules (model, hooks, components, screens)
  generated/  → Generated code (Orval + routeTree committed; Paraglide i18n git-ignored, compiled on install/build). Never edit manually.
  mocks/      → MSW handlers + mock data for development
```

### Generated code

All generated artifacts live under `src/generated/`. Orval output and `routeTree.gen.ts` are committed so a checkout type-checks without a codegen step. Paraglide i18n is the exception — it ships its own `.gitignore`, is **not** committed, and is compiled on `postinstall` / `build`. Regenerate when sources change:

- `pnpm generate` — Orval (OpenAPI → `src/generated/orval/`, committed)
- `pnpm paraglide:compile` — Paraglide (inlang → `src/generated/paraglide/`, git-ignored)
- `src/generated/routeTree.gen.ts` is rewritten by the TanStack Router Vite plugin during `pnpm dev` / `pnpm build` (committed).

### Import Direction (strictly enforced)

- `app` → `routes`, `shared`
- `routes` → `features`, `shared`, `generated` (for query options in loaders)
- `features` → `shared`, `generated`
- `screens` → `generated` (only when direct use adds no unnecessary indirection)
- `mocks` → `generated` (for types only)

FORBIDDEN:

- `shared` → `features` or `routes`
- `components` → `generated`
- Cross-feature imports (unless promoted to shared)

## Naming Conventions

### Files and folders: kebab-case always

- `pet-card.tsx`, `pet-form.schema.ts`, `pet-status.enum.ts`

### Schemas: `Z` prefix + `Schema` suffix

- `ZPetSchema`, `ZPetFormSchema`, `ZPetDetailsSearchSchema`

### Types: `T` prefix, always inferred from schemas

- `type TPet = z.infer<typeof ZPetSchema>`
- NEVER handwrite a type that duplicates a schema

### Enums: use native `z.enum()`

```ts
import { z } from "zod";

export const ZPetStatusSchema = z.enum(["active", "pending", "archived"]);
export type TPetStatus = z.infer<typeof ZPetStatusSchema>;

// ZPetStatusSchema.enum.active  → typed constant
// ZPetStatusSchema.options       → readonly tuple
// ZPetStatusSchema               → IS the Zod schema
```

Do NOT use a custom `createEnum` helper. Native `z.enum()` provides all needed capabilities.

## React Namespace Convention

Always use the `React` namespace for hooks and React APIs. Never destructure from `"react"`.

```ts
// Correct
import React from "react";
const [value, setValue] = React.useState("");
React.useEffect(() => { ... }, []);
```

```ts
// Wrong — do NOT destructure
import { useState, useEffect } from "react";
```

For files that only reference React types (no runtime usage), use a type-only import:

```ts
import type React from "react";
type TProps = { children: React.ReactNode };
```

## Schema-First Rules

- Zod is the source of truth. All app-facing types MUST be inferred from schemas.
- Validate at boundaries: route params, search params, form values, API payloads, persisted data, config.
- Use enum-backed schemas via `z.enum()`. Avoid ad hoc string unions.

## Environment Variables

- All environment variables are defined and validated in `src/shared/config/env.ts` via Zod.
- Never access `import.meta.env` directly — import `env` from `@/shared/config/env`.
- `env.ts` is the single source of truth for both runtime validation and type safety.
- See `.env.example` for required variables.

## Routing Rules

- Every route validates both path params and search params via Zod schemas.
- Use `zodValidator()` from `@tanstack/zod-adapter` for search params.
- Defaults belong in schemas (`.default()`), not in components.
- Param/search schemas live in `features/<feature>/screens/` alongside the screen.
- Route files are thin — they register, validate, add a loader, and point to a screen.
- Routes use `loader` with `context.queryClient.ensureQueryData()` for data prefetching.
- The root route uses `createRootRouteWithContext<TRouterContext>()` to receive `queryClient`.
- Default `pendingComponent`, `errorComponent`, and `notFoundComponent` are set on the router.

## Form Rules

- Use `useAppForm` from `@/shared/forms/create-app-form.tsx` — never raw `useForm`.
- Each form has 4 files: `*.schema.ts`, `*.constants.ts`, `*.tsx`, `use-*.ts`
- Default values and validators are named exports in `*.constants.ts`.
- Form orchestration lives in hooks. Field composition lives in components.
- Prefer `TextField`, `SelectField` from `@/shared/ui/form/` over raw field wiring.
- Form fields include `aria-invalid`, `aria-describedby`, and `role="alert"` on error messages.

## Component Rules

- Components render typed props. Define `T<Name>Props`.
- Components must NOT fetch data, import generated code, or own normalization logic.
- Shared UI (`shared/ui/`) is fully generic. Feature components may use business language but stay presentational.

## Screen Rules

- Screens compose route state, hooks, and presentational components.
- Screens handle only **business-state** branches (empty results, forbidden, filtered-to-zero). They do NOT re-implement pending/error UX when the data is route-owned.
- Screens may use generated hooks directly when no adaptation is needed.
- Screens should not own domain definitions.

### Pending and Error Handling

- **Route-owned data** (query prefetched by a route `loader` + `ensureQueryData`): delegate pending and error UX to the router's `defaultPendingComponent` (`Spinner`) and `defaultErrorComponent` (`ErrorFallback`). In-screen `isPending` / `isError` branches are dead code on the happy path and duplicate the router's boundaries. Default `data ?? []` (or use `useSuspenseQuery`) and focus on the happy path.
- **Screen-owned data** (lazy panels, search-as-you-type, optional sections not covered by a loader): keep local `isPending` / `isError` checks since there is no upstream boundary.
- **Suspense inside a screen**: use only when isolating a slow subtree so the rest of the screen renders immediately. Not the default.

## Generated Code Rules

- Never edit files in `src/generated/`.
- Only import generated code from `hooks/`, `screens/`, or `routes/` (for loader query options), never from `components/`.
- Only wrap generated artifacts when adding real value (domain parsing, mapping, composition).
- Do not recreate what Orval already provides (query keys, hooks, options).
- Orval uses a custom `httpClient` mutator from `src/shared/api/http-client.ts` for base URL, error handling, and auth.

### API Client Regeneration

Whenever the OpenAPI spec (`openapi/openapi.yaml`) changes, **always** run:

```bash
pnpm generate
```

This keeps `src/generated/` in sync with the contract. Failing to regenerate after spec changes will cause type errors and stale query keys. Never assume generated code is up to date — regenerate as part of the workflow.

## API Mocking (MSW)

- MSW intercepts requests at the network level (Service Worker in browser, Node interceptors in tests).
- Mock handlers live in `src/mocks/handlers/`. Mock data in `src/mocks/data/`.
- The worker starts conditionally in `src/main.tsx` (only in DEV mode).
- When adding a new API endpoint, add a corresponding MSW handler.
- Mock data files must NOT import from `features/` — use generated types from `@/generated/orval/model`.

## Mutation Pattern

Feature mutation hooks should:

- Wrap the generated Orval mutation hook (e.g., `useCreatePet`)
- Invalidate relevant query keys on success (e.g., `getListPetsQueryKey()`)
- Show toast feedback on success/error via `toast` from `@/shared/ui/toast/toast`

## Stable Reference Policy

Always use named exports for reusable references:

- Form default values and validators
- Route schemas and default values
- Enum option arrays
- Mappers and option factories

AVOID inline object/function declarations where a stable reference would be reused.

## New Feature Checklist

When creating a new feature, ensure:

- [ ] Enum values use native `z.enum()` with `ZFooSchema` naming
- [ ] Zod schemas exist before inferred types
- [ ] Route params and search are validated with Zod
- [ ] Route loaders prefetch data via `ensureQueryData`
- [ ] Form defaults and validators are stable named references
- [ ] `useAppForm` is used for feature forms
- [ ] Form fields have proper `aria-*` accessibility attributes
- [ ] Reusable field components preferred over raw field wiring
- [ ] Generated Orval artifacts are reused, not recreated
- [ ] Feature hooks use `select` to flatten response shapes for screens
- [ ] Mutation hooks invalidate queries and show toast feedback
- [ ] `pnpm generate` has been run after any OpenAPI spec changes
- [ ] UI components do not import generated code directly
- [ ] Screens compose hooks and presentational components
- [ ] MSW handlers exist for new endpoints
- [ ] Files use kebab-case

## Foundations Checklist

Every change — not just new features — must honor these foundation rules. If a PR trips one of them, either fix it or link to an issue to fix it:

- [ ] **Generated code lives in `src/generated/`.** Orval output and `routeTree.gen.ts` are committed; Paraglide i18n is git-ignored (ships its own `.gitignore`) and compiled on `postinstall`/`build`. Never edit generated files by hand. Regenerate via `pnpm generate` (Orval) / `pnpm paraglide:compile` (Paraglide).
- [ ] **`httpClient` returns the unwrapped JSON body as `T`.** No `{ data, status, headers }` wrapper. `orval.config.ts` keeps `fetch.includeHttpResponseReturnType: false` so generated functions are typed `Promise<Schema>` directly.
- [ ] **Feature query hooks parse transport DTOs into domain types via a mapper** (`to<Entity>` / `to<Entity>List` in `features/<feature>/model/`). Schemas in `features/<feature>/model/*.schema.ts` are the domain source of truth; the mapper Zod-parses DTOs so we catch drift at runtime. Pure passthrough re-exports of generated hooks are discouraged.
- [ ] **No parked dead code.** Unused mappers, hooks, components, or messages are deleted, not left around "just in case".
- [ ] **One AI conventions source: `AGENTS.md`.** `CLAUDE.md` imports it via `@AGENTS.md` so Claude Code loads it; other agents read `AGENTS.md` directly. Topic-scoped references in `docs/conventions/` link back to it. No per-tool rule duplication.
- [ ] **UI uses semantic design tokens only** — `bg-background`, `text-foreground`, `border-border`, `bg-primary`, `text-muted-foreground`, `shadow-card`, etc. Never raw Tailwind palette classes (`neutral-*`, `red-500`, ...) or hex values in components. Tokens live in `src/app/styles/globals.css` under `@theme`.
- [ ] **Primitives in `shared/ui/` follow the CVA + Radix + `cn` pattern.** Variants go in `<name>.variants.ts` using `cva`; components stay small and forward `className`. Feature components compose primitives and stay presentational (no network access).
- [ ] **Dark mode works via `data-theme="dark"` on `<html>`.** Verify every new surface in both themes. The inline script in `index.html` sets the initial value before hydration to avoid FOUC.
- [ ] **Every new feature goes through the New Feature Checklist above AND this Foundations Checklist.**

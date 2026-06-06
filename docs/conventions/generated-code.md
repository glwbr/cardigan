# Generated Code Rules

> Project-wide baseline lives in [AGENTS.md](../../AGENTS.md). This file focuses narrowly on working with `src/generated/`.

## Never Edit Generated Files

All generated code lives under `src/generated/`. Orval output and `routeTree.gen.ts` are committed so a checkout type-checks without a codegen step; Paraglide i18n is the exception — it ships its own `.gitignore`, is **not** committed, and is compiled on `postinstall` / `build`. Do not modify anything under `src/generated/` manually. Regenerate when sources change:

- `pnpm generate` — Orval (OpenAPI → `src/generated/orval/`, committed)
- `pnpm paraglide:compile` — Paraglide (inlang → `src/generated/paraglide/`, git-ignored)
- `src/generated/routeTree.gen.ts` is rewritten by the TanStack Router Vite plugin on `pnpm dev` / `pnpm build` (committed).

## Custom HTTP Client

Orval uses a custom `httpClient` mutator from `src/shared/api/http-client.ts`. This:
- Prepends `env.API_BASE_URL` to all requests
- Throws `ApiError` for non-OK responses (enabling React Query's `isError`)
- Handles no-content responses (204, 205, 304)
- Provides an injection point for auth headers

Do NOT bypass this mutator by using raw `fetch` for API calls.

## Import Rules

Generated code may only be imported by:
- `features/<feature>/hooks/` — for composing domain-specific hooks
- `features/<feature>/screens/` — when using generated hooks directly adds no unnecessary indirection
- `routes/` — for importing generated query options (`getXxxQueryOptions`) in route loaders

Generated code must NOT be imported by:
- `features/<feature>/components/` — presentational components must not know about generated API code
- `shared/` — shared utilities must not depend on generated contracts

## When to Wrap Generated Code

Only create wrappers around generated artifacts when they add real value:
- Using `select` to flatten response shapes for screens (e.g., `response.data.items` → `Pet[]`)
- Parsing responses into domain schemas with Zod
- Mapping DTOs into domain models
- Centralized mutation success handling, query invalidation, and toast feedback
- Composing multiple generated hooks into one feature hook

Do NOT create wrappers that merely forward the generated API unchanged.

## API Client Regeneration

Whenever the OpenAPI spec (`openapi/openapi.yaml`) changes, always run `pnpm generate` to regenerate. Failing to regenerate after spec changes will cause type errors, stale query keys, and mismatched response shapes. Never assume generated code is current — regenerate as part of the workflow.

# Architecture Rules

> For the project-wide baseline (stack, tooling, schema-first rules, naming, form/routing/generated-code rules together), see [AGENTS.md](../../AGENTS.md). This file focuses narrowly on layer responsibilities and import direction.

## Layer Responsibilities

- `app/` — App wiring only: providers, router setup, global styles. No feature business logic.
- `routes/` — Routing concerns only: route registration, param/search validation, loaders for prefetching, screen composition. Keep route files thin.
- `shared/` — Generic cross-app utilities and primitives: UI components, env config, schemas, helpers, API client, form composition setup (`shared/forms/`). Must NOT depend on `features/`.
- `features/<feature>/model` — Domain source of truth: enums, schemas, inferred types, mappers, pure helpers.
- `features/<feature>/hooks` — Stateful orchestration: form orchestration, domain-specific composition, derived interaction logic, mutation wrappers with invalidation.
- `features/<feature>/components` — Feature UI only: render typed props, compose reusable form fields. No network access.
- `features/<feature>/screens` — Screen-level composition: compose route state, hooks, and components. Handle loading/error states.
- `generated/` — Orval-generated contract layer. Never edit manually. Uses custom `httpClient` mutator.
- `mocks/` — MSW handlers (`handlers/`) and mock data (`data/`). Mock data uses generated types, NOT feature types.

## Import Direction Rules

Allowed:

- `app` → `routes`, `shared`
- `routes` → `features`, `shared`, `generated` (for query options in loaders)
- `features` → `shared`, `generated`
- `screens` → `generated` (when using generated hooks directly)
- `mocks` → `generated` (for types only)

Forbidden:

- `shared` → `features`
- `shared` → `routes`
- `components` → `generated` (presentational components must not import generated code)
- `mocks` → `features` (use generated types instead)
- Cross-feature internal imports (unless intentionally promoted)

## Environment Variables

All environment variables are defined and validated in `src/shared/config/env.ts` via Zod. Never access `import.meta.env` directly — import `env` from `@/shared/config/env`.

## Key Principles

- Zod is the source of truth for validation and typing. All app-facing types must be inferred from schemas.
- Prefer named exports for defaults, validators, enum option lists, and reusable objects over inline declarations.
- Prefer stable generated references from Orval over recreating query keys, functions, hooks, or options.
- Feature-first organization: business logic lives inside feature modules, shared code remains generic.
- Feature hooks use `select` to flatten API response shapes for clean screen consumption.
- Mutation hooks handle query invalidation and toast feedback.

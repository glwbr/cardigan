@AGENTS.md

# Cardigan — Claude Code guide

Cardigan is a small pets-CRUD app that exists to demonstrate a frontend architecture. `AGENTS.md` (imported above) is the full convention catalog. This file is the operating layer: how to build it, how a feature actually flows, and the repo-specific gotchas that bite if you guess. When in doubt, copy `features/pets/` — it's the reference feature.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server. MSW mocks the API in DEV (handlers in `src/mocks/`) — no backend needed |
| `pnpm check` | Biome, **errors on warnings**. The gate to pass before committing |
| `pnpm format` | Biome auto-fix (formatting + import order) |
| `pnpm build` | `paraglide:compile` → `tsc -b` → `vite build` |
| `pnpm codegen` | `pnpm generate` (Orval) + `pnpm paraglide:compile`. Run after changing `openapi/openapi.yaml` or `messages/*.json` |

The lefthook pre-commit runs Biome on staged files, but `pnpm check` is the real gate — run it yourself.

## How a feature flows

Data moves one direction; each layer has one job. For the list view:

1. **Route** `routes/pets/index.tsx` — thin. Validates params/search with Zod, prefetches with `context.queryClient.ensureQueryData(getListPetsQueryOptions())`, points at a screen.
2. **Feature hook** `features/pets/hooks/use-pets-list.ts` — wraps the generated Orval hook and uses `select` to turn the transport DTO into a domain type via `toPetList` (`model/pet.mapper.ts`), which **Zod-parses** the DTO so contract drift fails loudly at runtime.
3. **Screen** `features/pets/screens/pets-list-screen.tsx` — composes hooks + presentational components, handles only business-state (empty, filtered-to-zero). It does **not** re-implement pending/error for route-owned data: the router's `defaultPendingComponent` / `defaultErrorComponent` / `defaultNotFoundComponent` (`src/app/router/index.ts`) own that. Default `data ?? []`.
4. **Mutation hook** `features/pets/hooks/use-create-pet.ts` — wraps the generated mutation, invalidates the query key (`getListPetsQueryKey()`), toasts on success/error.

## Gotchas (where guessing goes wrong)

- **Never hand-edit `src/generated/`.** Orval output and `routeTree.gen.ts` are committed (a fresh checkout type-checks without codegen); Paraglide i18n is git-ignored and compiled on `postinstall`/`build`. Changed the spec or messages? Run `pnpm codegen`.
- **`httpClient` returns the unwrapped JSON body** — `Promise<T>`, no `{ data, status, headers }` wrapper. `orval.config.ts` sets `fetch.includeHttpResponseReturnType: false`, so generated functions are typed as the schema directly (`select` reads `data.items`, not `data.data.items`).
- **Zod is the source of truth.** Infer types (`type TPet = z.infer<typeof ZPetSchema>`) — never hand-write a type that duplicates a schema. Schemas are `Z…Schema`, types are `T…`, enums use native `z.enum()`.
- **Tokens only** for styling — `bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, … from `src/app/styles/globals.css`. No raw Tailwind palette or hex. Verify new surfaces in dark mode (`data-theme="dark"` on `<html>`).
- **`React` namespace** for hooks/APIs (`React.useState`) — never destructure from `"react"`. All files are kebab-case.
- **Forms** use `useAppForm` (`shared/forms/create-app-form.tsx`), never raw `useForm`. **Env** comes from `@/shared/config/env`, never `import.meta.env` directly.
- **Import direction is enforced:** `shared/` must not import `features/`; presentational `components/` must not import `generated/`; no cross-feature imports.

## Where to look

- `AGENTS.md` — full conventions (imported above) · `docs/GUIDELINES.md` — long-form rationale
- `docs/conventions/` — topic refs:
  [architecture](docs/conventions/architecture.md) ·
  [routing](docs/conventions/routing.md) ·
  [naming](docs/conventions/naming.md) ·
  [components](docs/conventions/components.md) ·
  [forms](docs/conventions/forms.md) ·
  [generated-code](docs/conventions/generated-code.md)

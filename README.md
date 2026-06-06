# Cardigan

Base repository implementing the [Frontend Architecture Guidelines](./docs/GUIDELINES.md).

## Stack

- React 19 + TypeScript
- TanStack Router (file-based routing)
- TanStack Query (data fetching)
- TanStack Form (form composition)
- Zod v4 (schema-first validation)
- Orval (API codegen from OpenAPI)
- Tailwind CSS v4
- Radix UI primitives
- Biome (linting + formatting)

## Prerequisites

This project uses [mise-en-place](https://mise.jdx.dev/) to manage tool versions. Install mise, then:

```bash
mise install
pnpm install
pnpm dev
```

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Type-check and build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run Biome linter |
| `pnpm format` | Auto-fix lint and formatting issues |
| `pnpm check` | Strict check (errors on warnings) |
| `pnpm generate` | Generate API client from OpenAPI spec (Orval) |
| `pnpm paraglide:compile` | Compile i18n messages (Paraglide) |
| `pnpm codegen` | Run all code generation (Orval + Paraglide) |

## Project Structure

```
src/
  app/           → App wiring (providers, router, forms, styles)
  routes/        → File-based route definitions
  shared/        → Generic UI primitives, schemas, utilities
  features/      → Feature modules (domain, hooks, components, screens)
  generated/     → Generated code (Orval + route tree committed; Paraglide i18n git-ignored) — do not edit
  mocks/         → Mock data for local development
```

Orval output and the route tree under `src/generated/` are committed, so a fresh checkout type-checks without generating them first. Paraglide i18n is the exception — it ships its own `.gitignore`, is **not** committed, and is compiled on `postinstall` (and `build`). Regenerate with `pnpm codegen` whenever the OpenAPI spec or i18n messages change.

See [docs/GUIDELINES.md](./docs/GUIDELINES.md) for full architecture rules, naming conventions, and code patterns.

## AI Agent Support

This repo includes rule files for AI coding assistants:

- `.cursor/rules/` — Cursor IDE rules (scoped by file path)
- `.claude/rules/` — Claude Code conventions
- `AGENTS.md` — Generic agent conventions (root, required by convention)

These files encode the same guidelines that human contributors follow, ensuring consistent code generation across all contributors.

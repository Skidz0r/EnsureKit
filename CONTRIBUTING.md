# Contributing to EnsureKit

Thank you for your interest in contributing to EnsureKit!

## Principles

EnsureKit is intentionally small and focused (**Less boilerplate. More intent.**).
Before proposing a new utility, please check that it:

- Solves a common programming problem.
- Removes meaningful boilerplate without wrapping native JavaScript trivially.
- Never silently coerces types.
- Maintains consistent behavior across `ensure`, `is`, and `assert`.
- Adds zero runtime dependencies.

## Development Setup

```bash
npm install
npm run check
```

`npm run check` runs Prettier formatting checks, ESLint, `tsc --noEmit`, Vitest type-level tests, and Vitest unit tests with coverage (95% threshold).

## Pull Request Checklist

- [ ] Code follows the existing style (`npm run format:check` and `npm run lint` pass).
- [ ] Unit tests and type-level tests (`tests/types.test-d.ts`) are included.
- [ ] `npm run check` and `npm run build` pass.
- [ ] `README.md` and `AGENTS.md` are updated if public API changes.

# AGENTS.md — AI Coding Agent Guide for EnsureKit

## Purpose

EnsureKit (`ensurekit`) is a lightweight, zero-dependency, TypeScript-first utility library.
Core philosophy: **Less boilerplate. More intent.**

## Design Principles

1. **Readability over cleverness.**
2. **Explicit behavior over implicit magic.** Never coerce types silently.
3. **Simplicity over unnecessary abstraction.** No schema builders, pipelines, or DI.
4. **Type safety over convenience.** Preserve literal unions (`const` type parameters), `NonNullable<T>`, and accurate type predicates/assertions.
5. **Predictable behavior.** Reject `NaN`, `Infinity`, and `-Infinity` in numeric checks (`number`, `finite`, `positive`, `nonNegative`, `integer`).
6. **Consistent API.** `ensure.*`, `is.*`, and `assert.*` must agree on every shared validator.
7. **Zero runtime dependencies.**

## Public API Summary

- `ensure`: `string`, `number`, `boolean`, `bigint`, `symbol`, `nonEmptyString`, `positive`, `nonNegative`, `integer`, `finite`, `defined`, `array`, `object`, `plainObject`, `oneOf`
- `is`: all `ensure` validators plus `nullish` and `email`
- `assert`: `string`, `number`, `boolean`, `defined`, `nonEmptyString`, `positive`, `nonNegative`, `integer`, `array`, `object`, `plainObject`, `oneOf`
- `EnsureKitError`: extends `Error` with `code`, `validator`, `receivedType`, and `message`.

## Error Handling Conventions

- Never expose raw input values or object contents in error messages. Use `getReceivedType(value)` from `src/internal/type-name.ts`.
- Error codes (`EnsureKitErrorCode`):
  - `INVALID_TYPE`: wrong `typeof` or container type
  - `INVALID_VALUE`: right `typeof` but invalid value (e.g., `NaN`, `Infinity`, non-integer, `null`/`undefined` for `defined`)
  - `EMPTY_VALUE`: empty or whitespace-only string
  - `VALUE_OUT_OF_RANGE`: numeric range failure (`<= 0` for `positive`, `< 0` for `nonNegative`)
  - `VALUE_NOT_ALLOWED`: value not in `allowedValues` for `oneOf`

## TypeScript Conventions

- `strict: true`, `exactOptionalPropertyTypes: true`, `noUncheckedIndexedAccess: true`, `verbatimModuleSyntax: true`.
- Never use `any`.
- Assertion functions in `src/assert/index.ts` must be typed through `AssertNamespace` so `assert.defined(x)` satisfies TS2775.
- Internal `.ts` imports must use `.js` extensions for ESM compatibility.

## Development & Verification Commands

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test:types
npm run test:coverage
npm run build
```

## Adding New Utilities

Before adding any function, verify:

1. Does it remove meaningful boilerplate?
2. Does it add value beyond native JS?
3. Are `is`, `ensure`, and `assert` semantics aligned?
4. Are unit tests, type-level tests (`tests/types.test-d.ts`), and 95%+ coverage maintained?

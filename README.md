<p align="center">
  <img src="https://raw.githubusercontent.com/Skidz0r/EnsureKit/main/assets/logo.png" width="120" height="120" alt="EnsureKit logo" />
</p>

# EnsureKit

[![npm version](https://img.shields.io/npm/v/ensurekit)](https://www.npmjs.com/package/ensurekit)
[![npm downloads](https://img.shields.io/npm/dm/ensurekit)](https://www.npmjs.com/package/ensurekit)
[![CI](https://github.com/Skidz0r/EnsureKit/actions/workflows/ci.yml/badge.svg)](https://github.com/Skidz0r/EnsureKit/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/ensurekit)](./LICENSE)

**Less boilerplate. More intent.**

A small, zero-dependency TypeScript utility library for inline runtime guards, type predicates, and assertions.

EnsureKit is not a schema framework or a paradigm shift—it is a pragmatic set of helpers (similar in spirit to .NET's `Guard` / `ArgumentException.ThrowIf*` utilities) adapted for JavaScript and TypeScript, where `typeof NaN === "number"`, `typeof null === "object"`, and `unknown` values arrive at API and config boundaries.

- **Zero runtime dependencies**
- **Strict TypeScript** with accurate type inference, type predicates, and assertion narrowing
- **ESM & CommonJS** dual-package support with subpath exports
- **Explicit behavior** — never silently coerces types or swallows `NaN` / `Infinity`

---

## Why Use It?

Everyday TypeScript codebases—and AI-generated code in particular—often accumulate repetitive defensive checks (`typeof x !== "string" || x.trim().length === 0`, `Number.isFinite`, `null` / `Array.isArray` guards):

```ts
// Before EnsureKit
function createOrder(input: unknown) {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    throw new Error("Expected input to be an object");
  }
  const data = input as Record<string, unknown>;

  if (typeof data.customerId !== "string" || data.customerId.trim().length === 0) {
    throw new Error("Invalid customerId");
  }
  if (typeof data.quantity !== "number" || !Number.isInteger(data.quantity) || data.quantity <= 0) {
    throw new Error("Invalid quantity");
  }
  if (data.status !== "pending" && data.status !== "confirmed") {
    throw new Error("Invalid status");
  }

  return {
    customerId: data.customerId,
    quantity: data.quantity,
    status: data.status,
  };
}
```

With EnsureKit:

```ts
// After EnsureKit
import { ensure } from "ensurekit";

function createOrder(input: unknown) {
  const data = ensure.plainObject(input);
  const customerId = ensure.nonEmptyString(data.customerId);
  const quantity = ensure.positive(ensure.integer(data.quantity));
  const status = ensure.oneOf(data.status, ["pending", "confirmed"]);

  return { customerId, quantity, status };
}
```

---

## Installation

```bash
npm install ensurekit
```

---

## Quick Start

```ts
import { ensure, is, assert } from "ensurekit";

// Validate and return with narrowed type (throws EnsureKitError on failure)
const name = ensure.nonEmptyString(input.name);
const role = ensure.oneOf(input.role, ["admin", "member", "guest"]);

// Non-throwing type guard
if (is.email(input.email)) {
  sendWelcomeEmail(input.email);
}

// Control-flow assertion narrowing
function processUser(user?: { name: string }) {
  assert.defined(user);
  return user.name; // TypeScript knows `user` is defined
}
```

Subpath imports are also supported:

```ts
import { ensure } from "ensurekit/ensure";
import { is } from "ensurekit/is";
import { assert } from "ensurekit/assert";
import { EnsureKitError } from "ensurekit/errors";
```

---

## API Reference

All three namespaces share consistent semantics:

- `ensure.*` validates a value and returns it with a narrowed type, throwing `EnsureKitError` when invalid.
- `is.*` returns a boolean TypeScript type predicate without throwing.
- `assert.*` asserts a condition and narrows the variable in control flow, throwing `EnsureKitError` when invalid.

### `ensure`

| Function                                       | Behavior                                                                   | Error Code on Failure                                   |
| ---------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------- |
| `ensure.string(value, message?)`               | Accepts `typeof value === "string"`                                        | `INVALID_TYPE`                                          |
| `ensure.number(value, message?)`               | Accepts finite numbers (rejects `NaN`, `Infinity`, `-Infinity`)            | `INVALID_TYPE` / `INVALID_VALUE`                        |
| `ensure.boolean(value, message?)`              | Accepts `typeof value === "boolean"`                                       | `INVALID_TYPE`                                          |
| `ensure.bigint(value, message?)`               | Accepts `typeof value === "bigint"`                                        | `INVALID_TYPE`                                          |
| `ensure.symbol(value, message?)`               | Accepts `typeof value === "symbol"`                                        | `INVALID_TYPE`                                          |
| `ensure.defined(value, message?)`              | Rejects `null` and `undefined`; returns `NonNullable<T>`                   | `INVALID_VALUE`                                         |
| `ensure.nonEmptyString(value, message?)`       | Accepts strings with at least one non-whitespace char                      | `INVALID_TYPE` / `EMPTY_VALUE`                          |
| `ensure.positive(value, message?)`             | Accepts finite numbers `> 0`                                               | `INVALID_TYPE` / `INVALID_VALUE` / `VALUE_OUT_OF_RANGE` |
| `ensure.nonNegative(value, message?)`          | Accepts finite numbers `>= 0`                                              | `INVALID_TYPE` / `INVALID_VALUE` / `VALUE_OUT_OF_RANGE` |
| `ensure.integer(value, message?)`              | Accepts finite integers (`Number.isInteger`)                               | `INVALID_TYPE` / `INVALID_VALUE`                        |
| `ensure.finite(value, message?)`               | Accepts finite numbers (`Number.isFinite`)                                 | `INVALID_TYPE` / `INVALID_VALUE`                        |
| `ensure.array(value, message?)`                | Accepts `Array.isArray(value)`                                             | `INVALID_TYPE`                                          |
| `ensure.object(value, message?)`               | Accepts non-null, non-array objects                                        | `INVALID_TYPE`                                          |
| `ensure.plainObject(value, message?)`          | Accepts plain (`Object.prototype`) and `null`-prototype objects            | `INVALID_TYPE`                                          |
| `ensure.oneOf(value, allowedValues, message?)` | Accepts values included in `allowedValues`, preserving literal union types | `VALUE_NOT_ALLOWED`                                     |

> **Validation vs. Fallbacks:** `ensure.*` is strictly for validation and never silently coerces or substitutes values. When you want an explicit fallback, pair `is.*` with a ternary or nullish coalescing:
>
> ```ts
> const port = is.positive(rawPort) ? rawPort : 3000;
> ```

### `is`

Non-throwing type guards:

- Primitives: `is.string`, `is.number`, `is.boolean`, `is.bigint`, `is.symbol`
- Nullability: `is.defined`, `is.nullish`
- Strings: `is.nonEmptyString`, `is.email`
- Numeric: `is.positive`, `is.nonNegative`, `is.integer`, `is.finite`
- Objects & literals: `is.array`, `is.object`, `is.plainObject`, `is.oneOf`

> Note: `is.email(value)` checks a practical syntactic email format only. It does not verify domain existence or email deliverability.

### `assert`

Control-flow assertion functions:

- `assert.string`, `assert.number`, `assert.boolean`
- `assert.defined`, `assert.nonEmptyString`
- `assert.positive`, `assert.nonNegative`, `assert.integer`
- `assert.array`, `assert.object`, `assert.plainObject`
- `assert.oneOf`

---

## Error Handling

All `ensure` and `assert` failures throw `EnsureKitError`, which extends `Error` and includes:

- `code`: One of `"INVALID_TYPE" | "INVALID_VALUE" | "EMPTY_VALUE" | "VALUE_OUT_OF_RANGE" | "VALUE_NOT_ALLOWED"`
- `validator`: The validator name (e.g., `"ensure.nonEmptyString"`, `"assert.defined"`)
- `receivedType`: A safe type descriptor (e.g., `"null"`, `"NaN"`, `"array"`, `"plain object"`) that never exposes sensitive object or string contents

```ts
import { ensure, EnsureKitError } from "ensurekit";

try {
  ensure.positive(userInput, "Quantity must be greater than zero");
} catch (err) {
  if (err instanceof EnsureKitError) {
    console.error(err.code, err.validator, err.receivedType, err.message);
  }
}
```

---

## Compatibility

- **Node.js:** `>= 18.12.0` (LTS)
- **Browsers:** Modern ES2022+ browsers
- **Module formats:** ESM (`import`) and CommonJS (`require`)
- **TypeScript:** `>= 5.0` recommended (`const` type parameters for `oneOf`)

---

## When to Use EnsureKit (and When Not To)

EnsureKit is **not** a schema validation library and does not replace **Zod** or **Valibot**.

- **Use EnsureKit** for single-value preconditions, function arguments, environment/config reads, and inline type narrowing without defining schemas or adding dependencies.
- **Use Zod or Valibot** when you need declarative object schemas, nested/recursive parsing, type coercion/transformations, or structured field-by-field form error trees.
- **Use plain JavaScript** if you only have one or two trivial checks and don't want even a tiny utility dependency.

---

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [AGENTS.md](./AGENTS.md) for guidelines on contributing and maintaining API discipline.

---

## License

[MIT](./LICENSE) © [Rui Jorge](https://github.com/Skidz0r)

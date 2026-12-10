import { describe, expect, it } from "vitest";
import { EnsureKitError, assert, ensure, is } from "../src/index.js";

describe("EnsureKitError", () => {
  it("constructs with expected descriptor and preserves stack trace", () => {
    const err = new EnsureKitError({
      code: "INVALID_TYPE",
      validator: "ensure.string",
      receivedType: "number",
      expected: "a string",
    });

    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(EnsureKitError);
    expect((null as unknown) instanceof EnsureKitError).toBe(false);
    expect(("str" as unknown) instanceof EnsureKitError).toBe(false);
    expect({} instanceof EnsureKitError).toBe(false);
    const branded = Object.defineProperty({}, Symbol.for("ensurekit.EnsureKitError"), {
      value: true,
    });
    expect(branded instanceof EnsureKitError).toBe(true);
    expect(err.name).toBe("EnsureKitError");
    expect(err.code).toBe("INVALID_TYPE");
    expect(err.validator).toBe("ensure.string");
    expect(err.receivedType).toBe("number");
    expect(err.message).toBe("Expected a string, received number (ensure.string)");
    expect(err.stack).toBeTypeOf("string");
  });

  it("constructs fallback message when expected is omitted", () => {
    const err = new EnsureKitError({
      code: "INVALID_VALUE",
      validator: "custom",
      receivedType: "null",
    });

    expect(err.message).toBe("Validation failed in custom: received null");
  });

  it("uses custom message when provided", () => {
    const err = new EnsureKitError({
      code: "EMPTY_VALUE",
      validator: "ensure.nonEmptyString",
      receivedType: "string",
      message: "Name is required",
    });

    expect(err.message).toBe("Name is required");
  });

  it("never leaks sensitive object or string contents in error messages", () => {
    const secretString = "super-secret-api-key-12345";
    const secretObject = { password: "secret-password", token: "secret-token" };

    try {
      ensure.number(secretString);
    } catch (err) {
      expect((err as Error).message).not.toContain(secretString);
      expect((err as EnsureKitError).receivedType).toBe("string");
    }

    try {
      ensure.string(secretObject);
    } catch (err) {
      expect((err as Error).message).not.toContain("secret-password");
      expect((err as Error).message).not.toContain("secret-token");
      expect((err as EnsureKitError).receivedType).toBe("plain object");
    }
  });

  it("accurately reports receivedType for edge objects", () => {
    const nullProto = Object.create(null) as Record<string, unknown>;
    const AnonymousClass = class {
      public readonly flag = true;
    };
    const anonInstance = new AnonymousClass();
    Object.defineProperty(anonInstance, "constructor", { value: { name: "" } });

    const cases: [unknown, string][] = [
      [null, "null"],
      [undefined, "undefined"],
      [[], "array"],
      [NaN, "NaN"],
      [Infinity, "Infinity"],
      [-Infinity, "-Infinity"],
      [nullProto, "null-prototype object"],
      [new Map(), "Map"],
      [anonInstance, "object"],
    ];

    for (const [input, expectedType] of cases) {
      try {
        ensure.string(input);
      } catch (err) {
        expect((err as EnsureKitError).receivedType).toBe(expectedType);
      }
    }
  });
});

describe("consistency across ensure, is, and assert", () => {
  const sampleValues: unknown[] = [
    "",
    "  ",
    "hello",
    0,
    -0,
    1,
    -1,
    3.14,
    NaN,
    Infinity,
    -Infinity,
    true,
    false,
    0n,
    Symbol("x"),
    null,
    undefined,
    [],
    [1, 2],
    {},
    { a: 1 },
    Object.create(null),
    new Date(),
    new Map(),
    () => undefined,
  ];

  const sharedValidators: readonly [
    string,
    (v: unknown) => boolean,
    (v: unknown) => unknown,
    (v: unknown) => void,
  ][] = [
    [
      "string",
      is.string,
      ensure.string,
      (v) => {
        assert.string(v);
      },
    ],
    [
      "number",
      is.number,
      ensure.number,
      (v) => {
        assert.number(v);
      },
    ],
    [
      "boolean",
      is.boolean,
      ensure.boolean,
      (v) => {
        assert.boolean(v);
      },
    ],
    [
      "defined",
      is.defined,
      ensure.defined,
      (v) => {
        assert.defined(v);
      },
    ],
    [
      "nonEmptyString",
      is.nonEmptyString,
      ensure.nonEmptyString,
      (v) => {
        assert.nonEmptyString(v);
      },
    ],
    [
      "positive",
      is.positive,
      ensure.positive,
      (v) => {
        assert.positive(v);
      },
    ],
    [
      "nonNegative",
      is.nonNegative,
      ensure.nonNegative,
      (v) => {
        assert.nonNegative(v);
      },
    ],
    [
      "integer",
      is.integer,
      ensure.integer,
      (v) => {
        assert.integer(v);
      },
    ],
    [
      "array",
      is.array,
      ensure.array,
      (v) => {
        assert.array(v);
      },
    ],
    [
      "object",
      is.object,
      ensure.object,
      (v) => {
        assert.object(v);
      },
    ],
    [
      "plainObject",
      is.plainObject,
      ensure.plainObject,
      (v) => {
        assert.plainObject(v);
      },
    ],
  ];

  for (const [name, guardFn, ensureFn, assertFn] of sharedValidators) {
    it(`behaves identically for ${name}`, () => {
      for (const value of sampleValues) {
        if (guardFn(value)) {
          expect(() => ensureFn(value)).not.toThrow();
          expect(() => {
            assertFn(value);
          }).not.toThrow();
        } else {
          expect(() => ensureFn(value)).toThrow(EnsureKitError);
          expect(() => {
            assertFn(value);
          }).toThrow(EnsureKitError);
        }
      }
    });
  }

  it("behaves identically for oneOf", () => {
    const allowed = ["a", 1, true] as const;
    for (const value of sampleValues.concat(["a", 1])) {
      if (is.oneOf(value, allowed)) {
        expect(ensure.oneOf(value, allowed)).toBe(value);
        expect(() => {
          assert.oneOf(value, allowed);
        }).not.toThrow();
      } else {
        expect(() => ensure.oneOf(value, allowed)).toThrow(EnsureKitError);
        expect(() => {
          assert.oneOf(value, allowed);
        }).toThrow(EnsureKitError);
      }
    }
  });
});

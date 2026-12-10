import { describe, expect, it } from "vitest";
import { EnsureKitError, ensure } from "../src/index.js";

describe("ensure", () => {
  describe("primitive validators", () => {
    it("ensure.string accepts strings and rejects non-strings", () => {
      expect(ensure.string("")).toBe("");
      expect(ensure.string("hello")).toBe("hello");
      expect(() => ensure.string(123)).toThrow(EnsureKitError);
      expect(() => ensure.string(null, "must be string")).toThrow("must be string");
    });

    it("ensure.number accepts finite numbers and rejects non-numbers, NaN, and Infinity", () => {
      expect(ensure.number(0)).toBe(0);
      expect(ensure.number(-42.5)).toBe(-42.5);
      expect(() => ensure.number("42")).toThrow(EnsureKitError);
      expect(() => ensure.number(NaN)).toThrow(EnsureKitError);
      expect(() => ensure.number(Infinity)).toThrow(EnsureKitError);
      expect(() => ensure.number(-Infinity)).toThrow(EnsureKitError);
      expect(() => ensure.number(NaN, "custom number error")).toThrow("custom number error");
    });

    it("ensure.boolean accepts booleans and rejects non-booleans", () => {
      expect(ensure.boolean(true)).toBe(true);
      expect(ensure.boolean(false)).toBe(false);
      expect(() => ensure.boolean(1)).toThrow(EnsureKitError);
      expect(() => ensure.boolean("true")).toThrow(EnsureKitError);
    });

    it("ensure.bigint accepts bigints and rejects non-bigints", () => {
      expect(ensure.bigint(0n)).toBe(0n);
      expect(ensure.bigint(9007199254740993n)).toBe(9007199254740993n);
      expect(() => ensure.bigint(10)).toThrow(EnsureKitError);
      expect(() => ensure.bigint("10")).toThrow(EnsureKitError);
    });

    it("ensure.symbol accepts symbols and rejects non-symbols", () => {
      const sym = Symbol("test");
      expect(ensure.symbol(sym)).toBe(sym);
      expect(() => ensure.symbol("test")).toThrow(EnsureKitError);
      expect(() => ensure.symbol(null)).toThrow(EnsureKitError);
    });

    it("ensure.defined accepts non-nullish values and rejects null/undefined", () => {
      expect(ensure.defined(0)).toBe(0);
      expect(ensure.defined("")).toBe("");
      expect(ensure.defined(false)).toBe(false);
      expect(() => ensure.defined(null)).toThrow(EnsureKitError);
      expect(() => ensure.defined(undefined)).toThrow(EnsureKitError);
      expect(() => ensure.defined(undefined, "missing value")).toThrow("missing value");
    });
  });

  describe("string validators", () => {
    it("ensure.nonEmptyString accepts non-whitespace strings and rejects empty/whitespace", () => {
      expect(ensure.nonEmptyString("abc")).toBe("abc");
      expect(ensure.nonEmptyString(" a ")).toBe(" a ");
      expect(() => ensure.nonEmptyString("")).toThrow(EnsureKitError);
      expect(() => ensure.nonEmptyString("   \t\n  ")).toThrow(EnsureKitError);
      expect(() => ensure.nonEmptyString(123)).toThrow(EnsureKitError);

      try {
        ensure.nonEmptyString("   ");
      } catch (err) {
        expect(err).toBeInstanceOf(EnsureKitError);
        expect((err as EnsureKitError).code).toBe("EMPTY_VALUE");
        expect((err as EnsureKitError).validator).toBe("ensure.nonEmptyString");
      }
    });
  });

  describe("numeric validators", () => {
    it("ensure.positive accepts numbers > 0 and rejects 0, negatives, NaN, Infinity", () => {
      expect(ensure.positive(0.001)).toBe(0.001);
      expect(ensure.positive(10)).toBe(10);
      expect(() => ensure.positive(0)).toThrow(EnsureKitError);
      expect(() => ensure.positive(-0)).toThrow(EnsureKitError);
      expect(() => ensure.positive(-5)).toThrow(EnsureKitError);
      expect(() => ensure.positive(NaN)).toThrow(EnsureKitError);
      expect(() => ensure.positive(Infinity)).toThrow(EnsureKitError);

      try {
        ensure.positive(-1);
      } catch (err) {
        expect((err as EnsureKitError).code).toBe("VALUE_OUT_OF_RANGE");
      }
    });

    it("ensure.nonNegative accepts numbers >= 0 and rejects negatives, NaN, Infinity", () => {
      expect(ensure.nonNegative(0)).toBe(0);
      expect(ensure.nonNegative(5.5)).toBe(5.5);
      expect(() => ensure.nonNegative(-0.1)).toThrow(EnsureKitError);
      expect(() => ensure.nonNegative(NaN)).toThrow(EnsureKitError);
      expect(() => ensure.nonNegative(Infinity)).toThrow(EnsureKitError);

      try {
        ensure.nonNegative(-1);
      } catch (err) {
        expect((err as EnsureKitError).code).toBe("VALUE_OUT_OF_RANGE");
      }
    });

    it("ensure.integer accepts finite integers and rejects floats, NaN, Infinity", () => {
      expect(ensure.integer(0)).toBe(0);
      expect(ensure.integer(-42)).toBe(-42);
      expect(ensure.integer(Number.MAX_SAFE_INTEGER)).toBe(Number.MAX_SAFE_INTEGER);
      expect(() => ensure.integer(3.14)).toThrow(EnsureKitError);
      expect(() => ensure.integer(NaN)).toThrow(EnsureKitError);
      expect(() => ensure.integer(Infinity)).toThrow(EnsureKitError);
      expect(() => ensure.integer("42")).toThrow(EnsureKitError);
    });

    it("ensure.finite accepts finite numbers and rejects NaN and Infinity", () => {
      expect(ensure.finite(0)).toBe(0);
      expect(ensure.finite(-123.45)).toBe(-123.45);
      expect(() => ensure.finite(NaN)).toThrow(EnsureKitError);
      expect(() => ensure.finite(Infinity)).toThrow(EnsureKitError);
      expect(() => ensure.finite(-Infinity)).toThrow(EnsureKitError);
      expect(() => ensure.finite("10")).toThrow(EnsureKitError);
    });
  });

  describe("collection and object validators", () => {
    it("ensure.array accepts arrays and rejects non-arrays", () => {
      const arr = [1, 2, 3];
      expect(ensure.array(arr)).toBe(arr);
      expect(ensure.array([])).toEqual([]);
      expect(() => ensure.array({})).toThrow(EnsureKitError);
      expect(() => ensure.array("abc")).toThrow(EnsureKitError);
      expect(() => ensure.array(null)).toThrow(EnsureKitError);
    });

    it("ensure.object accepts non-null, non-array objects and rejects null, arrays, primitives", () => {
      const plain = { a: 1 };
      const nullProto = Object.create(null) as Record<string, unknown>;
      const date = new Date();
      expect(ensure.object(plain)).toBe(plain);
      expect(ensure.object(nullProto)).toBe(nullProto);
      expect(ensure.object(date)).toBe(date);
      expect(() => ensure.object(null)).toThrow(EnsureKitError);
      expect(() => ensure.object(undefined)).toThrow(EnsureKitError);
      expect(() => ensure.object([])).toThrow(EnsureKitError);
      expect(() => ensure.object(() => undefined)).toThrow(EnsureKitError);
    });

    it("ensure.plainObject accepts plain and null-prototype objects and rejects class instances/arrays", () => {
      const plain = { a: 1 };
      const nullProto = Object.create(null) as Record<string, unknown>;
      nullProto.x = 1;
      class Custom {
        value = 1;
      }

      expect(ensure.plainObject(plain)).toBe(plain);
      expect(ensure.plainObject(nullProto)).toBe(nullProto);
      expect(() => ensure.plainObject(new Custom())).toThrow(EnsureKitError);
      expect(() => ensure.plainObject(new Date())).toThrow(EnsureKitError);
      expect(() => ensure.plainObject(new Map())).toThrow(EnsureKitError);
      expect(() => ensure.plainObject([])).toThrow(EnsureKitError);
      expect(() => ensure.plainObject(null)).toThrow(EnsureKitError);
    });

    it("ensure.oneOf validates membership in allowedValues", () => {
      const allowed = ["pending", "active", "disabled"] as const;
      expect(ensure.oneOf("active", allowed)).toBe("active");
      expect(ensure.oneOf(2, [1, 2, 3])).toBe(2);
      expect(() => ensure.oneOf("unknown", allowed)).toThrow(EnsureKitError);
      expect(() => ensure.oneOf("unknown", allowed, "invalid status")).toThrow("invalid status");

      try {
        ensure.oneOf("unknown", allowed);
      } catch (err) {
        expect((err as EnsureKitError).code).toBe("VALUE_NOT_ALLOWED");
        expect((err as EnsureKitError).validator).toBe("ensure.oneOf");
      }
    });
  });
});

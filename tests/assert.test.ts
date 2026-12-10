import { describe, expect, it } from "vitest";
import { EnsureKitError, assert } from "../src/index.js";

describe("assert", () => {
  it("asserts primitive and defined types", () => {
    expect(() => {
      assert.string("ok");
    }).not.toThrow();
    expect(() => {
      assert.string(123);
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.number(42);
    }).not.toThrow();
    expect(() => {
      assert.number(NaN);
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.boolean(false);
    }).not.toThrow();
    expect(() => {
      assert.boolean("false");
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.defined(0);
    }).not.toThrow();
    expect(() => {
      assert.defined(null, "cannot be null");
    }).toThrow("cannot be null");
    expect(() => {
      assert.defined(undefined);
    }).toThrow(EnsureKitError);
  });

  it("asserts strings and numbers", () => {
    expect(() => {
      assert.nonEmptyString("hello");
    }).not.toThrow();
    expect(() => {
      assert.nonEmptyString("   ");
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.positive(1);
    }).not.toThrow();
    expect(() => {
      assert.positive(0);
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.nonNegative(0);
    }).not.toThrow();
    expect(() => {
      assert.nonNegative(-1);
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.integer(10);
    }).not.toThrow();
    expect(() => {
      assert.integer(10.5);
    }).toThrow(EnsureKitError);
  });

  it("asserts arrays, objects, plainObjects, and oneOf", () => {
    expect(() => {
      assert.array([]);
    }).not.toThrow();
    expect(() => {
      assert.array({});
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.object(new Date());
    }).not.toThrow();
    expect(() => {
      assert.object(null);
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.plainObject({});
    }).not.toThrow();
    expect(() => {
      assert.plainObject(Object.create(null));
    }).not.toThrow();
    expect(() => {
      assert.plainObject(new Date());
    }).toThrow(EnsureKitError);

    expect(() => {
      assert.oneOf("b", ["a", "b"]);
    }).not.toThrow();
    expect(() => {
      assert.oneOf("c", ["a", "b"], "bad choice");
    }).toThrow("bad choice");
  });

  it("sets validator name with assert prefix", () => {
    try {
      assert.positive(-5);
    } catch (err) {
      expect(err).toBeInstanceOf(EnsureKitError);
      expect((err as EnsureKitError).validator).toBe("assert.positive");
      expect((err as EnsureKitError).code).toBe("VALUE_OUT_OF_RANGE");
    }
  });
});

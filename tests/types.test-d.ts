import { describe, expectTypeOf, it } from "vitest";
import { assert, ensure, is, type EnsureKitErrorCode } from "../src/index.js";
import { ensure as subpathEnsure } from "../src/ensure/index.js";
import { is as subpathIs } from "../src/is/index.js";
import { assert as subpathAssert } from "../src/assert/index.js";
import type { EnsureKitError as SubpathError } from "../src/errors/index.js";

describe("type-level tests", () => {
  it("infers ensure return types accurately", () => {
    const u: unknown = "test";
    expectTypeOf(ensure.string(u)).toEqualTypeOf<string>();
    expectTypeOf(ensure.number(u)).toEqualTypeOf<number>();
    expectTypeOf(ensure.boolean(u)).toEqualTypeOf<boolean>();
    expectTypeOf(ensure.bigint(u)).toEqualTypeOf<bigint>();
    expectTypeOf(ensure.symbol(u)).toEqualTypeOf<symbol>();
    expectTypeOf(ensure.nonEmptyString(u)).toEqualTypeOf<string>();
    expectTypeOf(ensure.positive(u)).toEqualTypeOf<number>();
    expectTypeOf(ensure.nonNegative(u)).toEqualTypeOf<number>();
    expectTypeOf(ensure.integer(u)).toEqualTypeOf<number>();
    expectTypeOf(ensure.finite(u)).toEqualTypeOf<number>();
    expectTypeOf(ensure.plainObject(u)).toEqualTypeOf<Record<string, unknown>>();
  });

  it("narrows nullability and preserves generic types", () => {
    const maybeUser: { name: string } | null | undefined = { name: "Ada" };
    const user = ensure.defined(maybeUser);
    expectTypeOf(user).toEqualTypeOf<{ name: string }>();

    const maybeItems: string[] | null = ["a"];
    const items = ensure.array(maybeItems);
    expectTypeOf(items).toEqualTypeOf<string[]>();

    const unknownItems: unknown = [];
    expectTypeOf(ensure.array(unknownItems)).toEqualTypeOf<unknown[]>();

    const maybeObj: { id: number } | undefined = { id: 1 };
    expectTypeOf(ensure.object(maybeObj)).toEqualTypeOf<{ id: number }>();
  });

  it("preserves literal union types in oneOf without requiring as const", () => {
    const input: unknown = "active";
    const status = ensure.oneOf(input, ["pending", "active", "disabled"]);
    expectTypeOf(status).toEqualTypeOf<"pending" | "active" | "disabled">();

    if (is.oneOf(input, ["read", "write"])) {
      expectTypeOf(input).toEqualTypeOf<"read" | "write">();
    }

    const assertOneOfCheck = (val: unknown): "yes" | "no" => {
      assert.oneOf(val, ["yes", "no"]);
      return val;
    };
    expectTypeOf(assertOneOfCheck).returns.toEqualTypeOf<"yes" | "no">();
  });

  it("narrows types with is type guards", () => {
    const getVal = (): string | number | null | undefined => "hi";
    const val = getVal();
    if (is.defined(val)) {
      expectTypeOf(val).toEqualTypeOf<string | number>();
    }
    if (is.nullish(val)) {
      expectTypeOf(val).toEqualTypeOf<null | undefined>();
    }
    if (is.email(val)) {
      expectTypeOf(val).toEqualTypeOf<string>();
    }
  });

  it("narrows types with assert functions", () => {
    interface User {
      name: string;
    }
    const getName = (user?: User): string => {
      assert.defined(user);
      expectTypeOf(user).toEqualTypeOf<User>();
      return user.name;
    };
    expectTypeOf(getName).returns.toEqualTypeOf<string>();
  });

  it("exports matching subpath types", () => {
    expectTypeOf(subpathEnsure).toEqualTypeOf(ensure);
    expectTypeOf(subpathIs).toEqualTypeOf(is);
    expectTypeOf(subpathAssert).toEqualTypeOf(assert);
    expectTypeOf<EnsureKitErrorCode>().toEqualTypeOf<
      "INVALID_TYPE" | "INVALID_VALUE" | "EMPTY_VALUE" | "VALUE_OUT_OF_RANGE" | "VALUE_NOT_ALLOWED"
    >();
    expectTypeOf<InstanceType<typeof SubpathError>["code"]>().toEqualTypeOf<EnsureKitErrorCode>();
  });
});

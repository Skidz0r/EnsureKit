import { describe, expect, it } from "vitest";
import { is } from "../src/index.js";

describe("is", () => {
  it("checks primitive type guards", () => {
    expect(is.string("hello")).toBe(true);
    expect(is.string(123)).toBe(false);

    expect(is.number(42)).toBe(true);
    expect(is.number(0)).toBe(true);
    expect(is.number(NaN)).toBe(false);
    expect(is.number(Infinity)).toBe(false);
    expect(is.number(-Infinity)).toBe(false);
    expect(is.number("42")).toBe(false);

    expect(is.boolean(true)).toBe(true);
    expect(is.boolean(false)).toBe(true);
    expect(is.boolean(0)).toBe(false);

    expect(is.bigint(10n)).toBe(true);
    expect(is.bigint(10)).toBe(false);

    expect(is.symbol(Symbol("s"))).toBe(true);
    expect(is.symbol("s")).toBe(false);
  });

  it("checks defined and nullish", () => {
    expect(is.defined(0)).toBe(true);
    expect(is.defined("")).toBe(true);
    expect(is.defined(false)).toBe(true);
    expect(is.defined(null)).toBe(false);
    expect(is.defined(undefined)).toBe(false);

    expect(is.nullish(null)).toBe(true);
    expect(is.nullish(undefined)).toBe(true);
    expect(is.nullish(0)).toBe(false);
    expect(is.nullish("")).toBe(false);
    expect(is.nullish(false)).toBe(false);
  });

  it("checks string guards", () => {
    expect(is.nonEmptyString("a")).toBe(true);
    expect(is.nonEmptyString("  a  ")).toBe(true);
    expect(is.nonEmptyString("")).toBe(false);
    expect(is.nonEmptyString("   \t\n")).toBe(false);
    expect(is.nonEmptyString(null)).toBe(false);
  });

  it("checks is.email with practical email format cases", () => {
    expect(is.email("user@example.com")).toBe(true);
    expect(is.email("first.last+tag@sub.domain.org")).toBe(true);

    expect(is.email("")).toBe(false);
    expect(is.email("not-an-email")).toBe(false);
    expect(is.email("@example.com")).toBe(false);
    expect(is.email("user@")).toBe(false);
    expect(is.email("user@localhost")).toBe(false);
    expect(is.email("user@domain.c")).toBe(false);
    expect(is.email("user..name@example.com")).toBe(false);
    expect(is.email(".user@example.com")).toBe(false);
    expect(is.email("user.@example.com")).toBe(false);
    expect(is.email("user@.example.com")).toBe(false);
    expect(is.email("user@example.com.")).toBe(false);
    expect(is.email("user@-example.com")).toBe(false);
    expect(is.email("user@example.com-")).toBe(false);
    expect(is.email("a@@example.com")).toBe(false);
    expect(is.email("user name@example.com")).toBe(false);
    expect(is.email(`${"a".repeat(65)}@example.com`)).toBe(false);
    expect(is.email(`${"a".repeat(245)}@example.com`)).toBe(false);
    expect(is.email(123)).toBe(false);
    expect(is.email(null)).toBe(false);
  });

  it("checks numeric guards", () => {
    expect(is.positive(1)).toBe(true);
    expect(is.positive(0.01)).toBe(true);
    expect(is.positive(0)).toBe(false);
    expect(is.positive(-1)).toBe(false);
    expect(is.positive(Infinity)).toBe(false);

    expect(is.nonNegative(0)).toBe(true);
    expect(is.nonNegative(10)).toBe(true);
    expect(is.nonNegative(-0.01)).toBe(false);
    expect(is.nonNegative(NaN)).toBe(false);

    expect(is.integer(0)).toBe(true);
    expect(is.integer(-5)).toBe(true);
    expect(is.integer(1.5)).toBe(false);
    expect(is.integer(Infinity)).toBe(false);

    expect(is.finite(0)).toBe(true);
    expect(is.finite(3.14)).toBe(true);
    expect(is.finite(NaN)).toBe(false);
    expect(is.finite(Infinity)).toBe(false);
  });

  it("checks object and literal guards", () => {
    expect(is.array([1, 2])).toBe(true);
    expect(is.array({})).toBe(false);

    expect(is.object({})).toBe(true);
    expect(is.object(new Date())).toBe(true);
    expect(is.object(null)).toBe(false);
    expect(is.object([])).toBe(false);

    expect(is.plainObject({})).toBe(true);
    expect(is.plainObject(Object.create(null))).toBe(true);
    expect(is.plainObject(new Date())).toBe(false);
    expect(is.plainObject([])).toBe(false);
    expect(is.plainObject(null)).toBe(false);

    expect(is.oneOf("a", ["a", "b"])).toBe(true);
    expect(is.oneOf("c", ["a", "b"])).toBe(false);
  });
});

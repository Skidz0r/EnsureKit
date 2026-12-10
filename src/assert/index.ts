import {
  validateArray,
  validateBoolean,
  validateDefined,
  validateInteger,
  validateNonEmptyString,
  validateNonNegative,
  validateNumber,
  validateObject,
  validateOneOf,
  validatePlainObject,
  validatePositive,
  validateString,
} from "../internal/validators.js";

/**
 * Asserts that a value is a `string`.
 */
export function string(value: unknown, message?: string): asserts value is string {
  validateString(value, "assert.string", message);
}

/**
 * Asserts that a value is a finite `number` (rejects `NaN`, `Infinity`, and `-Infinity`).
 */
export function number(value: unknown, message?: string): asserts value is number {
  validateNumber(value, "assert.number", message);
}

/**
 * Asserts that a value is a `boolean`.
 */
export function boolean(value: unknown, message?: string): asserts value is boolean {
  validateBoolean(value, "assert.boolean", message);
}

/**
 * Asserts that a value is neither `null` nor `undefined`.
 */
export function defined<T>(value: T, message?: string): asserts value is NonNullable<T> {
  validateDefined(value, "assert.defined", message);
}

/**
 * Asserts that a value is a `string` containing at least one non-whitespace character.
 */
export function nonEmptyString(value: unknown, message?: string): asserts value is string {
  validateNonEmptyString(value, "assert.nonEmptyString", message);
}

/**
 * Asserts that a value is a finite `number` strictly greater than `0`.
 */
export function positive(value: unknown, message?: string): asserts value is number {
  validatePositive(value, "assert.positive", message);
}

/**
 * Asserts that a value is a finite `number` greater than or equal to `0`.
 */
export function nonNegative(value: unknown, message?: string): asserts value is number {
  validateNonNegative(value, "assert.nonNegative", message);
}

/**
 * Asserts that a value is a finite integer `number`.
 */
export function integer(value: unknown, message?: string): asserts value is number {
  validateInteger(value, "assert.integer", message);
}

/**
 * Asserts that a value is an `Array`.
 */
export function array<T>(
  value: readonly T[] | null | undefined,
  message?: string,
): asserts value is T[];
export function array(value: unknown, message?: string): asserts value is unknown[];
export function array(value: unknown, message?: string): asserts value is unknown[] {
  validateArray(value, "assert.array", message);
}

/**
 * Asserts that a value is a non-null, non-array object.
 */
export function object<T extends object>(
  value: T | null | undefined,
  message?: string,
): asserts value is T;
export function object(value: unknown, message?: string): asserts value is Record<string, unknown>;
export function object(value: unknown, message?: string): asserts value is Record<string, unknown> {
  validateObject(value, "assert.object", message);
}

/**
 * Asserts that a value is a plain object (`Object.prototype` or `null` prototype).
 */
export function plainObject(
  value: unknown,
  message?: string,
): asserts value is Record<string, unknown> {
  validatePlainObject(value, "assert.plainObject", message);
}

/**
 * Asserts that a value is strictly included in `allowedValues`.
 */
export function oneOf<const T extends readonly unknown[]>(
  value: unknown,
  allowedValues: T,
  message?: string,
): asserts value is T[number] {
  validateOneOf(value, allowedValues, "assert.oneOf", message);
}

/**
 * TypeScript assertion namespace interface.
 * Explicit type annotation is required by TypeScript for assertion call targets.
 */
export interface AssertNamespace {
  readonly string: typeof string;
  readonly number: typeof number;
  readonly boolean: typeof boolean;
  readonly defined: typeof defined;
  readonly nonEmptyString: typeof nonEmptyString;
  readonly positive: typeof positive;
  readonly nonNegative: typeof nonNegative;
  readonly integer: typeof integer;
  readonly array: typeof array;
  readonly object: typeof object;
  readonly plainObject: typeof plainObject;
  readonly oneOf: typeof oneOf;
}

/**
 * Throwing TypeScript assertion functions that narrow control-flow types.
 */
export const assert: AssertNamespace = {
  string,
  number,
  boolean,
  defined,
  nonEmptyString,
  positive,
  nonNegative,
  integer,
  array,
  object,
  plainObject,
  oneOf,
};

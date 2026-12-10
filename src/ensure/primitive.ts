import {
  validateBigint,
  validateBoolean,
  validateDefined,
  validateNumber,
  validateString,
  validateSymbol,
} from "../internal/validators.js";

/**
 * Ensures a value is a `string`, returning it or throwing {@link EnsureKitError}.
 */
export function string(value: unknown, message?: string): string {
  return validateString(value, "ensure.string", message);
}

/**
 * Ensures a value is a finite `number` (rejects `NaN`, `Infinity`, and `-Infinity`),
 * returning it or throwing {@link EnsureKitError}.
 */
export function number(value: unknown, message?: string): number {
  return validateNumber(value, "ensure.number", message);
}

/**
 * Ensures a value is a `boolean`, returning it or throwing {@link EnsureKitError}.
 */
export function boolean(value: unknown, message?: string): boolean {
  return validateBoolean(value, "ensure.boolean", message);
}

/**
 * Ensures a value is a `bigint`, returning it or throwing {@link EnsureKitError}.
 */
export function bigint(value: unknown, message?: string): bigint {
  return validateBigint(value, "ensure.bigint", message);
}

/**
 * Ensures a value is a `symbol`, returning it or throwing {@link EnsureKitError}.
 */
export function symbol(value: unknown, message?: string): symbol {
  return validateSymbol(value, "ensure.symbol", message);
}

/**
 * Ensures a value is neither `null` nor `undefined`, returning it with
 * `NonNullable<T>` type or throwing {@link EnsureKitError}.
 */
export function defined<T>(value: T, message?: string): NonNullable<T> {
  return validateDefined(value, "ensure.defined", message);
}

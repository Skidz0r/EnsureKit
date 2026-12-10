import {
  validateArray,
  validateObject,
  validateOneOf,
  validatePlainObject,
} from "../internal/validators.js";

/**
 * Ensures a value is an `Array`, returning it or throwing {@link EnsureKitError}.
 */
export function array<T>(value: readonly T[] | null | undefined, message?: string): T[];
export function array(value: unknown, message?: string): unknown[];
export function array(value: unknown, message?: string): unknown[] {
  return validateArray(value, "ensure.array", message);
}

/**
 * Ensures a value is a non-null, non-array object,
 * returning it or throwing {@link EnsureKitError}.
 */
export function object<T extends object>(value: T | null | undefined, message?: string): T;
export function object(value: unknown, message?: string): Record<string, unknown>;
export function object(value: unknown, message?: string): Record<string, unknown> {
  return validateObject(value, "ensure.object", message);
}

/**
 * Ensures a value is a plain object (`Object.prototype` or `null` prototype),
 * returning it or throwing {@link EnsureKitError}.
 */
export function plainObject(value: unknown, message?: string): Record<string, unknown> {
  return validatePlainObject(value, "ensure.plainObject", message);
}

/**
 * Ensures a value is strictly included in `allowedValues`,
 * returning it with preserved literal union type or throwing {@link EnsureKitError}.
 */
export function oneOf<const T extends readonly unknown[]>(
  value: unknown,
  allowedValues: T,
  message?: string,
): T[number] {
  return validateOneOf(value, allowedValues, "ensure.oneOf", message);
}

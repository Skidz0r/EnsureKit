/**
 * Checks whether a value is an `Array`.
 */
export function array<T>(value: readonly T[] | null | undefined): value is T[];
export function array(value: unknown): value is unknown[];
export function array(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

/**
 * Checks whether a value is a non-null, non-array object.
 */
export function object<T extends object>(value: T | null | undefined): value is T;
export function object(value: unknown): value is Record<string, unknown>;
export function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Checks whether a value is a plain object (`Object.prototype` or `null` prototype).
 */
export function plainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Checks whether a value is strictly included in `allowedValues`.
 */
export function oneOf<const T extends readonly unknown[]>(
  value: unknown,
  allowedValues: T,
): value is T[number] {
  return allowedValues.includes(value);
}

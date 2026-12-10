/**
 * Checks whether a value is a `string`.
 */
export function string(value: unknown): value is string {
  return typeof value === "string";
}

/**
 * Checks whether a value is a finite `number` (rejects `NaN`, `Infinity`, and `-Infinity`).
 */
export function number(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/**
 * Checks whether a value is a `boolean`.
 */
export function boolean(value: unknown): value is boolean {
  return typeof value === "boolean";
}

/**
 * Checks whether a value is a `bigint`.
 */
export function bigint(value: unknown): value is bigint {
  return typeof value === "bigint";
}

/**
 * Checks whether a value is a `symbol`.
 */
export function symbol(value: unknown): value is symbol {
  return typeof value === "symbol";
}

/**
 * Checks whether a value is neither `null` nor `undefined`.
 */
export function defined<T>(value: T): value is NonNullable<T> {
  return value !== null && value !== undefined;
}

/**
 * Checks whether a value is `null` or `undefined`.
 */
export function nullish(value: unknown): value is null | undefined {
  return value === null || value === undefined;
}

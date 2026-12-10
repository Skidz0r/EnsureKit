/**
 * Checks whether a value is a finite `number` strictly greater than `0`.
 */
export function positive(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

/**
 * Checks whether a value is a finite `number` greater than or equal to `0`.
 */
export function nonNegative(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

/**
 * Checks whether a value is a finite integer `number`.
 */
export function integer(value: unknown): value is number {
  return Number.isInteger(value);
}

/**
 * Checks whether a value is a finite `number` (rejects `NaN`, `Infinity`, and `-Infinity`).
 */
export function finite(value: unknown): value is number {
  return Number.isFinite(value);
}

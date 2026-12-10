import {
  validateInteger,
  validateNonNegative,
  validateNumber,
  validatePositive,
} from "../internal/validators.js";

/**
 * Ensures a value is a finite `number` strictly greater than `0`,
 * returning it or throwing {@link EnsureKitError}.
 */
export function positive(value: unknown, message?: string): number {
  return validatePositive(value, "ensure.positive", message);
}

/**
 * Ensures a value is a finite `number` greater than or equal to `0`,
 * returning it or throwing {@link EnsureKitError}.
 */
export function nonNegative(value: unknown, message?: string): number {
  return validateNonNegative(value, "ensure.nonNegative", message);
}

/**
 * Ensures a value is a finite integer `number`,
 * returning it or throwing {@link EnsureKitError}.
 */
export function integer(value: unknown, message?: string): number {
  return validateInteger(value, "ensure.integer", message);
}

/**
 * Ensures a value is a finite `number` (rejects `NaN`, `Infinity`, and `-Infinity`),
 * returning it or throwing {@link EnsureKitError}.
 */
export function finite(value: unknown, message?: string): number {
  return validateNumber(value, "ensure.finite", message);
}

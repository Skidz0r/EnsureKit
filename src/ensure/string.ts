import { validateNonEmptyString } from "../internal/validators.js";

/**
 * Ensures a value is a `string` containing at least one non-whitespace character,
 * returning it or throwing {@link EnsureKitError}.
 */
export function nonEmptyString(value: unknown, message?: string): string {
  return validateNonEmptyString(value, "ensure.nonEmptyString", message);
}

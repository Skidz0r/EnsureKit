const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Checks whether a value is a `string` containing at least one non-whitespace character.
 */
export function nonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Checks whether a value is a string matching a practical email address format.
 *
 * Note: This performs a syntactic format check only and does not verify
 * domain existence or email deliverability.
 */
export function email(value: unknown): value is string {
  if (typeof value !== "string" || value.length < 3 || value.length > 254) {
    return false;
  }

  if (value.includes("..")) {
    return false;
  }

  const atIndex = value.indexOf("@");
  if (atIndex <= 0 || atIndex > 64 || value.slice(atIndex + 1).includes("@")) {
    return false;
  }

  if (!EMAIL_FORMAT_REGEX.test(value)) {
    return false;
  }

  const local = value.slice(0, atIndex);
  const domain = value.slice(atIndex + 1);

  if (local.startsWith(".") || local.endsWith(".")) {
    return false;
  }

  if (
    domain.startsWith(".") ||
    domain.endsWith(".") ||
    domain.startsWith("-") ||
    domain.endsWith("-")
  ) {
    return false;
  }

  return true;
}

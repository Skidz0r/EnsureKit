/**
 * Returns a safe, human-readable type descriptor for an arbitrary value
 * without exposing sensitive data or invoking user-defined getters/methods.
 */
export function getReceivedType(value: unknown): string {
  if (value === null) {
    return "null";
  }

  if (value === undefined) {
    return "undefined";
  }

  if (Array.isArray(value)) {
    return "array";
  }

  const kind = typeof value;

  if (kind === "number") {
    const num = value as number;
    if (Number.isNaN(num)) {
      return "NaN";
    }
    if (num === Infinity) {
      return "Infinity";
    }
    if (num === -Infinity) {
      return "-Infinity";
    }
    return "number";
  }

  if (kind === "object") {
    const proto: unknown = Object.getPrototypeOf(value);
    if (proto === null) {
      return "null-prototype object";
    }
    if (proto === Object.prototype) {
      return "plain object";
    }
    const ctor = (value as { constructor?: unknown }).constructor;
    if (typeof ctor === "function" && ctor.name.length > 0) {
      return ctor.name;
    }
    return "object";
  }

  return kind;
}

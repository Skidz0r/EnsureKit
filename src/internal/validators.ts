import { EnsureKitError, type EnsureKitErrorCode } from "../errors/index.js";
import { getReceivedType } from "./type-name.js";
import * as is from "../is/index.js";

function fail(
  code: EnsureKitErrorCode,
  validator: string,
  expected: string,
  value: unknown,
  message?: string,
): never {
  throw new EnsureKitError({
    code,
    validator,
    receivedType: getReceivedType(value),
    expected,
    message,
  });
}

export function validateString(value: unknown, validator: string, message?: string): string {
  if (!is.string(value)) {
    fail("INVALID_TYPE", validator, "a string", value, message);
  }
  return value;
}

export function validateNumber(value: unknown, validator: string, message?: string): number {
  if (typeof value !== "number") {
    fail("INVALID_TYPE", validator, "a finite number", value, message);
  }
  if (!Number.isFinite(value)) {
    fail("INVALID_VALUE", validator, "a finite number", value, message);
  }
  return value;
}

export function validateBoolean(value: unknown, validator: string, message?: string): boolean {
  if (!is.boolean(value)) {
    fail("INVALID_TYPE", validator, "a boolean", value, message);
  }
  return value;
}

export function validateBigint(value: unknown, validator: string, message?: string): bigint {
  if (!is.bigint(value)) {
    fail("INVALID_TYPE", validator, "a bigint", value, message);
  }
  return value;
}

export function validateSymbol(value: unknown, validator: string, message?: string): symbol {
  if (!is.symbol(value)) {
    fail("INVALID_TYPE", validator, "a symbol", value, message);
  }
  return value;
}

export function validateDefined<T>(value: T, validator: string, message?: string): NonNullable<T> {
  if (!is.defined(value)) {
    fail("INVALID_VALUE", validator, "a defined value (not null or undefined)", value, message);
  }
  return value;
}

export function validateNonEmptyString(
  value: unknown,
  validator: string,
  message?: string,
): string {
  if (typeof value !== "string") {
    fail("INVALID_TYPE", validator, "a non-empty string", value, message);
  }
  if (value.trim().length === 0) {
    fail("EMPTY_VALUE", validator, "a non-empty string", value, message);
  }
  return value;
}

export function validatePositive(value: unknown, validator: string, message?: string): number {
  const num = validateNumber(value, validator, message);
  if (num <= 0) {
    fail("VALUE_OUT_OF_RANGE", validator, "a positive number (> 0)", value, message);
  }
  return num;
}

export function validateNonNegative(value: unknown, validator: string, message?: string): number {
  const num = validateNumber(value, validator, message);
  if (num < 0) {
    fail("VALUE_OUT_OF_RANGE", validator, "a non-negative number (>= 0)", value, message);
  }
  return num;
}

export function validateInteger(value: unknown, validator: string, message?: string): number {
  const num = validateNumber(value, validator, message);
  if (!Number.isInteger(num)) {
    fail("INVALID_VALUE", validator, "an integer", value, message);
  }
  return num;
}

export function validateArray(value: unknown, validator: string, message?: string): unknown[] {
  if (!is.array(value)) {
    fail("INVALID_TYPE", validator, "an array", value, message);
  }
  return value;
}

export function validateObject(
  value: unknown,
  validator: string,
  message?: string,
): Record<string, unknown> {
  if (!is.object(value)) {
    fail("INVALID_TYPE", validator, "a non-null object", value, message);
  }
  return value;
}

export function validatePlainObject(
  value: unknown,
  validator: string,
  message?: string,
): Record<string, unknown> {
  if (!is.plainObject(value)) {
    fail("INVALID_TYPE", validator, "a plain object", value, message);
  }
  return value;
}

export function validateOneOf<const T extends readonly unknown[]>(
  value: unknown,
  allowedValues: T,
  validator: string,
  message?: string,
): T[number] {
  if (!is.oneOf(value, allowedValues)) {
    fail("VALUE_NOT_ALLOWED", validator, "one of the allowed values", value, message);
  }
  return value;
}

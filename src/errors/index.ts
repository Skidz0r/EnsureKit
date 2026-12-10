/**
 * Stable error codes emitted by EnsureKit validators and assertions.
 */
export type EnsureKitErrorCode =
  "INVALID_TYPE" | "INVALID_VALUE" | "EMPTY_VALUE" | "VALUE_OUT_OF_RANGE" | "VALUE_NOT_ALLOWED";

/**
 * Options used to construct an {@link EnsureKitError}.
 */
export interface EnsureKitErrorOptions {
  readonly code: EnsureKitErrorCode;
  readonly validator: string;
  readonly receivedType: string;
  readonly expected?: string | undefined;
  readonly message?: string | undefined;
}

const ENSUREKIT_ERROR_BRAND = Symbol.for("ensurekit.EnsureKitError");

/**
 * Error thrown by `ensure` and `assert` validators when a value fails validation.
 *
 * Includes a stable {@link code}, the {@link validator} name, and the safe
 * {@link receivedType} descriptor without exposing sensitive value contents.
 */
export class EnsureKitError extends Error {
  public readonly code: EnsureKitErrorCode;
  public readonly validator: string;
  public readonly receivedType: string;

  public constructor(options: EnsureKitErrorOptions) {
    const message =
      options.message ??
      (options.expected !== undefined
        ? `Expected ${options.expected}, received ${options.receivedType} (${options.validator})`
        : `Validation failed in ${options.validator}: received ${options.receivedType}`);

    super(message);
    this.name = "EnsureKitError";
    this.code = options.code;
    this.validator = options.validator;
    this.receivedType = options.receivedType;

    // Tag instance with a global symbol so `instanceof EnsureKitError` works
    // reliably across subpath imports and dual ESM/CJS module boundaries.
    Object.defineProperty(this, ENSUREKIT_ERROR_BRAND, { value: true });

    // Maintain proper prototype chain across transpiled targets and realms.
    Object.setPrototypeOf(this, new.target.prototype);

    const captureStackTrace = (
      Error as { captureStackTrace?: (targetObject: object, constructorOpt?: object) => void }
    ).captureStackTrace;
    if (typeof captureStackTrace === "function") {
      captureStackTrace(this, new.target);
    }
  }

  public static override [Symbol.hasInstance](instance: unknown): boolean {
    if (typeof instance !== "object" || instance === null) {
      return false;
    }
    if (Object.prototype.isPrototypeOf.call(this.prototype, instance)) {
      return true;
    }
    return (
      this === EnsureKitError &&
      (instance as Record<symbol, unknown>)[ENSUREKIT_ERROR_BRAND] === true
    );
  }
}

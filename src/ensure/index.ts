import { bigint, boolean, defined, number, string, symbol } from "./primitive.js";
import { nonEmptyString } from "./string.js";
import { finite, integer, nonNegative, positive } from "./numeric.js";
import { array, object, oneOf, plainObject } from "./object.js";

/**
 * Throwing validators that return the validated value with narrowed TypeScript types.
 */
export const ensure = {
  string,
  number,
  boolean,
  bigint,
  symbol,
  nonEmptyString,
  positive,
  nonNegative,
  integer,
  finite,
  defined,
  array,
  object,
  plainObject,
  oneOf,
} as const;

export {
  string,
  number,
  boolean,
  bigint,
  symbol,
  nonEmptyString,
  positive,
  nonNegative,
  integer,
  finite,
  defined,
  array,
  object,
  plainObject,
  oneOf,
};

import { bigint, boolean, defined, nullish, number, string, symbol } from "./primitive.js";
import { email, nonEmptyString } from "./string.js";
import { finite, integer, nonNegative, positive } from "./numeric.js";
import { array, object, oneOf, plainObject } from "./object.js";

/**
 * Non-throwing TypeScript type guards.
 */
export const is = {
  string,
  number,
  boolean,
  bigint,
  symbol,
  defined,
  nullish,
  nonEmptyString,
  positive,
  nonNegative,
  integer,
  finite,
  array,
  object,
  plainObject,
  oneOf,
  email,
} as const;

export {
  string,
  number,
  boolean,
  bigint,
  symbol,
  defined,
  nullish,
  nonEmptyString,
  positive,
  nonNegative,
  integer,
  finite,
  array,
  object,
  plainObject,
  oneOf,
  email,
};

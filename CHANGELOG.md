# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-12-10

### Changed

- No API changes. Patch release to publish through the npm Trusted Publishing (OIDC) pipeline.
- `repository`, `homepage`, and `bugs` URLs now use the canonical `Skidz0r/EnsureKit` casing.

## [0.1.0] - 2026-12-10

### Added

- Initial release of `ensurekit`.
- `ensure` namespace: `string`, `number`, `boolean`, `bigint`, `symbol`, `nonEmptyString`, `positive`, `nonNegative`, `integer`, `finite`, `defined`, `array`, `object`, `plainObject`, `oneOf`.
- `is` namespace: all `ensure` validators plus `nullish` and `email`.
- `assert` namespace: `string`, `number`, `boolean`, `defined`, `nonEmptyString`, `positive`, `nonNegative`, `integer`, `array`, `object`, `plainObject`, `oneOf`.
- `EnsureKitError` with structured error codes (`INVALID_TYPE`, `INVALID_VALUE`, `EMPTY_VALUE`, `VALUE_OUT_OF_RANGE`, `VALUE_NOT_ALLOWED`), `validator`, and safe `receivedType`.
- ESM and CommonJS builds with TypeScript declarations and subpath exports (`ensurekit/ensure`, `ensurekit/is`, `ensurekit/assert`, `ensurekit/errors`).

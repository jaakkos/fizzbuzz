# clamp Specification

## Purpose
TBD - created by archiving change add-clamp-helper. Update Purpose after archive.

## Requirements

### Requirement: Clamp a value to a range

`clamp(value, min, max)` SHALL return `min` when `value < min`, `max` when `value > max`, and `value` otherwise.

#### Scenario: Value below the range
- WHEN `clamp(-5, 0, 10)` is called
- THEN it returns `0`

#### Scenario: Value above the range
- WHEN `clamp(15, 0, 10)` is called
- THEN it returns `10`

#### Scenario: Value inside the range
- WHEN `clamp(5, 0, 10)` is called
- THEN it returns `5`

#### Scenario: Value equal to a bound
- WHEN `clamp(0, 0, 10)` or `clamp(10, 0, 10)` is called
- THEN it returns the value unchanged (`0` or `10`)

### Requirement: Reject an inverted range

`clamp` MUST throw a `RangeError` when `min > max`, whatever `value` is.

#### Scenario: Minimum greater than maximum
- WHEN `clamp(5, 10, 0)` is called
- THEN it throws a `RangeError`

### Requirement: No dependencies

`puzzle/clamp.mjs` MUST have no imports.

#### Scenario: Module is self-contained
- WHEN `puzzle/clamp.mjs` is read
- THEN it has no `import` statements and exports `clamp`

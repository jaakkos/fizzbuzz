# Add a clamp helper

## Why

The repo has no helper that keeps a number inside a range.

## What changes

- New file `puzzle/clamp.mjs` exports a pure function `clamp(value, min, max)`.
- `puzzle/fizzbuzz.test.mjs` gets clamp tests appended. Existing FizzBuzz tests stay as they are.

## Out of scope

FizzBuzz changes, package.json, linters, CI, and other helpers.

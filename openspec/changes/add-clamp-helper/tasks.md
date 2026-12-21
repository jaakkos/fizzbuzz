# Tasks

- [ ] 1. Create `puzzle/clamp.mjs` exporting `clamp(value, min, max)`: throw `RangeError` when `min > max`; return `min` if `value < min`; return `max` if `value > max`; else return `value`. No imports.
- [ ] 2. In `puzzle/fizzbuzz.test.mjs`, add `import { clamp } from './clamp.mjs';` after the existing imports. Append tests at the end of the file: below range, above range, inside range, equal to each bound, and `min > max` throws `RangeError`. Do not edit existing tests.
- [ ] 3. Run `node --test puzzle/fizzbuzz.test.mjs`. Expect 12 tests, 0 failures.

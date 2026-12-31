# fizzbuzz
Test repo for agents

## Puzzles

- `puzzle/fizzbuzz.mjs` exports `fizzbuzz(limit)`.
- `puzzle/leap-year.mjs` exports `isLeapYear(year)`.
- `puzzle/roman.mjs` exports `toRoman(n)`.

## Tests

Run all tests with either command:

```sh
npm test
node --test
```

`puzzle/db.test.mjs` needs Postgres. It runs `db/postgres.sql` and reads the
seed row. It is skipped unless `DATABASE_URL` is set, as it is when a validate
step starts a Postgres sidecar.

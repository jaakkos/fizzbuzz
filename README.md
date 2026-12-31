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

`puzzle/db.test.mjs` needs Postgres. It runs `db/postgres.sql` in a temporary
table and reads the seed row back. It fails when `DATABASE_URL` is not set, so
run the tests with `DATABASE_URL` pointing at a Postgres database. A validate
step sets it when it starts a Postgres sidecar.

<!-- gVisor spike probe (tyomies#338). Throwaway, do not merge. -->

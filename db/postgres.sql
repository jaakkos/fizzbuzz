-- Schema and seed for the Postgres-backed test (puzzle/db.test.mjs).
-- The table is TEMPORARY: it lives only in the test's own session, so the
-- test leaves nothing behind and no existing rows can change its result.
CREATE TEMPORARY TABLE puzzle_answer (
  n integer PRIMARY KEY,
  answer text NOT NULL
);

INSERT INTO puzzle_answer (n, answer)
VALUES (15, 'FizzBuzz');

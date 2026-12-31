-- Schema and seed for the Postgres-backed test (puzzle/db.test.mjs).
-- Safe to run more than once.
CREATE TABLE IF NOT EXISTS puzzle_answer (
  n integer PRIMARY KEY,
  answer text NOT NULL
);

INSERT INTO puzzle_answer (n, answer)
VALUES (15, 'FizzBuzz')
ON CONFLICT (n) DO NOTHING;

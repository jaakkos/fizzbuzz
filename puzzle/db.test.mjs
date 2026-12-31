import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('reads the seeded answer from Postgres', async () => {
  const databaseUrl = process.env.DATABASE_URL;
  assert.ok(
    databaseUrl,
    'DATABASE_URL is not set. This test needs Postgres: run it with DATABASE_URL pointing at a Postgres database.',
  );
  const { default: pg } = await import('pg');
  const sql = await readFile(new URL('../db/postgres.sql', import.meta.url), 'utf8');
  const client = new pg.Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    await client.query(sql);
    const { rows } = await client.query('SELECT answer FROM puzzle_answer WHERE n = $1', [15]);
    assert.deepEqual(rows, [{ answer: 'FizzBuzz' }]);
  } finally {
    await client.end();
  }
});

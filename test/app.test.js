import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import app from '../app.js';

test('GET / health endpoint returns 200', async (t) => {
  const server = createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const address = server.address();
  const url = `http://127.0.0.1:${address.port}/`;

  const res = await fetch(url);
  assert.strictEqual(res.status, 200);
  const body = await res.text();
  assert.ok(body.includes('server is running'));

  server.close();
});
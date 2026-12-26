import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_LENGTH, toSlug } from '../../src/domain/slug.ts';

test('makes a slug', () => {
  assert.deepEqual(toSlug('  Héllo, World!  '), { ok: true, value: 'hello-world' });
});

test('rejects empty, too long and symbol-only input', () => {
  for (const input of ['', '   ', 'a'.repeat(MAX_LENGTH + 1), '!!!']) {
    assert.equal(toSlug(input).ok, false, JSON.stringify(input));
  }
});

test('accepts the longest allowed title', () => {
  assert.equal(toSlug('a'.repeat(MAX_LENGTH)).ok, true);
});

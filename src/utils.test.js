import { describe, it } from 'node:test';
import assert from 'node:assert';
import { formatDate, add } from './utils.js';

describe('formatDate', () => {
  it('formats a valid date', () => {
    assert.strictEqual(formatDate(new Date('2026-01-15')), '2026-01-15');
  });

  it('handles null input', () => {
    // This will cause a TypeError — the bug the agent should fix
    const result = formatDate(null);
    assert.strictEqual(result, 'Invalid Date');
  });
});

describe('add', () => {
  it('adds two numbers', () => {
    assert.strictEqual(add(1, 2), 3);
  });
});

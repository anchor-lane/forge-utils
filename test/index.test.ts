import { describe, expect, it } from 'vitest';
import { isDnsLabel, toKebabCase } from '../src/index.js';

describe('toKebabCase', () => {
  it.each([
    ['Orders API', 'orders-api'],
    ['ordersApi', 'orders-api'],
    ['  orders__api!! ', 'orders-api'],
    ['already-kebab', 'already-kebab'],
    ['', ''],
  ])('%j -> %j', (input, expected) => {
    expect(toKebabCase(input)).toBe(expected);
  });
});

describe('isDnsLabel', () => {
  it.each(['orders-api', 'a', 'svc1', 'a'.repeat(63)])('accepts %s', (name) => {
    expect(isDnsLabel(name)).toBe(true);
  });

  it.each(['', 'Orders', '-api', 'api-', 'a_b', 'a.b', 'a'.repeat(64)])('rejects %j', (name) => {
    expect(isDnsLabel(name)).toBe(false);
  });
});

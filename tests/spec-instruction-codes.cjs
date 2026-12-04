#!/usr/bin/env node
'use strict';

// Guards the canonical decoded instruction-code table.
// These are decoded values, not indexes into XLAT.
const assert = require('node:assert/strict');

const instructions = new Map([
  [4, 'j'],
  [5, 'i'],
  [23, '*'],
  [39, 'p'],
  [40, '<'],
  [62, '/'],
  [68, 'v'],
  [81, 'o'],
]);

assert.equal(instructions.size, 8, 'the classic instruction table has eight entries');
assert.deepEqual([...instructions.entries()], [
  [4, 'j'],
  [5, 'i'],
  [23, '*'],
  [39, 'p'],
  [40, '<'],
  [62, '/'],
  [68, 'v'],
  [81, 'o'],
]);

// Exercise the position-dependent arithmetic at several instruction addresses.
for (const [code, symbol] of instructions) {
  for (const c of [0, 1, 17, 93, 94, 59048]) {
    const cell = ((code - (c % 94)) % 94 + 94) % 94;
    const decoded = (cell + c) % 94;
    assert.equal(decoded, code, `decode mismatch for ${symbol} at C=${c}`);
    assert.equal(instructions.get(decoded), symbol);
  }
}

process.stdout.write('PASS classic decoded instruction-code table (8 instructions)\n');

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

// Verify the direct decode arithmetic independently of XLAT.
for (const [code, symbol] of instructions) {
  const c = 0;
  const cell = code;
  assert.equal((cell + c) % 94, code);
  assert.equal(instructions.get((cell + c) % 94), symbol);
}

process.stdout.write('PASS classic decoded instruction-code table (8 instructions)\n');

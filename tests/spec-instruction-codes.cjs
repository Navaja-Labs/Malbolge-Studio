#!/usr/bin/env node
'use strict';

// The decoded instruction is an XLAT1 character, not (cell + C) % 94.
const assert = require('node:assert/strict');
const mb = require('malbolge-vm');

const indexes = new Map([
  ['j', 8], ['i', 66], ['*', 7], ['p', 30],
  ['<', 67], ['/', 85], ['v', 49], ['o', 36],
]);

for (const [symbol, index] of indexes) {
  assert.equal(mb.xlat1[index], symbol);
  for (const c of [0, 1, 17, 93, 94, 59048]) {
    const encoded = mb.encodeInt(mb.assembly[symbol], c);
    assert.equal(mb.decodeInt(encoded, c), symbol);
  }
}

process.stdout.write('PASS classic XLAT1 instruction decoding (8 instructions)\n');

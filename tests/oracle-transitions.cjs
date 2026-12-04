#!/usr/bin/env node
'use strict';

// Regression tests against the pinned development oracle.
// This verifies the oracle's concrete encoding and transition behavior;
// it does not make the oracle the production runtime.
const assert = require('node:assert/strict');
const mb = require('malbolge-vm');

const symbols = ['j', 'i', '*', 'p', '<', '/', 'v', 'o'];
const expectedXlatIndexes = new Map([
  ['j', 8], ['i', 66], ['*', 7], ['p', 30],
  ['<', 67], ['/', 85], ['v', 49], ['o', 36],
]);

for (const symbol of symbols) {
  const index = expectedXlatIndexes.get(symbol);
  assert.equal(mb.xlat1[index], symbol, `XLAT1 index for ${symbol}`);
  for (const c of [0, 1, 17, 93, 94, 59048]) {
    const encoded = mb.encodeInt(mb.assembly[symbol], c);
    assert.equal(mb.decodeInt(encoded, c), symbol,
      `encode/decode round-trip for ${symbol} at C=${c}`);
  }
}

function machine(instruction, c = 0, d = 1, a = 65, size = 32) {
  const mem = Array(size).fill(33); // printable, deterministic filler
  mem[c] = mb.encode(instruction, c).charCodeAt(0);
  return { mem, a, c, d };
}

// j: D is loaded from memory[D], then the ordinary D increment occurs.
{
  const vm = machine('j');
  vm.mem[1] = 7;
  const oldInstruction = vm.mem[0];
  assert.equal(mb.step(vm), null);
  assert.equal(vm.c, 1);
  assert.equal(vm.d, 8);
  assert.equal(vm.mem[0], mb.xlat2.charCodeAt(oldInstruction - 33));
}

// i: C is loaded from memory[D]. The oracle then encrypts at the
// post-instruction C address and advances C; D advances normally.
{
  const vm = machine('i');
  vm.mem[1] = 5;
  const jumpTargetCell = vm.mem[5];
  assert.equal(mb.step(vm), null);
  assert.equal(vm.c, 6);
  assert.equal(vm.d, 2);
  assert.equal(vm.mem[5], mb.xlat2.charCodeAt(jumpTargetCell - 33));
}

// Output uses A and still performs the normal self-modification/increments.
{
  const vm = machine('<', 0, 1, 72);
  assert.equal(mb.step(vm), 72);
  assert.equal(vm.c, 1);
  assert.equal(vm.d, 2);
}

// Halt returns immediately without normal post-instruction mutation.
{
  const vm = machine('v');
  const before = vm.mem.slice();
  assert.equal(mb.step(vm), mb.EXIT);
  assert.deepEqual(vm.mem, before);
  assert.equal(vm.c, 0);
  assert.equal(vm.d, 1);
}

process.stdout.write('PASS oracle instruction decoding and transition regressions\n');

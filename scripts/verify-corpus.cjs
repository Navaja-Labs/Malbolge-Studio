#!/usr/bin/env node
'use strict';

// Development oracle only. This is deliberately not the production runtime.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const mb = require('malbolge-vm');

const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'tests/corpus/manifest.json'), 'utf8'));
const MAX_STEPS = 1_000_000;
const MAX_OUTPUT = 64 * 1024;

if (manifest.oracle.revision !== '87c8d8f3b8ff1687ab9c469e8dc8297ff3a919ae') {
  throw new Error('Unexpected oracle revision in corpus manifest.');
}

let verified = 0;
for (const fixture of manifest.fixtures) {
  const sourcePath = path.resolve(path.dirname(path.join(root, 'tests/corpus/manifest.json')), fixture.source);
  const source = fs.readFileSync(sourcePath, 'utf8');
  const hash = crypto.createHash('sha256').update(source).digest('hex');
  if (fixture.sha256 && hash !== fixture.sha256) {
    throw new Error(`Source hash mismatch: ${fixture.source}`);
  }

  const vm = mb.load(source);
  let output = '';
  let halted = false;
  for (let steps = 0; steps < MAX_STEPS; steps++) {
    let value;
    try {
      value = mb.step(vm);
    } catch (error) {
      if (error === mb.WANTS_INPUT) {
        throw new Error(`Fixture requires stdin, but no input was configured: ${fixture.source}`);
      }
      throw new Error(`Oracle error in ${fixture.source}: ${String(error)}`);
    }
    if (value === mb.EXIT) {
      halted = true;
      break;
    }
    if (value !== null) {
      output += String.fromCharCode(value);
      if (output.length > MAX_OUTPUT) throw new Error('Fixture exceeded output limit.');
    }
  }

  if (!halted) throw new Error(`Instruction budget exceeded: ${fixture.source}`);
  if (output !== fixture.expectedStdout) {
    throw new Error(`Output mismatch for ${fixture.source}: expected ${JSON.stringify(fixture.expectedStdout)}, got ${JSON.stringify(output)}`);
  }
  verified++;
  process.stdout.write(`PASS ${fixture.source} -> ${JSON.stringify(output)} (sha256 ${hash})\\n`);
}
process.stdout.write(`Verified ${verified} fixture(s) with the pinned development oracle.\\n`);

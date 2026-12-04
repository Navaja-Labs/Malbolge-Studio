# Malbolge conformance corpus

This directory is reserved for small, independently verified programs and expected results.

## Fixture requirements

Each fixture must record its source file, behavior under test, exact reference interpreter and version, stdin bytes, expected stdout bytes, termination status and dialect notes.

## Current fixtures

| Program | Expected output | Status |
|---|---|---|
| [hello.mb](../../examples/hello.mb) | Hello! | Pending execution against a pinned oracle |

The source and expected output are documented by the upstream [return/malbolge](https://github.com/return/malbolge) project. Malbolge Studio has not independently executed it yet.

## Planned coverage

- source loading and ignored characters;
- position-dependent instruction decoding;
- every decoded instruction;
- ternary rotation and crazy-operation truth table;
- memory initialization and self-modification;
- pointer wraparound;
- character input, EOF and output;
- halt behavior and execution limits.

# Malbolge conformance corpus

This directory is reserved for small, independently verified programs and expected results.

## Fixture requirements

Each fixture must record its source file, behavior under test, exact reference interpreter and version, stdin bytes, expected stdout bytes, termination status and dialect notes.

## Initial status

No fixture is verified yet. The project will not add guessed source strings or claim conformance without executing them against a pinned reference implementation.

## Planned coverage

- source loading and ignored characters;
- position-dependent instruction decoding;
- every decoded instruction;
- ternary rotation and crazy-operation truth table;
- memory initialization and self-modification;
- pointer wraparound;
- character input, EOF and output;
- halt behavior and execution limits.

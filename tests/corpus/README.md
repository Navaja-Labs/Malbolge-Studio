# Malbolge conformance corpus

This directory stores small, independently verified programs and expected results.

## Fixture requirements

Each fixture must record:
- exact source file and source hash;
- behavior under test;
- oracle project, immutable revision and license;
- exact invocation and environment;
- stdin bytes and expected stdout bytes;
- termination status and dialect notes.

A fixture is **pending** until its output is reproduced with the project's pinned oracle. An upstream README claim is useful provenance, not a passing test.

## Current fixture

| Program | Expected output | Status |
|---|---|---|
| [hello.mb](../../examples/hello.mb) | `Hello!\\n` | Verified by pinned oracle in CI |

The source and expected output are documented by [return/malbolge](https://github.com/return/malbolge). Malbolge Studio has not yet independently reproduced the result.

## Coverage plan

- source loading and ignored characters;
- position-dependent decoding and encryption;
- every decoded instruction;
- ternary rotation and crazy-operation truth table;
- memory initialization and self-modification;
- pointer wraparound;
- input, EOF and output;
- halt and execution limits.

No fixture should be marked verified without a reproducible run log.

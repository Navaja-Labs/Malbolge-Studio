# Malbolge-native runtime

**Status: not implemented.**

This directory is reserved for the production interpreter source written in Malbolge. Do not add Rust, TypeScript, JavaScript, Python or C code here and label it as the Malbolge runtime.

Implementation entry criteria:
1. The semantics in [MALBOLGE-SPEC.md](../docs/MALBOLGE-SPEC.md) are normative.
2. The provisional oracle in [BOOTSTRAP.md](../docs/BOOTSTRAP.md) has been run and its behavior reviewed.
3. The conformance corpus contains reproducible fixtures.
4. A tiny Malbolge experiment has been verified before the interpreter source is started.

The first implementation must prioritize a compact state representation, bounded output, no retained instruction history and optional tracing.

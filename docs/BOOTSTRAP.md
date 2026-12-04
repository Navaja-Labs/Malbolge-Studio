# Malbolge bootstrap plan

## Why bootstrap is necessary

A Malbolge interpreter written in Malbolge cannot execute itself until some working Malbolge implementation can execute that source. This is the bootstrap problem.

## Staged plan

### Stage 0 — reference oracle

Select and pin a known reference interpreter for development and CI only. Record its upstream project, immutable revision or release, license, supported dialect, requirements, exact invocation and I/O behavior.

No reference interpreter has been selected or vendored yet.

### Stage 1 — executable semantics

Complete the runtime specification baseline, then build a small corpus of independently verified programs. Record the oracle version and expected output for every fixture.

### Stage 2 — first Malbolge components

Write and validate small Malbolge programs that exercise individual machine behaviors. Each fixture must explain its purpose. Do not label a small demonstration as a complete interpreter.

### Stage 3 — interpreter source

Develop the interpreter in Malbolge itself. Use the external oracle to execute it and compare behavior against the conformance corpus.

### Stage 4 — self-hosting check

Self-hosting is reached only when the Malbolge implementation can process its own source through the documented bootstrap process and pass the conformance suite. Record the exact reproducible command and output.

## Non-goals

- Do not quietly ship a Rust, TypeScript or Python interpreter and call it the Malbolge runtime.
- Do not claim self-hosting based only on a launcher or tiny demonstration program.
- Do not add unverified source snippets as working examples.

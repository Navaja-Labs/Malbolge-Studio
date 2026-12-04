# Malbolge bootstrap plan

## The bootstrap problem

A Malbolge interpreter written in Malbolge cannot execute itself until an already-working Malbolge implementation can execute that source. The bootstrap chain must be reproducible and transparent.

## Stages

### 0 — Reference oracle
Select a reference interpreter for development and CI only. Pin an immutable revision, inspect its license, record its dialect, build requirements, invocation, stdin/stdout behavior and known deviations. Do not vendor code until its license is confirmed.

Candidate for review: [zb3/malbolge-vm](https://github.com/zb3/malbolge-vm) advertises an MIT license in GitHub repository metadata. Its implementation, current revision and behavioral compatibility have not yet been audited or selected as the project's oracle. [bipinu/malbolge](https://github.com/bipinu/malbolge) is another candidate, but GitHub reports no license for that repository; do not copy or redistribute it unless licensing is clarified.

### 1 — Executable semantics
Finish the compatibility specification and produce small programs with independently reproduced expected results. Store exact source bytes, stdin, stdout, exit/termination result, oracle revision and command.

### 2 — Malbolge experiments
Write tiny Malbolge programs to probe one behavior at a time. Validate them with the pinned oracle. A demonstration program is not an interpreter.

### 3 — Interpreter source
Develop the interpreter implementation in Malbolge. Use the external oracle to execute it and compare it against the corpus. Keep the source, generated artifacts and bootstrap commands versioned.

### 4 — Self-hosting proof
Self-hosting is achieved only when the Malbolge implementation can process its own source through a documented bootstrap chain and the resulting runtime passes the full conformance corpus. Preserve the exact commands and outputs as CI evidence.

## Non-goals

- Do not ship a Rust, TypeScript or Python interpreter and call it the Malbolge runtime.
- Do not describe a launcher, compiler wrapper or tiny sample as self-hosting.
- Do not add unverified snippets as working examples.

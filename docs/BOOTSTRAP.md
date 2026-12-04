# Malbolge bootstrap plan

## The bootstrap problem

A Malbolge interpreter written in Malbolge cannot execute itself until an already-working Malbolge implementation can execute that source. The bootstrap chain must be reproducible and transparent.

## Stages

### 0 — Reference oracle
Selected provisional oracle: [zb3/malbolge-vm](https://github.com/zb3/malbolge-vm), pinned to commit `87c8d8f3b8ff1687ab9c469e8dc8297ff3a919ae`. Its repository contains an MIT license (copyright zb3, 2015), a Node.js VM and step API. The source has been inspected for its machine model, but it has not yet been executed in this project's CI or independently checked against every historical edge case. Treat it as a provisional oracle, not as normative truth. Its JavaScript array-backed memory is for development convenience only and is not the low-memory production runtime.

Do not vendor the implementation until the project records the required MIT notice and completes a compatibility review. [bipinu/malbolge](https://github.com/bipinu/malbolge) is another candidate, but GitHub reports no license for that repository; do not copy or redistribute it unless licensing is clarified.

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

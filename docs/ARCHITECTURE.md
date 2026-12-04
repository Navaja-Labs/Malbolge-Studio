# Architecture

## Project principle

Malbolge is the language this environment exists to support. The long-term goal is a Malbolge runtime whose implementation is itself written in Malbolge (a self-hosted interpreter). This is an ambitious research and engineering objective, not a completed feature.

Rust is used only by the Tauri desktop host and its native integration in the current application. It is not the planned implementation language for the final Malbolge interpreter.

## Layers

1. **UI — React + TypeScript:** editor, explorer, terminal, inspector and user interaction.
2. **Desktop host — Tauri 2:** application window, native lifecycle and a narrow command bridge.
3. **Malbolge runtime — Malbolge:** planned self-hosted interpreter, VM state, instruction semantics and execution.
4. **Compatibility/testing tools:** temporary external reference interpreters may be used as test oracles during development, but are not the shipped runtime and must be clearly identified.
5. **Workspace:** source files, projects, preferences and verified examples.

## Self-hosting strategy

A self-hosted interpreter has a bootstrap problem: Malbolge source must first be executed by an already-working Malbolge implementation. Development therefore needs a documented bootstrap/reference environment while the Malbolge implementation is built and tested. The reference tool is a development aid, not a replacement for the project's Malbolge implementation.

The project must document the exact bootstrap tool, version, invocation and reproducible test corpus. No component should be described as self-hosted until the Malbolge implementation can execute its own source through the documented bootstrap process.

## Planned execution flow

1. User explicitly requests execution.
2. The desktop host passes source text and bounded execution options to the runtime adapter.
3. The runtime validates input and initializes VM state.
4. Execution runs with instruction, memory and time limits.
5. The adapter returns output, diagnostics and optional debug events.
6. The UI renders results without blocking its main thread.

## Reliability

- Never run code when opening a file.
- Bound instructions, memory and execution duration.
- Convert runtime failures into visible diagnostics.
- Keep execution off the UI thread.
- Do not expose arbitrary shell commands to the frontend.
- Distinguish implemented, experimental and planned features in the UI and documentation.

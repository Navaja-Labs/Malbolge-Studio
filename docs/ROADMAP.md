# Roadmap

## 0.1 — Malbolge Studio desktop shell
- [x] React + TypeScript + Vite scaffold.
- [x] Tauri 2 desktop host.
- [x] IDE layout: explorer, editor, terminal and inspector.
- [x] Honest runtime-unavailable state.
- [x] Product identity changed to Malbolge Studio.
- [ ] Validate builds on Linux, Windows and macOS.
- [ ] Open/save files and persist editor state.

## 0.2 — Malbolge language specification and test corpus
- [ ] Document instruction decoding and position-dependent cipher rules.
- [ ] Document memory initialization and memory expansion behavior.
- [ ] Specify all instruction semantics, pointer behavior and termination.
- [ ] Build a small, independently verified conformance corpus.
- [ ] Record reference interpreter names, versions and reproducible commands.

## 0.3 — Malbolge-native runtime (self-hosting research)
- [ ] Design the smallest viable Malbolge implementation strategy.
- [ ] Establish and document the bootstrap/reference environment.
- [ ] Implement the runtime source in Malbolge, not Rust.
- [ ] Validate each subsystem against the conformance corpus.
- [ ] Demonstrate execution of the runtime's own source through the documented bootstrap chain.
- [ ] Add bounded execution, deterministic output and diagnostics.

## 0.4 — Runtime integration and debugger
- [ ] Connect the runtime adapter to the desktop host without moving language semantics into Rust.
- [ ] Standard input/output.
- [ ] Step-by-step execution and break controls.
- [ ] Registers A, C and D.
- [ ] Memory, decoding and self-modification visualizer.
- [ ] Pause, resume and instruction budget.

## 0.5 — Workspace
- [ ] Project management and local persistence.
- [ ] Verified example library.
- [ ] Integrated docs, search, preferences and themes.
- [ ] Accessible keyboard navigation.

## 0.6 — Cross-platform packaging
- [ ] CI builds for Linux, Windows and macOS.
- [ ] Linux AppImage / native packages; evaluate Flatpak.
- [ ] Windows NSIS / MSI.
- [ ] macOS .app / .dmg.
- [ ] Checksums, release notes and signing guidance.

## Quality gates
- Never label a language feature supported without conformance tests.
- Never mark an example verified without reproducible output.
- Bound runtime execution time, instruction count and memory.
- Opening a source file must never execute it.
- Never call the runtime self-hosted until the bootstrap process is demonstrated.

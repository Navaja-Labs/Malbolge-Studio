# Roadmap

## 0.1 — Desktop shell
- [x] React + TypeScript + Vite scaffold.
- [x] Tauri 2 desktop host.
- [x] IDE layout and honest runtime-unavailable state.
- [x] Malbolge Studio identity.
- [ ] Validate builds on Linux, Windows and macOS.
- [x] Open local .mb/.malbolge/.txt files in the editor.
- [x] Persist the current editor buffer in browser localStorage.
- [x] Export the current buffer as a source file.
- [ ] Multi-file project tree and native filesystem dialogs.

## 0.2 — Language specification and oracle
- [x] Establish a specification research baseline.
- [x] Define a deterministic step-result contract.
- [x] Document compact-memory and bounded-execution requirements.
- [x] Audit and pin a provisional reference interpreter revision and MIT license (development oracle only).
- [ ] Formalize cipher, memory fill, crazy operation and pointer ordering.
- [x] Execute the current corpus fixture against the pinned oracle in CI (additional coverage remains).\n- [x] Add oracle-backed instruction decoding and transition regression tests (oracle behavior only; full conformance remains open).

## 0.3 — Malbolge-native runtime
- [ ] Develop minimal Malbolge experiments for individual machine behaviors.
- [ ] Establish reproducible bootstrap commands.
- [ ] Implement the interpreter source in Malbolge itself.
- [ ] Differential-test against the reference oracle.
- [ ] Demonstrate a reproducible self-hosting bootstrap.
- [ ] Add bounded execution and diagnostics.

## 0.4 — Runtime integration and debugger
- [ ] Connect the Malbolge runtime adapter to Tauri.
- [ ] Standard input/output and cancellation.
- [ ] Step, pause and resume.
- [ ] Registers A, C and D.
- [ ] Memory, decoding and self-modification inspector.
- [ ] Optional tracing with a strict event cap.

## 0.5 — Workspace
- [ ] Project management and local persistence.
- [ ] Verified example library.
- [ ] Integrated docs, search and preferences.
- [ ] Keyboard accessibility.

## 0.6 — Cross-platform and performance
- [ ] CI builds for Linux, Windows and macOS.
- [ ] Linux AppImage/native package; evaluate Flatpak.
- [ ] Windows NSIS/MSI.
- [ ] macOS app/DMG.
- [ ] Release checksums and signing guidance.
- [ ] Measure idle and peak RSS on all platforms.

## Quality gates
- Never label a feature supported without conformance tests.
- Never label an example verified without reproducible output.
- Never execute a file merely by opening it.
- Bound execution time, instruction count and output.
- Never claim self-hosting until demonstrated.
- Prefer fixed-size buffers and allocation-free execution loops.

# Roadmap

## 0.1 — Desktop shell (in progress)
- [x] React + TypeScript + Vite scaffold.
- [x] Tauri 2 / Rust desktop shell.
- [x] IDE layout: explorer, editor, terminal and inspector.
- [x] Honest runtime-unavailable state.
- [ ] Validate builds on Linux, Windows and macOS.
- [ ] Open/save files and persist editor state.

## 0.2 — Malbolge runtime
- [ ] Specify the virtual machine and instruction semantics.
- [ ] Implement the Rust interpreter with unit tests.
- [ ] Standard input/output and execution limits.
- [ ] Verified reference-program corpus.
- [ ] Connect runtime to Tauri commands.

## 0.3 — Debugger
- [ ] Step-by-step execution.
- [ ] Registers A, C and D.
- [ ] Memory and instruction-decoding visualizer.
- [ ] Pause, resume and instruction budget.

## 0.4 — Workspace
- [ ] Project management and local persistence.
- [ ] Verified example library.
- [ ] Integrated docs, search, preferences and themes.

## 0.5 — Language adapters
- [ ] Extensible language interface.
- [ ] Brainfuck, Befunge and INTERCAL.

## 1.0 — Release
- [ ] CI builds for Linux, Windows and macOS.
- [ ] Linux AppImage / Flatpak / native packages.
- [ ] Windows NSIS / MSI.
- [ ] macOS .app / .dmg.
- [ ] Checksums, release notes and signing guidance.

## Quality gates
- Never label a language supported without tests.
- Never mark an example verified without reproducible output.
- Bound runtime execution time, instruction count and memory.
- Opening a source file must never execute it.

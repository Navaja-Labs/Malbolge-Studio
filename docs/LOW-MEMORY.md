# Low-memory design

Malbolge Studio targets modest machines. The desktop shell should stay small and the VM must not create memory proportional to the number of executed instructions.

## Runtime memory budget

The classic VM has exactly 59,049 memory cells. With a compact 32-bit cell representation, the raw memory array is 236,196 bytes (about 231 KiB), excluding runtime metadata. This is a planning estimate; the final cell width must follow the verified specification.

Design rules:
- One contiguous VM memory allocation per execution.
- Scalar C, D and A registers.
- No per-cell heap objects or hash maps.
- No full execution history.
- No trace events unless the debugger is enabled.
- Bounded output capture and bounded input.
- Configurable instruction and wall-clock limits.
- Release VM memory immediately after completion or cancellation.

## Desktop shell

- Keep React dependencies minimal; do not add a heavyweight editor framework just for syntax coloring.
- Use the system WebView through Tauri rather than bundling a separate browser.
- Avoid background polling and permanent worker threads while idle.
- Lazy-load optional debugger panels.
- Keep console output capped and virtualize only if measurements justify it.
- Do not animate large lists or continuously repaint the editor.
- Persist files on explicit save or controlled debounce, not on every keystroke synchronously.

## Measurement policy

Do not publish invented RAM figures. Measure release builds on Linux, Windows and macOS, recording idle RSS, peak RSS during a bounded run, executable size and workload. Compare with the same WebView and machine where possible.

The first performance target is predictable memory use, not an arbitrary benchmark number.

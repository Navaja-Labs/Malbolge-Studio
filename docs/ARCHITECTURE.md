# Architecture

## Layers
1. **UI — React:** editor, explorer, terminal, inspector and user interaction.
2. **Bridge — Tauri:** explicit commands between frontend and native backend.
3. **Core — Rust:** future Malbolge VM, loader, execution limits and debugger.
4. **Workspace:** projects and preferences; SQLite is a planned persistence option.

## Planned execution flow
1. User explicitly requests execution.
2. UI sends source and options to the native backend.
3. Runtime validates input and creates an isolated VM state.
4. VM executes under instruction, memory and time limits.
5. Backend returns output, diagnostics and optional debug events.
6. UI renders results without blocking its main thread.

## Safety and reliability
- Never run code when opening a file.
- Bound instructions, memory and execution duration.
- Convert runtime failures into visible diagnostics.
- Keep execution off the UI thread.
- Do not expose arbitrary shell commands to the frontend.

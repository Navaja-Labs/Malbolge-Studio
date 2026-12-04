# Development guide

## Prerequisites

- Node.js LTS and pnpm.
- Stable Rust toolchain and Cargo (for the Tauri desktop host).
- Tauri 2 native prerequisites for your operating system. On Linux, install the WebKitGTK and build-tool development packages listed in the official Tauri prerequisites.

## Run the frontend

```bash
pnpm install
pnpm dev
```

Browser mode is for UI development; it does not provide native filesystem access or a Malbolge interpreter.

## Run the desktop app

```bash
pnpm tauri dev
```

## Build

```bash
pnpm build
pnpm tauri build
```

Package availability depends on the host platform and installed toolchain. macOS packages must be built on macOS; signing/notarization requires certificates.

## Language implementation direction

The intended interpreter is to be written in Malbolge. Do not implement the final interpreter in Rust, TypeScript, Python or another host language and present it as the project's Malbolge runtime.

During bootstrap, a separately identified reference interpreter may be used to run and validate Malbolge source. Record its name, version and exact test procedure. The reference interpreter is a development dependency/tool, not the final runtime.

## Guidelines

- React + TypeScript for the UI.
- Rust only for Tauri desktop integration and native host responsibilities.
- Keep runtime logic separate from visual components.
- Add conformance tests before marking language behavior complete.
- Never execute source files automatically.
- Label every feature as implemented, experimental or planned.

# Development guide

## Prerequisites
- Node.js LTS and pnpm.
- Stable Rust toolchain and Cargo.
- Tauri 2 native prerequisites for your operating system. On Linux, install the WebKitGTK and build-tool development packages listed in the official Tauri prerequisites.

## Run the frontend
```bash
pnpm install
pnpm dev
```
The browser mode is for UI development; it does not provide native filesystem access or a Malbolge interpreter.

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

## Guidelines
- React + TypeScript for UI.
- Rust for native capabilities and language runtimes.
- Keep runtime logic outside visual components.
- Add tests before marking features complete.
- Never execute source files automatically.

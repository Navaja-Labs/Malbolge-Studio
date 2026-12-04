# Contributing to Malbolge Studio

Thanks for contributing to Malbolge Studio!

- Read the roadmap and check existing issues first.
- Keep pull requests focused and explain how you tested them.
- Do not label examples verified unless you ran them with a named interpreter and version.
- Use TypeScript for the interface.
- Keep Rust limited to Tauri desktop integration and native host responsibilities.
- The intended Malbolge interpreter must be implemented in Malbolge; do not substitute a host-language interpreter and call it the project's runtime.
- Separate presentation, runtime and persistence concerns.
- Add conformance tests for language semantics and edge cases.
- Never execute user code automatically.

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). Pull requests should include a summary, motivation, test results and screenshots for visual changes.

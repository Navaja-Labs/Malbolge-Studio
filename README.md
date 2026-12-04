# Claude-Malbolge

**Esoteric Programming Studio** — IDE multiplataforma para explorar Malbolge y otros lenguajes esotéricos.

> Estado: prototipo inicial de la interfaz y arquitectura de escritorio. El intérprete Malbolge y el depurador todavía no están implementados; la aplicación muestra claramente cuándo una función no está disponible.

## Visión
- IDE para Linux, Windows y macOS.
- Editor, proyectos, consola y documentación integrada.
- Runtime Malbolge escrito en Rust.
- Depurador paso a paso con registros A, C, D y memoria.
- Arquitectura extensible para Brainfuck, Befunge e INTERCAL.

## Stack
Tauri 2 · React · TypeScript · Vite · Rust.

## Desarrollo
Requisitos: Node.js LTS, pnpm, Rust estable y dependencias de Tauri 2 de tu sistema.

```bash
pnpm install
pnpm dev
```

Aplicación de escritorio: `pnpm tauri dev`. Compilación: `pnpm tauri build`.

Consulta [desarrollo](docs/DEVELOPMENT.md), [arquitectura](docs/ARCHITECTURE.md) y [roadmap](docs/ROADMAP.md).

## Distribución prevista
- Linux: AppImage, Flatpak y paquetes nativos.
- Windows: NSIS / MSI.
- macOS: .app / .dmg (firma y notarización requieren certificados).

## Estructura
- `src/`: interfaz React.
- `src-tauri/`: aplicación nativa Tauri/Rust.
- `examples/`: programas Malbolge.
- `docs/`: arquitectura, desarrollo y hoja de ruta.

**Navaja-Labs** · Build boldly. Ship openly.

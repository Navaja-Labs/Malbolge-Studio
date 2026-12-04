# Malbolge Studio

**Esoteric Programming Environment** — un entorno multiplataforma para escribir, estudiar y experimentar con Malbolge.

> **Estado actual:** prototipo de interfaz de escritorio. El editor y los paneles visuales están implementados; el intérprete, la ejecución y el depurador todavía están en desarrollo. El botón Run informa de esta limitación y no simula una ejecución.

## Objetivo

Malbolge es el lenguaje protagonista del proyecto. El objetivo es construir un entorno para editar, comprender, ejecutar y depurar programas Malbolge, con una ruta experimental hacia un núcleo autoalojado escrito en Malbolge.

La aplicación usa Tauri 2. Rust se limita a la capa anfitriona de Tauri y a la integración nativa; **no es el lenguaje elegido para implementar el intérprete final**.

## Funciones previstas

- Editor de archivos .mb y gestión de proyectos.
- Consola de entrada y salida.
- Intérprete Malbolge y pruebas de conformidad.
- Depurador paso a paso con registros A, C y D.
- Visualizador de memoria, decodificación y automodificación.
- Documentación y ejemplos reproducibles.
- Objetivo multiplataforma: Linux, Windows y macOS.

## Tecnologías

- Interfaz: React, TypeScript y Vite.
- Aplicación de escritorio: Tauri 2.
- Capa anfitriona nativa: Rust (Tauri).
- Lenguaje objetivo del entorno y del núcleo autoalojado: **Malbolge**.

## Investigación del runtime

- [Baseline de especificación](docs/MALBOLGE-SPEC.md)
- [Plan de bootstrap y autoalojamiento](docs/BOOTSTRAP.md)
- [Corpus de conformidad](tests/corpus/README.md)
- [Diseño de bajo consumo de RAM](docs/LOW-MEMORY.md)
- [Estado del runtime Malbolge](runtime/README.md)
- [Requisitos para ejemplos](examples/README.md)

Estos documentos son trabajo preparatorio: todavía no hay un intérprete funcional ni fixtures verificados.

## Desarrollo

Requisitos: Node.js LTS, pnpm, Rust estable y las dependencias nativas de Tauri 2 para tu sistema.

```bash
pnpm install
pnpm dev
```

Aplicación de escritorio: pnpm tauri dev. Compilación: pnpm tauri build.

Consulta [desarrollo](docs/DEVELOPMENT.md), [arquitectura](docs/ARCHITECTURE.md), [notas de Malbolge](docs/malbolge-notes.md) y [roadmap](docs/ROADMAP.md).

## Distribución prevista

- Linux: AppImage y paquetes nativos; Flatpak está planificado.
- Windows: NSIS / MSI.
- macOS: .app / .dmg (firma y notarización requieren certificados).

## Estructura

- src/: interfaz React.
- src-tauri/: contenedor de escritorio Tauri.
- examples/: programas Malbolge verificados.
- tests/corpus/: pruebas de conformidad.
- docs/: arquitectura, desarrollo, semántica, bajo consumo de RAM y hoja de ruta.
- runtime/: espacio reservado para el intérprete escrito en Malbolge.

**Navaja-Labs** · Build boldly. Ship openly.

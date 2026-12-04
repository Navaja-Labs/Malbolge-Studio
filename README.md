# Malbolge Studio

**Esoteric Programming Environment** — un entorno multiplataforma para escribir, estudiar y experimentar con Malbolge.

> **Estado actual:** prototipo de interfaz de escritorio. El editor, la apertura/exportación básica de archivos y la persistencia local del búfer están implementados; el intérprete, la ejecución y el depurador todavía están en desarrollo. El botón Run informa de esta limitación y no simula una ejecución.

## Objetivo

Malbolge es el lenguaje protagonista del proyecto. El objetivo es construir un entorno para editar, comprender, ejecutar y depurar programas Malbolge, con una ruta experimental hacia un núcleo autoalojado escrito en Malbolge.

La aplicación usa Tauri 2. Rust se limita a la capa anfitriona de Tauri y a la integración nativa; **no es el lenguaje elegido para implementar el intérprete final**.

## Funciones previstas

- Editor ligero para archivos .mb, apertura y exportación de fuentes.
- Persistencia local del búfer de edición.
- Consola de entrada y salida.
- Intérprete Malbolge y pruebas de conformidad.
- Depurador paso a paso con registros A, C y D.
- Visualizador de memoria, decodificación y automodificación.
- Documentación y ejemplos reproducibles.
- Objetivo multiplataforma: Linux, Windows y macOS.

## Estadísticas de lenguaje en GitHub

GitHub Linguist todavía no incluye Malbolge en su catálogo oficial. Por eso, aunque los archivos `.mb` son código fuente Malbolge y `.gitattributes` declara el mapeo previsto, GitHub no puede mostrar Malbolge en la barra de lenguajes y puede seguir mostrando HTML u otros lenguajes reconocidos. No ocultamos ni reclasificamos artificialmente los archivos de la interfaz para alterar las estadísticas. El cambio definitivo requiere que GitHub Linguist acepte soporte nativo para Malbolge. Seguimiento: [documentación de la limitación](docs/GITHUB-LINGUIST.md).

## Tecnologías

- Interfaz: React, TypeScript y Vite (sin framework de editor pesado).
- Fuentes: tipografías del sistema, sin solicitudes a Google Fonts.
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

Estos documentos son trabajo preparatorio: todavía no hay un intérprete Malbolge-native funcional. El corpus ya ejecuta y verifica el ejemplo Hello mediante un intérprete externo fijado solo para pruebas.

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

# GitHub Linguist y Malbolge

## Estado confirmado

El catálogo oficial `lib/linguist/languages.yml` del proyecto [github-linguist/linguist](https://github.com/github-linguist/linguist) no contiene una entrada para Malbolge. GitHub calcula la barra de lenguajes usando Linguist; por tanto, `.gitattributes` no puede registrar por sí solo un lenguaje nuevo.

El repositorio conserva los archivos fuente `.mb` y declara el mapeo previsto:

```gitattributes
*.mb linguist-language=Malbolge linguist-detectable=true
*.malbolge linguist-language=Malbolge linguist-detectable=true
```

La directiva expresa la intención, pero no hace que una versión de Linguist sin Malbolge lo reconozca. Por eso el repositorio puede seguir mostrando HTML.

## Qué hace falta para cambiar la barra

1. Preparar una propuesta upstream para [github-linguist/linguist](https://github.com/github-linguist/linguist).
2. Cumplir sus requisitos actuales para añadir un lenguaje: entrada en `languages.yml`, gramática de resaltado con licencia aceptable, muestras representativas y evidencia de uso real suficiente.
3. Resolver la posible ambigüedad de la extensión `.mb` y evitar clasificar como Malbolge archivos de otros lenguajes.
4. Esperar a que la propuesta sea aceptada y desplegada por GitHub.
5. Verificar de nuevo las estadísticas del repositorio.

La documentación de contribución de Linguist explica estos requisitos: [Adding a language](https://github.com/github-linguist/linguist/blob/master/CONTRIBUTING.md#adding-a-language).

## Decisión del proyecto

No se marcan archivos HTML, TSX o Rust como vendored ni se excluyen artificialmente para fingir que el porcentaje es Malbolge. La barra debe reflejar código real y soporte oficial. Hasta que Linguist incorpore Malbolge, la clasificación de GitHub no se puede forzar desde este repositorio.

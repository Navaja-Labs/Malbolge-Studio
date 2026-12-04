# Ejecutar programas Malbolge

La ejecución integrada todavía no está implementada. Este documento se actualizará cuando el proyecto seleccione y fije una implementación de referencia para desarrollo y pruebas.

## Estado actual

- No se ha elegido ni fijado un intérprete de referencia.
- No hay ejemplos .mb verificados en el repositorio.
- El botón Run de la interfaz no ejecuta código todavía.
- No se debe asumir que un archivo de ejemplo o una salida esperada están validados.

## Procedimiento futuro

1. Registrar el intérprete de referencia, su versión exacta y licencia.
2. Documentar el comando de ejecución y cómo recibe stdin.
3. Ejecutar cada fixture del corpus.
4. Guardar stdout, estado de terminación y cualquier particularidad de compatibilidad.
5. Repetir las pruebas cuando cambie el runtime del proyecto.

Consulta el [plan de bootstrap](BOOTSTRAP.md) y el [corpus de conformidad](../tests/corpus/README.md).

# Notas sobre Malbolge

Malbolge es un lenguaje de programación esotérico cuyo diseño hace que escribir programas directamente sea especialmente complicado.

## Ideas clave

- **Instrucciones codificadas:** el carácter almacenado no representa necesariamente la instrucción ejecutada; la decodificación depende de la posición.
- **Memoria:** el programa y los datos comparten una memoria de máquina de 59,049 celdas en el modelo clásico.
- **Automodificación:** la ejecución transforma memoria, por lo que el código puede cambiar mientras se ejecuta.
- **Operaciones ternarias:** parte de la semántica trabaja con dígitos en base tres, incluida la operación conocida como crazy operation.

## Desarrollo del runtime

La semántica exacta debe fijarse con una referencia reproducible y pruebas de conformidad. Consulta el [baseline de especificación](MALBOLGE-SPEC.md), el [plan de bootstrap](BOOTSTRAP.md) y el [corpus de pruebas](../tests/corpus/README.md).

## Reglas para ejemplos

1. Guarda el programa original en un archivo .mb.
2. Documenta su propósito en un archivo Markdown separado.
3. Incluye stdin y salida esperada, cuando corresponda.
4. Registra el intérprete y la versión con la que se probó.
5. No declares un ejemplo como verificado hasta ejecutarlo y reproducir el resultado.

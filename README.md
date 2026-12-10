# Cuestionarios

Se abre con `index.html`. Sin instalar nada y sin internet.

- `cuestionario-N.html`: la página de cada cuestionario. Solo carga sus datos, el estilo y el motor.
- `datos/cuestionario-N.js`: preguntas y respuestas. Es lo único que se edita para corregir algo.
- `_base/`: estilo, motor y letra, comunes a todos.

## Añadir un cuestionario

1. Copiar `cuestionario-1.html` como `cuestionario-2.html` y cambiar en él el título y el nombre del archivo de datos.
2. Crear `datos/cuestionario-2.js` con el mismo formato y otro `id`.
3. Añadir el enlace en `index.html`.

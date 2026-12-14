# Cuestionarios

Se abre con `index.html`. Sin instalar nada y sin internet.

Si se publica en una web (por ejemplo GitHub Pages), en el móvil se puede "Añadir a pantalla de inicio" y funciona sin conexión. En GitHub Pages hace falta el archivo `.nojekyll` en la raiz, para que se sirva la carpeta `_base/`.

- `cuestionario-N.html`: la página de cada cuestionario. Solo carga sus datos, el estilo y el motor.
- `datos/cuestionario-N.js`: preguntas y respuestas. Es lo único que se edita para corregir algo. En la Chuleta cada pregunta tiene dos desplegables independientes: `chuleta` (respuesta corta) y `detalle` (respuesta larga).
- `_base/`: estilo, motor, letra e iconos, comunes a todos.
- `sw.js` y `manifest.webmanifest`: para usarlo sin conexión y como app en el móvil. Si cambias algún archivo, sube el numero de `VERSION` en `sw.js`.

## Añadir un cuestionario

1. Copiar `cuestionario-1.html` como `cuestionario-2.html` y cambiar en él el título y el nombre del archivo de datos.
2. Crear `datos/cuestionario-2.js` con el mismo formato y otro `id`.
3. Añadir el enlace en `index.html`.
4. Añadir `datos/cuestionario-2.js` y `cuestionario-2.html` a la lista de `sw.js`.

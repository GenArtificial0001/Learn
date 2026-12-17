# Kit para escribir los módulos de programas (lecciones C-)

Con esto otra persona o IA puede seguir los módulos pendientes con el mismo formato y nivel de detalle. Los pendientes están en `tools/pendientes_programas.txt`, en orden; el primero es el próximo.

## Archivos

- `PROMPT_C.md`: las instrucciones completas para escribir una lección de módulo (estructura, profundidad, tono, cuestionario, videos y términos). Es lo que se le pasa a quien escribe.
- `AGREGADO.md`: reglas que se sumaron después, para no repetir términos ni variantes del diccionario.
- `armar_entrada.py`: arma la carpeta de trabajo con `todos.json` (todos los módulos de `data/carreras.json`, con id, programa, url oficial y temas), `terminos_existentes.json`, `variantes_existentes.json` y `out/` vacía.
- `integrar.py`: pasa las lecciones escritas en `out/` al repo.
- Plantilla de formato y detalle: `data/lecciones/C-0913.json`.

## Cómo se hace una tanda

1. `git pull origin main`.
2. `python3 tools/modulos/armar_entrada.py` (carpeta de trabajo: variable `LEARN_TRABAJO`, por defecto `/tmp/learnwork/c`; `<TRABAJO>` en los textos es esa carpeta). Hacelo antes de cada tanda, así los términos existentes están al día.
3. Para cada id (por ejemplo C-2104), escribir según `PROMPT_C.md` y `AGREGADO.md`:
   - `<TRABAJO>/out/C-2104.json`: la lección.
   - `<TRABAJO>/out/C-2104.meta.json`: el registro del índice, los términos nuevos y de 4 a 6 videos candidatos verificados.
   Los temas salen de la página oficial del programa. Si la página no detalla el módulo, la lección lo dice; nunca se inventa un contenido, un precio, un id de YouTube ni una cifra.
4. `python3 tools/modulos/integrar.py C-2104 C-2105 ...`.
5. Mover los archivos de `out/` a `out_done/` (así la próxima tanda revisa también esos términos).
6. Cerrar la tanda: entrada en `CHANGELOG.md`, subir el `?v=` en `index.html`, `python3 tools/paginas.py`, `python3 tools/validar.py` (tiene que decir "OK: datos válidos") y subir a `main` fuera de 23:45–00:30.
7. Al subir `data/videos_candidatos.json`, la acción "Videos" elige sola los 3 mejores videos por vistas y "me gusta".
8. Actualizar la sección "Cómo retomar" de `STATUS.md`.

Ids: `C-PPMM`, con PP el número de programa y MM el de módulo, contados desde 1 en el orden de `data/carreras.json`. El campo `orden` del índice es 1000 + PP×100 + MM.

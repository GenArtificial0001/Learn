Agregados para esta tanda (valen además de PROMPT_C.md):
- Los ejercicios pueden traer su solución en un campo "solucion" (Markdown) dentro del bloque ejercicio.
- Lenguajes de código válidos: python, bash, json, yaml, markdown, csv, diff, sql, javascript, typescript, swift, texto.
- Además de que el id no esté en terminos_existentes.json, el "termino" y cada variante de tus términos nuevos no pueden estar en <TRABAJO>/variantes_existentes.json (minúsculas). Revisá también los *.meta.json que ya estén en <TRABAJO>/out/ para no repetir un término que otro módulo propuso. Si un concepto ya existe con otro nombre, elegí otro.
- Apuntá a 3.000–4.500 palabras en bloques.
- Hacé como mucho 4 WebSearch por módulo (2 de ellas para videos). Si WebSearch falla porque se agotó el cupo, seguí sin buscar: trabajá con WebFetch sobre las páginas oficiales del programa y documentación oficial que ya conozcas por URL exacta, y dejá videos y candidatos vacíos (anotalo en notas). Nunca inventes un id de YouTube.
- Si el módulo no tiene temas cargados (temas vacío): sacá de la página oficial del programa lo que publica esa sesión (título, descripción, lecturas, consignas) y usalo textual como temas_oficiales. Si solo hay título, usá el título como único tema. Nunca inventes lo que se dijo en una charla o presentación: la lección desarrolla lo que la página sí publica (por ejemplo, qué pide el sprint, cómo se arma un pitch, qué se evalúa) y lo aclara en el primer bloque.
- Trabajá solo dentro de <TRABAJO> (creá <TRABAJO>/scr_<tu primer id> para tus scripts).
- No llames herramientas mcp__hearthbot__ ni de mensajería, no uses git, no instales nada.

## Tanda 9 en adelante: cupo de búsquedas casi agotado
- Usá como máximo 2 WebSearch por módulo, y solo para videos. Para el contenido usá WebFetch sobre las páginas oficiales que ya figuran en todos.json.
- Si WebSearch falla por cupo, dejá `videos` vacío en la lección y `candidatos` vacío en el meta, y decilo en `notas`. Nunca inventes ni completes un ID.
- Largo: está bien pasar de 4.500 palabras mientras quede por debajo de 7.000.
- Revisá los términos nuevos también contra los *.meta.json de <TRABAJO>/out_done/.

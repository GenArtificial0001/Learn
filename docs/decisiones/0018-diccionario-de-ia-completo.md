# 0018 · Diccionario de IA completo, con estado, lecciones y videos por término

- **Fecha:** 18/12/2026
- **Estado:** Vigente (amplía la [0001](0001-nunca-solo-el-titulo.md), la [0002](0002-videos-embebidos.md) y la [0017](0017-suscriptores-solo-desempatan.md))

**Contexto.** El 18/12/2026 el responsable de Learn pidió que la actualización diaria busque palabras y herramientas nuevas de IA, "tipo un diccionario de IA completo". Aprobó cuatro criterios ("Sí, pasalos"): entrar solo con uso real, fecha de revisión y estado de cada herramienta (activa, discontinuada o renombrada), búsqueda por categorías (modelos, frameworks, conceptos, empresas) y enlaces de cada término a las lecciones donde se usa. Después pidió enlaces de YouTube para cada concepto y herramienta, "tomando nuestro criterio de ordenamiento", también para las palabras que ya existían, y un estado ordenado por palabra para poder seguir con otra IA.

**Decisión.**
- La actualización diaria suma un paso fijo de diccionario (ver [UPDATE.md](../../UPDATE.md), sección 3, y [specs/diccionario.md](../specs/diccionario.md)).
- Cada término tiene `tipo` (concepto, modelo, herramienta o empresa) y, si corresponde, `estado`, `estado_nota`, `reemplazo` y `revisado`. Nada se borra: lo discontinuado queda marcado y apunta a su reemplazo.
- La web muestra en cada término las lecciones donde aparece, calculadas por `tools/diccionario_usos.py` con la misma regla de marcado que la página.
- Cada término lleva hasta **2 videos**, elegidos con el mismo criterio de las lecciones (español primero, puntaje por vistas y "me gusta", suscriptores solo para desempatar), mostrados **como enlace**. Por eso un video que no se deja insertar igual sirve; solo se saca si está borrado o es privado.
- Las palabras que ya estaban reciben videos **por tandas**, primero las más usadas en lecciones.
- `docs/diccionario-estado.md` lista todas las palabras en orden alfabético con lo que tiene y lo que le falta, y se regenera después de cada tanda.

**Por qué enlace y no video insertado.** La ventana del término es chica y se abre muchas veces por lección; insertar reproductores la haría pesada en el celular. Un enlace no gasta datos hasta que se toca.

**Por qué 2 y no 3.** Un término es una idea puntual: con uno o dos videos buenos alcanza, y la cuota de la API de YouTube rinde para más términos.

**Alternativas descartadas.** Cargar videos directamente en el término sin pasar por la acción (no se medirían vistas ni "me gusta"); hacer las 2.223 palabras de una vez (no entra en una corrida y obligaría a bajar la calidad de la búsqueda); un listado escrito a mano (se desactualiza: se genera con un programa).

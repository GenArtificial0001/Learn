# 0021 · Las materias que Learn ya enseña van con desarrollo propio y enlaces a sus lecciones

- **Fecha:** 19/12/2026
- **Estado:** Vigente
- **Spec:** [specs/escalones.md](../specs/escalones.md), sección "Materias de carreras largas"

**Contexto.** Al sumar carreras de grado, maestrías y posgrados a los escalones, una carrera tiene de 30 a 45 materias y muchas repiten lo que Learn ya tiene completo (matemática, machine learning, deep learning). La regla del responsable (15/12/2026) es "nunca solo el título": todo va desarrollado, completo y didáctico.

**Opciones que se le dieron (19/12/2026).** 1) Una lección nueva por materia, como ORT: tarda más y repite temas. 2) Cada materia con su explicación propia y "Estudialo en Learn" con las lecciones completas que ya existen; lección nueva solo para lo que Learn no cubre.

**Decisión.** El responsable eligió la 2: "Desarrollo + lecciones de Learn". Para cumplir "nunca solo el título", cada materia lleva un desarrollo propio de 300 palabras o más (qué es, qué aprendés con cada tema oficial y por qué importa para la IA), y el desarrollo completo está en las lecciones enlazadas. `validar.py` controla las dos cosas. Lo que Learn no cubre sigue llevando su lección C-PPMM completa.

# 0016 · Harness de agentes como curso aparte, con programas de referencia y Learn como ejemplo

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** Después de spec-driven development, el responsable de Learn pidió: "harness necesita un curso aparte". Hay cursos con temario publicado (DeepLearning.AI, Coursera, Udemy, Udacity) y también material que no es un curso (un post de LinkedIn, un informe de LangChain, una página de producto).

**Decisión.** Se sigue el mismo camino que SDD ([0014](0014-sdd-como-programas-de-referencia.md)): cada curso con temario sólido entra como programa de referencia en Carreras (31 a 35), con una lección de Learn por módulo. Cada lección muestra el tema en el harness del propio repositorio de Learn y dice lo que le falta. Las lecciones enlazan las de SDD sin repetirlas. Los precios entran al contador cuando el programa los publica o un tercero copia el precio de lista; si no, se estiman (0012). Las membresías que ya se suman (DeepLearning.AI Pro, Coursera Plus) no se suman dos veces. Posts, informes y productos no son programas ni van al contador.

**Por qué.** Los programas de referencia dan un temario verificable y un examen certificable, y el ejemplo de Learn muestra el método en un proyecto real. Separar harness de SDD evita un curso enorme que mezcle "qué construir" con "cómo hacer que el agente lo construya bien".

**Alternativas descartadas.** Un solo curso propio de Learn sin programas de referencia (hay cursos sólidos que se pueden citar); sumar el post o el informe como fuentes de un programa (no son cursos); sumar otra vez Pro o Coursera Plus (contaría dos veces).

**Riesgo.** Los precios de Udemy y Udacity se leen en terceros (un listado de cupones y una nota de prensa) porque sus páginas no los muestran desde acá. Si la institución publica otro precio, reemplaza al que hay. Las lecciones sobre herramientas nuevas (Deep Agents, OpenWorker, Kimi) envejecen rápido: cada una dice la fecha en que se leyó la documentación.

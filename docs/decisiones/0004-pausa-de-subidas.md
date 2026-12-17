# 0004 · Pausa de subidas de 23:45 a 00:30

- **Fecha:** 16/12/2026
- **Estado:** Vigente

**Contexto.** La actualización diaria sube a `main` a las 00:00, y otros trabajos también suben a `main`.

**Decisión.** Nadie sube a `main` entre las 23:45 y las 00:30, hora de Argentina.

**Por qué.** Evita que dos subidas se pisen y que la actualización diaria falle por un conflicto.

**Alternativas descartadas.** Trabajar en ramas aparte y unir después: suma pasos y la web se publica desde `main`.

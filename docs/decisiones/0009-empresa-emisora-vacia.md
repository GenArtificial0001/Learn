# 0009 · Empresa emisora en blanco hasta que exista

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** Learn va a ser una marca de una empresa que todavía no está inscripta.

**Decisión.** El nombre de la empresa es un valor de configuración (`data/emisor.json` → `empresa`) y hoy está vacío. Mientras esté vacío, ni el pie de la web ni la Certificación nombran una empresa.

**Por qué.** No se publica como emisora a una empresa que todavía no existe.

**Alternativas descartadas.** Mostrar el nombre desde ya (se publicó por unos minutos en la versión 1.33.0 y se sacó en la 1.33.1).

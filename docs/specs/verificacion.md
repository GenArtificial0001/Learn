# Verificación de certificaciones

- **Estado:** Hecha (prototipo) · falta definir cómo se envían los códigos
- **Desde:** 17/12/2026 (1.34.0) · **Última revisión:** 17/12/2026
- **Decisiones:** [0013](../decisiones/0013-alcance-certificacion.md)

## Problema

Con la web estática, el PDF se genera en el navegador de cada persona. Cualquiera podría armar uno igual, así que el PDF solo no prueba nada.

## Qué hace

- Cada Certificación tiene un código `LRN-AAAAMMDD-XXXXXXXX` (8 caracteres al azar sin letras que se confunden).
- El responsable de Learn revisa cada caso y agrega el código a `data/certificaciones.json`: `{codigo, curso, fecha}` y `nombre` solo si la persona acepta que se publique (el repositorio es público).
- La página **Verificar** (`verificar/?codigo=...`, enlazada desde el PDF y desde Certificación) busca el código: si está, muestra curso, fecha y, si figura, el nombre; si no, dice que no figura.
- `tools/validar.py` revisa el formato de cada código, que no se repita, que el curso exista y la fecha.

## Pendiente (lo define el responsable de Learn)

- Por dónde manda la persona su código para que se revise (no hay canal publicado).
- Si se publica el nombre o solo código, curso y fecha.

## Cuando haya cuentas y base de datos

La verificación pasa a consultar la base de datos, y el código lo genera el servidor al aprobar el examen. Ver [cuentas-y-base-de-datos.md](cuentas-y-base-de-datos.md).

## Registro de estado

- 17/12/2026: propuesta.
- 17/12/2026: página Verificar y lista vacía publicadas (1.34.0).

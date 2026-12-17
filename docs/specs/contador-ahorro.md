# Contador "Dinero ahorrado"

- **Estado:** Hecha
- **Desde:** 17/12/2026 (1.33.0) · **Última revisión:** 17/12/2026
- **Decisiones:** [0006](../decisiones/0006-contador-dinero-ahorrado.md), [0007](../decisiones/0007-precio-de-learn-se-resta.md), [0011](../decisiones/0011-contador-suma-todo.md)

## Qué hace

- **Fórmula:** ahorro = porcentaje de avance × máx(0, suma de precios de los programas − precio de Learn).
- **Dónde se ve:** la barra de avance de abajo ("Dinero ahorrado: $X") y una tarjeta en la página Progreso con el detalle por programa, la cotización usada, los programas sin precio y la aclaración de que Learn no da títulos oficiales.
- **Código:** `assets/js/app.js` → `costoProgramas()`, `pesos()` y la barra del curso.

## Datos

En `data/carreras.json`:

- `programas[].costo`: `{monto, moneda (ARS o USD), detalle, cuenta, fuente (https), consultado (fecha)}`, o `{sin_precio: true, nota, consultado}` si la institución no publica precio. Puede tener `revisar` (fecha) si el monto ya no aparece en su página.
- `cotizacion`: `{usd_ars, tipo, fuente, fecha}`, dólar oficial vendedor de DolarApi.
- `precio_learn`: `{monto, moneda, nota}`, hoy 0.

`tools/validar.py` controla todos estos campos.

## Revisión semanal

Los domingos la acción "Videos" corre `tools/actualizar_precios.py`: actualiza el dólar, entra a la fuente de cada precio y, si el monto sigue publicado, renueva `consultado`; si no aparece, marca `revisar`. Si la página no responde, no toca nada. Nunca cambia un monto. Resumen en `data/precios_revision.json`.

## Estado de los datos (16/12/2026)

26 programas: 21 con precio, 5 sin precio publicado (Digital House, ITBA, Henry, Berkeley y Microsoft AI-103). Total: ARS 461.193.910, con el dólar a 1.645.

## Criterio de cuenta (decidido)

Se suman todos los programas de Carreras, maestrías y licenciaturas incluidas ([0011](../decisiones/0011-contador-suma-todo.md)). Maestrías por costo total publicado; materias sueltas de Stanford por tarifa oficial por unidad; suscripciones por precio anual de lista. El texto de la página Progreso aclara que suma todos los programas de referencia, maestrías incluidas, que esos programas dan títulos oficiales o certificados propios y que Learn no da títulos oficiales.

## Registro de estado

- 17/12/2026: implementado en la 1.33.0, con el criterio a confirmar.
- 17/12/2026: criterio decidido, se suma todo (1.33.4). Hecha.

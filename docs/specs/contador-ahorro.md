# Contador "Dinero ahorrado"

- **Estado:** Hecha
- **Desde:** 17/12/2026 (1.33.0) · **Última revisión:** 17/12/2026
- **Decisiones:** [0006](../decisiones/0006-contador-dinero-ahorrado.md), [0007](../decisiones/0007-precio-de-learn-se-resta.md), [0011](../decisiones/0011-contador-suma-todo.md), [0012](../decisiones/0012-precios-estimados.md)

## Qué hace

- **Fórmula:** ahorro = porcentaje de avance × máx(0, suma de precios de los programas − precio de Learn).
- **Redondeo:** el porcentaje se redondea una sola vez (`pctRedondo()`, definido en `assets/js/avance.js` y usado por app.js: un decimal por debajo de 10 %, entero desde 10 %) y ese mismo número se muestra en la barra, llena la barra y multiplica el dinero. Así el % y la plata siempre coinciden (1,4 % de $473.974.127 = $6.635.638).
- **Dónde se ve:** la barra de avance de abajo ("Dinero ahorrado: $X de $total", en dos líneas en pantallas angostas) y una tarjeta en la página Progreso con el detalle por programa, la cotización usada, los programas sin precio y la aclaración de que Learn no da títulos oficiales.
- **Código:** `assets/js/app.js` → `costoProgramas()`, `pesos()` y la barra del curso.
- **Desglose por curso:** el total se reparte entre los cursos de Learn y cada programa muestra su propio ahorro. Ver [progreso-en-navegador.md](progreso-en-navegador.md).

## Datos

En `data/carreras.json`:

- `programas[].costo`: `{monto, moneda (ARS o USD), detalle, cuenta, fuente (https), consultado (fecha)}`. Puede tener `revisar` (fecha) si el monto ya no aparece en su página, y `buscar` (la cifra que publica la fuente, como una cuota o una tarifa, cuando el monto es una cuenta).
- Si la institución no publica precio: `estimado: true`, `comparable` (qué curso similar se usó) y `nota` (por qué, qué se tomó y en qué difiere), con la fuente del curso comparable. Solo entra en el total; la web no lo muestra por programa. Queda `{sin_precio: true, nota, consultado}` para un programa sin precio y sin comparable.
- `cotizacion`: `{usd_ars, tipo, fuente, fecha}`, dólar oficial vendedor de DolarApi.
- `precio_learn`: `{monto, moneda, nota}`, hoy 0.

`tools/validar.py` controla todos estos campos.

## Revisión semanal

Los domingos la acción "Videos" corre `tools/actualizar_precios.py`: actualiza el dólar, entra a la fuente de cada precio y, si el monto sigue publicado, renueva `consultado`; si no aparece, marca `revisar`. Si la página no responde, no toca nada. Nunca cambia un monto. Resumen en `data/precios_revision.json`.

## Estado de los datos (17/12/2026)

35 programas: 28 con precio publicado (algunos gratis) y 7 con precio estimado. Total: ARS 477.079.838 con el dólar a 1.645 (del 16/12/2026), de los cuales ARS 13.635.584 son estimados.

| Programa | Estimado | Curso comparable |
|---|---|---|
| Digital House, IA en Programación | USD 108 | EducacionIT, Curso de IA para programadores (precio de lista; 12 h en vivo) |
| ITBA, Desarrollador de Agentes de IA | ARS 1.615.602 | UCEMA, AI Summer Bootcamp (6 cuotas de $269.267; unas 40 h en vivo) |
| Henry, AI Engineering | USD 4.000 | Total del pago diferido de Henry (Acuerdo de Ingresos Compartidos) |
| UC Berkeley, Agentic AI | USD 2.580 | Berkeley Summer Sessions como visitante: 3 unidades × USD 660 + USD 600 (el MOOC se puede ver gratis) |
| Microsoft, examen AI-103 | USD 99 | Lista de precios de Microsoft, examen role-based en Argentina |
| Udemy, Harness Engineering Masterclass | USD 119,99 | Agentic Harness Engineering de Fikayo Adepoju (programa 33, Udemy), precio de lista leído en un listado que copia el de Udemy |
| Udemy, Spec-Driven Development (Skliar) | USD 399,99 | Spec-Driven Development for Agentic AI (InformIT/Pearson, más de 4 h de video), precio de lista. Es un techo: en Udemy suele costar menos y su página no se pudo leer con precio |

## Criterio de cuenta (decidido)

Se suman todos los programas de Carreras, maestrías y licenciaturas incluidas ([0011](../decisiones/0011-contador-suma-todo.md)). Maestrías por costo total publicado; materias sueltas de Stanford por tarifa oficial por unidad; suscripciones por precio anual de lista. El texto de la página Progreso aclara que suma todos los programas de referencia, maestrías incluidas, que esos programas dan títulos oficiales o certificados propios y que Learn no da títulos oficiales.

## Registro de estado

- 17/12/2026: implementado en la 1.33.0, con el criterio a confirmar.
- 17/12/2026: criterio decidido, se suma todo (1.33.4). Hecha.
- 17/12/2026: precio estimado con cursos similares para los 5 programas sin precio; la web muestra solo el total (1.33.5).
- 17/12/2026: la barra muestra el total junto al ahorrado y el % y el dinero salen del mismo redondeo (1.33.6).
- 17/12/2026: entran los 4 programas de spec-driven development: Platzi (US$249, plan anual como las otras rutas de Platzi), DeepLearning.AI y Microsoft Learn (gratis) y Udemy (estimado US$399,99). Total ARS 475.041.716 (1.37.0).
- 17/12/2026: desglose por curso y por programa, sin cambiar el total ni su redondeo ([progreso-en-navegador.md](progreso-en-navegador.md), decisión [0015](../decisiones/0015-progreso-en-el-navegador.md)).
- 17/12/2026: entran 3 programas de harness: DeepLearning.AI y Coursera (gratis en el contador, porque Pro y Coursera Plus ya se suman una vez) y Udemy, Fikayo Adepoju (US$119,99 de lista, leído en un listado que copia el precio de Udemy). Total ARS 475.239.099 (1.38.0).
- 17/12/2026: entran los 2 últimos programas de harness: Udemy Masterclass (estimado US$119,99 con el precio de lista de Adepoju) y Udacity (US$999, pago único del programa AI Engineering with Claude, que incluye este curso). Total ARS 477.079.838 (1.39.0).

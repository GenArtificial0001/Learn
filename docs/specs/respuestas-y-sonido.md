# Respuestas de los cuestionarios: acierto en verde y sonido

- **Estado:** Hecha · publicada en la 1.41.0
- **Desde:** 18/12/2026 · **Última revisión:** 18/12/2026
- **Relacionadas:** [certificacion.md](certificacion.md) (los exámenes usan las mismas marcas), [progreso-en-navegador.md](progreso-en-navegador.md) (otra preferencia guardada en el navegador)

## Qué pidió el responsable

"Cuando acierta en la pregunta tiene que marcarla en verde sino confunde el rojo parece que fue un error. Como el check de bien en rojo deberíamos utilizar un flúor neón o algo parecido para que la gente sepa que acertó. ¿Es posible sonido de ok, error? Es viable sin que pese mucho la página" (18/12/2026, con una captura de "Ponete a prueba" donde el acierto se veía naranja con el tilde rojo).

## Qué hace

- **Acierto en verde neón.** La opción correcta lleva borde verde neón (`--acierto`: `#39ff88` en modo oscuro, `#0a8a4a` en modo claro para que se lea sobre blanco), fondo verde suave y un brillo verde. El tilde (`Ico("bien")`) y el texto "¡Bien!" también van en verde. El tilde es verde en toda la web, también en "Aprobado" de Certificación y en Verificar.
- **Error en rojo, con otro ícono.** La opción elegida equivocada queda en rojo (`--danger`) con una cruz (`Ico("mal")`), y la correcta se marca en verde con su tilde. "No exactamente." va en rojo. La explicación lleva una línea a la izquierda del mismo color.
- **No depende solo del color.** Tilde para acierto y cruz para error dentro de la opción, y un texto escondido para lectores de pantalla: "(tu respuesta, correcta)", "(correcta)" o "(tu respuesta, incorrecta)".
- **Sonido.** Al responder una pregunta de "Ponete a prueba" suenan dos notas cortas que suben (acierto) o dos notas graves que bajan (error). En los exámenes de Certificación suena una vez al entregar: acierto si aprobó, error si no.
- **Sin archivos de audio.** Los tonos se generan en el navegador con la Web Audio API (`assets/js/sonido.js`, unos 2,9 KB; 1,3 KB comprimido). No se descarga nada más. Solo suenan después de que la persona toca algo, como exigen los navegadores.
- **Silenciar.** Cada cuestionario y examen tiene arriba a la derecha un botón con el parlante ("Sonido" / "Sin sonido"). La elección vale para toda la web y queda en este navegador, en `localStorage` → `learn.sonido` (`"si"` o `"no"`; sin valor = con sonido). Al activarlo suena el tono de acierto para probar.
- **Código:** `assets/js/sonido.js` (`window.LearnSonido`: `tocar`, `activo`, `poner`, `boton`), `assets/js/app.js` (`marcarOpcion`, `textoResultado`, `ponerBotonSonido`, `renderQuiz`, `rendirExamen`), `assets/js/iconos.js` (clases `ico-bien` e `ico-mal`, ícono `silencio`) y `assets/css/style.css`.

## Límites conocidos

- En iPhone y iPad, con la llave lateral en silencio, Safari no reproduce el sonido de la web. Es del sistema, no de Learn.
- La voz que lee la lección no lee las opciones ni este botón.

## Registro de estado

- 18/12/2026: pedido, hecho y publicado en la 1.41.0. Hecha.

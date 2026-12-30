# 0026 · Identidad de la certificación de IA Learn

27/12/2026 · Complementa 0025. Desde 2.8.0, el único cambio de interfaz de esta entrega es el diseño del certificado. No incluye el reordenamiento propuesto del temario.

## Para quien retome el trabajo

- En assets/js/app.js, diploma() dibuja en un lienzo de 2970 × 2100. panelDiploma() y descargarCertificacion() comparten ese dibujo. Mantené el PDF en A4 apaisado y el enlace de verificación sobre el código.
- La marca del encabezado y la marca de agua se dibujan con la misma función marca(). La segunda usa opacidad 0,078. Conservá el fondo marfil, la tinta azul y el verde petróleo. El sello es de Learn.
- Las fuentes locales de assets/fonts son Pinyon Script 400 para las frases caligráficas y Jost 300, 400 y 600 para el resto. Incluyen licencias OFL. Se cargan solo al renderizar la certificación.
- El nombre del responsable sale de data/emisor.json. No reproducir firmas, DNI, sellos de terceros ni datos de la referencia. No agregar equivalencias académicas. Conservar la advertencia de prototipo, el código y la aclaración sobre la distinción interna.
- Para probar, abrí certificacion/ en un servidor local y desplegá el modelo. Verificá que diga MUESTRA, que el nombre y el texto de dos líneas no se superpongan y que la marca IA Learn se lea detrás. Probá también un curso de nombre largo. No agregues códigos de prueba a data/certificaciones.json.

## 2.8.2 · 27/12/2026

El texto caligráfico del certificado integral menciona las cinco procedencias de los contenidos y termina en «necesarios para consagrarse como». La persona aprueba el programa de Learn. Conservá la aclaración de distinción interna en el pie. Los certificados de curso y requisitos siguen iguales.


## 2.8.3 · 27/12/2026

Se amplía la paleta anterior. Ambos estilos llevan sello dorado y la misma marca de agua. Original Learn lleva fondo blanco, acentos rojos y texto negro. Marfil y petróleo se mantiene como predeterminado. La preferencia local learn.estiloCertificado es independiente del tema de la web y de la identidad del certificado. Probar el cambio en ambos sentidos, recargar y comparar los PDF.

## 2.18.2 · 30/12/2026

El certificado integral pasa a llamarse «Experto en Arquitectura de Inteligencia Artificial»: se quitó «Doctor» para que no parezca un título oficial (pedido del responsable). Cambia `rangoIA` y las dos líneas del título en diploma(); el resto del texto, la aclaración de distinción interna y el pie quedan iguales. No vuelvas a usar «Doctor», «Magíster», «Licenciado» ni otro grado académico en el nombre de una distinción de Learn.

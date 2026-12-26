# "También se enseña en": qué institución enseña cada tema

**Estado:** hecha · 26/12/2026 (2.4.0) · pedido del responsable de Learn: que cada tema del Programa Completo Learn muestre a la vista qué entidades educativas lo enseñan, con su programa y la materia o el tema concreto, para que se estudie con más ganas y se vea que el tema no está agregado por agregar.

## Qué se ve

- **En la lección** (`#leccion-ensenan`, debajo del título): un recuadro "También se enseña en" con cada programa que la enseña: institución (nombre corto), programa (enlace a su ficha) y debajo la materia de ese programa y, si un tema de la materia apunta a la lección, los temas concretos. Ejemplo para E-001: **LIDR** · Máster AI Engineering para ingenieros de software · Sesión 00 · Introducción al desarrollo de IA y panorama actual: *Qué hace hoy un AI Engineer*. Se ven los primeros 4 programas; el resto en "Ver N programas más". Reemplaza al desplegable "Programas que enlazan esta lección" (1.92.0 a 2.3.0).
- **En la lista del Programa Completo** (`#/temario` y la página de cada módulo `#/temario/<módulo>`): debajo del título de cada lección, una línea corta `.lista-ensenan` con "Institución (programa)" de los primeros 3 y "y N programas más". El buscador también encuentra por institución o programa ("LIDR", "UTN").

## De dónde sale

`assets/js/app.js`, `mapaEnsenan(carreras)`: recorre una sola vez `data/carreras.json` (se guarda por carga de datos) y arma lección → programas. Un programa enseña una lección si alguna materia la tiene como lección propia o en "Estudialo en Learn" (`leccionesMateria`), o si un tema la tiene en `temas_lecciones`. No cuentan los programas síntesis de Learn ni los temas marcados como requisito (`temas_requisito`). Orden: por escalón (doctorado primero, cursos al final), después por institución.

El nombre corto sale de `institucionCorta()` (lista `INST_CORTAS` en app.js; si no coincide ninguna, la parte del nombre antes de la primera coma). Si sumás un programa de una institución nueva cuyo nombre largo queda feo, agregá su regla ahí.

## Redacción

Nunca "avalado", "acreditado" ni "certificado": son enlaces a programas que enseñan el tema, no equivalencias ni acreditaciones (lo dice la nota del recuadro y la ayuda de `#temario-ensenan-ayuda`).

## Registro

- 26/12/2026 · 2.4.0 · hecha (Claude).

# 0015 · Progreso por curso y "Continuar donde quedaste" guardados en el navegador

- **Fecha:** 17/12/2026
- **Estado:** Vigente

**Contexto.** El responsable de Learn pidió "una base de datos en el navegador" para guardar el progreso de cada curso y recordar dónde quedó cada persona, "para que no haga el curso de cero cada vez que entra a la página", y ver el ahorro dividido por curso o carrera además del progreso final. Hasta la 1.37.0 la web guardaba las lecciones estudiadas y los cuestionarios en `localStorage`, pero no la última lección abierta, y la posición dentro de una lección estaba en `sessionStorage` (se perdía al cerrar la pestaña). El ahorro se mostraba solo como total.

**Decisión.**
- Una clave nueva en `localStorage`, `learn.avance`, con la última lección abierta en general y en cada curso, y la posición de lectura de las últimas 60 lecciones. Formato, migración y límites en [specs/progreso-en-navegador.md](../specs/progreso-en-navegador.md).
- Las claves que ya existían (`learn.estudiadas`, `learn.quiz`, `learn.examenes`, `learn.certificados`) no cambian. El avance de cada curso se calcula con `learn.estudiadas`, igual que la barra de abajo. La primera vez, `learn.avance` se arma sola a partir de las lecciones estudiadas.
- Los cursos son los mismos de la Certificación (`tools/cursos.py`).
- El total del Dinero ahorrado no cambia ([0006](0006-contador-dinero-ahorrado.md), [0011](0011-contador-suma-todo.md)). Se reparte entre los cursos de Learn según las lecciones estudiadas de cada uno, con pesos enteros que suman justo el total. Cada programa de Carreras muestra aparte su propio ahorro (su precio en pesos por su avance), que no se suma al total. Los precios estimados siguen sin mostrarse uno por uno ([0012](0012-precios-estimados.md)): van juntos en una fila.
- El botón "Borrar mi avance en este navegador" borra también `learn.avance`.

**Por qué.**
- Lo pedido entra en pocos kilobytes: `localStorage` alcanza, ya lo usa la web y es simple de leer y escribir.
- No hay servidor ni cuentas (GitHub Pages es estático) y el avance de cada persona no debe salir de su navegador sin una decisión sobre datos personales.
- Repartir el total entre los cursos de Learn respeta el criterio del contador (el curso propio de Learn contra todos los programas juntos) y evita que el desglose contradiga la barra. Los programas tienen precio propio, así que su ahorro se puede calcular directo, pero es otra cuenta: las lecciones de los programas nunca entraron en la barra.

**Alternativas descartadas.**
- **IndexedDB:** sirve para muchos datos o archivos; acá son unos 4 KB. Agregaba una API asincrónica y otra forma de guardar sin ninguna ventaja.
- **Cuentas y base de datos en un servidor:** es el objetivo, pero necesita inicio de sesión, un lugar donde correr y reglas de datos personales. Sigue en [specs/cuentas-y-base-de-datos.md](../specs/cuentas-y-base-de-datos.md).
- **Mover `learn.posiciones` a `localStorage`:** guarda claves del historial de cada pestaña, que no sirven en otra visita. Se dejó para Volver y se agregó la posición por lección.
- **Sumar el ahorro de los programas al total o cambiar el total por esa suma:** cambiaba un criterio ya decidido (0006 y 0011) sin que lo pidiera el responsable.
- **Mostrar el ahorro de cada programa con precio estimado:** iba contra la 0012.

**Riesgo.** Todo vive en el navegador: si la persona borra los datos del sitio, usa otro navegador o cambia de dispositivo, pierde el avance y dónde quedó. La web lo dice en Progreso y en Certificación. Se resuelve con cuentas y base de datos ([specs/cuentas-y-base-de-datos.md](../specs/cuentas-y-base-de-datos.md)). Si se empezó un solo programa con precio estimado, la fila de estimados muestra la parte de ese estimado; queda para que lo confirme el responsable.

# 0028 · Compartir novedades en LinkedIn sin API

30/12/2026. El responsable de Learn pidió un botón para compartir cada novedad en LinkedIn y preguntó si había una API. Se usa el enlace público para compartir de LinkedIn (`share-offsite`) y una página estática por novedad con etiquetas Open Graph (`novedades/<id>/`), armada por `tools/compartir_novedades.py`.

Motivo: la API de LinkedIn para publicar pide una app registrada, inicio de sesión OAuth y un servidor que guarde claves; Learn es estática y su repositorio es público. El enlace para compartir no necesita nada de eso y deja que cada persona escriba y publique su post desde su propia cuenta. Si algún día Learn tiene servidor (ver [docs/asistente-migrar.md](../asistente-migrar.md)), se puede revisar.

Spec: [docs/specs/compartir-linkedin.md](../specs/compartir-linkedin.md).

31/12/2026: para que el post lleve el texto (pedido del responsable), el botón usa `linkedin.com/feed/?shareActive=true&text=`, que no está documentado; si LinkedIn lo deja de aceptar, el texto igual queda copiado al tocar el botón. Sigue sin API ni claves.

31/12/2026 (2.22.0): el texto del post es un gancho con intriga. Base: el gancho escrito (campo `gancho` o la primera oración del resumen), así el botón anda siempre. Opcional: la IA de Learn escribe uno al tocar el botón, por la misma capa del asistente; el responsable lo ve y lo puede cambiar antes de abrir LinkedIn.

31/12/2026 (2.23.0): el responsable prefirió un solo toque sin cuadro ni IA: el botón abre LinkedIn con la novedad completa y la línea para entrar a Novedades de Learn. Lo de 2.22.0 queda sin efecto.

**Agregado 31/12/2026 (2.23.5):** la app de LinkedIn del iPhone no toma el texto de ningún enlace (el responsable probó cinco formas). En el celular el botón copia el post y abre el cuadro de publicar para pegarlo. Publicar con la API (inicio de sesión de LinkedIn) se descartó: necesita un servidor y el responsable no quiere servidor ni cuenta en Cloudflare. Esta decisión sigue en pie.

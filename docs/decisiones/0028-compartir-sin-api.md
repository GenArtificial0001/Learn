# 0028 · Compartir novedades en LinkedIn sin API

30/12/2026. El responsable de Learn pidió un botón para compartir cada novedad en LinkedIn y preguntó si había una API. Se usa el enlace público para compartir de LinkedIn (`share-offsite`) y una página estática por novedad con etiquetas Open Graph (`novedades/<id>/`), armada por `tools/compartir_novedades.py`.

Motivo: la API de LinkedIn para publicar pide una app registrada, inicio de sesión OAuth y un servidor que guarde claves; Learn es estática y su repositorio es público. El enlace para compartir no necesita nada de eso y deja que cada persona escriba y publique su post desde su propia cuenta. Si algún día Learn tiene servidor (ver [docs/asistente-migrar.md](../asistente-migrar.md)), se puede revisar.

Spec: [docs/specs/compartir-linkedin.md](../specs/compartir-linkedin.md).

31/12/2026: para que el post lleve el texto (pedido del responsable), el botón usa `linkedin.com/feed/?shareActive=true&text=`, que no está documentado; si LinkedIn lo deja de aceptar, el texto igual queda copiado al tocar el botón. Sigue sin API ni claves.

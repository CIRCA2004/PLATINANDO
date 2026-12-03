# Catálogo y guías · Propuesta para integración

Punto de entrada público: `src/catalogo/index.mjs` (módulos ES, sin dependencias). Todas las operaciones son síncronas y devuelven `null` si no hay coincidencia exacta. Los consumidores deben importar desde este punto para respetar la revelación voluntaria.

| Operación | Resultado |
| --- | --- |
| consultarGuia(guiaId) | Guía con id, titulo, edicion, cobertura, totalLogrosEdicion, fuente y logros públicos |
| buscarLogro(logroId) | Ficha con id, guiaId, nombre, objetivo, etapaRecomendada y tienePista |
| revelarPista(logroId) | Texto de la pista, o null si falta. Llamar cuando el jugador elija «Ver pista» |

La edición identifica contenido, plataforma, tienda y appId. Los IDs son cadenas opacas asignadas al publicar. Se conservan al reordenar o traducir las fichas y nunca se reutilizan. El módulo de progreso puede guardar el ID del logro. El de interfaz puede abrir la guía usando guiaId.

La cobertura inicial es `muestra`. El total de la edición es el denominador para el progreso global. Los nombres de logros conservan el inglés de la fuente. Los objetivos y las pistas están redactados en español. Las etapas (inicio, campaña y repaso final) son recomendaciones editoriales.

## Probar desde la raíz del proyecto

```sh
node src/catalogo/cli.mjs guia gow2018.pc.steam
node src/catalogo/cli.mjs logro gow2018.pc.steam.002
node src/catalogo/cli.mjs pista gow2018.pc.steam.002
```

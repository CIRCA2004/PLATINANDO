# Ruta al 100 %

`recomendarSiguienteLogro(guia, partida)` es síncrona. Recibe la guía pública de `consultarGuia` y la instantánea de Progreso correspondiente a la misma guía. Calcula la ruta sin modificar la partida. Importa los módulos desde sus puntos de entrada públicos.

```js
import { consultarGuia } from "./src/catalogo/index.mjs";
import { abrirPartida } from "./src/progreso/index.mjs";
import { recomendarSiguienteLogro } from "./src/ruta/index.mjs";

const guia = consultarGuia("gow2018.pc.steam");
const partida = abrirPartida(guia.id);
let ruta = recomendarSiguienteLogro(guia, partida.recuperar());

// Al pulsar «Marcar» en un logro pendiente:
async function marcarRecomendado() {
  ruta = recomendarSiguienteLogro(guia, await partida.marcarLogro(ruta.logro.id));
}
```

| `estado` | Datos específicos | Acción de la interfaz |
| --- | --- | --- |
| `logro-pendiente` | `logro`, ficha pública de Catálogo | Mostrar nombre y objetivo. Si `tienePista` es verdadero, ofrecer «Ver pista» y llamar a `revelarPista(logro.id)` solo al pulsarlo. |
| `avanzar-etapa` | `etapaSiguiente` | Ofrecer la primera etapa posterior con pendientes. Cuando el jugador acepte, llamar a `await partida.guardarEtapa(ruta.etapaSiguiente)` y recalcular la ruta con la instantánea devuelta. |
| `muestra-completa` | — | Mostrar «Terminaste la muestra». |

Todos los estados incluyen `avanceGlobal`, con `completados` (IDs únicos guardados por Progreso) y `total` (`guia.totalLogrosEdicion`). Mostrar ambos como «3 de 37» al terminar la muestra de God of War. Al desmarcar un logro, recalcular con el resultado de `await partida.desmarcarLogro(id)`.

La ruta recorre las etapas en el orden de Progreso y elige el primer pendiente según el orden de la guía dentro de cada etapa. Un pendiente de una etapa anterior conserva prioridad. Una partida de otra guía o con etapa desconocida produce `RangeError`.

Desde la raíz, ejecuta `node --test src/ruta/ruta.test.mjs` para comprobar los cambios de recomendación, el fin de etapa y el fin de la muestra.

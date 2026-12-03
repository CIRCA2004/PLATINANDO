# Progreso del jugador

Importa el módulo desde la interfaz web y sirve la aplicación por HTTPS o localhost. Cada guía tiene una partida en el almacenamiento local del origen y perfil del navegador. Al borrar los datos del sitio se pierde la partida. Las escrituras utilizan Web Locks para coordinar pestañas de un mismo origen.

```js
import { abrirPartida, etapas } from "./src/progreso/index.mjs";

const partida = abrirPartida("gow2018.pc.steam");
const estadoInicial = partida.recuperar(); // Al cargar la vista
const id = "gow2018.pc.steam.002"; // En la interfaz, usar logro.id del catálogo
const casillaActiva = estadoInicial.logrosCompletados.includes(id);

// En el selector de etapa, ofrecer las opciones de etapas.
await partida.guardarEtapa(etapas[1]);
// Al activar o desactivar la casilla, renderizar el estado devuelto.
const marcado = await partida.marcarLogro(id);
const desmarcado = await partida.desmarcarLogro(id);
```

Cada operación devuelve una instantánea con `guiaId`, `etapaActual` y `logrosCompletados` (lista de IDs únicos). La lectura es síncrona. Espera las escrituras con `await` dentro de un `try/catch` para mostrar errores de validación o almacenamiento antes de confirmar el cambio. La etapa inicial es `inicio`. Para el avance global usa la longitud de la lista y `totalLogrosEdicion` de la guía.

## Prueba de persistencia

Desde la raíz, con Node.js 24.22, ejecuta `node --test src/progreso/progreso.test.mjs`. La prueba abre tres procesos con un almacén temporal compartido. Guarda la etapa y marca dos veces Dwarven Ingenuity, recupera una única marca, la quita y vuelve a abrir la partida para verificar el resultado.

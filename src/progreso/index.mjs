import { buscarLogro, consultarGuia } from "../catalogo/index.mjs";

export const etapas = Object.freeze(["inicio", "campaña", "repaso final"]);

export function abrirPartida(guiaId) {
  if (!consultarGuia(guiaId)) throw new RangeError("Guía desconocida");
  const clave = `platinando.progreso.v1/${guiaId}`;

  function recuperar() {
    const datos = localStorage.getItem(clave);
    if (datos === null) return { guiaId, etapaActual: etapas[0], logrosCompletados: [] };
    const partida = JSON.parse(datos);
    if (partida?.guiaId !== guiaId || !etapas.includes(partida.etapaActual) ||
        !Array.isArray(partida.logrosCompletados) ||
        !partida.logrosCompletados.every(id => typeof id === "string")) {
      throw new Error("El progreso guardado tiene un formato inválido");
    }
    partida.logrosCompletados = [...new Set(partida.logrosCompletados)];
    return partida;
  }

  function actualizar(cambio) {
    return navigator.locks.request(clave, () => {
      const partida = recuperar();
      cambio(partida);
      localStorage.setItem(clave, JSON.stringify(partida));
      return partida;
    });
  }

  function cambiarLogro(id, completado) {
    if (buscarLogro(id)?.guiaId !== guiaId) throw new RangeError("Logro ajeno a la guía o desconocido");
    return actualizar(partida => {
      const ids = new Set(partida.logrosCompletados);
      if (completado) ids.add(id);
      else ids.delete(id);
      partida.logrosCompletados = [...ids];
    });
  }

  return {
    recuperar,
    guardarEtapa(etapa) {
      if (!etapas.includes(etapa)) throw new RangeError("Etapa desconocida");
      return actualizar(partida => { partida.etapaActual = etapa; });
    },
    marcarLogro: id => cambiarLogro(id, true),
    desmarcarLogro: id => cambiarLogro(id, false)
  };
}

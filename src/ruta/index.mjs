import { etapas } from "../progreso/index.mjs";

export function recomendarSiguienteLogro(guia, partida) {
  if (guia.id !== partida.guiaId) throw new RangeError("La partida pertenece a otra guía");
  const actual = etapas.indexOf(partida.etapaActual);
  if (actual < 0) throw new RangeError("Etapa de la partida desconocida");

  const completados = new Set(partida.logrosCompletados);
  const avanceGlobal = { completados: completados.size, total: guia.totalLogrosEdicion };
  const pendientes = guia.logros.filter(logro => !completados.has(logro.id));
  if (pendientes.length === 0) return { estado: "muestra-completa", avanceGlobal };

  // El orden del catálogo desempata entre objetivos de la misma etapa.
  for (const [indice, etapa] of etapas.entries()) {
    const logro = pendientes.find(item => item.etapaRecomendada === etapa);
    if (!logro) continue;
    if (indice > actual) return { estado: "avanzar-etapa", etapaSiguiente: etapa, avanceGlobal };
    return { estado: "logro-pendiente", logro, avanceGlobal };
  }
  throw new RangeError("Etapa recomendada desconocida en el catálogo");
}

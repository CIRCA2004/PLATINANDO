import godOfWar from "./god-of-war.mjs";

const guias = [godOfWar];

function fichaPublica({ pista, ...logro }, guiaId) {
  return { ...logro, guiaId, tienePista: Boolean(pista) };
}

export function consultarGuia(id) {
  const guia = guias.find(item => item.id === id);
  if (!guia) return null;
  return {
    ...guia,
    edicion: { ...guia.edicion },
    logros: guia.logros.map(logro => fichaPublica(logro, guia.id))
  };
}

function localizarLogro(id) {
  for (const guia of guias) {
    const logro = guia.logros.find(item => item.id === id);
    if (logro) return { guiaId: guia.id, logro };
  }
  return null;
}

export function buscarLogro(id) {
  const entrada = localizarLogro(id);
  return entrada ? fichaPublica(entrada.logro, entrada.guiaId) : null;
}

export function revelarPista(id) {
  return localizarLogro(id)?.logro.pista ?? null;
}

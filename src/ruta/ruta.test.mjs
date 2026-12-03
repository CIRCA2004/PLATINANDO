import test from "node:test";
import assert from "node:assert/strict";
import { consultarGuia } from "../catalogo/index.mjs";
import { recomendarSiguienteLogro } from "./index.mjs";

const guia = consultarGuia("gow2018.pc.steam");
const [inicio, campaña, repaso] = guia.logros;
function recomendar(etapaActual, logrosCompletados = []) {
  return recomendarSiguienteLogro(guia, { guiaId: guia.id, etapaActual, logrosCompletados });
}

test("en campaña cambia la recomendación al marcar el pendiente anterior", () => {
  const primera = recomendar("campaña");
  assert.equal(primera.logro.id, inicio.id);
  const segunda = recomendar("campaña", [inicio.id, inicio.id]);
  assert.equal(segunda.estado, "logro-pendiente");
  assert.equal(segunda.logro.id, campaña.id);
  assert.equal(segunda.logro.tienePista, true);
  assert.equal("pista" in segunda.logro, false);
  assert.deepEqual(segunda.avanceGlobal, { completados: 1, total: 37 });
});

test("al terminar inicio sugiere avanzar a la primera etapa con pendientes", () => {
  assert.deepEqual(recomendar("inicio", [inicio.id]), {
    estado: "avanzar-etapa", etapaSiguiente: "campaña", avanceGlobal: { completados: 1, total: 37 }
  });
  assert.equal(recomendar("inicio", [inicio.id, campaña.id]).etapaSiguiente, "repaso final");
});

test("al marcar Curator termina la muestra con 3 de 37", () => {
  const marcas = [inicio.id, campaña.id];
  assert.equal(recomendar("repaso final", marcas).logro.id, repaso.id);
  assert.deepEqual(recomendar("repaso final", [...marcas, repaso.id]), {
    estado: "muestra-completa", avanceGlobal: { completados: 3, total: 37 }
  });
});

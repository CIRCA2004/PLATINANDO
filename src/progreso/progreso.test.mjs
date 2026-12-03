import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("conserva la etapa y las marcas entre aperturas independientes", t => {
  const directorio = mkdtempSync(join(tmpdir(), "platinando-"));
  t.after(() => rmSync(directorio, { recursive: true, force: true }));
  const modulo = new URL("./index.mjs", import.meta.url).href;
  function abrirSesion(acciones) {
    const programa = `
      import assert from "node:assert/strict";
      import { abrirPartida } from ${JSON.stringify(modulo)};
      const partida = abrirPartida("gow2018.pc.steam");
      const id = "gow2018.pc.steam.002";
      ${acciones}
    `;
    const resultado = spawnSync(process.execPath, [
      "--experimental-webstorage", "--localstorage-file", join(directorio, "partida"),
      "--input-type=module", "-e", programa
    ], { encoding: "utf8" });
    assert.equal(resultado.status, 0, resultado.stderr);
  }
  abrirSesion(`
    assert.equal(partida.recuperar().etapaActual, "inicio");
    await Promise.all([partida.guardarEtapa("campaña"), partida.marcarLogro(id), partida.marcarLogro(id)]);
  `);
  abrirSesion(`
    assert.deepEqual(partida.recuperar(), {
      guiaId: "gow2018.pc.steam", etapaActual: "campaña", logrosCompletados: [id]
    });
    assert.throws(() => partida.marcarLogro("desconocido"), RangeError);
    await partida.desmarcarLogro(id);
  `);
  abrirSesion(`
    assert.deepEqual(partida.recuperar().logrosCompletados, []);
    assert.equal(partida.recuperar().etapaActual, "campaña");
  `);
});

import { consultarGuia, buscarLogro, revelarPista } from "./index.mjs";

const acciones = new Map([
  ["guia", consultarGuia],
  ["logro", buscarLogro],
  ["pista", revelarPista]
]);
const [accion, id, ...sobrantes] = process.argv.slice(2);
if (!acciones.has(accion) || !id || sobrantes.length) {
  console.error("Uso: node src/catalogo/cli.mjs <guia|logro|pista> <id>");
  process.exitCode = 2;
} else {
  const resultado = acciones.get(accion)(id);
  if (resultado === null) {
    console.error("Sin resultado para ese identificador.");
    process.exitCode = 1;
  } else {
    console.log(JSON.stringify(resultado, null, 2));
  }
}

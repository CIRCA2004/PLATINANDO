# PLATINANDO

Guías para completar videojuegos al 100 %, con objetivos por etapa, pistas opcionales y seguimiento de la partida.

## Primer hito

El jugador consulta un objetivo de God of War en PC, lo marca como completado y recupera su avance al volver.

| Módulo | Estado | Evidencia o criterio de cierre |
| --- | --- | --- |
| Catálogo y guías | Prototipo local | [Contrato y comandos](src/catalogo/CONTRATO.md). La consulta por identificador devuelve el objetivo. |
| Progreso | Prototipo local | [Contrato y prueba de persistencia](src/progreso/CONTRATO.md). La partida conserva la etapa y los logros por guía. |
| Ruta | Prototipo local | [Contrato y pruebas](src/ruta/CONTRATO.md). Recomienda un pendiente, sugiere avanzar de etapa o indica el fin de la muestra. |
| Interfaz | Pendiente | Consultar el objetivo y registrar el avance desde la web. |

## Probar el catálogo

Desde PowerShell, en la raíz del repositorio y con Node.js instalado, ejecuta:

```powershell
node src/catalogo/cli.mjs guia gow2018.pc.steam
node src/catalogo/cli.mjs logro gow2018.pc.steam.002
node src/catalogo/cli.mjs pista gow2018.pc.steam.002
```

## Historial de desarrollo

- 2 de diciembre de 2026. Se reunió el prototipo del catálogo con su contrato. Se comprobó la consulta del logro Dwarven Ingenuity por identificador.

Cada tarea tendrá una issue con módulo y criterio de cierre. La rama de trabajo se integrará mediante un pull request que enlace la issue, describa el cambio y explique cómo probarlo. Al completar un hito, actualiza la tabla con el enlace a la entrega.

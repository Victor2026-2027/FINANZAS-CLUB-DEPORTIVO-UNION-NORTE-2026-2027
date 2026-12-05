# FINANZAS-CLUB-DEPORTIVO-UNION-NORTE-2026-2027
Tesorería del Club Deportivo Unión Norte: ingresos, gastos, caja chica, pagos a jugadores y boletas de cada jornada.

## Dónde quedan los datos
- **Sin nube** (`firebase-config.js` con `window.UN_NUBE = null`): todo queda solo en el teléfono. Descarga el respaldo seguido desde Ajustes.
- **Con nube** (Firebase): cada persona de la directiva entra con su correo y clave y todos ven las mismas cuentas. Solo el tesorero puede anotar; el resto ve en modo solo lectura. Funciona sin internet y sube los cambios cuando vuelve la señal.

## Archivos
- `index.html`: la app completa.
- `firebase-config.js`: datos del proyecto de Firebase (no son secretos).
- `firebase-13.4.0.js`: librería oficial de Firebase empaquetada (para que funcione sin internet). No editar.
- `reglas-firestore.txt`: plantilla de las reglas de seguridad que se pegan en la consola de Firebase. Los correos reales van solo en la consola, no en este repositorio.
- `sw.js`, `manifest.webmanifest`, íconos: para instalar la app en el teléfono.

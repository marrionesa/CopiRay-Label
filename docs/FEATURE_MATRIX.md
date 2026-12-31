# Matriz de funcionalidades

La matriz describe el comportamiento del código actual y el nivel contractual de cada edición. Las capacidades Professional e Industrial están protegidas por `feature_available` en Rust y por comprobaciones equivalentes en la interfaz.

| Funcionalidad | Standard | Professional | Industrial | Estado |
| --- | :---: | :---: | :---: | --- |
| Editor visual con elementos, capas y arrastre | Sí | Sí | Sí | Implementado |
| Plantillas base de producto, almacén, expedición y lote | Sí | Sí | Sí | Implementado |
| Texto, variables manuales, fecha/hora, imágenes y formas | Sí | Sí | Sí | Editor implementado |
| Códigos Code 128, Code 39, EAN/UPC, ITF-14, QR y 2D | Sí | Sí | Sí | SVG en editor; salida ZPL según simbología |
| Validación de documento `.crlabel` | Sí | Sí | Sí | Implementado en Rust |
| Guardado y apertura `.crlabel` esquema v1 | Sí | Sí | Sí | Implementado |
| Generación ZPL | Sí | Sí | Sí | Texto, fechas, variables y códigos |
| Cola local SQLite | Sí | Sí | Sí | Implementado |
| Perfiles de impresora RAW TCP | Sí | Sí | Sí | Implementado; requiere hardware compatible |
| Importación CSV | No | Sí | Sí | Implementado; XLSX pendiente |
| Importación Excel/XLSX | No | Sí | Sí | UI reservada; adaptador pendiente |
| Impresión masiva y contadores | No | Sí | Sí | Bloqueado por edición; flujo pendiente |
| Formularios de producción | No | Sí | Sí | Bloqueado por edición; interfaz pendiente |
| Automatización y API local | No | No | Sí | Modelo de capacidades; interfaz pendiente |
| Integraciones avanzadas y múltiples dispositivos | No | No | Sí | Modelo de capacidades; implementación pendiente |
| Activación online con licencia firmada | Sí | Sí | Sí | Implementado; cache local verificada |

Un “Sí” de edición no sustituye la validación del documento ni confirma que una impresora física haya procesado un trabajo.

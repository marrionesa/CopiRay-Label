# Estado de la interfaz

## Disponible en la versión actual

- Editor WYSIWYG con elementos, capas, arrastre, guías, zoom, undo/redo y medidas en milímetros.
- Menús de archivos, plantillas, datos, producción, impresión y ayuda.
- Plantillas de producto, almacén, expedición y lote.
- Guardado, apertura y exportación `.crlabel`.
- Paleta de códigos, validación nativa, generación ZPL y cola SQLite.
- Perfiles de impresora RAW TCP, prueba de conexión y selección de impresora activa.
- Modal de licencia con activación online contra Medusa y reflejo de la edición activa.
- Ayuda integrada, actualizaciones firmadas y tema visual de escritorio.

## Pendiente o parcial

- Importación XLSX real y vinculación de columnas a variables.
- Formularios de operario, producción masiva y contadores.
- Herramientas avanzadas del editor: selección múltiple, agrupación, alineación y bloqueo.
- UI completa para automatización, API local e integraciones Industrial.
- Descubrimiento de impresoras y spooler nativo del sistema operativo.
- Confirmación física de trabajos y previsualización final dependiente del driver.

Las capacidades de suscripción se resuelven en Rust mediante `feature_available`. Ninguna pantalla debe habilitar una acción premium sin consultar el estado verificado.

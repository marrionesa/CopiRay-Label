# Limitaciones conocidas

Este documento evita prometer capacidades que todavía no están listas para producción.

- La impresión física implementada es RAW TCP/ZPL; no existe todavía integración con Windows Print Spooler, CUPS ni descubrimiento automático de dispositivos.
- Un envío RAW confirma que el socket aceptó bytes, no que la impresora haya procesado el trabajo ni que la etiqueta tenga calidad ISO/IEC.
- El editor renderiza códigos mediante BWIPP en el frontend. La generación ZPL nativa cubre las simbologías mapeadas en `src-tauri/src/lib.rs`; conviene validar cada modelo de impresora antes de producción.
- CSV está disponible para previsualización del primer registro. El adaptador XLSX, la producción masiva y los contadores aún están reservados para las siguientes iteraciones.
- Las funciones Industrial tienen el modelo de licencia preparado, pero todavía no exponen una UI completa de automatización, API local o integraciones.
- La validación GS1 comprueba formato, longitudes y algunos dígitos de control; no verifica que un GTIN esté asignado por GS1 ni certifica una impresión.
- El sobre de licencia cacheado se verifica localmente. La renovación de edición, revocación y cambios de suscripción se reflejan al volver a activar online con la clave.
- El almacenamiento de licencias de Medusa es un archivo local de desarrollo (`.medusa/`). No debe usarse como persistencia definitiva en un despliegue multiinstancia.

# Limitaciones conocidas

- La aplicación todavía no integra Windows Print Spooler.
- RAW TCP está preparado para ZPL, pero no se ha verificado con hardware físico.
- El motor Code 128 inicial trabaja con valores numéricos; faltan Code 39, EAN, GS1, QR y Data Matrix reales.
- CSV/XLSX todavía no tienen adaptadores de importación.
- No existe aún una pantalla completa de selección/diagnóstico de impresoras.
- La activación online con MedusaJS aún no está conectada.
- La clave Ed25519 incluida es de desarrollo y debe sustituirse antes de distribuir el producto.
- La etiqueta visual no debe presentarse como certificada GS1 ni como validación física de calidad de impresión.

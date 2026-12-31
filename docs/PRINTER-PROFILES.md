# Perfiles de impresora

Los perfiles se almacenan en SQLite separados de los documentos `.crlabel`. Contienen identidad, transporte, destino de red y resolución.

Transportes iniciales:

- `raw_tcp`: envío ZPL directo al host y puerto configurados.
- `system`: reservado para la integración posterior con el spooler del sistema.

La resolución aceptada inicialmente es 203, 300 o 600 DPI. Guardar un perfil no prueba la conectividad ni anuncia compatibilidad con el modelo; esas comprobaciones se harán mediante diagnóstico y hardware verificado.

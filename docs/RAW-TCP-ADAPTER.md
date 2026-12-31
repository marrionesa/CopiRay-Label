# Adaptador RAW TCP

El comando `send_raw_tcp` envía el ZPL generado al destino configurado, normalmente el puerto RAW de la impresora. Usa conexión y escritura con timeout acotado entre 250 ms y 30 s.

La respuesta significa únicamente que el socket aceptó los bytes escritos. No confirma que la impresora haya procesado el trabajo ni que la etiqueta haya salido físicamente. El trabajo debe pasar por `Sent` y conservarse como `Estado físico desconocido` hasta disponer de una evidencia del dispositivo.

El adaptador no descubre dispositivos, no cambia configuraciones de firmware y no reintenta automáticamente para evitar duplicar identificadores únicos.

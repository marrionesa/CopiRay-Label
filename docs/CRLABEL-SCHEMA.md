# Formato `.crlabel` — esquema 1

El documento es JSON UTF-8 con extensión `.crlabel`. Las posiciones y dimensiones se expresan en milímetros, nunca en píxeles.

```json
{
  "schemaVersion": 1,
  "metadata": { "name": "Etiqueta", "updatedAt": "2026-12-24T00:00:00Z" },
  "page": { "widthMm": 100, "heightMm": 150 },
  "elements": [{ "id": 1, "type": "text", "label": "Producto", "x": 16, "y": 14, "w": 78, "h": 10 }]
}
```

La validación nativa limita el tamaño de página, comprueba geometría dentro de los límites, restringe tipos de elemento y elimina los caracteres de control ZPL antes de generar comandos. No se ejecutan expresiones ni scripts contenidos en el archivo.

La generación ZPL de esta fase cubre texto, fecha/variable y código de barras lineal. Es una salida de comandos, no una confirmación de impresión física.

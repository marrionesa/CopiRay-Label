# Formato `.crlabel` — esquema 1

Un archivo `.crlabel` es JSON UTF-8 con posiciones y dimensiones expresadas en milímetros. El formato es portable y no ejecuta expresiones ni scripts incluidos en el documento.

```json
{
  "schemaVersion": 1,
  "metadata": {
    "name": "Etiqueta CopiRay",
    "updatedAt": "2026-12-31T00:00:00.000Z"
  },
  "page": { "widthMm": 100, "heightMm": 150 },
  "elements": [
    {
      "id": 1,
      "type": "text",
      "label": "Producto",
      "x": 16,
      "y": 14,
      "w": 78,
      "h": 10,
      "fontSize": 18,
      "fontWeight": 700
    }
  ]
}
```

## Campos

- `schemaVersion`: debe ser `1`.
- `page.widthMm` y `page.heightMm`: valores positivos de hasta 1.200 mm.
- `elements`: lista de elementos con `id`, `type`, `label`, `x`, `y`, `w` y `h`.
- `type`: `text`, `barcode`, `qr`, `image`, `rect`, `line`, `date` o `variable`.
- `barcodeType`: opcional para `barcode`; admite las simbologías definidas en `src/barcode.ts`.

Rust comprueba la geometría, los tipos, el tamaño del texto y el catálogo de simbologías antes de generar ZPL. Los caracteres de control `^` y `~` se eliminan del texto antes de producir comandos. La salida ZPL no constituye confirmación de impresión física.

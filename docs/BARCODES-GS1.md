# Barcodes y GS1

## Alcance implementado

CopiRay Label usa `@bwip-js/browser`, una distribución JavaScript de BWIPP, para generar SVG reales en el frontend. BWIPP se distribuye bajo licencia MIT/X-Consortium y requiere atribución en el producto y la documentación.

La capa `src/barcode.ts` define los formatos disponibles en la paleta del editor:

- Code 128 y Code 39.
- EAN-13, EAN-8, UPC-A, UPC-E e ITF-14.
- GS1-128 y GS1 DataMatrix.
- QR Code, Data Matrix y PDF417.

La normalización valida dígitos de control Mod-10 para GTIN/EAN/UPC/ITF-14. Los datos GS1 se introducen como cadenas de elementos `(AI)valor`; los AIs variables reciben el separador FNC1 al serializarse. Los AIs `(00)`, `(01)` y `(02)` validan longitud y dígito de control; los AIs de fecha básicos `(11)`, `(12)`, `(13)`, `(15)`, `(16)` y `(17)` validan el formato `YYMMDD`.

## Reglas que no se deben ocultar en la interfaz

- Un GTIN no es el dibujo: es una clave GS1 con dígito de control y asignación del propietario del prefijo GS1.
- GS1-128 es un subconjunto de Code 128 y usa Application Identifiers; no debe tratarse como Code 128 libre.
- GS1 DataMatrix debe incluir FNC1 y una clave GS1 con su AI asociado.
- El SSCC identifica unidades logísticas y debe representarse con AI `(00)`; la calidad de impresión debe verificarse físicamente.
- La aplicación puede validar sintaxis, longitud y checksums, pero no puede afirmar que un GTIN está asignado por GS1 ni certificar la calidad ISO/IEC de una impresión sin un verificador físico.

## Fuentes normativas y técnicas

- GS1 General Specifications: https://ref.gs1.org/standards/genspecs/
- GS1 Application Identifiers: https://ref.gs1.org/ai/
- GS1: por qué usar Application Identifiers: https://support.gs1.org/support/solutions/articles/43000734173-why-use-gs1-application-identifiers-in-a-barcode-
- GS1: requisitos mínimos de GS1 DataMatrix: https://support.gs1.org/support/solutions/articles/43000734240-what-are-the-mandatory-data-elements-in-gs1-datamatrix-
- BWIPP: formatos y licencia: https://bwipp.terryburton.co.uk/
- Zint: matriz de formatos y referencias ISO/AIM: https://zint.org.uk/manual/chapter/6/7

## Límites antes de declarar cumplimiento comercial

- Validar que cada plantilla persista `barcodeType` y que la simbología elegida sea compatible con el destino ZPL.
- Validar el catálogo completo de AIs contra la versión de GS1 General Specifications elegida por el producto.
- Añadir tests de vectores oficiales para cada simbología y AI soportado.
- Ejecutar verificación de calidad ISO/IEC 15416/15415/15426 con hardware o servicio acreditado; generar un informe por impresión.
- Publicar avisos de licencia de BWIPP y dependencias en el apartado legal del producto.

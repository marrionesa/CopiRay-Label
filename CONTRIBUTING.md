# Contribuir a CopiRay Label

## Flujo

1. Crea una rama corta a partir de `main`.
2. Mantén los cambios enfocados y actualiza la documentación afectada.
3. Usa npm: `npm ci`, `npm run typecheck`, `npm run build` y, si tocas Rust, `npm run test:rust`.
4. Revisa `git diff --check` y no incluyas secretos ni artefactos generados.
5. Abre una pull request con contexto, pruebas ejecutadas y limitaciones conocidas.

## Estándares

- TypeScript estricto y nombres descriptivos.
- Validación y permisos críticos en Rust; la UI solo refleja el estado verificado.
- Cambios de esquema `.crlabel` documentados y compatibles hacia atrás cuando sea posible.
- Ningún cambio debe presentar un envío ZPL como confirmación de impresión física.
- Las nuevas simbologías GS1 deben incluir validación, ejemplos y pruebas antes de declararse disponibles.

## Pull requests

El título debe explicar el resultado, no solo el archivo modificado. Incluye capturas si cambia la interfaz y anota cualquier configuración externa necesaria para probar licencias, impresoras o actualizaciones.

# Estado de interfaz frente al skill prompt

## Integrado

- Editor WYSIWYG base con elementos, capas, selección y arrastre.
- Evitación de solapamientos y posiciones X/Y en milímetros.
- Menús superiores desplegables y menú contextual.
- Guardado local y exportación `.crlabel`.
- Undo/redo, zoom y tema visual.
- Validación nativa, generación ZPL y cola SQLite.
- Perfiles de impresora y adaptador RAW TCP.
- Ediciones Standard, Professional e Industrial modeladas en Rust.
- Verificación Ed25519 de licencias instaladas.

## Pendiente de interfaz

- Pantalla de activación/licencia y selector de edición.
- Biblioteca de plantillas y documentos recientes.
- Gestión visual de variables y fuentes CSV/XLSX.
- Modo producción con formulario de operario.
- Pantalla de impresoras, diagnóstico y prueba de impresión.
- Cola e historial de trabajos visibles.
- Herramientas avanzadas del editor: selección múltiple, agrupación, alineación, rotación, bloqueo, reglas y guías.
- Elementos visuales completos: imágenes, formas, Data Matrix, PDF417 y GS1.
- Previsualización de impresión.

Las capacidades de licencia se resuelven en Rust mediante `feature_available`; la UI no debe ser la autoridad de seguridad. Las pantallas Professional e Industrial deben consultar esa capacidad antes de ejecutar acciones.

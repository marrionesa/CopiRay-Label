# Matriz de funcionalidades por edición

| Funcionalidad | Standard | Professional | Industrial | Estado actual |
|---|---:|---:|---:|---|
| Editor de etiquetas | Sí | Sí | Sí | Implementado |
| Plantillas base | Sí | Sí | Sí | Implementado |
| Texto y variables manuales | Sí | Sí | Sí | Implementado |
| Códigos de barras | Sí | Sí | Sí | Code 128 inicial |
| Guardado `.crlabel` | Sí | Sí | Sí | Implementado |
| Generación ZPL | Sí | Sí | Sí | Implementado |
| Cola local SQLite | Sí | Sí | Sí | Implementado |
| Perfiles de impresora | Sí | Sí | Sí | Núcleo Rust listo |
| CSV | No | Sí | Sí | Bloqueado por licencia; adaptador pendiente |
| Excel XLSX | No | Sí | Sí | Bloqueado por licencia; adaptador pendiente |
| Impresión masiva | No | Sí | Sí | Bloqueado por licencia |
| Contadores | No | Sí | Sí | Bloqueado por licencia |
| Formularios de producción | No | Sí | Sí | Bloqueado por licencia |
| Modo producción | No | Sí | Sí | Interfaz pendiente |
| Automatización | No | No | Sí | Interfaz pendiente |
| API local | No | No | Sí | Interfaz pendiente |
| Integraciones avanzadas | No | No | Sí | Interfaz pendiente |
| Múltiples dispositivos | No | No | Sí | Núcleo pendiente |
| Licencia firmada offline | Sí | Sí | Sí | Ed25519 implementado |

“Sí” indica disponibilidad contractual de la edición; no implica que todos los adaptadores avanzados estén terminados. Las capacidades se deben validar en Rust mediante `feature_available`.

# ADR-001: plataforma de escritorio

**Estado:** aceptada
**Alcance:** editor, validación, licencias y salida de impresión

## Decisión

CopiRay Label usa **Tauri 2 + React + TypeScript + Rust**, con SQLite para el estado local de cola, perfiles de impresora y licencia cacheada.

## Motivos

- Tauri mantiene una aplicación de escritorio ligera y multiplataforma.
- React y TypeScript permiten una interfaz densa y mantenible para el editor.
- Rust concentra validación, generación ZPL, persistencia, RAW TCP y verificación Ed25519.
- La interfaz nunca es la autoridad para permisos premium ni para validar documentos.
- SQLite ofrece un estado local transaccional sin depender de un servidor para trabajar después de activar.

## Consecuencias

- El desarrollo web con Vite sirve la interfaz, pero la impresión y la persistencia nativas requieren `npm run dev:tauri`.
- La activación necesita conexión al backend Medusa; después, el sobre firmado queda disponible localmente.
- La integración con spoolers del sistema y SDK propietarios queda aislada para futuras fases.

## Alternativas consideradas

Avalonia/.NET y WPF ofrecen una integración Windows más profunda, pero reducen la ruta multiplataforma. Electron acelera el prototipo, aunque con mayor consumo y superficie de distribución.

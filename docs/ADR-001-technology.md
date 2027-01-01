# ADR-001: plataforma inicial

## Decisión

CopiRay Label usará **Tauri 2 + React + TypeScript + Rust**, con SQLite como almacenamiento local candidato.

## Motivos

- Tauri permite una interfaz densa y productiva con tecnologías web, manteniendo un binario y consumo menores que Electron.
- Rust ofrece límites claros para persistencia, validación, impresión RAW/ZPL y acceso a dispositivos.
- La interfaz no hablará directamente con impresoras: se comunicará con comandos y servicios nativos tipados.
- Windows es la plataforma inicial; los adaptadores de impresión se mantendrán separados para habilitar Linux/CUPS después.

## Alternativas

Avalonia/.NET es una alternativa sólida para integración profunda con Windows Print Spooler y SDK propietarios. WPF reduce riesgo en Windows pero limita la ruta multiplataforma. Electron acelera el prototipado, pero tiene mayor consumo y superficie de distribución.

## Alcance actual

Esta primera base implementa la carcasa visual del editor y un modelo de elementos en memoria. La persistencia `.crlabel`, renderizador, validación y motor de impresión deben integrarse por fases, sin presentar el lienzo como impresión física confirmada.

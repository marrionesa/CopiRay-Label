# Guía de desarrollo

## Requisitos

- Node.js `22.23.4` o superior.
- npm `10` o superior.
- Rust estable y las dependencias nativas de Tauri 2 para tu sistema operativo.
- En Windows, WebView2 y las herramientas de compilación de escritorio.

El proyecto usa **npm como único gestor JavaScript**. El código nativo de Tauri se compila con Cargo, que forma parte de la toolchain de Rust.

## Puesta en marcha

```bash
npm ci
npm run dev:tauri
```

Para revisar solo la interfaz web:

```bash
npm run dev:web
```

El cliente usa `http://localhost:9000` como API de licencias por defecto. Para otra instalación, define `VITE_COPIRAY_API_URL` antes de iniciar o compilar:

```bash
VITE_COPIRAY_API_URL=https://api.example.com npm run build
```

## Comprobaciones antes de entregar

```bash
npm run typecheck
npm run build
npm run test:rust
```

`npm run build` genera `dist/`; `npm run dev:tauri` produce además artefactos nativos en `src-tauri/target/`. Ambos directorios están excluidos de Git.

## Estructura

```text
src/                  Interfaz React/TypeScript y paneles del editor
src-tauri/src/        comandos Rust, validación, SQLite, licencias y RAW TCP
src-tauri/            configuración, capacidades, iconos y bundling Tauri
docs/                 documentación técnica y de operación
public/branding/      identidad visual de la aplicación
scripts/              utilidades de publicación de actualizaciones
tests/                fixtures `.crlabel` para validaciones manuales
```

## Licencias y secretos

No guardes claves Ed25519, tokens, sobres de clientes, `.env` ni datos de Medusa en este repositorio. La clave privada `COPIRAY_LABEL_LICENSE_PRIVATE_KEY` pertenece al backend. La clave de firma de actualizaciones solo vive en los secretos de GitHub Actions.

La activación del cliente es exclusivamente online: la app recibe el sobre firmado desde Medusa y lo cachea automáticamente. Consulta [`LICENSING.md`](LICENSING.md) para el contrato de activación.

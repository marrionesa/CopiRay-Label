# Actualizaciones de CopiRay Label

La aplicación usa `tauri-plugin-updater` de Tauri 2. El endpoint configurado en `src-tauri/tauri.conf.json` es:

```text
https://updates.copiray.com/copiray-label/{{target}}-{{arch}}/latest.json
```

Cada manifiesto contiene la versión, fecha, URL del instalador, firma `.sig` y notas:

```json
{
  "version": "0.1.1",
  "pub_date": "2026-12-31T00:00:00Z",
  "url": "https://updates.copiray.com/copiray-label/linux-x86_64/CopiRay.Label_0.1.1_amd64.AppImage",
  "signature": "firma-base64",
  "notes": "Cambios de la versión"
}
```

## Publicar una versión

1. Actualiza la versión en `package.json` y `src-tauri/tauri.conf.json`.
2. Ejecuta `npm ci`, `npm run typecheck` y `npm run build`.
3. Crea un tag `vX.Y.Z` y súbelo al repositorio.
4. El workflow `.github/workflows/release.yml` compila instaladores Linux, Windows y macOS y crea los `.sig` usando los secretos de GitHub Actions.
5. Genera cada manifiesto con `scripts/create-update-manifest.mjs`, sube el instalador, su firma y `latest.json` al hosting de `updates.copiray.com`.

```bash
node scripts/create-update-manifest.mjs \
  --version 0.1.1 \
  --url https://updates.copiray.com/copiray-label/linux-x86_64/CopiRay.Label_0.1.1_amd64.AppImage \
  --signature CopiRay.Label_0.1.1_amd64.AppImage.sig \
  --output updates/manifests/linux-x86_64/latest.json
```

La clave privada de firma se guarda únicamente como `TAURI_SIGNING_PRIVATE_KEY` y su contraseña como `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. La clave pública embebida permite al cliente rechazar un instalador manipulado.

## Hosting

El CDN debe servir por HTTPS, sin redirecciones que alteren el contenido, al menos estas rutas para cada target:

```text
/copiray-label/<target>-<arch>/latest.json
/copiray-label/<target>-<arch>/<instalador>
/copiray-label/<target>-<arch>/<instalador>.sig
```

Si el endpoint no responde o la firma no coincide, Tauri conserva la versión instalada y no aplica cambios.

# Actualizaciones de CopiRay Label

CopiRay Label usa el plugin oficial `tauri-plugin-updater` de Tauri 2. La aplicación consulta estos endpoints:

```text
https://updates.copiray.com/copiray-label/{{target}}-{{arch}}/latest.json
```

Cada carpeta de plataforma publica un `latest.json` con este formato:

```json
{
  "version": "0.1.1",
  "pub_date": "2026-12-31T00:00:00Z",
  "url": "https://updates.copiray.com/copiray-label/linux-x86_64/CopiRay.Label_0.1.1_amd64.AppImage",
  "signature": "...",
  "notes": "Cambios de la versión"
}
```

La firma debe generarse con la clave privada de Tauri. La clave privada nunca se sube al repositorio ni se incluye en la aplicación; se guarda como secreto `TAURI_SIGNING_PRIVATE_KEY` en CI. La clave pública correspondiente ya está en `src-tauri/tauri.conf.json`.

## Publicar una versión

1. Incrementar `version` en `package.json` y `src-tauri/tauri.conf.json`.
2. Ejecutar `npm ci` y `npm run preflight`.
3. Crear un tag, por ejemplo `v0.1.1`, y subirlo al repositorio.
4. El workflow `.github/workflows/release.yml` compila los instaladores y genera sus archivos `.sig`.
5. Para cada plataforma, generar el manifiesto con:

```bash
node scripts/create-update-manifest.mjs \
  --version 0.1.1 \
  --url https://updates.copiray.com/copiray-label/linux-x86_64/CopiRay.Label_0.1.1_amd64.AppImage \
  --signature CopiRay.Label_0.1.1_amd64.AppImage.sig \
  --output updates/manifests/linux-x86_64/latest.json
```

6. Publicar el instalador, su `.sig` y `latest.json` en `updates.copiray.com`, conservando las rutas `target-arch`.

## Qué ocurre en el cliente

- Si está activada la búsqueda automática, la aplicación consulta el manifiesto al arrancar.
- También se puede pulsar **Buscar actualizaciones** desde **Ayuda → Acerca de CopiRay Label**.
- Si hay una versión nueva, el usuario confirma la instalación.
- Tauri descarga el instalador, verifica la firma con la clave pública integrada, lo instala y reinicia la aplicación.
- Si el endpoint no responde o la firma no coincide, la actualización se rechaza y la versión instalada no se modifica.

## DNS y hosting

`updates.copiray.com` debe servir archivos estáticos por HTTPS. El proxy/CDN debe mapear, como mínimo:

```text
/copiray-label/linux-x86_64/latest.json
/copiray-label/linux-x86_64/<instalador>
/copiray-label/linux-x86_64/<instalador>.sig
```

Repetir la misma estructura para cada target generado por Tauri. El certificado HTTPS y el hosting son necesarios para que el actualizador funcione en producción.

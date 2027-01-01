# Licenciamiento CopiRay Label

## Ediciones

| Edición | Capacidades principales |
|---|---|
| Standard | Diseño, plantillas, códigos, variables manuales e impresión profesional |
| Professional | Standard + CSV/XLSX, impresión masiva, contadores, formularios y fuentes avanzadas |
| Industrial | Professional + automatización, API local, integraciones y múltiples dispositivos |

## Arquitectura

La licencia se obtiene online desde Medusa como un `LicenseEnvelope` con un payload JSON y una firma Ed25519 Base64. Rust verifica la firma con la clave pública embebida antes de aceptar la respuesta y la guarda localmente para las siguientes sesiones. La interfaz nunca es la autoridad para habilitar funciones: utiliza los comandos `get_license_state` y `feature_available`.

La licencia instalada se almacena localmente en SQLite. Si no existe una licencia instalada, la aplicación arranca en Standard local para desarrollo. La clave pública embebida en Rust debe corresponder a `COPIRAY_LABEL_LICENSE_PRIVATE_KEY` del backend; genera una pareja Ed25519 exclusiva para producción y conserva la privada solo como secreto del servidor.

## Activación con Medusa

Desde el panel `http://localhost:9000/app/licencias-label` se crean licencias con edición, cliente, caducidad y número de puestos. La clave de activación se presenta una sola vez. Medusa guarda su hash, controla activaciones por dispositivo y entrega un `LicenseEnvelope` firmado. CopiRay Label instala el sobre en SQLite y vuelve a comprobar la firma localmente, por lo que puede funcionar sin conexión después de activar.

La API de activación es `POST /copiray-label/activate`; la baja de un dispositivo es `DELETE` al mismo endpoint con `activation_key` y `device_id`. Revocar una licencia desde administración elimina sus puestos activos.

Configura `COPIRAY_LABEL_LICENSE_PRIVATE_KEY` en el entorno de Medusa como PEM Ed25519. Para generar una pareja de producción:

```bash
openssl genpkey -algorithm Ed25519 -out copiray-label-license-private.pem
openssl pkey -in copiray-label-license-private.pem -pubout -out copiray-label-license-public.pem
```

Guarda el PEM privado como secreto del backend. La clave pública DER contiene los 32 bytes que deben sustituir `LICENSE_PUBLIC_KEY` en `src-tauri/src/lib.rs`; se pueden obtener con:

```bash
node -e 'const fs=require("fs"),c=require("crypto");const k=c.createPublicKey(fs.readFileSync("copiray-label-license-public.pem"));console.log([...k.export({format:"der",type:"spki"}).subarray(-32)].join(", "))'
```

La clave que estaba en el prototipo no debe considerarse un secreto de producción. Reinicia y recompila el backend y la app Label después de configurar la pareja.

Los registros se guardan en `apps/backend/.medusa/copiray-label-licenses.json`, directorio de datos local generado por Medusa. Para despliegues con varias instancias o almacenamiento efímero, se debe trasladar este repositorio a una tabla persistente compartida antes de escalar.

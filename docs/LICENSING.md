# Licencias y suscripciones

CopiRay Label usa activación online con una clave CopiRay. La aplicación no recibe permisos desde la interfaz: cada respuesta del servidor incluye un `LicenseEnvelope` firmado con Ed25519 y el núcleo Rust verifica la firma antes de guardar el sobre en la base de datos local.

## Ediciones

| Edición | Incluye |
| --- | --- |
| **Standard** | Diseño, plantillas, variables manuales, códigos y flujo de impresión profesional |
| **Professional** | Standard + CSV/XLSX, impresión masiva, contadores, formularios y fuentes de datos avanzadas |
| **Industrial** | Professional + automatización, API local, integraciones avanzadas, múltiples dispositivos y herramientas industriales |

La matriz técnica completa está en [`FEATURE_MATRIX.md`](FEATURE_MATRIX.md). Una capacidad solo se considera disponible cuando el estado de licencia verificado la contiene; la UI nunca es la autoridad de seguridad.

## Activación online

1. En el panel Medusa abre `http://localhost:9000/app/licencias-label`.
2. Crea o actualiza una licencia y copia la clave `CRL-…`.
3. En CopiRay Label abre **Ayuda → Licencia y activación**, pega la clave y pulsa **Conectar y activar**.
4. La aplicación envía `POST /copiray-label/activate` con `activation_key` y un `device_id` local.
5. El servidor entrega el sobre firmado; Rust lo verifica y lo guarda localmente para poder trabajar sin conexión después de activar.

Cuando la suscripción cambia de edición, vuelve a pulsar **Conectar y activar** con la misma clave. El servidor emitirá un sobre nuevo y la edición, el distintivo superior y las capacidades se actualizarán sin reinstalar.

La baja de un dispositivo se realiza con `DELETE /copiray-label/activate` usando la misma clave y su `device_id`. Revocar una licencia desde administración impide nuevas activaciones.

## Configuración del servidor

El backend Medusa necesita `COPIRAY_LABEL_LICENSE_PRIVATE_KEY` como PEM Ed25519. La app debe contener únicamente la clave pública correspondiente en `src-tauri/src/lib.rs`; la privada nunca se versiona.

```bash
openssl genpkey -algorithm Ed25519 -out copiray-label-license-private.pem
openssl pkey -in copiray-label-license-private.pem -pubout -out copiray-label-license-public.pem
```

El backend permite configurar orígenes mediante `COPIRAY_LABEL_CORS_ORIGINS`. Para desarrollo, la app apunta a `http://localhost:9000`; en una instalación real usa `VITE_COPIRAY_API_URL` durante el build.

Los datos de licencias del backend se guardan en `.medusa/copiray-label-licenses.json`, que está excluido de Git. Antes de escalar a varias instancias hay que sustituir ese almacenamiento local por una persistencia compartida.

## Qué no se distribuye

Este repositorio no incluye claves privadas, sobres de clientes ni archivos de datos del backend. La activación offline manual no forma parte del flujo de producto: el sobre se cachea automáticamente después de una activación online válida.

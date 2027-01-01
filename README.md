<div align="center">

# CopiRay Label

### Diseña una vez. Identifica mejor. Produce sin fricción.

Aplicación profesional para diseñar, automatizar e imprimir etiquetas industriales.

[![Producto CopiRay](docs/assets/copiray-label-header.jpg)](docs/assets/editor.png)

</div>

## Empieza gratis y amplía cuando lo necesites

CopiRay Label incluye una edición **Standard gratuita**, sin límite de tiempo, para diseñar etiquetas, reutilizar plantillas, trabajar con códigos y variables manuales, validar documentos y preparar la impresión local. No es una demo con funciones bloqueadas por caducidad: es el punto de entrada permanente para el flujo de diseño e impresión.

Cuando la operación necesita trabajar con datos de producción o automatizar procesos, puedes activar una licencia de pago **Professional** o **Industrial**. La licencia se genera desde el panel de administración de CopiRay y se activa en la aplicación con una clave online; después queda verificada localmente para poder seguir trabajando sin conexión. Cambiar de edición no requiere reinstalar CopiRay Label.

## La etiqueta correcta en cada paso de tu operación

CopiRay Label reúne diseño, datos, validación e impresión en un único espacio de trabajo. Convierte la información de productos, lotes, palés y expediciones en etiquetas claras y listas para producción, con control sobre cada milímetro del resultado.

Está diseñado para equipos que necesitan reducir errores, mantener plantillas consistentes y responder rápido cuando cambian los productos o los flujos logísticos.

## Por qué elegir CopiRay Label

### Menos errores antes de imprimir

Trabaja con medidas reales, reglas, capas, propiedades y validación del documento. El equipo puede revisar la etiqueta antes de enviarla a producción.

### Un estándar visual para todo el equipo

Centraliza plantillas de producto, almacén, expedición y lote. Todos trabajan sobre la misma estructura y los documentos se guardan en el formato `.crlabel`.

### Datos preparados para producción

Utiliza variables, fechas y códigos de identificación para generar etiquetas a partir de la información real de tu operación. Las ediciones Professional e Industrial amplían el flujo con fuentes de datos, producción e integraciones.

### Impresión conectada al puesto de trabajo

Valida el documento, genera ZPL y gestiona perfiles de impresora RAW TCP y la cola de trabajos desde la misma aplicación.

## Un entorno pensado para trabajar rápido

![Editor visual de CopiRay Label](docs/assets/editor.png)

El editor coloca cada herramienta donde el operario la espera: elementos y capas a la izquierda, lienzo central con reglas y medidas reales, y propiedades detalladas a la derecha.

![Plantillas de CopiRay Label](docs/assets/plantillas.png)

Empieza con una plantilla y adáptala a tu producto, lote o expedición. El resultado queda documentado y reutilizable para el siguiente trabajo.

## Del diseño a la impresora

1. Selecciona una plantilla o crea una etiqueta desde cero.
2. Añade textos, variables, fechas, imágenes, códigos de barras o códigos QR.
3. Importa los datos necesarios para la producción.
4. Valida el documento y revisa la previsualización.
5. Genera ZPL y envía el trabajo a la impresora configurada.

![Producción e impresión de etiquetas](docs/assets/editor-impresion.png)

![Configuración de impresoras](docs/assets/impresoras.png)

## Capacidades por edición

| | Standard (gratis) | Professional (licencia) | Industrial (licencia) |
| --- | :---: | :---: | :---: |
| Diseño visual y plantillas | ✓ | ✓ | ✓ |
| Texto, variables, fechas, imágenes y formas | ✓ | ✓ | ✓ |
| Códigos de barras y QR | ✓ | ✓ | ✓ |
| Validación y salida ZPL | ✓ | ✓ | ✓ |
| Perfiles de impresora y cola local | ✓ | ✓ | ✓ |
| Importación CSV/XLSX | — | ✓ | ✓ |
| Impresión masiva y contadores | — | ✓ | ✓ |
| Formularios de producción | — | ✓ | ✓ |
| Automatización y API local | — | — | ✓ |
| Integraciones avanzadas y múltiples dispositivos | — | — | ✓ |

Standard permite empezar sin comprar una licencia. Professional e Industrial son ampliaciones de pago que desbloquean las capacidades correspondientes mediante la licencia firmada. La disponibilidad de cada conector se publica en la [matriz de funcionalidades](docs/FEATURE_MATRIX.md): el editor, los documentos `.crlabel`, los códigos, la validación, ZPL y el núcleo de impresión local están implementados; los adaptadores XLSX, el modo de producción, la automatización, la API, las integraciones avanzadas y el soporte multidispositivo continúan evolucionando.

## Diseñada para crecer contigo

| Necesidad | Edición recomendada |
| --- | --- |
| Diseñar e imprimir etiquetas desde un puesto | **Standard** |
| Trabajar con datos y producción recurrente | **Professional** |
| Automatizar procesos y conectar varios dispositivos | **Industrial** |

Puedes empezar con el flujo que necesitas hoy y ampliar la suscripción cuando crezca la operación.

## Ayuda dentro de la aplicación

CopiRay Label incluye ayuda integrada para que el equipo pueda consultar el editor, los archivos, los datos, la impresión, GS1 y las licencias sin salir del programa.

![Ayuda integrada de CopiRay Label](docs/assets/ayuda.png)

## Tecnología preparada para entornos profesionales

- Aplicación de escritorio multiplataforma.
- Interfaz React y TypeScript.
- Operaciones locales basadas en Rust y Tauri 2.
- Documentos `.crlabel` con esquema versionado.
- Validación de licencias mediante firma digital.
- Distribución y actualizaciones firmadas.

## Un punto de entrada para cada operación

Empieza con Standard y crea tu primer flujo de etiquetado sin coste. Cuando necesites importar datos, producir lotes o conectar procesos y dispositivos, activa Professional o Industrial desde tu licencia CopiRay.

**CopiRay Label — diseño industrial local, con una ruta clara para crecer.**

---

<div align="center">

Consulta la [guía de desarrollo](docs/DEVELOPMENT.md) o la documentación específica en [`docs/`](docs/).

</div>

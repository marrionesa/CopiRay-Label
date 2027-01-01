<div align="center">

# CopiRay Label

### Diseña una vez. Identifica mejor. Produce sin fricción.

Aplicación profesional para diseñar, automatizar e imprimir etiquetas industriales.

[![Producto CopiRay](docs/assets/copiray-label-header.jpg)](docs/assets/editor.png)

</div>

## Sitio web

La presentación pública de CopiRay Label está disponible en [marrionesa.github.io/CopiRay-Label](https://marrionesa.github.io/CopiRay-Label/). Es un sitio estático servido mediante GitHub Pages y se publica manualmente desde el workflow **CopiRay Label website** en GitHub Actions.

## Qué es CopiRay Label

CopiRay Label reúne diseño, datos, validación e impresión en un único espacio de trabajo. Convierte la información de productos, lotes, palés y expediciones en etiquetas claras y listas para producción, con control sobre cada milímetro del resultado.

Es una aplicación de escritorio para equipos que necesitan reducir errores, mantener plantillas consistentes y responder con rapidez cuando cambian los productos o los flujos logísticos. El trabajo se realiza localmente, con medidas reales, documentos reutilizables y una conexión directa con la preparación de impresión.

## Qué puedes hacer

- Diseñar etiquetas desde cero o a partir de plantillas reutilizables.
- Colocar textos, variables, fechas, imágenes, formas, códigos de barras y códigos QR.
- Trabajar con documentos `.crlabel` y mantener una estructura coherente entre puestos.
- Validar el documento, previsualizar el resultado y generar ZPL.
- Configurar impresoras RAW TCP y gestionar la cola de trabajos desde la aplicación.
- Ampliar el flujo con datos de producción, automatización e integraciones según la edición contratada.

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

## Capacidades por edición y licenciamiento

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

La edición **Standard** es gratuita y permanente para el diseño y la impresión local. **Professional** e **Industrial** son ampliaciones de pago que habilitan las capacidades adicionales indicadas en la tabla. Las licencias se administran desde CopiRay, se activan online en la aplicación y se verifican localmente para permitir el trabajo sin conexión. Cambiar de edición no requiere reinstalar CopiRay Label.

La disponibilidad de cada conector se publica en la [matriz de funcionalidades](docs/FEATURE_MATRIX.md). El editor, los documentos `.crlabel`, los códigos, la validación, ZPL y el núcleo de impresión local están implementados; los adaptadores XLSX, el modo de producción, la automatización, la API, las integraciones avanzadas y el soporte multidispositivo continúan evolucionando.

| Escenario | Edición |
| --- | --- |
| Diseño e impresión local | **Standard** |
| Datos de producción y trabajos recurrentes | **Professional** |
| Automatización e integraciones entre dispositivos | **Industrial** |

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

**CopiRay Label — diseño, validación e impresión industrial en un único entorno de trabajo.**

---

<div align="center">

Consulta la [guía de desarrollo](docs/DEVELOPMENT.md) o la documentación específica en [`docs/`](docs/).

</div>

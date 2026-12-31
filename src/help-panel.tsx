import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {check} from '@tauri-apps/plugin-updater';
import {relaunch} from '@tauri-apps/plugin-process';

type HelpKind = 'help' | 'shortcuts' | 'about';

function UpdateButton(){
  const [status,setStatus] = useState('');
  const [automatic,setAutomatic] = useState(() => localStorage.getItem('copiray:auto-update') === 'true');
  const search = async () => {
    setStatus('Buscando…');
    try {
      const update = await check();
      if(!update){setStatus('Ya tienes la última versión');return;}
      if(!window.confirm(`Hay una nueva versión disponible (${update.version}). ¿Quieres instalarla ahora?`)){setStatus('Actualización disponible');return;}
      setStatus('Descargando…');
      await update.downloadAndInstall();
      setStatus('Actualización instalada');
      await relaunch();
    } catch { setStatus('No se pudo comprobar ahora'); }
  };
  return <div className="update-box"><button className="update-button" onClick={search}>Buscar actualizaciones</button><label className="update-auto"><input type="checkbox" checked={automatic} onChange={event => {setAutomatic(event.target.checked);localStorage.setItem('copiray:auto-update',String(event.target.checked));}}/> Buscar automáticamente</label>{status&&<small>{status}</small>}</div>;
}

function AutomaticUpdater(){
  useEffect(() => {
    if(localStorage.getItem('copiray:auto-update') !== 'true') return;
    check().then(async update => {if(update && window.confirm(`Hay una nueva versión disponible (${update.version}). ¿Quieres instalarla ahora?`)){await update.downloadAndInstall();await relaunch();}}).catch(() => undefined);
  },[]);
  return null;
}

function HelpPanel(){
  const [kind,setKind] = useState<HelpKind|null>(null);
  useEffect(() => {
    const onClick = (event:MouseEvent) => {const action = (event.target as HTMLElement).closest('.top-dropdown button')?.textContent?.trim();if(action === 'Ayuda' || action === 'Atajos de teclado' || action === 'Acerca de CopiRay Label') setKind(action === 'Ayuda' ? 'help' : action.startsWith('Atajos') ? 'shortcuts' : 'about');};
    document.addEventListener('click',onClick,true);return () => document.removeEventListener('click',onClick,true);
  },[]);
  if(!kind)return null;
  const help = <div className="full-help"><nav><a href="#help-start">Primeros pasos</a><a href="#help-editor">Editor</a><a href="#help-properties">Propiedades</a><a href="#help-files">Archivos</a><a href="#help-data">Datos</a><a href="#help-print">Impresión</a><a href="#help-gs1">GS1 y códigos</a><a href="#help-license">Licencias</a><a href="#help-fix">Problemas</a></nav><article>
    <section id="help-start"><h3>Primeros pasos</h3><p>CopiRay Label es un editor visual de etiquetas industriales. El área central muestra la etiqueta a escala, el panel izquierdo contiene los elementos y las capas, y Propiedades aparece en el lateral derecho.</p><p>Empieza con <b>Archivo → Nuevo doc. en blanco</b> o abre una plantilla desde <b>Archivo → Plantillas</b>. Selecciona un elemento, colócalo en el lienzo y guarda el documento como <code>.crlabel</code>.</p></section>
    <section id="help-editor"><h3>Editor de etiquetas</h3><p>Haz clic en un elemento para seleccionarlo y arrástralo para moverlo. Durante el movimiento se muestran guías de referencia para ayudarte a respetar los límites de los demás elementos.</p><p>Con el botón derecho sobre un elemento puedes <b>duplicarlo</b>, traerlo al frente, enviarlo al fondo o eliminarlo. La tecla <b>Supr</b> abre el mismo menú contextual junto al elemento.</p><p>Haz doble clic sobre un texto para editarlo directamente. El zoom se controla desde la barra central, con la rueda del ratón o con <b>Ctrl +</b> y <b>Ctrl −</b>.</p></section>
    <section id="help-properties"><h3>Propiedades</h3><p>El panel derecho se actualiza con el elemento seleccionado. En textos puedes cambiar el contenido, fuente, estilo, alineación y tamaño usando los botones <b>−</b> y <b>+</b>.</p><p>En <b>Posición y Tamaño</b> se muestran X, Y, ancho, alto y rotación. La sección Variable permite asociar campos dinámicos como <code>product.name</code>.</p><p>Al seleccionar un código de barras aparece la sección <b>Código de barras</b>, con todas las simbologías disponibles y el botón <b>Aplicar simbología</b>. El tamaño de la etiqueta se abre haciendo clic en las medidas del pie inferior.</p></section>
    <section id="help-files"><h3>Archivos y plantillas</h3><p><b>Nuevo doc. en blanco</b> limpia el lienzo sin cerrar la aplicación. <b>Abrir .crlabel</b> valida y carga un documento CopiRay Label. <b>Guardar</b> conserva una copia local y permite elegir la ubicación. <b>Exportar .crlabel</b> crea un archivo portable.</p><p><b>Cerrar programa</b> aparece al final de Archivo. Si hay cambios pendientes, CopiRay Label pregunta si quieres guardarlos antes de salir.</p><p>Desde <b>Archivo → Plantillas</b> puedes cargar modelos de Producto, Almacén, Expedición, Lote y otros diseños preparados.</p></section>
    <section id="help-data"><h3>Datos y producción</h3><p>En <b>Datos</b> puedes crear variables manuales, importar CSV y previsualizar el primer registro para comprobar cómo se rellenan los campos de la etiqueta. Las variables se escriben con nombres como <code>{'{{product.name}}'}</code>.</p><p>La importación de Excel, la impresión masiva, los contadores y los formularios de producción requieren la licencia Professional.</p></section>
    <section id="help-print"><h3>Impresión</h3><p>Antes de imprimir, abre <b>Impresión → Impresoras</b> y crea un perfil RAW TCP con nombre, IP o host, puerto y DPI. Usa <b>Probar</b> y selecciona el perfil activo.</p><p><b>Imprimir</b> genera el trabajo para la impresora activa. <b>Cola de trabajos</b> permite consultar el estado, actualizar la lista, eliminar trabajos o vaciar la cola. <b>Validar documento</b> comprueba la estructura antes de generar ZPL.</p></section>
    <section id="help-gs1"><h3>Códigos y GS1</h3><p>Desde Propiedades están disponibles Code 128, Code 39, EAN-13, EAN-8, UPC-A, UPC-E, ITF-14, GS1-128, GS1 DataMatrix, QR Code, Data Matrix y PDF417.</p><p>GS1-128 y GS1 DataMatrix aceptan Identificadores de Aplicación con formato <code>(01)...(10)...</code>. La validación contempla identificadores de producto GTIN, SSCC, lotes, fechas de producción y caducidad, además de los datos logísticos compatibles con el formato GS1.</p><p>Los códigos EAN, UPC e ITF-14 validan automáticamente la longitud y el dígito de control cuando corresponde.</p></section>
    <section id="help-license"><h3>Licencias</h3><p><b>Standard</b> incluye diseño de etiquetas, códigos, plantillas, variables manuales e impresión profesional.</p><p><b>Professional</b> añade CSV, Excel, impresión masiva, contadores, formularios de producción y fuentes de datos adicionales.</p><p><b>Industrial</b> añade automatización, API local, integraciones avanzadas, múltiples dispositivos y funciones industriales adicionales. Consulta <b>Ayuda → Licencia y activación</b> para activar online con tu clave CopiRay. Al cambiar de suscripción, vuelve a activar la misma clave para recibir la nueva edición.</p></section>
    <section id="help-fix"><h3>Solución de problemas</h3><ul><li>Si la etiqueta no cambia, selecciona el elemento y modifica sus valores en Propiedades; los cambios se aplican al perder el foco.</li><li>Si no imprime, comprueba que exista un perfil RAW TCP activo y utiliza primero la opción Probar.</li><li>Si un archivo no abre, comprueba que sea un <code>.crlabel</code> válido y que conserve el esquema v1.</li><li>Si una función aparece bloqueada, revisa la edición en Licencia y activación.</li><li>Si el tamaño no coincide, abre el selector desde las medidas inferiores y aplica el ancho y alto en milímetros.</li></ul></section>
  </article></div>;
  const about = <div className="about-content"><p>Editor profesional de etiquetas industriales, creado para <b>Copiray</b>.</p><p className="credits">Software desarrollado por <b>Mario Ramos</b> - <b>@marrionesa</b></p><p className="credit-links"><a href="https://www.linkedin.com/in/marrionesa/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/marrionesa" target="_blank" rel="noreferrer">GitHub</a></p><dl><dt>Versión</dt><dd>0.1.0</dd><dt>Formato</dt><dd>.crlabel · esquema v1</dd><dt>Impresión</dt><dd>ZPL nativo · RAW TCP</dd></dl><UpdateButton/><small>CopiRay Label funciona localmente y conserva los documentos en el equipo.</small></div>;
  return <div className="help-backdrop" onClick={() => setKind(null)}><section className={`help-panel ${kind === 'help' ? 'help-panel-wide' : ''}`} onClick={event => event.stopPropagation()}><header><div><span className="eyebrow">COPIRAY LABEL</span><h2>{kind === 'help' ? 'Ayuda de CopiRay Label' : kind === 'shortcuts' ? 'Atajos de teclado' : 'Acerca de CopiRay Label'}</h2></div><button onClick={() => setKind(null)}>×</button></header>{kind === 'help' ? help : kind === 'shortcuts' ? <div className="shortcut-list"><div><kbd>Ctrl</kbd><kbd>S</kbd><span>Guardar documento</span></div><div><kbd>Ctrl</kbd><kbd>Z</kbd><span>Deshacer</span></div><div><kbd>Ctrl</kbd><kbd>Y</kbd><span>Rehacer</span></div><div><kbd>Supr</kbd><span>Abrir acciones del elemento seleccionado</span></div><div><kbd>Ctrl</kbd><kbd>+</kbd><span>Acercar</span></div><div><kbd>Ctrl</kbd><kbd>−</kbd><span>Alejar</span></div><div><kbd>Rueda</kbd><span>Acercar o alejar el lienzo</span></div></div> : about}</section></div>;
}

export function mountHelpPanel(){const host=document.createElement('div');host.id='copiray-help-root';document.body.appendChild(host);createRoot(host).render(<><HelpPanel/><AutomaticUpdater/></>)}

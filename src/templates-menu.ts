export type TemplateItem = {
  id: number;
  type: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  barcodeType?: string;
  fontSize?: number;
  fontWeight?: number;
};

export type Template = {
  label: string;
  legacy: string;
  page: {widthMm: number; heightMm: number};
  elements: TemplateItem[];
};

const text = (id:number, label:string, x:number, y:number, w=78, h=5, fontSize=12):TemplateItem => ({id,type:'text',label,x,y,w,h,fontSize});
const rect = (id:number, x:number, y:number, w:number, h:number):TemplateItem => ({id,type:'rect',label:'',x,y,w,h});
const line = (id:number, x:number, y:number, w:number, h=0.4):TemplateItem => ({id,type:'line',label:'',x,y,w,h});
const barcode = (id:number, label:string, x:number, y:number, w:number, h:number, barcodeType='code128'):TemplateItem => ({id,type:'barcode',label,x,y,w,h,barcodeType});
const qr = (id:number, label:string, x:number, y:number, w:number, h:number):TemplateItem => ({id,type:'qr',label,x,y,w,h,barcodeType:'qrcode'});
const emphasizeLogistics = (elements:TemplateItem[]) => elements.map(item => item.type==='text' ? {...item,fontSize:Math.round((item.fontSize||12)*1.25),fontWeight:[1,25,26,29].includes(item.id)?800:600} : item);

/* Coordenadas relativas a la página: cada plantilla sigue siendo editable. */
export const templates:Template[] = [
  {label:'Plantilla: Producto',legacy:'Biblioteca: Producto',page:{widthMm:100,heightMm:150},elements:[
    rect(100,3,3,94,94), text(1,'PLANTILLA: PRODUCTO',8,6,84,5,11), text(2,'CAFÉ DE ESPECIALIDAD',18,12,64,7,18), line(101,8,21,84),
    text(3,'CAFÉ ARÁBICA PREMIUM',8,25,84,9,18), text(4,'Tostado natural en grano',8,34,84,5,12), text(5,'Café seleccionado de altura 100% Arábica, de tueste artesanal medio.',8,42,84,5,9), text(6,'Notas de cacao, frutos rojos y caramelo. Ideal para filtrado y espresso.',8,47,84,5,9),
    rect(110,6,57,27,12), rect(111,37,57,27,12), rect(112,68,57,27,12), text(7,'PESO NETO / NET WT.',8,60,25,4,8), text(8,'250 g',8,66,25,6,13), text(9,'LOTE / BATCH',39,60,25,4,8), text(10,'LOT-2024-0814A',39,66,25,6,12), text(11,'CONSUMO PREFERENTE',70,60,25,4,8), text(12,'12 / 2025',70,66,25,6,12),
    rect(113,6,72,43,12), rect(114,52,72,43,12), text(13,'ORIGEN',8,75,38,4,8), text(14,'Colombia (Huila - 1.800 m)',8,81,38,6,11), text(15,'CONSERVACIÓN',54,75,40,4,8), text(16,'Mantener en lugar fresco y seco.',54,81,40,6,10), barcode(17,'8412345678905',26,91,48,5,'ean13')
  ]},
  {label:'Plantilla: Producto QR',legacy:'',page:{widthMm:150,heightMm:100},elements:[
    rect(100,2,2,96,96), text(1,'PLANTILLA: PRODUCTO QR',6,6,60,6,12), text(2,'MOTOR ELÉCTRICO TRIFÁSICO - MOD. IND-450X',6,14,62,7,14), text(3,'Referencia: REF-84920-QR / Categoría: Componentes industriales',6,22,62,4,8), line(101,6,28,88), text(4,'DATOS GENERALES',6,34,58,5,11),
    text(5,'Producto:',6,42,20,4,9), text(6,'Motor Eléctrico de Inducción Trifásico',27,42,38,4,9), text(7,'Referencia:',6,49,20,4,9), text(8,'REF-84920-QR',27,49,38,4,9), text(9,'Número de serie:',6,56,20,4,9), text(10,'S/N 2024-884021-X',27,56,38,4,9), text(11,'Fabricante:',6,63,20,4,9), text(12,'INDUSTRIAS ELECTROMECÁNICAS S.A.',27,63,38,4,9), text(13,'Fecha de fabricación:',6,70,20,4,9), text(14,'12/2024',27,70,38,4,9),
    text(15,'ESPECIFICACIONES TÉCNICAS',6,77,58,5,11), line(102,6,84,58), text(16,'Potencia: 5.5 kW / 7.5 HP',6,87,28,4,8), text(17,'Tensión: 230V / 400V Δ/Y',36,87,28,4,8), text(18,'Frecuencia: 50 Hz',6,92,28,4,8), text(19,'Peso: 42.5 kg',36,92,28,4,8),
    rect(120,69,32,27,65), text(20,'ESCANEAR PARA FICHA TÉCNICA',71,72,28,4,8), qr(21,'QR-84920-450X-2024',75,79,20,14), text(22,'ID ÚNICO: QR-84920-450X-2024',70,94,27,3,7)
  ]},
  {label:'Plantilla: Almacén',legacy:'Biblioteca: Almacén',page:{widthMm:150,heightMm:100},elements:[
    rect(100,2,2,96,96), rect(101,4,4,55,14), text(1,'PLANTILLA: ALMACÉN',7,7,48,7,14), text(2,'Etiqueta de ubicación logística · Modelo estándar',7,15,48,4,8), rect(102,75,7,20,8), text(3,'TIPO: UBICACIÓN LOGÍSTICA',77,9,17,4,7), line(103,4,22,92),
    rect(104,4,27,92,31), text(4,'UBICACIÓN:',7,31,30,4,9), text(5,'A-04-03-02',7,38,84,14,28), rect(105,4,63,44,15), rect(106,52,63,44,15), rect(107,4,81,44,15), rect(108,52,81,44,15),
    text(6,'PASILLO',7,66,35,4,9), text(7,'PASILLO 04',7,72,35,6,14), text(8,'Aisle 04',7,78,35,4,8), text(9,'ESTANTERÍA',55,66,35,4,9), text(10,'ESTANTERÍA 03 · NIVEL 02',55,72,37,6,11), text(11,'Shelf 03 / Level 02',55,78,35,4,8), text(12,'REFERENCIA INTERNA',7,84,35,4,9), text(13,'REF. INT. ALM-9428-B',7,90,35,5,10), text(14,'ZONA / ÁREA',55,84,35,4,9), text(15,'ZONA A — ALTA ROTACIÓN',55,90,37,5,10), barcode(16,'A-04-03-02-ALM9428B',20,97,60,2,'code128')
  ]},
  {label:'Plantilla: Expedición',legacy:'Biblioteca: Expedición',page:{widthMm:150,heightMm:100},elements:[
    rect(100,2,2,96,96), rect(101,4,4,48,15), text(1,'PLANTILLA: EXPEDICIÓN',7,7,43,6,14), text(2,'Número de envío: EXP-2024-948201-ES',7,14,43,4,8), text(3,'BCN-08',56,7,24,9,24), rect(102,82,12,17,8), text(4,'ENTREGA 24H',83,14,16,4,7), text(5,'PRIORITARIA',83,18,16,4,7),
    rect(103,4,24,44,28), rect(104,52,24,44,28), text(6,'REMITENTE',7,27,38,4,9), text(7,'LOGÍSTICA GLOBAL S.L.',7,34,38,5,11), text(8,'Polígono Industrial La Estación, Nave 14',7,41,38,4,8), text(9,'Madrid · Tel. +34 912 345 678',7,46,38,4,8), text(10,'DESTINATARIO / DIRECCIÓN',55,27,38,4,9), text(11,'ALBERTO SÁNCHEZ TORRES',55,34,38,5,11), text(12,'TECNOLOGÍAS AVANZADAS S.A.',55,41,38,4,8), text(13,'Barcelona · España',55,46,38,4,8),
    rect(105,4,58,92,16), text(14,'N.º BULTOS',7,61,15,4,8), text(15,'1 / 1',7,67,15,6,14), text(16,'PESO',25,61,15,4,8), text(17,'4,25 kg',25,67,15,6,13), text(18,'FECHA ENVÍO',43,61,15,4,8), text(19,'24/10/2024',43,67,15,6,10), text(20,'REF. CLIENTE',61,61,15,4,8), text(21,'REF-98421-B',61,67,15,6,10), text(22,'TRANSPORTISTA',78,61,15,4,8), text(23,'TRANS-LOGISTICS',78,67,15,6,9), rect(106,4,90,92,4), barcode(24,'EXP-2024-948201-ES',10,82,62,11,'code128'), qr(25,'EXP-2024-948201-ES',78,81,13,13), text(26,'BCN-08-A',78,94,14,4,10)
  ]},
  {label:'Plantilla: Lote',legacy:'Biblioteca: Lote',page:{widthMm:150,heightMm:100},elements:[
    rect(100,2,2,96,96), text(1,'PLANTILLA: LOTE',6,6,28,6,14), text(2,'Etiqueta de Lote · Control de Calidad',35,7,55,5,11), line(101,2,15,96), rect(102,5,20,90,20), text(3,'Nº LOTE: LT-2024-09842',8,23,58,9,19), text(4,'LOTE / BATCH ID: LT-2024-09842',8,34,40,5,10), rect(103,57,34,10,7), text(5,'VÁLIDO / APROBADO',59,38,30,5,9), text(6,'PRODUCTO: COMPONENTE INDUSTRIAL AL-402',6,45,88,5,12), text(7,'DESCRIPCIÓN: Materia prima procesada · Grado A',6,51,88,4,9), line(104,6,57,88),
    rect(105,6,61,88,20), text(8,'FECHA DE FABRICACIÓN:',8,63,27,4,8), text(9,'12 / 10 / 2024',8,69,27,5,13), text(10,'FECHA DE CADUCIDAD:',38,63,27,4,8), text(11,'12 / 10 / 2026',38,69,27,5,13), text(12,'PESO / CANTIDAD:',70,63,22,4,8), text(13,'1.500 UDS (350 kg)',70,69,22,5,11), rect(106,6,77,88,14), text(14,'OPERARIO: OP-042',8,79,27,5,11), text(15,'LÍNEA DE PRODUCCIÓN: L-03',38,79,27,5,10), text(16,'ALMACÉN DE ORIGEN: ALM-01',70,79,22,5,9), barcode(17,'LT-2024-09842',8,91,72,6,'code128'), qr(18,'LT-2024-09842',84,88,10,10)
  ]},
  {label:'Plantilla: Logística SSCC',legacy:'',page:{widthMm:150,heightMm:180},elements:emphasizeLogistics([
    rect(100,3,2,94,96), rect(101,4,3,92,7), text(1,'ETIQUETA DE LOGÍSTICA GS1 - SSCC',6,5,78,4,21), text(2,'◉ GS1',85,5,10,4,14),
    rect(102,4,10,45,11), rect(103,49,10,47,11), text(3,'DE / FROM:',6,10.5,20,2.5,11), text(4,'LOGÍSTICA CENTRAL S.A.',6,13,39,2.5,13), text(5,'Polígono Industrial Can Roqueta',6,16,39,2.5,11), text(6,'Barcelona, España',6,18.5,39,2.5,11), text(7,'PARA / TO:',51,10.5,20,2.5,11), text(8,'DISTRIBUIDORA NORTE S.L.',51,13,41,2.5,13), text(9,'Calle Logística 45',51,16,41,2.5,11), text(10,'28050 Madrid, España',51,18.5,41,2.5,11),
    rect(104,4,21,92,6), text(11,'PUNTO DE ENTREGA / SHIP TO:',6,22,43,2.5,11), text(12,'Almacén Central M-30 - Muelle 12',6,24.5,84,2.5,13),
    rect(105,4,27,92,5), text(13,'DATOS DE PALÉ / PALLET DATA',6,28,84,2.5,11),
    rect(106,4,32,45,6), rect(107,49,32,47,6), rect(108,4,38,45,6), rect(109,49,38,47,6), text(14,'Nº PALÉ: PAL-2024-08942',6,33.5,41,2.5,11), text(15,'TIPO: EURO PALET (800x1200)',51,33.5,43,2.5,11), text(16,'PESO BRUTO: 420 kg',6,39.5,41,2.5,11), text(17,'ALTURA: 1.65 m',51,39.5,43,2.5,11),
    rect(110,4,44,92,5), text(18,'CONTENIDO / CONTENT',6,45,84,2.5,11), rect(111,4,49,92,5), text(19,'PRODUCTO: CAJAS DE ALIMENTOS - PRODUCTO TERMINADO',6,50,86,2.5,11), rect(112,4,54,92,5), text(20,'CANTIDAD: 48 CAJAS (576 UNID.)',6,55,86,2.5,11), rect(113,4,59,92,5), text(21,'LOTE / BATCH (10): L240915-03',6,60,86,2.5,11),
    rect(114,4,64,45,6), rect(115,49,64,47,6), text(22,'FECHA FAB.: 15/09/2024',6,65,41,2.5,11), text(23,'FECHA CAD.: 15/09/2025',51,65,43,2.5,11),
    rect(116,4,70,92,8), text(24,'SSCC (CÓDIGO DE SERIE DE CONTENEDOR DE EMBARQUE):',6,71,86,2.5,9), text(25,'SSCC: (00) 3 8412345 678901234 5',6,74,86,3,20),
    rect(117,4,78,92,11), text(26,'PRODUCT & BATCH',37,79,26,2.5,10), barcode(27,'00384123456789012345',12,81,76,6,'code39'),
    rect(118,4,89,92,9), text(29,'SSCC',42,90,16,2.5,10), barcode(30,'00384123456789012345',15,92,70,5,'code128')
  ])}
];

export const getTemplate = (label:string) => templates.find(template=>template.label===label);

export function applyTemplate(template:Template){
  localStorage.setItem('copiray-label-draft',JSON.stringify({schemaVersion:1,elements:template.elements}));
  localStorage.setItem('copiray-label-size',JSON.stringify(template.page));
  window.location.reload();
}

function enhanceArchivoMenu(){
  const wrap=[...document.querySelectorAll<HTMLElement>('.top-menu-wrap')].find(item=>item.querySelector('.top-menu-button')?.textContent?.trim()==='Archivo');
  const dropdown=wrap?.querySelector<HTMLElement>('.top-dropdown');
  if(!dropdown||dropdown.dataset.templatesReady==='true')return;
  const sourceButtons=[...dropdown.querySelectorAll<HTMLButtonElement>('button')];
  const first=sourceButtons.find(button=>button.textContent?.trim().startsWith('Biblioteca:'));
  if(!first)return;
  dropdown.dataset.templatesReady='true';
  sourceButtons.filter(button=>button.textContent?.trim().startsWith('Biblioteca:')).forEach(button=>{button.style.display='none';});
  const trigger=document.createElement('button');trigger.className='templates-trigger';trigger.textContent='Plantillas ›';
  const submenu=document.createElement('div');submenu.className='templates-submenu';
  templates.forEach(template=>{const button=document.createElement('button');button.textContent=template.label;button.addEventListener('click',event=>{event.stopPropagation();applyTemplate(template);});submenu.appendChild(button);});
  trigger.addEventListener('click',event=>{event.stopPropagation();submenu.classList.toggle('open');});
  first.before(trigger);dropdown.appendChild(submenu);
}

export function mountTemplatesMenu(){const observer=new MutationObserver(enhanceArchivoMenu);observer.observe(document.body,{childList:true,subtree:true});enhanceArchivoMenu();}

import bwipjs from '@bwip-js/browser';

export type BarcodeKind='code128'|'code39'|'ean13'|'ean8'|'upca'|'upce'|'itf14'|'gs1-128'|'gs1datamatrix'|'qrcode'|'datamatrix'|'pdf417';

export const BARCODE_KINDS:{value:BarcodeKind;label:string}[]=[
 {value:'code128',label:'Code 128'}, {value:'code39',label:'Code 39'},
 {value:'ean13',label:'EAN-13'}, {value:'ean8',label:'EAN-8'},
 {value:'upca',label:'UPC-A'}, {value:'upce',label:'UPC-E'},
 {value:'itf14',label:'ITF-14'}, {value:'gs1-128',label:'GS1-128'},
 {value:'gs1datamatrix',label:'GS1 DataMatrix'}, {value:'qrcode',label:'QR Code'},
 {value:'datamatrix',label:'Data Matrix'}, {value:'pdf417',label:'PDF417'}
];

const mod10=(digits:string)=>{let sum=0;for(let i=digits.length-1,weight=3;i>=0;i--,weight=4-weight)sum+=Number(digits[i])*weight;return String((10-(sum%10))%10)};
const numeric=(value:string)=>/^\d+$/.test(value);
const withCheck=(value:string,total:number)=>{if(!numeric(value))throw new Error('El código debe contener solo dígitos');if(value.length===total)return value.slice(0,-1)+mod10(value.slice(0,-1))===value?value: (()=>{throw new Error('Dígito de control incorrecto')})();if(value.length===total-1)return value+mod10(value);throw new Error(`Longitud inválida: se esperan ${total-1} o ${total} dígitos`)};

export const normalizeBarcode=(kind:BarcodeKind,raw:string)=>{
 const value=raw.trim();
 if(!value)throw new Error('El código no puede estar vacío');
 if(kind==='ean13')return withCheck(value,13);
 if(kind==='ean8')return withCheck(value,8);
 if(kind==='upca')return withCheck(value,12);
 if(kind==='itf14')return withCheck(value,14);
 if(kind==='code39'&&!/^[0-9A-Z .$/+%-]+$/.test(value))throw new Error('Code 39 contiene caracteres no permitidos');
 if(['gs1-128','gs1datamatrix'].includes(kind)&&!value.includes('('))throw new Error('GS1 requiere AIs con formato (01)...(10)...');
 return value;
};

export const defaultBarcodeValue=(kind:BarcodeKind)=>({
 code128:'000000000000',code39:'COPIRAY',ean13:'084123456789',ean8:'1234567',upca:'01234567890',upce:'123456',itf14:'0841234567890',
 'gs1-128':'(01)08412345678905(10)LOT001','gs1datamatrix':'(01)08412345678905(10)LOT001',qrcode:'COPIRAY-LABEL',datamatrix:'COPIRAY-LABEL',pdf417:'COPIRAY-LABEL'
}[kind]);

export const valueForBarcodeKind=(kind:BarcodeKind,raw:string)=>{
 try{
  const normalized=normalizeBarcode(kind,raw);
  if(kind==='gs1-128'||kind==='gs1datamatrix')gs1ElementString(normalized);
  return normalized;
 }catch{return defaultBarcodeValue(kind)}
};

const gs1ElementString=(raw:string)=>{
 const compact=raw.replace(/\s+/g,'');
 const matches=[...compact.matchAll(/\((\d{2,4})\)([^()]+)/g)];
 const reconstructed=matches.map(([,ai,data])=>`(${ai})${data}`).join('');
 if(!matches.length||reconstructed!==compact)throw new Error('Formato GS1 inválido: usa (AI)valor');
 const variable=new Set(['10','21','22','30','37','240','241','242','243','250','251','253','254','400','401','402','403','420','421','422','423','424','425','426','7002','7004','8002','8003','8004','8007','8010','8011','8012','8013','8017','8018','8020','8110','8112']);
 const fixedLength:Record<string,number>={"00":18,"01":14,"02":14,"11":6,"12":6,"13":6,"15":6,"16":6,"17":6,"20":2};
 let result='';matches.forEach(([,ai,data],index)=>{if(/[\u0000-\u001f()]/.test(data))throw new Error(`AI (${ai}) contiene caracteres no permitidos`);if(fixedLength[ai]&&data.length!==fixedLength[ai])throw new Error(`El AI (${ai}) necesita ${fixedLength[ai]} caracteres`);if(['00','01','02'].includes(ai)&&!numeric(data))throw new Error(`El AI (${ai}) debe ser numérico`);if(['00','01','02'].includes(ai)&&mod10(data.slice(0,-1))!==data.slice(-1))throw new Error(`Dígito de control incorrecto en AI (${ai})`);if(['11','12','13','15','16','17'].includes(ai)&&!/^[0-9]{6}$/.test(data))throw new Error(`Fecha inválida en AI (${ai})`);result+=ai+data;if(variable.has(ai)&&index<matches.length-1)result+='\u001d'});return result;
};

export const renderBarcodeSvg=(kind:BarcodeKind,raw:string)=>{
 const normalized=normalizeBarcode(kind,raw);
 const text=['gs1-128','gs1datamatrix'].includes(kind)?gs1ElementString(normalized):normalized;
 return bwipjs.toSVG({bcid:kind,text,scale:2,includetext:false,textxalign:'center',parsefnc:true,backgroundcolor:'FFFFFF'});
};

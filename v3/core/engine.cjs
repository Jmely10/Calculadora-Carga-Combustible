// Selección verificada de valores puntuales del anexo informativo NCh1916.Of1999.
// Los valores no sustituyen ensayos NCh1914/2 ni fichas de productos específicos.
const RAW=[
['Maderas y derivados','Madera de pino seco',16.8],['Maderas y derivados','Madera de roble',16.8],['Maderas y derivados','Madera de álamo',16.8],['Maderas y derivados','Madera de coníferas',16.8],['Maderas y derivados','Madera contraplacada',16.8],['Maderas y derivados','Placa de aglomerado de madera',16.8],['Maderas y derivados','Madera dura exótica',16.8],['Maderas y derivados','Corcho',16.8],['Maderas y derivados','Corcho en placas o granulado',16.8],['Maderas y derivados','Bambú, caña',16.8],['Maderas y derivados','Lana de madera',16.8],['Maderas y derivados','Corteza de roble',16.8],
['Papel y archivos','Papel',16.8],['Papel y archivos','Cartón',16.8],['Papel y archivos','Cartones bituminosos',25.1],['Papel y archivos','Libros y carpetas',16.8],['Papel y archivos','Celulosa',17.6],
['Textiles, fibras y cuero','Algodón',16.8],['Textiles, fibras y cuero','Tejido de algodón',16.7],['Textiles, fibras y cuero','Lana natural',22.8],['Textiles, fibras y cuero','Lana comprimida',20.9],['Textiles, fibras y cuero','Lino',16.8],['Textiles, fibras y cuero','Seda',20.9],['Textiles, fibras y cuero','Seda de acetato',16.8],['Textiles, fibras y cuero','Cuero',18.6],['Textiles, fibras y cuero','Fibras naturales en madejas, ovillos o fardos',16.8],['Textiles, fibras y cuero','Sisal',16.8],['Textiles, fibras y cuero','Fibras de rafia y heno',16.8],
['Plásticos, caucho y resinas','Polietileno (PE)',46.5],['Plásticos, caucho y resinas','Polipropileno (PP)',46.0],['Plásticos, caucho y resinas','Poliestireno (PS)',40.2],['Plásticos, caucho y resinas','Poliestireno expandido / espuma',41.9],['Plásticos, caucho y resinas','Poliuretano (PUR)',25.1],['Plásticos, caucho y resinas','Cloruro de polivinilo (PVC)',18.8],['Plásticos, caucho y resinas','Policarbonato',29.3],['Plásticos, caucho y resinas','Poliamida (PA)',29.3],['Plásticos, caucho y resinas','Poliéster',25.1],['Plásticos, caucho y resinas','Acetato de polivinilo',20.9],['Plásticos, caucho y resinas','Metacrilato de metilo',25.5],['Plásticos, caucho y resinas','Caucho',41.9],['Plásticos, caucho y resinas','Caucho en planchas',41.9],['Plásticos, caucho y resinas','Caucho (neumáticos)',25.1],['Plásticos, caucho y resinas','Goma dura (ebonita)',33.6],['Plásticos, caucho y resinas','Resina sintética',41.9],['Plásticos, caucho y resinas','Resina de fenol',25.1],['Plásticos, caucho y resinas','Resina de urea',12.6],['Plásticos, caucho y resinas','Poliisopreno (goma natural)',45.2],['Plásticos, caucho y resinas','Linóleo',20.9],
['Líquidos, aceites y solventes','Aceite diésel',46.0],['Líquidos, aceites y solventes','Petróleo',41.9],['Líquidos, aceites y solventes','Aceite pesado de petróleo',42.7],['Líquidos, aceites y solventes','Aceite de oliva',41.9],['Líquidos, aceites y solventes','Aceite de soja',41.9],['Líquidos, aceites y solventes','Aceite de parafina',41.9],['Líquidos, aceites y solventes','Aceite de lino',37.5],['Líquidos, aceites y solventes','Parafina',46.0],['Líquidos, aceites y solventes','Cera de parafina',41.9],['Líquidos, aceites y solventes','Ceras',39.6],['Líquidos, aceites y solventes','Acetona',30.6],['Líquidos, aceites y solventes','Alcohol etílico',29.7],['Líquidos, aceites y solventes','Alcohol metílico',20.9],['Líquidos, aceites y solventes','Alcohol isopropílico',30.2],['Líquidos, aceites y solventes','Bencina',41.9],['Líquidos, aceites y solventes','Benceno',41.9],['Líquidos, aceites y solventes','Tolueno',42.3],['Líquidos, aceites y solventes','Xilol',41.9],['Líquidos, aceites y solventes','Etilenglicol',16.8],['Líquidos, aceites y solventes','Glicerina',18.0],['Líquidos, aceites y solventes','Asfalto',40.4],
['Gases combustibles (masa en kg)','Butano (gas)',49.4],['Gases combustibles (masa en kg)','Propano',50.2],['Gases combustibles (masa en kg)','Metano (gas)',55.7],['Gases combustibles (masa en kg)','Acetileno (gas)',49.8],['Gases combustibles (masa en kg)','Hidrógeno',142.3],['Gases combustibles (masa en kg)','Etileno',50.2],
['Alimentos y vegetales','Azúcar',16.8],['Alimentos y vegetales','Harina',16.8],['Alimentos y vegetales','Almidón',16.8],['Alimentos y vegetales','Maicena',16.8],['Alimentos y vegetales','Café',16.8],['Alimentos y vegetales','Cacao en polvo',16.8],['Alimentos y vegetales','Cereales',16.8],['Alimentos y vegetales','Mantequilla',37.8],['Alimentos y vegetales','Leche en polvo',16.8],['Alimentos y vegetales','Chocolate',25.1],['Alimentos y vegetales','Paja natural',14.0],['Alimentos y vegetales','Paja de madera',16.8],['Alimentos y vegetales','Heno comprimido',16.8],['Alimentos y vegetales','Heno libre',16.8],['Alimentos y vegetales','Tabaco',16.8],['Alimentos y vegetales','Basuras orgánicas secas',8.4],
['Carbones y otros','Carbón de madera',29.3],['Carbones y otros','Carbón mineral',25.1],['Carbones y otros','Carbón de hulla',33.5],['Carbones y otros','Carbón coke de hulla',29.3],['Carbones y otros','Carbón lignita',20.9],['Carbones y otros','Turba',25.1],['Carbones y otros','Turba seca y prensada',16.7],['Carbones y otros','Azufre',8.4],['Carbones y otros','Magnesio',25.1]
];
const MATERIALS=RAW.map((r,i)=>({id:'m'+i,group:r[0],name:r[1],h:r[2]}));
const BYID=new Map(MATERIALS.map(m=>[m.id,m]));
const SORTED=[...MATERIALS].sort((a,b)=>a.group.localeCompare(b.group,'es')||a.name.localeCompare(b.name,'es'));
const MEAN_MAX=[500,1000,2000,4000,8000,16000];const POINT_MAX=[3500,6000,10000,16000,24000,32000];
const FIRE_ELEMENTS=[
'Muros cortafuego','Muros zona vertical de seguridad y caja de escalera','Muros caja ascensores','Muros divisorios entre unidades (hasta cubierta)','Elementos soportantes verticales','Muros no soportantes y tabiques','Escaleras','Elementos soportantes horizontales','Techumbre incluido cielo falso'];
const FIRE_TYPES={a:[180,120,120,120,120,30,60,120,60],b:[150,120,90,90,90,15,30,90,60],c:[120,90,60,60,60,0,15,60,30],d:[120,60,60,60,30,0,0,30,15]};
// Arreglos de menor a mayor superficie/ocupación/densidad; fuente: OGUC art. 4.3.4, tablas 1–3.
const DATA_T1={
 habitacional:[[Infinity,'ddccbaa']],
 hoteles:[[500,'dc bbaaa'.replace(/ /g,'')],[1500,'ccbbaaa'],[5000,'cbbbaaa'],[Infinity,'cbaaaaa']],
 oficinas:[[500,'dccbbba'],[1500,'cccbbba'],[Infinity,'ccbbbaa']],
 museos:[[500,'dccbbba'],[1500,'cccbbba'],[Infinity,'ccbbbaa']],
 salud_hospital:[[1000,'ccbb aaa'.replace(/ /g,'')],[Infinity,'cbbaaaa']],
 salud_poli:[[400,'dccbbba'],[Infinity,'ccbbbba']],
 restaurantes:[[250,'dccbbaa'],[500,'cbbaaaa'],[Infinity,'baaaaaa']],
 comercio:[[200,'dcbbbaa'],[500,'ccbbaaa'],[Infinity,'cbbaaaa']],
 bibliotecas:[[250,'dcbbaaa'],[500,'cbbbaaa'],[1500,'bbbaaaa'],[Infinity,'bbaaaaa']],
 automotor:[[Infinity,'dccbbba']],
 estacionamiento:[[Infinity,'dcccbba']]
};
const DATA_T2={
 teatros:[[250,'ddccba'],[500,'ccbbaa'],[1000,'bbaaaa'],[Infinity,'baaaaa']],
 reuniones:[[250,'dccbba'],[500,'ccbbaa'],[1000,'bbaaaa'],[Infinity,'baaaaa']],
 docentes:[[250,'dccbba'],[500,'ccbbaa'],[Infinity,'bbaaaa']]
};
// [tope densidad media, tope densidad puntual, tipos para pisos 1..5 o más].
const DATA_T3={
 combustibles:[[2000,10000,'dcbaa'],[4000,16000,'cbaaa'],[8000,24000,'baaaa'],[Infinity,Infinity,'aaaaa']],
 industria:[[500,3500,'dddcc'],[1000,6000,'ddccb'],[2000,10000,'dccba'],[4000,16000,'ccbaa'],[8000,24000,'cbaaa'],[16000,32000,'baaaa'],[Infinity,Infinity,'aaaaa']],
 supermercados:[[1000,6000,'ddccb'],[2000,10000,'dccbb'],[4000,16000,'ccbba'],[8000,24000,'cbbaa'],[16000,32000,'bbaaa'],[Infinity,Infinity,'baaaa']],
 bodegas:[[500,3500,'ddddc'],[1000,6000,'dddcc'],[2000,10000,'ddccb'],[4000,16000,'dccbb'],[8000,24000,'ccbba'],[16000,32000,'cbbaa'],[Infinity,Infinity,'bbaaa']]
};
const DEST_NAMES={habitacional:'Habitacional',hoteles:'Hoteles o similares',oficinas:'Oficinas',museos:'Museos',salud_hospital:'Salud: clínicas, hospitales y laboratorios',salud_poli:'Salud: policlínicos',restaurantes:'Restaurantes y fuentes de soda',comercio:'Locales comerciales',bibliotecas:'Bibliotecas',automotor:'Centro de reparación automotor',estacionamiento:'Edificios de estacionamiento',teatros:'Teatros y espectáculos',reuniones:'Reuniones',docentes:'Docentes',combustibles:'Combustibles, lubricantes y aceites',industria:'Establecimientos industriales',supermercados:'Supermercados y centros comerciales',bodegas:'Establecimientos de bodegaje'};
const ruleTable=d=>Object.hasOwn(DATA_T1,d)?1:Object.hasOwn(DATA_T2,d)?2:Object.hasOwn(DATA_T3,d)?3:0;
const rank=t=>({a:0,b:1,c:2,d:3})[t]??99;
const fireLabel=v=>v?'F-'+v:'—';
const blankFireElement=()=>({applicable:'unknown',material:'',rating:'',evidence:''});
const blankBuilding=()=>({destination:'',floors:'',builtArea:'',occupants:'',system:'',typeMode:'auto',manualType:'',justification:'',elements:FIRE_ELEMENTS.map(blankFireElement)});

const $=(id)=>document.getElementById(id);const locale='es-CL';
const format=(v,d=2)=>Number.isFinite(v)?new Intl.NumberFormat(locale,{minimumFractionDigits:0,maximumFractionDigits:d}).format(v):'—';
const num=(raw)=>{if(raw===null||raw===undefined||String(raw).trim()==='')return null;const n=Number(String(raw).replace(/\s/g,'').replace(',','.'));return Number.isFinite(n)?n:null};
const good=(v)=>v!==null&&v>=0;
const esc=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateLocal=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
let nextId=1;const blankRow=(m='m0')=>({id:nextId++,material:m,customName:'',kg:'',h:String(BYID.get(m)?.h??''),peakKg:''});
const blankState=()=>({meta:{company:'',sector:'',location:'',responsible:'',date:dateLocal(),area:'',criticalZone:''},pointEnabled:false,smallCompartment:false,rows:[blankRow()],building:blankBuilding()});
let state;
function validateState(v){if(!v||typeof v!=='object'||!Array.isArray(v.rows)||!v.meta||typeof v.meta!=='object')return null;const s=blankState();for(const k of Object.keys(s.meta))s.meta[k]=typeof v.meta[k]==='string'?v.meta[k].slice(0,500):s.meta[k];s.pointEnabled=Boolean(v.pointEnabled);s.smallCompartment=Boolean(v.smallCompartment);s.rows=v.rows.slice(0,500).map(r=>({id:nextId++,material:BYID.has(r.material)?r.material:'custom',customName:String(r.customName??'').slice(0,250),kg:String(r.kg??'').slice(0,30),h:String(r.h??'').slice(0,30),peakKg:String(r.peakKg??'').slice(0,30)}));if(!s.rows.length)s.rows=[blankRow()];if(v.building&&typeof v.building==='object'){
for(const key of ['destination','floors','builtArea','occupants','system','typeMode','manualType','justification']){
 const val=v.building[key];if(typeof val==='string')s.building[key]=val.slice(0,400);
}
if(!Object.hasOwn(DEST_NAMES,s.building.destination))s.building.destination='';if(!['auto','manual'].includes(s.building.typeMode))s.building.typeMode='auto';if(!Object.hasOwn(FIRE_TYPES,s.building.manualType))s.building.manualType='';
if(Array.isArray(v.building.elements))s.building.elements=FIRE_ELEMENTS.map((name,i)=>{const src=v.building.elements[i]||{};return{applicable:['yes','no','unknown'].includes(src.applicable)?src.applicable:'unknown',material:String(src.material??'').slice(0,250),rating:['','15','30','60','90','120','150','180','240'].includes(String(src.rating??''))?String(src.rating??''):'',evidence:String(src.evidence??'').slice(0,350)}});
}return s}
function structuralAssessment(c){const b=state.building;const destination=b.destination;const table=ruleTable(destination);
const floors=num(b.floors),validFloors=Number.isInteger(floors)&&floors>=1;const builtArea=num(b.builtArea),occupants=num(b.occupants);let computed=null,provisional=null,band='',reasons=[];
if(!destination)reasons.push('Seleccionar destino del edificio (art. 4.3.4).');
if(!validFloors)reasons.push('Ingresar número de pisos entero mayor o igual a 1.');
if(table===1&&!((builtArea??-1)>0))reasons.push('Ingresar superficie total edificada mayor a 0 m² para tabla 1.');
if(table===2&&!(Number.isInteger(occupants)&&occupants>=0))reasons.push('Ingresar máximo de ocupantes como número entero no negativo para tabla 2.');
if(table===3&&!c.finalOK)reasons.push('Completar el estudio de carga combustible incluyendo la densidad puntual máxima para tabla 3.');
if(table&&validFloors){
 const limits=table===1?DATA_T1[destination]:table===2?DATA_T2[destination]:DATA_T3[destination];
 const idx=Math.min(floors-1,table===3?4:table===2?5:6);
 if(table===1&&builtArea>0){const tier=limits.find(([upper])=>builtArea<=upper+1e-9);computed=tier?.[1][idx]||null;band=`Superficie edificada ${builtArea} m²; piso ${floors}`;}
 if(table===2&&Number.isInteger(occupants)&&occupants>=0){const tier=limits.find(([upper])=>occupants<=upper+1e-9);computed=tier?.[1][idx]||null;band=`Ocupación máxima ${occupants} personas; piso ${floors}`;}
 if(table===3){
  if(c.baseReady){const mean=c.classificationMean;const peak=c.peakDensity;
   const avgIdx=limits.findIndex(([avg])=>mean<=avg+1e-9);
   const ptIdx=peak!==null?limits.findIndex(([,pt])=>peak<=pt+1e-9):-1;
   const fromMean=limits[Math.max(0,avgIdx)]?.[2][idx]||null;
   if(c.finalOK&&ptIdx>=0){const tier=Math.max(avgIdx,ptIdx);computed=limits[tier]?.[2][idx]||null;band=`Fila ${tier+1}, según densidad más desfavorable de ambas columnas; piso ${floors}`;}
   else {provisional=fromMean;band=`Clasificación provisional por densidad media; falta densidad puntual`}
  }
 }
}
const manual=b.typeMode==='manual'&&FIRE_TYPES[b.manualType]?b.manualType:null;
const understated=Boolean(manual&&computed&&rank(manual)>rank(computed));
// Un tipo manual menos exigente jamás disminuye las resistencias calculadas por la tabla.
const effective=computed&&manual?(rank(manual)<=rank(computed)?manual:computed):computed||manual||null;
const origin=manual?'Declaración manual':computed?'Determinación automática':provisional?'Provisional por densidad media':'No determinada';
if(understated)reasons.push(`El tipo ${manual} declarado es menos exigente que el tipo ${computed} calculado; se conservan los mínimos del tipo ${computed}.`);
if(manual&&!b.justification.trim())reasons.push('La elección manual requiere justificar su fundamento y verificar su aplicabilidad.');
if(manual&&!computed)reasons.push('Tipo declarado por el usuario; no constituye clasificación automática OGUC.');
let conform=0,insuff=0,pending=0,na=0,noReq=0;
const elements=FIRE_ELEMENTS.map((name,i)=>{
 const el=b.elements[i],req=effective?FIRE_TYPES[effective][i]:null;
 let status='Sin tipo definido',style='neutral-text',code='pending';
 if(el.applicable==='no'){status='No aplica (declarado)';style='neutral-text';code='na';na++}
 else if(el.applicable==='unknown'){status='Definir aplicabilidad';style='warn-text';pending++}
 else if(req===null){status='Pendiente de tipo';style='warn-text';pending++}
 else if(req===0){status='Sin F en esta tabla';style='neutral-text';code='noReq';noReq++}
 else if(!el.material.trim()){status='Falta solución material';style='warn-text';pending++}
 else if(!el.rating){status='F sin acreditar';style='warn-text';pending++}
 else if(Number(el.rating)<req){status='Inferior a exigencia';style='bad-text';code='insuff';insuff++}
 else if(!el.evidence.trim()){status='F suficiente; sin respaldo';style='warn-text';pending++}
 else {status='Conforme según datos declarados';style='ok-text';code='conform';conform++}
 return {name,index:i+1,...el,required:req,status,style,code};
});
const completed=Boolean(effective&&pending===0&&insuff===0&&elements.every(x=>x.applicable!=='unknown'));
return {destination,table,floors,validFloors,builtArea,occupants,computed,provisional,manual,effective,understated,origin,band,reasons,elements,conform,insuff,pending,na,noReq,completed};
}
function classification(v,thresholds){if(!Number.isFinite(v)||v<0)return null;for(let i=0;i<thresholds.length;i++)if(v<=thresholds[i]+1e-9)return i+1;return 7}
function calculate(){const area=num(state.meta.area), validArea=area!==null&&area>0;const rows=state.rows.map(r=>{const m=BYID.get(r.material),kg=num(r.kg),h=num(r.h),p=num(r.peakKg),name=r.material==='custom'?r.customName.trim():m?.name||'Material desconocido';const valid=good(kg)&&good(h)&&Boolean(name);return{...r,name,kgNum:kg,hNum:h,peakNum:p,valid,energy:valid?kg*h:null,peakEnergy:valid&&good(p)?p*h:null,modified:Boolean(m&&good(h)&&Math.abs(h-m.h)>0.000001),source:m?'Anexo informativo NCh1916 (valor ajustado si corresponde)':'Valor aportado por el usuario'}});const completeRows=rows.length>0&&rows.every(r=>r.valid);const totalKg=rows.reduce((s,r)=>s+(r.valid?r.kgNum:0),0),totalEnergy=rows.reduce((s,r)=>s+(r.valid?r.energy:0),0);const hasPositive=rows.some(r=>r.valid&&r.kgNum>0);const small=validArea&&area<4;const smallSpecial=small&&state.smallCompartment;const normalArea=validArea&&!small;
const geometricMean=completeRows&&validArea?totalEnergy/area:null;const classificationMean=completeRows&&validArea?totalEnergy/(smallSpecial?4:area):null;const avgClass=classification(classificationMean,MEAN_MAX);
const completePeak=state.pointEnabled&&rows.every(r=>good(r.peakNum)&&r.valid&&r.peakNum<=r.kgNum+1e-7)&&Boolean(state.meta.criticalZone.trim())&&(!hasPositive||rows.some(r=>r.peakEnergy>0));
const pointEnergy=completePeak?rows.reduce((s,r)=>s+r.peakEnergy,0):null;
const peakDensity=smallSpecial&&completeRows?totalEnergy/4:completePeak&&normalArea?pointEnergy/4:null;
const pointClass=classification(peakDensity,POINT_MAX);
const finalOK=completeRows&&validArea&&(smallSpecial||(normalArea&&completePeak));
const finalClass=finalOK?Math.max(avgClass||0,pointClass||0):null;
let issues=[];if(!validArea)issues.push('Ingresa una superficie mayor que cero.');if(!completeRows)issues.push('Completa el material, la masa y el calor de combustión de todas las filas.');if(small&&!smallSpecial)issues.push('El sector tiene menos de 4 m²: la regla especial requiere compartimentación y resistencia al fuego >30 min; de lo contrario, se requiere una evaluación específica.');if(state.smallCompartment&&!small)issues.push('La opción de compartimento pequeño solo corresponde a sectores de superficie menor de 4 m².');if(normalArea&&!state.pointEnabled)issues.push('Falta evaluar la densidad puntual máxima para completar la clasificación NCh1993.');if(normalArea&&state.pointEnabled&&!completePeak)issues.push('Para la densidad puntual completa, registra la ubicación y los kg de todos los materiales en una misma ventana crítica de 2 × 2 m (0 si no están presentes).');
if(state.pointEnabled&&rows.some(r=>good(r.peakNum)&&good(r.kgNum)&&r.peakNum>r.kgNum+1e-7))issues.push('Los kg de la zona crítica no pueden superar la masa total del mismo material.');if(rows.some(r=>r.modified))issues.push('Hay valores MJ/kg modificados respecto del catálogo; documenta su fuente o ensayo.');
const baseReady=completeRows&&validArea;
return{area,validArea,rows,completeRows,totalKg,totalEnergy,hasPositive,small,smallSpecial,normalArea,geometricMean,classificationMean,avgClass,completePeak,pointEnergy,peakDensity,pointClass,finalClass,finalOK,baseReady,issues,wood:completeRows?totalEnergy/16.8:null,woodDensity:completeRows&&validArea?totalEnergy/(16.8*area):null};}
function structureReportSections(c){
const s=structuralAssessment(c),b=state.building;const e=esc,p=v=>format(v);const type=s.effective?s.effective.toUpperCase():'Pendiente';
const label=s.computed?'Determinado por tabla OGUC':s.manual?'Declaración manual; requiere justificación':s.provisional?'Provisional (sin densidad puntual)':'Pendiente de antecedentes';
const needed=s.elements.map(el=>`<tr><td>(${el.index}) ${e(el.name)}</td><td>${s.effective?fireLabel(el.required):'—'}</td><td>${el.applicable==='yes'?'Sí':el.applicable==='no'?'No (declarado)':'Sin definir'}</td><td>${e(el.material||'No informado')}</td><td>${el.rating?'F-'+e(el.rating):'—'}</td><td>${e(el.evidence||'No aportado')}</td><td>${e(el.status)}</td></tr>`).join('');
const matrix=['a','b','c','d'].map(t=>`<tr><th>Tipo ${t.toUpperCase()}</th>${FIRE_TYPES[t].map(v=>`<td>${fireLabel(v)}</td>`).join('')}</tr>`).join('');
const reason=s.reasons.length?`<div class="r-note"><strong>Aspectos que impiden concluir la clasificación o conformidad:</strong><ul style="padding-left:19px;margin:5px 0">${s.reasons.map(x=>`<li>${e(x)}</li>`).join('')}</ul></div>`:'';
return `<h2>4. Tipología y resistencia al fuego · artículos 4.3.3 y 4.3.4 OGUC</h2>
<p>El art. 4.3.3 establece cuatro tipos constructivos, a, b, c y d, con resistencias mínimas F para nueve grupos de elementos; si un elemento desempeña varias funciones, corresponde aplicar la mayor exigencia. El art. 4.3.4 determina el tipo considerando destino, número de pisos y superficie edificada, ocupación o densidades de carga combustible, según la tabla aplicable.</p>
<div class="r-class-two"><div><span>Clase de carga combustible · NCh1993</span><strong>${c.finalClass?'Dc'+c.finalClass:c.avgClass?'Dc'+c.avgClass+' (parcial)':'Pendiente'}</strong></div><div><span>Tipo constructivo evaluado · OGUC</span><strong>${type}</strong></div></div>
<div class="r-metadata"><div><b>Destino del edificio</b>${e(DEST_NAMES[s.destination]||'No informado')}</div><div><b>Tabla aplicable del art. 4.3.4</b>${s.table?'Tabla '+s.table:'Por determinar'}</div><div><b>Número de pisos</b>${s.validFloors?p(s.floors):'No informado'}</div><div><b>Superficie edificada total</b>${s.builtArea>0?p(s.builtArea)+' m²':'No informada'}</div><div><b>Carga máxima de ocupación</b>${s.occupants!==null&&s.occupants>=0?p(s.occupants)+' personas':'No informada'}</div><div><b>Sistema constructivo existente</b>${e(b.system||'No informado')}</div><div><b>Tipo calculado</b>${e(s.computed||'No determinado')}</div><div><b>Tipo manual declarado</b>${e(s.manual||'No utilizado')}</div><div><b>Justificación manual</b>${e(s.manual?b.justification||'No informada':'No corresponde')}</div><div><b>Fundamento de cálculo</b>${e(s.band||'Faltan antecedentes')}</div></div>
<p class="r-explain"><strong>Condición:</strong> ${e(label)}. ${s.understated?'La selección manual era menos exigente; la aplicación conserva los mínimos normativos calculados.':''} La clasificación Dc y el tipo a–d no son equivalentes: dependen de criterios diferentes.</p>
${reason}
<h2>5. Verificación declarada de elementos de construcción</h2>
<table class="r-table"><thead><tr><th>Elemento</th><th>Exigido</th><th>Aplica</th><th>Solución constructiva</th><th>F declarada</th><th>Respaldo</th><th>Resultado</th></tr></thead><tbody>${needed}</tbody></table>
<p class="r-explain">Resultado documental: ${s.conform} elemento(s) con resistencia suficiente y respaldo declarado; ${s.insuff} bajo exigencia; ${s.pending} pendientes de revisión; ${s.na} marcados no aplicables; ${s.noReq} sin F indicada en tabla. El usuario declara los datos y la herramienta solo compara umbrales F. Para acreditar cumplimiento se requiere verificar ensayos, configuración del sistema, listado oficial, aplicación normativa y condiciones particulares.</p>
<h2>Anexo · Tabla de referencia del art. 4.3.3 OGUC</h2>
<table class="r-table r-fire-matrix"><thead><tr><th>Tipo</th>${FIRE_ELEMENTS.map((_,i)=>`<th>(${i+1})</th>`).join('')}</tr></thead><tbody>${matrix}</tbody></table>
<p class="r-explain"><strong>Leyenda:</strong> (1) cortafuego; (2) zona vertical de seguridad/caja escalera; (3) caja ascensores; (4) divisiones entre unidades; (5) soportantes verticales; (6) tabiques; (7) escaleras; (8) soportantes horizontales; (9) techumbre/cielo falso. «—» = sin resistencia especificada en esa casilla, sin perjuicio de otras reglas.</p>
<p class="r-explain"><strong>Aplicación de reglas especiales:</strong> revisar art. 4.3.5, entre otras condiciones sobre zona vertical de seguridad en edificios de siete o más pisos, caja cerrada de ascensores, muros no soportantes, escaleras y viviendas de hasta dos pisos y 140 m². No se determina resistencia de una solución a partir de su nombre o material sin acreditar el sistema.</p>`;
}
function reportMarkup(c){const m=state.meta;const item=(k,v)=>`<div><b>${esc(k)}</b>${esc(v||'No informado')}</div>`;const p=(v,d=2)=>format(v,d);const printedDate=new Date().toLocaleString('es-CL',{dateStyle:'long',timeStyle:'short'});const zoneData=c.peakDensity!==null?p(c.peakDensity)+' MJ/m²':'Pendiente';const sectorClass=c.finalClass?'Dc'+c.finalClass:c.avgClass?'Dc'+c.avgClass+' (parcial)':'Sin clasificación';const crit=c.finalOK?'CLASE Dc CALCULADA':'EVALUACIÓN INCOMPLETA';const sourceNotes=c.rows.filter(r=>r.modified||r.material==='custom').map(r=>`<li>${esc(r.name)}: calor declarado ${p(r.hNum)} MJ/kg. <strong>Registrar documentación de respaldo.</strong></li>`).join('');const lines=c.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${esc(r.name||'Sin especificar')}${r.modified?' *':''}</td><td class="r-num">${p(r.kgNum)}</td><td class="r-num">${p(r.hNum)}</td><td class="r-num">${p(r.energy)}</td><td class="r-num">${p(r.peakNum)}</td></tr>`).join('');return `<div class="r-top"><div class="r-headings"><div class="r-mark">CARGAFUEGO · EVALUACIÓN TÉCNICA</div><h1>Informe de carga combustible</h1><div class="r-kicker">Cálculo de carga según NCh1916.Of1999 y clasificación según NCh1993.Of98</div></div><div class="r-pill">${crit}</div></div><div class="r-metadata">${item('Establecimiento / empresa',m.company)}${item('Sector evaluado',m.sector)}${item('Ubicación',m.location)}${item('Responsable',m.responsible)}${item('Fecha de evaluación',m.date)}${item('Superficie de planta',c.validArea?p(c.area)+' m²':'No informada')}</div><h2>1. Resumen del cálculo</h2><div class="r-summaries"><div class="r-box"><span>Materiales inventariados</span><strong>${c.rows.length}</strong></div><div class="r-box"><span>Masa total (kg)</span><strong>${p(c.totalKg)}</strong></div><div class="r-box"><span>Carga combustible (MJ)</span><strong>${c.completeRows?p(c.totalEnergy):'Pendiente'}</strong></div><div class="r-box"><span>Densidad media (MJ/m²)</span><strong>${p(c.geometricMean)}</strong></div><div class="r-box"><span>Densidad puntual máxima (MJ/m²)</span><strong>${zoneData}</strong></div><div class="r-box"><span>Clasificación NCh1993</span><strong>${esc(sectorClass)}</strong></div><div class="r-box"><span>Equivalente madera (kg)</span><strong>${p(c.wood)}</strong></div><div class="r-box"><span>Equivalente madera (kg/m²)</span><strong>${p(c.woodDensity)}</strong></div><div class="r-box"><span>Clase media / clase puntual</span><strong>${c.avgClass?'Dc'+c.avgClass:'—'} / ${c.pointClass?'Dc'+c.pointClass:'—'}</strong></div></div><h2>2. Inventario de materiales</h2><table class="r-table"><thead><tr><th>N.º</th><th>Material</th><th>Masa (kg)</th><th>Calor (MJ/kg)</th><th>Carga (MJ)</th><th>Kg en zona 4 m²</th></tr></thead><tbody>${lines}<tr><th colspan="2">TOTAL</th><th class="r-num">${p(c.totalKg)}</th><th>—</th><th class="r-num">${c.completeRows?p(c.totalEnergy):'Pendiente'}</th><th class="r-num">${c.completePeak?p(c.rows.reduce((s,r)=>s+r.peakNum,0)):'—'}</th></tr></tbody></table><p class="small muted">Nota: se contabiliza la masa efectivamente combustible de los materiales y los elementos integrantes del edificio o sector; se requiere inventario completo. Un (*) señala valor MJ/kg modificado respecto del catálogo.</p><h2>3. Metodología y fórmulas aplicadas</h2><p><strong>Carga combustible total:</strong> C = Σ (masa material × calor de combustión), en MJ. <strong>Densidad media:</strong> D = C / superficie de planta, en MJ/m². <strong>Madera equivalente:</strong> C / 16,8, en kg de madera de referencia (NCh1916:1999). Para densidad puntual se considera una ventana de 2 × 2 m, con 4 m² de superficie, en la posición de máxima carga (NCh1993:1998).</p><p><strong>Determinación de densidad media:</strong> ${c.baseReady?`${p(c.totalEnergy)} MJ / ${p(c.area)} m² = ${p(c.geometricMean)} MJ/m².`:'No calculable hasta completar el inventario y la superficie.'} ${c.smallSpecial?`Se aplicó adicionalmente la excepción NCh1993, apartado 4.4: ${p(c.totalEnergy)} MJ / 4 m² = ${p(c.classificationMean)} MJ/m², utilizada para clasificación.`:''}</p><p><strong>Ventana crítica:</strong> ${esc(m.criticalZone||'No identificada')}. ${c.peakDensity!==null?`Carga en la ventana: ${p(c.smallSpecial?c.totalEnergy:c.pointEnergy)} MJ. Densidad puntual: ${p(c.peakDensity)} MJ/m².`:'No fue posible validar la densidad puntual máxima.'}</p><p><strong>Clasificación:</strong> se comparan los dos indicadores con los rangos de la tabla 1 de NCh1993 y se asigna la categoría más exigente. ${c.finalOK?`El resultado calculado es <strong>Dc${c.finalClass}</strong>.`:`Con los antecedentes ingresados, la clase ${c.avgClass?'Dc'+c.avgClass:''} corresponde solamente al indicador medio y no representa una clasificación definitiva.`}</p>${structureReportSections(c)}<h2>6. Observaciones y alcance</h2><div class="r-note ${c.finalOK?'valid':''}">${c.issues.length?`<strong>Aspectos por revisar:</strong><ul style="margin:5px 0;padding-left:18px">${c.issues.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'Los parámetros numéricos necesarios fueron registrados. El levantamiento real, la distribución de materiales y las fuentes caloríficas siguen sujetos a verificación técnica.'}</div>${sourceNotes?`<p><strong>Materiales de valor personalizado o modificado:</strong></p><ul>${sourceNotes}</ul>`:''}<p>Este documento es un <strong>informe de cálculo generado automáticamente</strong> a partir de datos declarados por el usuario; no es una certificación normativa, ensayo de laboratorio, aprobación administrativa ni reemplaza la revisión de un especialista. La NCh1914/1 permite determinar no combustibilidad mediante ensayos y la NCh1914/2 regula la determinación experimental del calor de combustión. Las tablas del anexo de NCh1916 son informativas.</p><h2>7. Referencias técnicas</h2><p>Instituto Nacional de Normalización (INN). (1999). <em>NCh1916.Of1999: Prevención de incendios en edificios — Determinación de cargas combustibles.</em> Secciones 4 y 5 y anexo informativo.</p><p>Instituto Nacional de Normalización (INN). (1998). <em>NCh1993.Of98: Prevención de incendio en edificios — Clasificación de edificios según densidad de carga combustible media y puntual máxima.</em> Sección 4 y tabla 1.</p><p>Instituto Nacional de Normalización (INN). (1984/1985). <em>NCh1914/1 y NCh1914/2: ensayos de reacción al fuego.</em></p><p>Ministerio de Vivienda y Urbanismo (MINVU). (2026). <em>Ordenanza General de Urbanismo y Construcciones (OGUC), D.S. N.º 47/1992, arts. 4.3.2, 4.3.3, 4.3.4 y 4.3.5.</em> Versión de octubre de 2026. Fuente oficial: https://www.minvu.gob.cl/wp-content/uploads/2019/05/OGUC-Octubre-2026-D.S.-N%C2%B068-D.O.-02-10-2026_JCB_RLP-22-10-26.pdf</p><div class="r-foot">Generado con CargaFuego 3.0 el ${esc(printedDate)}. Documento de apoyo al cálculo. Verificar vigencia, aplicabilidad normativa y condiciones reales del edificio antes de su uso formal.</div>`}

const fs = require('node:fs');
try {
 const input=JSON.parse(fs.readFileSync(0,'utf8'));
 state=validateState(input.study);
 if(!state) throw Error('invalid study');
 const c=calculate();
 if(!c.baseReady || !Number.isFinite(c.totalEnergy) || !Number.isFinite(c.geometricMean)) throw Error('invalid calculation');
 process.stdout.write(JSON.stringify({html:reportMarkup(c),energy:c.totalEnergy,density:c.geometricMean,category:c.finalClass,sector:state.meta.sector||'Sin sector'}));
} catch(e) {process.stderr.write('Cálculo inválido');process.exitCode=1;}

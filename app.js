"use strict";
const $=s=>document.querySelector(s);
const D=window.DATA, main=$('#content'), dialog=$('#dialog');
const names=['El amor y la atracción','El apego en la vida adulta','Necesidades afectivas y autonomía','Género y peticiones de atención','Discutir y reparar','Compromiso y satisfacción','Sexualidad, deseo e intimidad','Celos, infidelidad y acuerdos'];
const steps=['Temas','Evidencia','Experimenta','Practica'];
const icons={
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
 down:'<path d="m6 9 6 6 6-6"/>',left:'<path d="m15 6-6 6 6 6"/>',
 book:'<path d="M12 6C9 3.5 5.4 3.5 2 4.5v15c3.6-1.5 7-1 10 1 3-2 6.4-2.5 10-1v-15C18.6 3.5 15 3.5 12 6Zm0 0v14"/>',
 clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6.5V12l4 2.5"/>',
 play:'<path fill="currentColor" stroke-width="1" d="M6 4.4c0-1.2.8-1.5 1.7-1l12 7.6c.8.5.8 1.5 0 2l-12 7.6c-.9.5-1.7.2-1.7-1z"/>',
 screen:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 audio:'<path d="M3 16v-4a9 9 0 0 1 18 0v4"/><rect x="3" y="13" width="5" height="8" rx="2"/><rect x="16" y="13" width="5" height="8" rx="2"/>',
 info:'<circle cx="12" cy="12" r="9.3"/><path d="M12 11v5M12 7.6v.2" stroke-width="2"/>',
 save:'<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5" stroke-width="2"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',check:'<path d="m4 12 5 5L20 6" stroke-width="2.3"/>',
 tick:'<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12 3 3 6-6"/>',
 explore:'<path d="M10 4v4l-6.5 10Q2 21 5 21h14q3 0 1.5-3L14 8V4M8 3h8M7 13h10"/>',
 brain:'<path d="M9 17c0-4-4.5-4.2-4.5-9A7.5 7.5 0 0 1 19.5 8c0 4.8-4.5 5.5-4.5 9ZM9 20h6m-4 2h2"/>',
 sun:'<path d="M5 18a7 7 0 1 1 14 0M2 18h20M12 3v4M2 9l3 2m17-2-3 2M5.5 4.5l2 3m11-3-2 3M7 21h10"/>',
 redo:'<path d="M4 4v6h6M4 10a8.5 8.5 0 1 1 .5 6"/>',
 chat:'<path d="M21 11a9 9 0 0 1-9 9c-1.5 0-2.7-.2-4-.8L3 21l1.4-5A9 9 0 1 1 21 11ZM8 9h8M8 13h5"/>',
 pause:'<circle cx="12" cy="12" r="10"/><path d="M10 8v8M14 8v8"/>',
 layers:'<path d="M2 8 12 3l10 5-10 5Zm0 4 10 5 10-5M2 16l10 5 10-5"/>',
};
function ico(id,w=20){return `<svg aria-hidden="true" class="${id}icon" width="${w}" height="${w}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">${icons[id]}</svg>`}
const logo=`<a class="navlogo" href="#inicio" aria-label="Vínculos, inicio"><img width="42" height="41" alt="" src="img/marca.svg">Vínculos</a>`;
const num=i=>String(i).padStart(2,'0');
const fresh=()=>({lang:'mix',catalogVersion:2,places:{},probes:{},margin:{},listen:{},topics:{},models:{},decisions:{},saved:[],seen:[],complete:[],last:1,at:{},answers:{},look:'list'});
let st=fresh(), localOK=true, legacy=false, warned=false;
try{const cached=JSON.parse(localStorage.getItem('vinculos-1'));if(cached){legacy=cached.catalogVersion!==2;Object.assign(st,cached)}}catch(e){localOK=false}
const allMedia=D.flatMap((c,i)=>c.catalog.map((m,j)=>({...m,cap:i+1,slot:j})));
const forRoute=(lang=st.lang)=>allMedia.filter(m=>lang==='mix'||m.access!=='e');
const chapterMedia=n=>forRoute().filter(m=>m.cap===n);
const commonCount=forRoute('es').length, englishCount=allMedia.length-commonCount;
const historyMedia=window.HISTORY_MEDIA||{};
const archived=Object.entries(historyMedia).filter(([k,v])=>!v.redirect).map(([key,m])=>({...m,key,archive:true}));
const byKey=new Map([...allMedia,...archived].map(m=>[m.key,m]));
let timeout;
if(!['mix','es'].includes(st.lang))st.lang='mix';
function migrate(){
 const mapUrl=new Map();
 for(const m of Object.values(historyMedia)){if(m.redirect)mapUrl.set(m.url,byKey.get(m.redirect).url)}
 st.saved=[...new Set(st.saved.map(k=>historyMedia[k]?.redirect||k))].filter((key,pos,arr)=>{const m=byKey.get(key);return !m||pos===arr.findIndex(k=>byKey.get(k)?.url===m.url)});
 st.seen=[...new Set(st.seen.map(u=>mapUrl.get(u)||u))];
 st.lang='mix';st.catalogVersion=2;save();
}
function toast(msg){
 const el=$('#notice');el.textContent=msg;el.classList.add('visible');
 clearTimeout(timeout);timeout=setTimeout(()=>el.classList.remove('visible'),2600)
}
function save(){
 try{
  localStorage.setItem('vinculos-1',JSON.stringify(st));
  localOK=true;warned=false;
 }catch(e){
  localOK=false;
  if(!warned){warned=true;toast('El progreso solo se conservará durante esta sesión.')}
 }
}
if(legacy)migrate();
if(st.edition!==5){
 if(st.edition!==4)for(const n in st.at)if(st.at[n]===2)st.at[n]=1;
 st.newReading=st.edition===4&&(st.complete.length>0||Object.keys(st.at).length>0);
 const seenPauses=byKey.get('pausa');
 if(seenPauses)st.seen=[...new Set(st.seen.map(u=>u==='https://www.youtube.com/watch?v=qJi1XjQzkaE&t=1397s'?seenPauses.url:u))];
 st.previousEdition={answers:st.answers,decisions:st.decisions,models:st.models};
 st.answers={};st.decisions={};st.models={};st.listen={};
 st.edition=5;save()
}
const statusRing=()=>{let percent=Math.round(st.complete.length/8*100);return `<span class="ring" style="--percent:${percent}%"><b>${percent}%</b></span>`};
const goal=n=>st.complete.includes(n)?lessonHref(n,1):st.at[n]>1?`#capitulo/${n}/${st.at[n]}`:lessonHref(n,atTopic(n));
const nextChapter=(n=st.last)=>Array.from({length:8},(_,k)=>(n-1+k)%8+1).find(k=>!st.complete.includes(k))||1;
const saved=k=>st.saved.includes(k);
const seen=k=>st.seen.includes(k);
let page='inicio',chapter=1,stage=1,filter={cap:'all',type:'all',access:'all'},question=0;
let mode=()=>st.lang==='es'?'Solo español':'Español e inglés';
function saveBtn(key,title,cls='bookmark'){
 const alt=(saved(key)?'Quitar de guardados':'Guardar')+' · '+title;
 return `<button class="${cls}" data-save="${key}" title="${alt}" aria-label="${alt}" aria-pressed="${saved(key)}">${ico('save',19)}</button>`
}
function head(){
 const view=page==='tarjetas'?(deckScope()?'inicio':'guardados'):(page==='repaso'||page==='cierre')?'inicio':page==='fuentes'?'biblioteca':['capitulo','fin','aplica'].includes(page)?'inicio':page;
 $('#top').innerHTML=`<div class="nav wrap">${logo}<nav class="navlinks" aria-label="Principal">
 ${[['inicio','Mi curso'],['biblioteca','Biblioteca'],['guardados','Guardados']].map(([v,l])=>`<a href="#${v}" ${view===v?'aria-current="page"':''}>${l}</a>`).join('')}</nav>
 <div class="navtools"><button class="all-index" data-modal="index">${ico('list',19)}Índice</button>
 <span class="sep"></span><button class="progresstoggle" data-modal="progress" aria-label="Mi progreso, ${st.complete.length} de 8 capítulos completados">${statusRing()}<span>Mi progreso</span></button></div></div>`;
 $('#bottom').innerHTML=`<div class="wrap">${logo}<div class="inline footerlinks"><button data-modal="help">Cómo funciona</button><a href="#biblioteca">Biblioteca</a><button data-modal="about">Acerca del curso</button></div></div>`
}
function showModal(type){
 const close=`<button class="xbtn" data-close aria-label="Cerrar">${ico('close')}</button>`;
 let title='',html='';
 if(type==='index'){title='Índice del curso';html=courseIndex()}else if(type==='situations'){
 title='¿Qué quieres practicar?';
 html=`<p>Elige una conversación. Prueba dos formas de continuar o haz el ejercicio a solas. Puedes guardar las que quieras repetir.</p>${practiceList([1,2,3,4,5,6,7,8])}<button class="quiet" data-modal="help">Cómo funciona el curso</button>`
 }else if(type==='help'){
 title='Cómo funciona';
 html=`<p>En cada capítulo sigues la historia de una pareja. Las duraciones corresponden al texto principal, a unas 200 palabras por minuto. Las actividades y el material audiovisual se cuentan aparte. Puedes empezar por la primera historia o elegir la pregunta que más te interese.</p>${['Cuatro temas por capítulo. Cada uno presenta un concepto y lo aplica a una historia. Puedes pausar la lectura y retomar el último apartado.','Anticipa un resultado y contrasta tu intuición con lo que se midió en un estudio real.','Cambia un detalle de una escena y observa qué explicaciones ganan o pierden fuerza.','En los cuatro casos de práctica, puedes probar distintas respuestas y ver qué cambia. También puedes ensayar una conversación en pareja o a solas.'].map((t,i)=>`<div class="list-row">${ico(['book','brain','explore','chat'][i],23)}<div><strong>${steps[i]}</strong><p>${t}</p></div></div>`).join('')}<p class="helptext">Todo el curso se puede completar en español, sin escribir ni ver vídeos. En cada pausa audiovisual, puedes escuchar a un especialista o desplegar la idea clave en español. Si cambias de opinión, vuelve a elegir. Desde la Biblioteca puedes regresar al tema que acompaña a cada pausa.</p><p>Desde «Repasar ideas» puedes practicar las cuatro preguntas del capítulo en otro orden. Si guardas temas de distintos capítulos, tendrás una colección de tarjetas personal en Guardados.</p><button class="cta" data-modal="index">Ver los 32 temas</button>`
 }else if(type==='language'){
 title='Idiomas y subtítulos';
 html=`<p>Recomendamos <b>Español e inglés</b> si puedes seguir las entrevistas en inglés. Conserva los ${commonCount} recursos de la ruta en español y suma ${englishCount} para profundizar, con preguntas de orientación en español.</p>
 <p><b>TED</b> · Entra en el menú de subtítulos y selecciona Español. En «Leer transcripción» puedes seguir el texto. <a class="source" href="https://help.ted.com/hc/en-us/articles/360004232954-How-do-I-activate-subtitles-for-videos-on-TED-com-or-the-TED-app" target="_blank" rel="noopener noreferrer">Ayuda de TED</a></p>
 <p><b>YouTube</b> · En Configuración, revisa «Subtítulos» y «Pista de audio». Si ves la etiqueta «Doblaje automático en español», elige la pista Español (Estados Unidos). Si solo hay subtítulos en inglés, prueba «Traducir automáticamente» y elige español cuando aparezca. El doblaje y la traducción automática dependen de cada vídeo y pueden tener errores. <a class="source" href="https://support.google.com/youtube/answer/100078?hl=es" target="_blank" rel="noopener noreferrer">Ayuda de YouTube</a></p>
 <p><b>Transcripción en inglés</b> · Abre el texto y usa la traducción del navegador para leerlo en español. El audio seguirá en inglés. En «Solo español» incluimos únicamente materiales con audio en español o una versión subtitulada identificada.</p>
 <button class="cta" data-close>Entendido</button>`
 }else if(type==='about'){
 title='Acerca de Vínculos';
 html=`<p>Este curso de divulgación parte de la psicología social y del apego para explorar cómo se forman y cambian las relaciones. Los casos son ficticios y los simuladores son ejemplos didácticos.</p><p>Las explicaciones combinan estudios y perspectivas clínicas. Las predicciones se contrastan con investigaciones enlazadas. Las conversaciones de práctica son propuestas del curso para ensayar y adaptar. No se han evaluado como intervención. Los artículos científicos son opcionales. Encontrarás una guía en español junto a cada referencia de lectura.</p><p>El curso no ofrece diagnósticos. Cuando hay miedo, coerción o violencia, la prioridad es la seguridad. Los ejercicios sobre desacuerdos entre iguales no cubren esas situaciones.</p><p class="helptext">Tus respuestas y favoritos se guardan en este navegador. Los recursos externos se abren en las plataformas de sus autores y requieren conexión.</p><button class="cta" data-close>Cerrar</button>`
 }else if(type==='progress'){
 title='Mi progreso';
 html=`<div class="progress-summary">${statusRing()}<div><b>${st.complete.length} de 8 capítulos completados</b><div class="helptext">${Object.values(st.answers).reduce((s,a)=>s+Object.keys(a).length,0)} de 32 casos practicados en esta edición</div></div></div>
 ${names.map((name,i)=>`<a class="list-row" href="${goal(i+1)}" data-close><strong>${num(i+1)}</strong><span>${name}</span><span class="num">${st.complete.includes(i+1)?ico('tick'):st.at[i+1]===1?'Tema '+atTopic(i+1):st.at[i+1]?steps[st.at[i+1]-1]:'Pendiente'}</span></a>`).join('')}
 <a href="#fin" class="list-row" data-close>${ico('layers',19)}<span>La llamada del domingo</span><span class="num">${Object.keys(st.finalV5?.first||{}).length} de 8 escenas</span></a>
 <p class="helptext">${localOK?'El avance se guarda en este navegador para esta dirección del curso.':'No se pudo guardar en este navegador. Los cambios solo duran esta sesión.'}</p><button class="reset" data-modal="reset">Reiniciar progreso</button>`;
 }else if(type==='reset'){
 title='¿Reiniciar el curso?';html=`<p>Se borrarán tus respuestas, el avance y las marcas de recursos revisados en este navegador. Conservarás tus guardados y la selección de idioma.</p><div class="actions"><button class="cta secondary" data-close>Cancelar</button><button class="cta" data-reset>Reiniciar progreso</button></div>`
 }else return;
 dialog.innerHTML=`<div class="row"><h2 id="dialogtitle">${title}</h2>${close}</div>${html}`;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function card(n){
 const title=names[n-1],done=st.complete.includes(n),step=st.at[n];
 return `<article class="chapter-card">${saveBtn('c'+n,title)}
 <div class="chapter-intro"><img class="cover" src="img/${n}.webp" alt="" width="831" height="465">
 <nav class="review-doors" aria-label="Accesos del capítulo ${n}">
 <a href="#repaso/${n}">${ico('brain',17)}Repasar ideas</a>
 <a href="#aplica/${n}">${ico('chat',17)}Ir a la práctica</a>
 </nav></div>
 <div class="card-body"><div class="row"><span class="eyebrow">Capítulo ${num(n)}</span>${done?`<span class="done">${ico('tick',15)}Completado</span>`:''}</div><h3><a href="${goal(n)}">${title}</a></h3><p class="aim">${D[n-1].text.hook}</p>
 <div class="duration" title="${timeCaption()}">${ico('clock',16)}${duration(n)}</div>
 <div class="card-meta"><span>${ico("book",16)}4 temas</span><i></i>${step&&!done?`<span class="done">${ico('pause',16)}${step===1?'Tema '+atTopic(n)+' de 4':steps[step-1]}</span>`:`<span>${ico("chat",16)}4 casos</span>`}</div>
 ${quickMap(n)}<details class="open-map"><summary><span>Objetivos y repaso</span> ${ico('down',16)}</summary>${outline(n)}<a class="ch-review" href="#repaso/${n}">Repasar lo aprendido</a></details></div></article>`
}
function views(){
 return `<div class="viewpick" role="group" aria-label="Vista de capítulos">${[['grid','Cuadrícula'],['list','Lista']].map(([v,t])=>`<button data-look="${v}" aria-pressed="${v===st.look}" aria-label="${t}" title="${t}">${ico(v,19)}</button>`).join('')}</div>`
}
function home(){
 const start=Object.keys(st.at).length===0,all=st.complete.length===8;
 main.innerHTML=`<section class="hero"><div class="wrap">
 <div class="eyebrow">${ico('sun',23)} Curso interactivo</div>
 <h1><span>Psicología de las</span><span>relaciones de pareja</span></h1>
 <div class="meta"><span>${ico('book')}8 capítulos</span><i></i><span>${ico('layers',20)}32 temas</span><i></i><span>${ico('clock',19)}${durationTotal()} de lectura</span></div>
 <div class="actions"><a href="${all?'#fin':goal(nextChapter())}" class="cta">${ico('book',19)}${all?'Ir al caso final':start?'Empezar curso':'Continuar curso'}</a><button class="quiet" data-modal="situations">${ico('chat',19)}Elegir una práctica</button></div>
 </div></section>
 <section class="chapters wrap">${st.newReading?`<aside class="revisit"><div><h2>Volver a un capítulo</h2><p>Ampliamos las lecturas y renovamos las prácticas. Conservas tus capítulos completados y tus guardados. Puedes probar los casos nuevos desde cero o volver a leer el primer tema.</p><a class="source inline" href="${lessonHref(1,1)}">Abrir el primer tema ${ico('book',16)}</a></div><button aria-label="Cerrar aviso" data-hideupdate>${ico('close',20)}</button></aside>`:''}<div class="chapter-title"><h2>Capítulos del curso</h2><div class="inline"><button class="back inline coursehelp" data-modal="help">${ico("info",17)}Cómo funciona</button>${views()}</div></div>
 <p class="readBasis">Tiempo de lectura estimado a 200 palabras por minuto. Las prácticas y los vídeos van aparte.</p><div class="grid ${st.look}">${names.map((n,i)=>card(i+1)).join('')}</div>
 <section class="deck-hint last-door"><div><div class="eyebrow">El caso final · 8 escenas</div><h2>La llamada del domingo</h2><p>Ella llamó cinco veces. Él, una. ¿Quién tenía más ganas de hablar?</p></div>
 <a href="#fin" class="cta">${st.finalV5?.at===8?'Revisar el desenlace':st.finalV5?'Continuar la historia':'Explorar el caso'}</a></section></section>`
}
function routeControls(){
 return `<div class="inline locale-controls" role="group" aria-label="Idioma de los recursos"><button class="tab" data-switch="mix" aria-pressed="${st.lang==='mix'}">Español e inglés <em class="recommended">Recomendada</em></button><button class="tab" data-switch="es" aria-pressed="${st.lang==='es'}">Solo español</button></div>`
}
function explainLanguage(chapterView=false){
 const arr=chapterView?allMedia.filter(m=>m.cap===+filter.cap):allMedia;
 const es=arr.filter(m=>m.access!=='e').length,en=arr.length-es;
 return `<div class="route-info"><p><b>${chapterView?'Capítulo '+num(+filter.cap):'Curso completo'} · </b>${st.lang==='mix'?`Incluye ${es} recursos con audio o subtítulos en español y ${en===1?'una ampliación':en+' ampliaciones'} en inglés.`:`Estos ${es} recursos tienen audio o subtítulos en español. La ruta bilingüe los conserva todos y añade ${en===1?'una ampliación':en+' ampliaciones'} en inglés.`}</p><button class="howlang" data-modal="language">${ico('info',17)}Idiomas y subtítulos</button></div>`
}
function accessName(m){
 return m.archive?m.lang:m.access==='d'?'Doblaje automático en español':m.access==='s'?'Audio en español':m.access==='t'?'Inglés · Subtítulos en español':'Audio en inglés'
}
function mediaBlock(m,showTopic=false){
 const reviewed=seen(m.url),en=m.access==='e';
 const pauseMedia=D[m.cap-1]?.guide?.media?.findIndex(([key])=>key===m.key)??-1;
 const label=m.archive?'Selección anterior':pauseMedia===0?'Pausa audiovisual':pauseMedia>0?'Otra perspectiva':en?'Ampliación en inglés':m.optional?'Para profundizar':'Selección del capítulo';
 const cue=m.cue?`<span class="segment">${ico('clock',16)}${m.cue.includes('–')?'Fragmento ':''}${m.cue}</span>`:'';

 const more=m.support||m.transcript||m.original;
 const access=more?`<details class="language-note"><summary>${m.access==='d'?'Cómo activar el doblaje':m.transcript?'Transcripción en '+(m.transcriptLang==='es'?'español':'inglés'):m.access==='t'?'Cómo verlo en español':en?'Ayuda en español':'Guía de acceso'}</summary>
 ${m.original?`<p lang="en"><i>${m.original}</i></p>`:''}
 <p>${m.support||''}</p>
 ${m.transcript?`<a class="source" href="${m.transcript}" target="_blank" rel="noopener noreferrer">${m.transcript===m.url?'Abrir el episodio con texto':'Abrir la transcripción en '+(m.transcriptLang==='es'?'español':'inglés')}</a>`:''}</details>`:'';
 return `<article class="resource${en?' english':''}"><div class="resource-top"><span class="mediatype">${ico(m.type==='Vídeo'?'screen':'audio',19)}${label}</span>${saveBtn(m.key,m.title,'icon-save')}</div>
 ${showTopic?`<a class="resource-index" href="#capitulo/${m.cap}/1">Cap. ${num(m.cap)} · ${names[m.cap-1]}</a>`:''}
 <h3>${m.title}</h3><p class="author">${m.author}</p>
 <div class="access-info"><span>${ico('globe',16)}${accessName(m)}</span>${cue}</div>
 ${guideFor(m)}
 ${m.reason?`<p class="purpose">${m.reason}</p>`:''}
 <p class="guide">${m.guide}</p>
 ${access}
 <div class="row"><a href="${m.url}" rel="noopener noreferrer" target="_blank" class="mini">${ico(m.type==='Vídeo'?'play':'audio',16)}${m.type==='Vídeo'?'Ver vídeo':'Escuchar'}</a><button data-seen="${m.key}" class="review ${reviewed?'done':''}" aria-pressed="${reviewed}">${ico(reviewed?'tick':'check',17)}${reviewed?'Revisado':'Marcar revisado'}</button></div></article>`
}
function selector(label,key,options){
 return `<label class="selector"><span class="sr">${label}</span><select aria-label="${label}" data-filter="${key}">${options.map(([id,title])=>`<option value="${id}" ${filter[key]===id?'selected':''}>${title}</option>`).join('')}</select>${ico('down',16)}</label>`
}
function library(){
 const media=forRoute().filter(x=>(filter.access==='all'||x.access===filter.access)&&(filter.type==='all'||x.type===filter.type)&&(filter.cap==='all'||+filter.cap===x.cap));
 main.innerHTML=`<section class="wrap subpage"><h1>Biblioteca</h1>${shelves('media')}<p class="desc">Material opcional para seguir explorando. Puedes completar todos los capítulos sin ver los vídeos ni escuchar los audios. El idioma que elijas aquí también se aplica a las recomendaciones que aparecen a lo largo del curso.</p>${routeControls()}${explainLanguage(filter.cap!=='all')}
 <div class="filters"><div class="inline">${selector('Capítulo','cap',[['all','Todos los capítulos'],...names.map((n,i)=>[''+(i+1),num(i+1)+' · '+n])])}
 ${selector('Formato','type',[['all','Todos los formatos'],['Vídeo','Vídeos'],['Audio','Audios']])}
 ${selector('Idioma del material','access',[['all','Todos los idiomas'],['s','Audio original en español'],['d','Doblaje en español'],['t','Subtítulos en español'],...(st.lang==='mix'?[['e','Ampliaciones en inglés']]:[])])}</div><span>${media.length} ${media.length===1?'recurso':'recursos'} · ${mode()}</span></div>${filter.cap!=="all"?`<a class="inline shelf-link" href="${goal(+filter.cap)}">${ico("book",17)}Volver al capítulo ${num(+filter.cap)}</a>`:""}
 <div class="resources">${media.map(m=>mediaBlock(m,true)).join('')}</div>
 ${!media.length?`<div class="blank"><h2>Sin resultados para estos filtros</h2><button class="cta" data-clear>Ver todos los recursos</button></div>`:''}</section>`
}
let practiceDeck;
function deckScope(){
 const id=location.hash.split('/')[1]
 return id==='final'?'final':/^[1-8]$/.test(id)?Number(id):0
}
function savedQuestions(scope=0){
 return D.flatMap((d,n)=>d.recall?d.recall.flatMap((prompt,j)=>{
  const key=readKey(n+1,j+1);
  if(scope==='final'){
   if(!finalSteps.some(c=>c.n===n+1&&c.j===j+1))return []
  }else if(scope?scope!==n+1:!saved(key))return [];
  return [{key,n:n+1,j:j+1,prompt,direct:d.direct?.[j],concept:d.lesson.topics[j].concept,answer:d.lesson.topics[j].take,story:d.transfer.scene,more:d.transfer.lenses[j]}]
 }):[])
}
function drillDoor(){
 const count=savedQuestions().length;
 return count?`<section class="deck-hint">
 <div><h2>${count===1?'Una idea para recordar':count+' ideas para recordar'}</h2>
 <p>Intenta responder de memoria. Podrás repetir solo las preguntas que elijas.</p></div>
 <a class="cta" href="#tarjetas">${ico('brain',19)}Repasar con tarjetas</a></section>`:''
}
function beginDeck(rows,round=1){
 const list=rows.slice()
 for(let j=list.length-1;j>0;j--){
  const i=Math.floor(Math.random()*(j+1));
  [list[i],list[j]]=[list[j],list[i]]
 }
 practiceDeck={rows:list,i:0,later:[],round,open:false};
 drawDeck()
}
function drawDeck(focus=''){
 const {rows,i,later,round,open}=practiceDeck,x=rows[i];
 const scope=deckScope();
 const back=scope==='final'?['#fin','La llamada del domingo']:scope?['#repaso/'+scope,'Repaso del capítulo '+num(scope)]:['#guardados','Guardados'];

 const missed=later.length,total=rows.length
 let body;
 if(!total){
   body=`<h1>Tu repaso personal</h1><p>Abre un tema y pulsa «Guardar para repasar» junto a la idea clave. Aquí podrás practicar con las preguntas de los temas que guardes.</p><a class="cta" href="#inicio">Elegir un tema</a>`;
 }else if(!x){
   body=`<div class="eyebrow">${ico('tick',18)}Ronda ${round} terminada</div>
   <h1>${missed?'¿Otra vuelta?':'Hasta aquí por hoy'}</h1>
   <p>Has repasado ${total===1?'una idea':total+' ideas'}. ${missed?(missed===1?'Elegiste una pregunta para volver a pensarla.':'Elegiste '+missed+' preguntas para volver a pensarlas.'):'Puedes repetir las preguntas cuando quieras.'}</p>
   <div class="actions">${missed?`<button class="cta" data-drill="again">${missed===1?'Repetir esa pregunta':'Repetir las '+missed+' elegidas'}</button>`:''}<button class="${missed?'quiet':'cta'}" data-drill="all">Mezclar todo de nuevo</button></div>
   <details class="fold deck-read"><summary>Volver a los temas de esta ronda</summary>${rows.map(r=>`<a class="source" href="#repaso/${r.n}/${r.j}">${num(r.n)}.${r.j} · ${r.concept}</a>`).join('')}</details>`;
 }else{
   body=`<div class="row deck-step"><div class="eyebrow">${ico('brain',18)}Ronda ${round}</div><span>Pregunta ${i+1} de ${total}</span></div>
   <progress value="${i+1}" max="${total}" aria-label="Posición en la ronda"></progress>
   <article class="deck-page">
    <h1>${x.prompt}</h1>
    ${open?`<section class="deck-response"><span class="eyebrow">Capítulo ${num(x.n)} · Tema ${x.j}</span><h2 tabindex="-1" id="deck-reveal">${x.concept}</h2>${x.direct?`<p>${x.direct}</p>`:''}<p><b>Idea clave</b> · ${x.answer}</p>
     <details><summary>Probar con un ejemplo</summary><p>${x.story}</p><p><b>${x.more[1]}</b></p><details><summary>Comparar con la explicación</summary><p>${x.more[2]}</p></details></details>
     <div class="actions"><button class="cta" data-drill="next">${ico('tick',16)}Lo tengo</button><button class="quiet" data-drill="keep">${ico('redo',16)}Repetir al final</button>${scope?saveIdea(D[x.n-1].lesson.topics[x.j-1],x.key):''}</div></section>`:
    '<p class="helptext">Piensa en cómo se lo explicarías a alguien.</p><button class="cta" data-drill="answer">Ver la idea clave</button>'}
   </article>
   <p class="helptext">Tú decides qué repetir. La ronda dura hasta que salgas de esta página. ${scope?'Puedes guardar las ideas que quieras practicar otro día.':'Tus temas siguen en Guardados.'}</p>`
 }
 main.innerHTML=`<section class="wrap deck"><a class="back inline" href="${back[0]}">${ico('left',16)}${back[1]}</a>${body}</section>`;
 if(focus==='answer')$('#deck-reveal').focus({preventScroll:true})
 else if(focus){main.focus({preventScroll:true});window.scrollTo(0,0)}
}
function drillAction(a){
 if(page!=='tarjetas'||!practiceDeck)return;
 const d=practiceDeck
 if(a==='all'||a==='again'){
  beginDeck(a==='again'?d.later:savedQuestions(deckScope()),d.round+1);
  main.focus({preventScroll:true});window.scrollTo(0,0);return
 }
 if(a==='answer'){d.open=true;drawDeck(a);return}
 if(!d.rows[d.i]||!d.open)return;
 if(a==='keep')d.later.push(d.rows[d.i]);
 d.i++;d.open=false;drawDeck('step')
}

function favorites(){
 const topicsSaved=favTopics();
 const guideIds=D.map((_,i)=>i+1).filter(n=>saved("p"+n));
 const caps=names.map((n,i)=>i+1).filter(n=>saved('c'+n)),media=st.saved.map(k=>byKey.get(k)).filter(Boolean);
 main.innerHTML=`<section class="wrap subpage"><h1>Guardados</h1>${drillDoor()}${media.length?`<p class="desc">Tus guardados de ambas rutas permanecen aquí al cambiar de idioma.${media.some(m=>m.archive)?' Los de la selección anterior están identificados para que puedas volver a ellos.':''}</p>`:''}
 ${topicsSaved}${guideIds.length?`<h2>Prácticas</h2><div class="saved-guides">${practiceList(guideIds)}</div>`:''}${caps.length?`<h2>Capítulos</h2><p class="readBasis">Tiempo de lectura estimado a 200 palabras por minuto. Las prácticas y los vídeos van aparte.</p><div class="grid ${st.look}">${caps.map(card).join('')}</div>`:''}
 ${media.length?`<h2>Vídeos y audios</h2><div class="resources">${media.map(m=>mediaBlock(m,true)).join('')}</div>`:''}
 ${topicsSaved||guideIds.length+caps.length+media.length?'':`<div class="blank">${ico('save',38)}<h2>Tu colección está vacía</h2><p>Pulsa el marcador de un tema, una práctica, un capítulo, un vídeo o un audio para volver a encontrarlo aquí.</p><a class="cta" href="#inicio">Explorar capítulos</a></div>`}
 </section>`
}

function chapterNav(){
 const c=chapter;return `<div class="chapter-nav row"><a class="back inline" href="#inicio">${ico('left',17)}Mi curso</a>
 <div class="inline"><label class="selector"><select aria-label="Cambiar capítulo" data-chapter>${names.map((t,i)=>`<option value="${i+1}" ${i+1===c?'selected':''}>${num(i+1)} · ${t}</option>`).join('')}</select>${ico('down',16)}</label>${saveBtn('c'+c,names[c-1],'icon-save')}</div></div>
 <nav class="stepper" aria-label="Secciones del capítulo">${steps.map((t,i)=>`<a href="${i===0?lessonHref(c,atTopic(c)):'#capitulo/'+c+'/'+(i+1)}" ${i+1===stage?'aria-current="step"':''}><span>${ico(['book','brain','explore','chat'][i],19)}</span>${t}</a>`).join('')}</nav>`
}
function mxReport(){
 return `<section class="research mx-report">
 <div class="eyebrow">${ico('book',18)} Un caso real · México</div>
 <h3>¿Conocen a un solo hombre que se queje de eso?</h3>
 <p>Podemos responder a la amiga de Paula con dos datos de la Encuesta Nacional sobre la Dinámica de las Relaciones en los Hogares de 2016. En México se preguntó por los motivos de molestia en pareja. Vamos a mirar solo las respuestas de mujeres casadas o en unión libre, de 15 años en adelante.</p>
 <div class="survey-numbers"><div><b>17,9 %</b> dijeron que les molestaba que él les dedicara poco tiempo o atención.</div>
 <div><b>12,3 %</b> dijeron que él se molestaba porque, según él, ellas le dedicaban poco tiempo o atención.</div></div>
 <p>¿Qué le dirías a la amiga de Paula? Compara las dos respuestas.</p>
 <details class="expand-stat"><summary>«Sí, hay hombres que lo dicen»</summary><p>Algunas mujeres identificaron esa queja en su pareja. El cuestionario les preguntaba si él se molestaba porque decía que le dedicaban poco tiempo o atención. Conocemos lo que ellas entendieron y recordaron de esos momentos. ¿Qué habríamos oído si también les hubiéramos preguntado a ellos?</p></details>
 <details class="expand-stat"><summary>«Ellas se quejan más. La diferencia es de 5,6 puntos»</summary><p>La resta es correcta. Ahora imagina a una mujer que se siente desatendida y nunca lo ha dicho en casa. Entra en el primer porcentaje. Si su pareja siente lo mismo y también guarda silencio, ¿cómo llegaría ella a saberlo? Los dos porcentajes proceden de las mismas entrevistadas. Una cosa es contar qué te molesta y otra, contar qué le molesta a tu pareja. Tampoco contamos cuántas veces se queja cada cual.</p></details>
 <a class="source inline" target="_blank" rel="noopener noreferrer" href="https://www.inegi.org.mx/contenido/productos/prod_serv/contenidos/espanol/bvinegi/productos/nueva_estruc/702825197124.pdf#page=91">INEGI · Informe de 2020 · Cuadros 3.7 y 3.8, pp. 85 y 86</a>
 </section>`
}

function observeConflict(){
 return `<section class="research">
 <div class="eyebrow">${ico('explore',19)} Antes de ver los datos</div>
 <h3>¿En qué conversación predominó la pauta «ella insiste y él se retira»?</h3>
 <p>Un equipo observó a 31 matrimonios en dos conversaciones. En una, ella quería que él cambiara algo. En la otra, él quería que ella cambiara algo. Para cada tema compararon las dos posibilidades. Podía insistir ella y retirarse él o insistir él y retirarse ella. ¿Cuándo crees que destacó la primera combinación?</p>
 <div class="answers">${['En las dos conversaciones','Solo al hablar de lo que ella quería cambiar','Solo al hablar de lo que él quería cambiar'].map((t,i)=>`<button class="option" data-prediction="${i}" aria-pressed="false"><span>${"ABC"[i]}</span>${t}</button>`).join('')}</div>
 <button class="source show-study" data-reveal>Ver los resultados sin hacer una predicción</button><div id="researchResult" aria-live="polite"></div></section>`
}
function prediction(btn,k){
 const responses=['La pauta parecía más frecuente al juntar todas las conversaciones. Separarlas por tema reveló un matiz importante.','Tu predicción coincide con el resultado de esta muestra. Fíjate ahora en lo que ocurrió al cambiar de tema.','En los temas que planteaba él, el estudio no encontró un predominio claro de esa pauta.'];
 document.querySelectorAll('[data-prediction]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 const result=$('#researchResult');
 result.innerHTML=`<div class="lab-note"><strong>${responses[k]||'Esto encontró el equipo.'}</strong>
 <p>La combinación «ella insiste, él se retira» fue más frecuente que la inversa solo al discutir el cambio que quería ella. Al tratar el asunto elegido por él, no apareció una diferencia clara entre las dos combinaciones. Decir que los papeles se invierten cada vez que cambia el tema iría más allá de lo observado.</p>
 <p>En otro estudio con 63 parejas, un equipo estimó cuánto deseaba cada persona que las cosas cambiaran a partir de su explicación inicial. Otro equipo observó la discusión. Quien parecía desear más el cambio tendía a insistir mientras su pareja se retiraba. La asociación no varió de forma clara entre parejas del mismo sexo y de distinto sexo.</p>
 <p><b>¿Qué queda sin medir?</b> El deseo de recibir atención. Alguien puede insistir en repartir las tareas domésticas o en tener más tiempo a solas. Para saber cuánta cercanía quiere, tendríamos que preguntárselo.</p>
 <div><a class="source" href="https://pubmed.ncbi.nlm.nih.gov/2213491/" target="_blank" rel="noopener noreferrer">Christensen y Heavey (1990) · 31 matrimonios · Resumen en inglés</a></div>
 <div><a class="source" href="https://pubmed.ncbi.nlm.nih.gov/20455136/" target="_blank" rel="noopener noreferrer">Holley, Sturm y Levenson (2010) · 63 parejas · Resumen en inglés</a></div></div>`;
 if(result.getBoundingClientRect().bottom>window.innerHeight)result.scrollIntoView({block:'nearest'})
}
const book=D.map(d=>d.lesson);
let topic=1,otherChapter=0,fromReview=false,reviewAt=0;
const lessonHref=(n,j)=>'#capitulo/'+n+'/1/'+j;
const readKey=(n,j)=>'tema-'+n+'-'+j;
const readingTitle=(n,j)=>book[n-1].topics[j-1].title;
const atTopic=n=>st.topics[n]||1;
function topicMinutes(t){
 return t.minutes??Math.round((t.words??t.paragraphs.join(' ').split(/\s+/).length)/200)
}
function readTime(n){
 const l=book[n-1];
 return l.words?Math.round(l.words/200):l.topics.reduce((v,t)=>v+topicMinutes(t),0)
}
function duration(n){
 return '≈ '+readTime(n)+' min de lectura'
}
function durationTotal(){
 const m=book.reduce((x,_,i)=>x+readTime(i+1),0);
 return Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')
}
function timeCaption(){
 return 'Estimación a 200 palabras por minuto, redondeada al minuto. Vídeos, audios y prácticas aparte.'
}
function outline(n,inModal=false){
 return `<div class="listing">${book[n-1].topics.map((t,j)=>`<a class="unit-link" ${inModal?'data-close':''} href="${lessonHref(n,j+1)}"><span class="unit-index">${j+1}</span><span>${t.concept}<small>${t.objective||t.title}</small></span><span class="mins">${topicMinutes(t)} min</span></a>`).join('')}</div>`
}
function learnings(n){
 return `<div class="learnt-grid">${book[n-1].topics.map((t,i)=>`<div class="learnt-unit"><a href="${lessonHref(n,i+1)}">${t.concept}</a><p>${t.take||t.title}</p></div>`).join('')}</div>`
}
function courseIndex(){
 return `<p>Elige un tema o una conversación para practicar.</p><p class="helptext">${timeCaption()}</p>
 ${book.map((l,i)=>`<details class="index-block" ${page==='capitulo'&&chapter===i+1?'open':''}><summary><b>${num(i+1)}</b><span>${names[i]}<small>${duration(i+1)}</small></span>${ico('down',17)}</summary>
 <div><p class="index-lead">${l.lead}</p>${outline(i+1,true)}
 <a class="index-end" data-close href="#aplica/${i+1}">${ico('chat',17)}${D[i].field.title}</a></div></details>`).join('')}`
}
function unitLinks(n){
 return book[n-1].topics.map((t,j)=>`<a href="${lessonHref(n,j+1)}" ${topic===j+1?'aria-current="page"':''}><span>${j+1}</span><div>${t.concept}<small>${topicMinutes(t)} min de lectura</small></div></a>`).join('')
}
function wordMark(p){return p.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')}
function paragraph(p){return `<p class="copy${p.startsWith('—')?' speech':''}">${wordMark(p)}</p>`}
function guideOutline(t){
 return !t.blocks?'':`<details class="in-topic"><summary>En este tema ${ico('down',15)}</summary><nav aria-label="Apartados del tema">${t.blocks.map((b,i)=>`<button data-inside="${i}">${b.h}</button>`).join('')}<button data-inside="end">Idea clave y siguiente paso</button></nav></details>`
}
function probeBox(t,key){
 const i=st.probes[key],p=t.probe;
 return `<section class="probe"><div class="eyebrow">${ico('chat',17)}Pruébalo</div><h3>${p.question}</h3>
 <div class="answers">${p.answers.map(([v],k)=>`<button class="option" aria-pressed="${i===k}" data-probe="${k}"><span>${'AB'[k]}</span>${v}</button>`).join('')}</div>
 <div id="probeResult" aria-live="polite">${i!=null?`<div class="lab-note">${p.answers[i][1]}</div>`:'<p class="helptext">Prueba las dos opciones y compara el razonamiento.</p>'}</div></section>`
}
function probeAnswer(btn,i){
 const key=readKey(chapter,topic);
 st.probes[key]=i;save();
 respond(btn,'probe','probeResult',book[chapter-1].topics[topic-1].probe.answers[i][1])
}
function patterns7(){
 return `<details class="margin-sample"><summary>${ico('explore',18)}<span>Dos maneras de contar las mismas respuestas</span>${ico('down',16)}</summary>
 <div class="margin-inner"><p>Una trabajadora se reconoce en el recorrido lineal en siete de cada diez ocasiones y en el circular en las otras tres. Es un ejemplo inventado. ¿En qué grupo quedaría con cada criterio?</p>
 <div class="model-picks">${['Alguna vez','Más de la mitad'].map((s,i)=>`<button class="lab-choice" data-grouping="${i}" aria-pressed="${(st.grouping??0)===i}">${s}</button>`).join('')}</div>
 <div id="groupsSeven" aria-live="polite">${classification7(st.grouping??0)}</div>
 <p>Los porcentajes son del estudio de Ferenidou y sus colegas. Si un titular dice que casi dos de cada tres trabajadoras se reconocen en ambos recorridos y otro que casi dos de cada tres siguen el lineal, ¿qué te permite saber cada titular y qué parte de la historia se queda fuera?</p>
 </div></details>`
}
function classification7(i){
 const values=[[27,5.4,66.9,0.7],[64.3,14.6,20.4,0.7]][i];
 const labels=['Lineal','Circular','Ambos','Ninguno'];
 return `<p><b>${i?'Cuenta en el grupo lineal. Siete de diez supera la mitad. Las otras tres experiencias ya no se ven en su clasificación.':'Cuenta en el grupo de ambos recorridos. Los dos le han ocurrido, aunque uno sea más frecuente.'}</b></p><figure class="small-chart"><figcaption>Distribución de las respuestas en el estudio</figcaption>
 ${values.map((value,k)=>`<div class="plot-row"><div>${labels[k]}</div><div class="plot-track" aria-hidden="true"><i style="width:${value}%"></i></div><span class="plot-value">${String(value).replace('.',',')} %</span></div>`).join('')}</figure>${i?'<p>El equipo conserva la categoría «Ambos» al cambiar de criterio. El resumen del artículo no aclara cómo clasificaron, por ejemplo, los empates a cinco.</p>':''}`
}
function changeGroup7(i){
 st.grouping=i;save()
 document.querySelectorAll('[data-grouping]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.grouping===i));
 $('#groupsSeven').innerHTML=classification7(i)
}

function look7(){
 const scores=st.estimates7||[2,4];
 return `<details class="margin-sample rating-seven"><summary>${ico('explore',18)}<span>¿Puedes acertar la diferencia y equivocarte sobre quién siente más deseo?</span>${ico('down',16)}</summary>
 <div class="margin-inner"><p>En este ejemplo ficticio has marcado un 4 al valorar tu interés sexual. La escala va de 1, muy poco interés, a 5, mucho. Cambia primero lo que imaginas y después lo que te cuenta tu pareja. Observa qué diferencias cambian.</p>
 ${['¿Qué crees que marcaría tu pareja?', '¿Qué marca tu pareja al responder?'].map((q,k)=>`<fieldset><legend>${q}</legend>
 <div class="model-picks">${[1,2,3,4,5].map(v=>`<button class="lab-choice" data-estimate="${k}" data-interest="${v}" aria-pressed="${scores[k]===v}">${v}</button>`).join('')}</div></fieldset>`).join('')}
 <div class="lab-note" aria-live="polite" id="interestSeven">${difference7(scores)}</div>
 <details class="expand-stat"><summary>¿Cómo mantener la distancia e invertir el sentido?</summary><p>Marca un 3 en la primera fila y un 5 en la segunda. Los dos valores están a un punto de tu 4, uno por debajo y otro por encima. ¿Qué te hizo esperar un 3? ¿Qué entendió tu pareja por interés sexual cuando marcó el 5?</p></details>
 </div></details>`
}
function difference7([guess,reply]){
 const own=4, distance=Math.abs(own-guess), measured=Math.abs(own-reply);
 const report=(v,delta)=>delta?`${delta} ${delta===1?'punto':'puntos'} ${v>own?'por encima':'por debajo'} de tu 4`:'El mismo valor que tú';
 let note;
 if(guess===reply)note=guess===own?'Los dos marcan un 4 y lo habías previsto. ¿Coincidirían también en qué les apetece y cuándo?':'Anticipaste lo que contestaría tu pareja. Queda por saber qué importancia tiene esa diferencia para cada uno.';
 else if(measured===distance)note='Acertaste el tamaño de la distancia, pero colocaste a tu pareja en el lado contrario. Si solo supieras que los separa un punto, ¿lo habrías detectado?';
 else if(!measured)note='Las respuestas coinciden. Antes de hablar, te parecía que había una diferencia. ¿En qué te habías fijado para llegar a esa impresión?';
 else if(!distance)note='Esperabas que coincidieran. ¿Cómo cambia lo que querrías preguntar al conocer su respuesta?';
 else note=(distance>measured?'La distancia era menor de lo que esperabas.':'La distancia era mayor de lo que esperabas.')+(guess<own&&reply>own||guess>own&&reply<own?' También se invirtió quién expresó más interés.':' Averiguar qué quiso decir cada uno con esa cifra podría cambiar la interpretación una vez más.');
 return `<p><b>Lo que imaginabas</b><br>${report(guess,distance)}.</p><p><b>Lo que contestó tu pareja</b><br>${report(reply,measured)}.</p><p>${note}</p>`
}
function changeEstimate7(k,v){
 const score=st.estimates7??=[2,4];
 score[k]=v;save()
 document.querySelectorAll('[data-estimate]').forEach(b=>b.setAttribute('aria-pressed',score[+b.dataset.estimate]===+b.dataset.interest));
 $('#interestSeven').innerHTML=difference7(score)
}

function words7(){
 const sel=st.words7??0;
 return `<details class="margin-sample study-seven"><summary>${ico('explore',18)}<span>¿Cómo puede haber 15 desacuerdos si los totales solo se llevan uno?</span>${ico('down',16)}</summary>
 <div class="margin-inner"><p>Imagina que Eva marca la casilla «Usé palabras directas» y que Tomás marca «Eva usó palabras directas». Esa comparación iría en la casilla del 30. Ahora le toca a Tomás contar qué hizo él y a Eva, qué recuerda de lo que hizo Tomás.</p><div class="model-picks">${['Las 38 respuestas','Las 37 respuestas','Los 15 desacuerdos'].map((s,k)=>`<button class="lab-choice" data-comparison7="${k}" aria-pressed="${sel===k}">${s}</button>`).join('')}</div>
 <div id="words-7" aria-live="polite">${wordsTable7(sel)}</div>
 <details class="expand-stat"><summary>¿De dónde salen estas cifras?</summary><p>Calculamos las cuatro casillas a partir de la tabla 5 de Willis y su equipo. De las 56 comparaciones, 41 coinciden y 15 difieren. Al sumar 38 y 37 hay 75 marcas. Las 15 que aparecen en un solo relato dejan 60 repartidas entre las dos versiones de 30 personas. De ahí salen las 30 coincidencias con marca. Las otras 11 coincidencias se dan cuando ninguno marcó esa forma de comunicarse. Podían haber empleado otras.</p></details>
 <p>Cada pareja aporta dos comparaciones. La tabla se refiere al recuerdo de haber usado palabras directas. No permite contar cuántas personas consintieron.</p></div></details>`
}
function wordsTable7(sel){
 const groups=[[0,1],[0,2],[1,2]];
 return `<table><caption>Uso de palabras directas · Cálculo a partir de la tabla 5</caption><thead><tr><th scope="col">Mi relato</th><th scope="col">Mi pareja lo marcó</th><th scope="col">Mi pareja no lo marcó</th></tr></thead><tbody>
 ${['Marqué que las usé','No lo marqué'].map((s,i)=>`<tr><th scope="row">${s}</th>${[0,1].map(j=>`<td class="${groups[sel].includes(2*i+j)?'emphasis':''}">${[30,8,7,11][2*i+j]}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <div class="lab-note">${['30 + 8 = 38 personas marcaron que habían usado palabras directas. En ocho casos su pareja no señaló esa opción.','30 + 7 = 37 personas marcaron que su pareja había usado palabras directas. En siete casos la pareja no señaló esa opción para sí misma.','8 + 7 = 15. En ocho ocasiones solo lo marcó quien hablaba de sí mismo. En siete, solo su pareja. Al comparar los totales, siete de cada lado se compensan y queda una diferencia de uno.'][sel]}</div>`
}
function changeWords7(i){
 st.words7=i;save()
 document.querySelectorAll('[data-comparison7]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.comparison7===i));
 $('#words-7').innerHTML=wordsTable7(i)
}

function common8(){
 const pick=st.match8??1;
 return `<details class="margin-sample compare-eight"><summary>${ico('explore',18)}<span>¿En cuántas parejas coincidían las dos respuestas?</span>${ico('down',16)}</summary>
 <div class="margin-inner">
 <p>Partimos de dos cifras de la tabla 2 de Sharma y su equipo. De 110 parejas, en 83 ambos estaban de acuerdo sobre si tenían que contar los encuentros sexuales con otras personas. En 67 coincidían sobre si el pacto prohibía otros vínculos afectivos.</p>
 <p>¿En cuántas parejas coincidían los dos integrantes en <em>ambas</em> respuestas? Prueba tres distribuciones imaginarias compatibles con esos mismos datos.</p>
 <div class="model-picks">${['El mínimo','Un caso intermedio','El máximo'].map((s,i)=>`<button class="lab-choice" data-overlap8="${i}" aria-pressed="${pick===i}">${s}</button>`).join('')}</div>
 <div id="bothEight" aria-live="polite">${bothEight(pick)}</div>
 <details class="expand-stat"><summary>¿Qué significa esto para Alex y Sam?</summary><p>Que Alex y Sam coincidan en cuándo avisar de una cita dejaría otra cuestión abierta. ¿Qué harían si una de esas citas diera lugar a otra relación de pareja? Para averiguarlo, podrías pedirle a cada uno que imaginara esa situación.</p></details>
 </div></details>`
}
function bothEight(k){
 const n=[40,54,67][k],numbers=[n,83-n,67-n,n-40],titles=['En ambas respuestas','Solo sobre el aviso','Solo sobre otros vínculos','En ninguna'];
 const notes=['Si juntas las dos listas, obtienes 150 anotaciones para 110 parejas. Para que quepan, al menos 40 parejas tienen que aparecer en las dos listas.','Si 54 parejas aparecen en ambas listas, otras 29 coinciden solo en la primera respuesta y 13 solo en la segunda. Las otras 14 discrepan en las dos.','Incluso en el caso de mayor coincidencia, el grupo común no puede superar las 67 parejas de la lista más corta. Aquí las 67 también coinciden en la primera respuesta.'];
 return `<div class="mark-list">${numbers.map((v,i)=>`<div><span>${titles[i]}</span><b>${v}</b><div class="line8"><i style="width:${100*v/110}%"></i></div></div>`).join('')}</div>
 <p>${notes[k]}</p><p>En este ejemplo hay <b>${n} + ${83-n} = 83</b> coincidencias en la primera pregunta y <b>${n} + ${67-n} = 67</b> en la segunda. Esas dos cifras por sí solas no revelan cómo se repartieron en el estudio.</p>`
}
function location8(){
 const pick=st.loc8??0;
 return `<details class="margin-sample compare-eight"><summary>${ico('explore',18)}<span>¿Qué diferencia hay entre «es frecuente» y «me parece normal»?</span>${ico('down',16)}</summary>
 <div class="margin-inner"><p>Elige una práctica. La primera barra muestra qué porcentaje de quienes respondieron la consideraba relativamente frecuente o muy frecuente en las parejas. La segunda suma las respuestas que la describían como normal, buena o saludable. Son opiniones sobre las relaciones en general.</p>
 <div class="model-picks">${['Compartir el PIN','Revisar mensajes','Compartir ubicación','Consultar el historial'].map((s,i)=>`<button class="lab-choice" data-loc8="${i}" aria-pressed="${pick===i}">${s}</button>`).join('')}</div>
 <div id="locEight" aria-live="polite">${locEight(pick)}</div>
 <p class="helptext">Datos de la tabla 3 del manuscrito de Doerfler y colaboradores. Los participantes podían dejar preguntas sin responder.</p>
 </div></details>`
}
function locEight(k){
 const [action,common,good,normal,note]=[
  ['Compartir el PIN del teléfono',589,565,231,'Puedes darle el PIN a tu pareja para que cambie la música mientras conduces. ¿Qué dirías si al llegar descubres que usó ese tiempo para leer tus conversaciones?'],
  ['Revisar el historial de mensajes de tu pareja',462,100,30,'Casi la mitad cree que es frecuente. ¿Podrías usar ese porcentaje para decir cuántas personas abrieron el teléfono de su pareja? El estudio preguntó por lo que creen que hacen los demás.'],
  ['Compartir la ubicación de forma continua',581,409,172,'Las dos cifras coinciden hasta el primer decimal. No sabemos si quienes pensaban que era frecuente eran también quienes la veían como normal o saludable. ¿Qué cifras esperarías para la consulta del historial de ubicaciones?'],
  ['Consultar el historial de ubicaciones de tu pareja',342,122,26,'Compara estos porcentajes con los de compartir la ubicación. Aun con el mismo teléfono de por medio, importa quién decide qué se comparte y si hay libertad para dejar de hacerlo.']
 ][k];
 const pct=n=>String(n/10).replace('.',',')+' %';
 return `<p><b>${action}</b></p><div class="mark-list">${[common,good+normal].map((v,i)=>`<div><span>${i?'Normal, buena o saludable':'Relativamente frecuente o muy frecuente'}</span><b>${pct(v)}</b><div class="line8"><i style="width:${v/10}%"></i></div></div>`).join('')}</div><p>${note}</p><details class="expand-stat"><summary>Ver las dos respuestas que se sumaron</summary><p>El ${pct(normal)} la describió como normal y el ${pct(good)} como buena o saludable. Sería un error decir que el ${pct(good+normal)} la recomienda.</p></details>`
}
function chooseEight(kind,i){
 const first=kind==='overlap8'
 st[first?'match8':'loc8']=i;save();
 document.querySelectorAll('[data-'+kind+']').forEach(b=>b.setAttribute('aria-pressed',+b.dataset[kind]===i))
 $(first?'#bothEight':'#locEight').innerHTML=first?bothEight(i):locEight(i)
}

function sections(t,key,l){
 if(!t.blocks)return '';
 return t.blocks.map((b,i)=>`<section class="part" id="part${i}" tabindex="-1"><h2>${b.h}</h2>${b.p.map(paragraph).join('')}
 ${t.figures?.after===i+1?readNumbers(t):""}
 ${chapter===7&&topic===1&&i===2?patterns7():""}
 ${chapter===7&&topic===3&&i===1?look7():""}
 ${chapter===7&&topic===4&&i===1?words7():""}
 ${chapter===8&&topic===2&&i===1?common8():""}
 ${chapter===8&&topic===3&&i===2?location8():""}
 ${b.refs.length?`<details class="ref-note"><summary>${ico('book',16)} ${b.refs.map(v=>l.sources[v-1].author).join(' · ')}</summary>${b.refs.map(v=>sourceEntry(l.sources[v-1])).join('')}</details>`:''}</section>
 ${chapter===6&&topic===4&&i===0?history6():''}
 ${((chapter===4&&topic===2)||(chapter===6&&topic===4))&&i===1?demoBox():''}
 ${chapter===5&&topic===3&&i===1?fare():''}
 ${t.probe.at===i+1?probeBox(t,key):''}
 ${chapter===4&&topic===4&&i===3?fiveDays():''}
 ${chapter===6&&topic===4&&i===3?middle6():''}`).join('')
}
const fiveAnswers=[
 ['Marina quería que le preguntaran más veces.','Quizá Marina recibió menos preguntas de las que le habría gustado, aunque su compañero deseara tantas como ella. ¿Qué cambia cuando sabes cuántas veces esperó cada cual?'],
 ['Marina se quejó más días. Todavía me falta saber cuánto quería cada uno.','El recuento respalda tu primera afirmación. Para entender qué parte de lo que querían llegó a ocurrir, fíjate primero en las dos filas de arriba.'],
 ['Los dos querían que les preguntaran todos los días.','Es una posibilidad y tendrías que hablar con ambos para averiguarlo. Esto es lo que dijeron al repasar la semana día por día.']
];
function fiveDays(){
 const v=st.five;
 return `<section class="probe five-test">
 <div class="eyebrow">${ico('explore',17)} Une las ideas · Una semana ficticia</div>
 <h3>Dos días de quejas frente a uno</h3>
 <p>Marina y Fabio empezaron a trabajar en lugares nuevos el mismo lunes. Al llegar el viernes, Marina se había quejado dos días de que Fabio no le preguntaba cómo le había ido. Él se quejó un día de lo mismo. ¿Qué le contarías a la amiga de Paula?</p>
 <div class="answers">${fiveAnswers.map(([q],i)=>`<button class="option" data-five="${i}" aria-pressed="${v===i}"><span>${'ABC'[i]}</span>${q}</button>`).join('')}</div>
 <div id="fiveReply" aria-live="polite">${v==null?'':fiveReply(v)}</div></section>`
}
function fiveReply(v){
 return `<div class="lab-note"><p>${fiveAnswers[v][1]}</p></div>
 <table class="five-days"><caption>Lo que recuerdan de sus primeros cinco días</caption>
 <thead><tr><th scope="col">Días en que…</th><th scope="col">Marina</th><th scope="col">Fabio</th></tr></thead>
 <tbody>${[['Quería que le preguntaran',4,5],['Le preguntaron',0,4],['Echó de menos la pregunta',4,1],['Se quejó de que faltó',2,1]].map(([task,a,b])=>`<tr><th scope="row">${task}</th><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
 <p>¿Quién quería la pregunta más días? De los días en que cada uno echó de menos la pregunta, ¿en qué proporción se quejó?</p>
 <details class="expand-stat"><summary>Comparar los dos recuentos</summary><p>Fabio quería que le preguntaran los cinco días. Solo lo echó de menos una vez y ese día se quejó. Marina quería que le preguntaran cuatro días. Le faltó la pregunta los cuatro y se quejó en dos de ellos.</p>
 <p>Marina se quejó más días. Al comparar las ocasiones en que a cada cual le faltó la pregunta, la respuesta cambia. Marina se quejó en 2 de 4 (50 %), Fabio en 1 de 1 (100 %). Sería arriesgado atribuirle a Fabio una costumbre a partir de una sola tarde.</p><p>¿Y si nunca le hubiera faltado la pregunta? Contaríamos cero días de queja. No podríamos calcular el porcentaje de veces que se quejó al echarla de menos. Nunca estuvo en esa situación.</p></details>
 <details class="expand-stat"><summary>¿A quién le dolió más?</summary><p>La tabla deja esa pregunta abierta. Tal vez la única vez que Fabio se quedó esperando fue el día en que atendió solo a su primer cliente. O puede que a Marina le doliera especialmente la cuarta tarde de silencio. ¿Cómo vivió cada uno ese momento?</p></details>`
}
function chooseFive(btn,i){
 st.five=i;save();
 document.querySelectorAll('[data-five]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 $('#fiveReply').innerHTML=fiveReply(i);
}

function twoEvents(){
 const [order,more]=st.film5||[0,0]
 return `<section class="model film5"><div class="eyebrow">${ico('layers',17)}Explora la secuencia</div>
 <h3>¿Cuánto se ve en treinta segundos?</h3>
 <p>En los primeros treinta segundos de cada registro ficticio hay tres tramos en los que una persona insiste y otros tres en los que su pareja se retira. Fíjate en cuántas veces ocurre lo segundo justo después de lo primero.</p>
 <div class="model-picks" role="group" aria-label="Grabación">${['A','B','C'].map((l,i)=>`<button class="lab-choice" data-film="${i}" aria-pressed="${i===order}">Registro ${l}</button>`).join('')}</div>
 <div id="sequenceReply" aria-live="polite">${filmView(order,more)}</div>
 <div class="model-picks"><button class="lab-choice" data-tail="0" aria-pressed="${more===0}">Solo 30 s</button><button class="lab-choice" data-tail="1" aria-pressed="${more===1}">5 s más de insistencia</button><button class="lab-choice" data-tail="2" aria-pressed="${more===2}">5 s más de retirada</button></div>
 <p class="helptext">Aquí solo cabe una conducta por tramo. En una conversación real pueden ocurrir varias a la vez. Contar las veces que una sigue a la otra deja abierta la pregunta de por qué sucede.</p></section>`
}
function filmView(order,more){
 const list=(['IRIRIR','RRRIII','IRRIRI'][order]+['','I','R'][more]).split('')
 const isPair=i=>i>0&&list[i-1]==='I'&&list[i]==='R'
 const count=list.filter((_,i)=>isPair(i)).length
 const unknown=list.at(-1)==='I',complete=list.filter((v,i)=>v==='I'&&i<list.length-1).length
 let summary= count===0?'En ningún caso vino una retirada justo después de la insistencia.': count===1?'Hay una retirada justo después de un tramo de insistencia.':'Hay '+count+' retiradas justo después de un tramo de insistencia.'
 let note=unknown?'La grabación acaba mientras alguien insiste. Nos falta el tramo siguiente para saber qué pasó después.':more===0?'La última retirada ocurre justo después de que la otra persona insistiera. ¿Ocurre lo mismo en la grabación B?':order===0?'La última retirada sigue a otra retirada. Los cinco segundos de más dejan intacto el número de pares que buscabas.':'En los cinco segundos añadidos se ve una retirada justo después de la última insistencia. El recuento ha cambiado al prolongar la grabación.'
 if(more===1)note=(order===0?'Ahora la grabación acaba justo cuando reaparece la insistencia.':'Sabemos que la insistencia del segundo 30 continuó otros cinco segundos.')+' Si paras aquí, ¿qué es lo que todavía queda por ver?'
 return `<ol aria-label="Tramos de cinco segundos" class="film-list">${list.map((v,i)=>`<li class="${isPair(i)?'matched':''}"><span>${5*i}–${5*i+5} s</span><b>${v==='I'?'Insiste':'Se retira'}</b><span>${isPair(i)?'Tras la insistencia':''}</span></li>`).join('')}</ol>
 <p class="model-note"><strong>${count} de ${complete}</strong> · ${summary} El total solo incluye los tramos en que alguien insistió y podemos ver qué pasó justo después.</p><p>${note}</p>`
}
function changeFilm(k,v){
 const state=st.film5??[0,0]
 state[k]=v
 if(!k)state[1]=0
 st.film5=state;save()
 for(const [i,key] of ['film','tail'].entries())document.querySelectorAll('[data-'+key+']').forEach(btn=>btn.setAttribute('aria-pressed',Number(btn.dataset[key])===state[i]))
 $('#sequenceReply').innerHTML=filmView(...state)
}

function fare(){
 const v=st.car5||0
 return `<section class="model">
 <div class="eyebrow">${ico('layers',17)}Cuatro respuestas</div>
 <h3>«Les dije que los llevábamos»</h3>
 <p>Van a una fiesta y tu pareja ha ofrecido llevar de vuelta a tres amigos en el carro. Los dos tienen que madrugar y a ti te gustaría irte temprano. Cambia una cosa a la vez.</p>
 ${[['¿Qué quieres destacar?','La colaboración','El desacuerdo'],['¿Cómo expresas lo que te importa?','De forma indirecta','De forma directa']].map(([label,a,b],i)=>`<div class="duo5"><strong>${label}</strong><div class="model-picks" role="group" aria-label="${label}">${[a,b].map((name,k)=>`<button class="lab-choice" data-ride="${i*2+k}" aria-pressed="${k===((v>>i)&1)}">${name}</button>`).join('')}</div></div>`).join('')}
 <div id="fareReply" aria-live="polite">${fareTurn(v)}</div>
 <p class="helptext">En una conversación puedes combinar las cuatro posibilidades. ¿Qué dirías si supieras que tus amigos tampoco quieren quedarse hasta tarde?</p></section>`
}
function fareTurn(v){
 const [line,note]=[
  ['«Mira qué suerte. Hoy vamos a tener coro para cantar de regreso».','Con la broma, los dos pueden disfrutar de la idea de volver juntos. Es fácil que tu pareja dé por sentado que estás de acuerdo en quedarte hasta que todos quieran irse.'],
  ['«Se ve que mañana algunos pueden levantarse a la hora que quieran».','Es probable que tu pareja note la molestia. ¿Querrás irte temprano, que conduzca la otra persona o que te consulte antes de ofrecerse?'],
  ['«Quiero irme a las once para poder dormir. ¿Les avisamos ahora por si prefieren volver por su cuenta?».','Tu pareja sabe cuándo quieres salir y cómo podría colaborar. Puede seguir sin enterarse de que te molestó que ofreciera llevarlos sin preguntarte.'],
  ['«No estoy de acuerdo con prometerles el viaje sin saber a qué hora quieren irse. A las once tengo que salir».','Has hecho explícitos el desacuerdo y la hora. Queda por resolver qué les van a decir a sus amigos. ¿Cómo pasarías de aquí a una propuesta que los dos puedan discutir?']
 ][v]
 return `<div class="lab-note"><strong>${line}</strong><p>${note}</p></div>`
}
function shareRide(id){
 const v=st.car5||0
 const next=st.car5=(v&~(1<<(id>>1)))|((id&1)<<(id>>1))
 save()
 document.querySelectorAll('[data-ride]').forEach(b=>{
  const a=+b.dataset.ride;b.setAttribute('aria-pressed',+(a%2)===((next>>(a>>1))&1))
 })
 $('#fareReply').innerHTML=fareTurn(next)
}

function recallTest(n){
 const d=D[n-1];
 if(page!=='repaso'||!d.recall)return '<h2>¿Qué aprendiste?</h2>'+learnings(n);
 const t=d.lesson.topics;
 return `<section class="quick-recall"><h2>¿Qué recuerdas?</h2>
 <p>Intenta responder antes de abrir cada pregunta. Si prefieres verlas de una en una, prueba las tarjetas.</p><a class="quiet deck-inline" href="#tarjetas/${n}">${ico('brain',17)}Practicar las 4 ideas con tarjetas</a>
 <div class="transfer">${d.recall.map((q,i)=>`<details id="recall-${i+1}" ${reviewAt===i+1?'open':''}><summary><small>Tema ${i+1}</small><span>${q}</span>${ico('down',16)}</summary>
 ${d.direct?.[i]?`<p>${d.direct[i]}</p>`:''}<p><b>${t[i].concept}</b> · ${t[i].take}</p>
 <div class="recall-tools">${saveIdea(t[i],readKey(n,i+1))}<a class="source inline" href="${lessonHref(n,i+1)}/repaso">${ico('book',16)} Volver al tema ${i+1}</a></div></details>`).join('')}</div></section>`
}
function insights(n){
 const d=D[n-1],f=d.transfer;
 return `<section class="insights">${recallTest(n)}
 ${d.answer?`<details class="home-question" ${page==='repaso'?'':'open'}><summary><span><small>La pregunta inicial</small>${d.text.hook}</span>${ico('down',18)}</summary><p>${d.answer}</p></details>`:''}
 ${f?`<div class="transfer"><div class="eyebrow">${ico('explore',18)}Una situación nueva</div><h3>${f.title}</h3><p>${f.scene}</p><p class="helptext">Piensa en tu respuesta y abre cada pregunta para contrastarla.</p>
 ${f.lenses.map(([label,q,a])=>`<details><summary><small>${label}</small><span>${q}</span>${ico('down',16)}</summary><p>${a}</p></details>`).join('')}<p class="carry">${f.closing}</p></div>`:''}</section>`
}
function mapReview(n){
 return `<section class="wrap ending"><div class="eyebrow">Capítulo ${num(n)}</div><h1>${names[n-1]}</h1>${insights(n)}
 <div class="actions"><a class="cta" href="#capitulo/${n}/4">Practicar con cuatro casos</a><a class="quiet" href="#aplica/${n}">Ensayar una conversación</a></div><a class="source" href="${lessonHref(n,1)}">Leer desde el principio</a></section>`
}
function bookmarkSection(){
 if(page!=='capitulo'||stage!==1||!book[chapter-1].words)return;
 const mainTitle=$('#headingLesson');
 if(!mainTitle)return;
 const label=$('#whereRead'),link=$('#returnHere');
 const t=book[chapter-1].topics[topic-1];
 const y=window.innerHeight*.30;
 const ids=[...t.blocks.map((_,i)=>String(i)),'end'];
 const current=ids.filter(i=>$('#part'+i)?.getBoundingClientRect().top<y).at(-1);
 const key=readKey(chapter,topic);
 if(mainTitle.getBoundingClientRect().bottom<0&&label){
  label.hidden=false;
  $('#whereName').textContent=current==null?'':current==='end'?'Idea clave':t.blocks[+current].h;
  const box=$('.leaf').getBoundingClientRect();
  label.style.setProperty('--part',Math.round(100*Math.max(0,Math.min(1,(y-box.top)/box.height)))+'%')
 }else if(label)label.hidden=true;
 if(!fromReview&&!otherChapter&&current!==undefined&&st.places[key]!==current){
  st.places[key]=current;save();
  if(link){link.hidden=false;link.dataset.inside=current;link.textContent='Retomar · '+(current==='end'?'Idea clave':t.blocks[+current].h)}
 }
}
function inside(v){
 const dest=$(v==='top'?'#headingLesson':'#part'+v);
 if(dest){dest.focus({preventScroll:true});dest.scrollIntoView({block:'start'})}
}
let frame=0;
window.addEventListener('scroll',()=>{
 if(page!=='capitulo'||stage!==1||frame)return;
 frame=requestAnimationFrame(()=>{frame=0;bookmarkSection()})
},{passive:true})
function quickMap(n){
 return '<nav class="topic-strip" aria-label="Temas y minutos de lectura del capítulo '+n+'">'+book[n-1].topics.map((t,j)=>'<a href="'+lessonHref(n,j+1)+'"><b>'+(j+1)+'</b><span>'+t.concept+'</span><small>'+topicMinutes(t)+' min</small></a>').join('')+'</nav>'
}
const middleStories=[
 ['Ada','«Quiero salir de este noviazgo. Llevo meses guardándome las buenas noticias porque sé que terminaremos discutiendo. Y cuando pienso en presentarme a la audición del año que viene, sé que quiero tenerlo allí. Me ilusiona todo lo que podríamos hacer juntos. Las dos cosas me pasan todos los días».','Ada sí cuenta que se siente dividida. «Cuando piensas en esa audición, ¿qué te gustaría que hubiera cambiado entre ustedes?» permite entender qué futuro desea conservar.'],
 ['René','«Me pasé la semana intentando decidir si valía la pena hablar del tema. Si me dice que lo dejemos, creo que le diría que sí. Y si me dice que sigamos, también. Lo que de verdad me apetece es que sea viernes para ir a ver a mis hijas».','René describe poca inclinación en uno u otro sentido. Quizá apenas le importe la decisión o esté cansado de darle vueltas. «¿Desde cuándo te pasa esto?» puede ayudar a distinguir un día de agotamiento de una indiferencia más duradera.'],
 ['Zoe','«Si yo pudiera elegir, me casaría con ella mañana mismo. Pero cuando me preguntaste, intenté calcular qué probabilidad hay de que ella quiera seguir conmigo. A eso sí le pondría un cinco».','Zoe estaba haciendo una predicción. ¿Te recuerda a Mar en el desayuno? Conviene averiguar si su pareja ha dicho algo que le haga pensar así y cómo cambiaría la respuesta si se refiriera solo a lo que ella desea.']
];
function middleResult(i){
 const x=middleStories[i];
 if(!x)return '<p class="helptext">Elige a quién leer primero.</p>';
 return `<div class="lab-note"><p><b>${x[0]}</b></p><p>${x[1]}</p><details class="expand-stat"><summary>¿Qué querrías saber ahora?</summary><p>${x[2]}</p></details></div>`
}
const groups6=[
 ['0–5',36,8186,[83.16,81.43,84.88],[-2.6,-3.823,-1.376]],
 ['5–10',42,22386,[81.13,79.33,82.94],[-1.581,-2.254,-.907]],
 ['10–20',32,20138,[77.02,74.37,79.66],[-.93,-1.749,-.111]],
 ['20–30',7,6107,[82.99,78.89,87.09],[-.129,-.528,.271]],
 ['30–46',4,916,[79.32,76.51,82.14],[-.858,-2.935,1.22]]
];
function track6(k){
 const left=k?-4:70,right=k?2:90;
 const pos=x=>100*(x-left)/(right-left);
 const fmt=x=>x.toFixed(k?3:2).replace('.',',').replace('-','−');
 const story=k?'Cada estudio siguió a sus participantes durante un tiempo distinto. Para compararlos, el equipo expresó el cambio medio en puntos por año. En el tramo de diez a veinte años, la estimación es de 0,93 puntos menos al año. Las dos últimas franjas incluyen el cero. Los resultados de esos tramos permiten tanto una subida como una bajada.':'El promedio inicial pasa de 77,02 a 82,99 al comparar el tercer grupo con el cuarto. ¿Qué pasó cuando volvieron a preguntar dentro de cada grupo? Elige «Cambio anual».';
 return `<p class="axislabel">${k?'Cambio medio anual en puntos de satisfacción':'Satisfacción inicial sobre 100 · Ampliación de 70 a 90'}</p>
 <div class="lines6">
 <div class="row6 labels6" aria-hidden="true"><span>Años</span><div><span>${k?'−4':'70'}</span><span>${k?'−2':''}</span><span>${k?'0':''}</span><span>${right}</span></div><span>Media</span></div>
 ${groups6.map(([label,samples,count,first,next],i)=>{
 const [x,lo,hi]=k?next:first
 return `<div class="row6 ${i===2?'current6':''}"><span>${label}<span class="sr6"> años. ${samples} muestras. Intervalo del 95 % de ${fmt(lo)} a ${fmt(hi)}. Media </span></span><div class="track6" aria-hidden="true">${k?'<i class="zero6"></i>':''}<i class="bar6" style="left:${pos(lo)}%;width:${pos(hi)-pos(lo)}%"></i><b class="point6" style="left:${pos(x)}%"></b></div><strong>${fmt(x)}</strong></div>`
 }).join('')}</div>
 <p class="helptext">La fila destacada reúne 32 muestras. El punto es la media estimada y la línea, su intervalo de confianza del 95 %. ${k?'La línea vertical marca el cero.':'Las puntuaciones de satisfacción pueden ir de 0 a 100.'}</p><p>${story}</p>`
}
function history6(){
 const v=st.track6||0;
 return `<details class="margin-sample years6"><summary>${ico('explore',18)}<span>Explorar el gráfico de los diez años</span>${ico('down',16)}</summary>
 <div class="margin-inner"><p>Son los mismos cinco grupos, ordenados por la duración media de las relaciones al comienzo de cada estudio. Cambia de vista y sigue la fila de diez a veinte años.</p>
 <div class="model-picks" role="group" aria-label="Vista de los datos">${['Promedio inicial','Cambio anual'].map((x,i)=>`<button class="lab-choice" aria-pressed="${v===i}" data-track="${i}">${x}</button>`).join('')}</div>
 <div id="panel6" aria-live="polite">${track6(v)}</div>
 <details class="expand-stat"><summary>Consultar las cifras</summary><p>Por tramo se muestran las muestras, las personas y los dos intervalos de confianza. Los intervalos describen la incertidumbre de cada promedio. La puntuación de una pareja concreta puede quedar fuera de ellos.</p>
 ${groups6.map(([l,s,n,a,b])=>`<p><b>${l} años · ${s} muestras · ${n.toLocaleString('es-ES')} personas</b><br>Intervalo inicial de ${a.map(x=>x.toFixed(2).replace('.',',')).slice(1).join(' a ')}.<br>Intervalo del cambio anual de ${b.map(x=>x.toFixed(3).replace('.',',').replace('-','−')).slice(1).join(' a ')}.</p>`).join('')}</details>
 <a class="source" target="_blank" rel="noopener noreferrer" href="${D[5].lesson.sources.find(s=>s.author.includes('Krauss')).url}">Bühler, Krauss y Orth · Tablas 3 y 4</a></div></details>`
}
function setTrack6(i){
 st.track6=i;save();
 document.querySelectorAll('[data-track]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.track===i));
 $('#panel6').innerHTML=track6(i)
}

function middle6(){
 return `<section class="model"><div class="eyebrow">${ico('chat',17)}Tres conversaciones</div>
 <h3>«Yo marqué justo en el medio»</h3>
 <p>Tres personas eligen el cinco en una escala de cero a diez. El cero significa «quiero terminar» y el diez, «quiero seguir». Una de ellas ha entendido la pregunta de otra manera. ¿Cuál?</p>
 <div class="model-picks">${middleStories.map(([name],i)=>`<button class="lab-choice" data-middle="${i}" aria-pressed="${st.mid6===i}">${name}</button>`).join('')}</div>
 <div id="middleResult" aria-live="polite">${middleResult(st.mid6)}</div></section>`
}
function changeMiddle(i){
 st.mid6=i;save()
 document.querySelectorAll('[data-middle]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.middle===i));
 $('#middleResult').innerHTML=middleResult(i)
}

function readNumbers(t){
 const x=t.figures;if(!x)return ''
 return `<details class="number-note"><summary>${x.title}</summary><table><caption>${x.caption}</caption><thead><tr>${x.cols.map(label=>'<th scope="col">'+label+'</th>').join('')}</tr></thead>
 <tbody>${x.rows.map(([label,...values])=>'<tr><th scope="row">'+label+'</th>'+values.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')}</tbody></table>
 <p>${x.comment}</p><a class="source" href="${x.link}" target="_blank" rel="noopener noreferrer">${x.source}</a></details>`
}

function sourceEntry(s){
 return `<div class="citation"><strong>${s.author}</strong><p>${s.insight}</p><a href="${s.url}" class="source" target="_blank" rel="noopener noreferrer">${s.title}</a></div>`
}
function lessonChoice(t,key){
 const chosen=st.decisions[key],options=t.activity.choices;
 return `<section class="dilemma"><div class="eyebrow">${ico('chat',18)}Tu turno</div><h3>${t.activity.prompt}</h3>${t.figures?.after?"":readNumbers(t)}
 <div class="answers">${options.map(([label],i)=>`<button class="option" aria-pressed="${chosen===i}" data-decision="${i}"><span>${'AB'[i]}</span>${label}</button>`).join('')}</div>
 <div id="choiceNote" aria-live="polite">${chosen!=null?`<div class="lab-note">${options[chosen][1]}</div>`:'<p class="helptext">Elige una opción y luego prueba la otra.</p>'}</div></section>`
}
function choose(btn,i){
 const key=readKey(chapter,topic),t=book[chapter-1].topics[topic-1];
 st.decisions[key]=i;save();respond(btn,'decision','choiceNote',t.activity.choices[i][1])
}
function contrast(t){
 if(!t.contrast?.length)return '';
 return `<div class="pair">${t.contrast.map(([label,example])=>`<div><b>${label}</b><p>${example}</p></div>`).join('')}</div>`
}
function marginBox(d,at=topic){
 const x=d.margin;
 if(!x||at!==x.at)return '';
 const v=st.margin[chapter]??0;
 return `<details class="margin-sample"><summary>${ico('explore',18)}<span>${x.title}</span>${ico('down',16)}</summary>
 <div class="margin-inner"><p>${x.intro}</p>
 <div class="model-picks">${x.states.map(([label],k)=>`<button class="lab-choice" data-sample="${k}" aria-pressed="${k===v}">${label}</button>`).join('')}</div>
 <div id="detailSample" aria-live="polite">${marginContent(x,v)}</div>${x.reveal?`<details class="expand-stat"><summary>${x.reveal}</summary><p>${x.end}</p>${chapter===3?dayWeighing():''}</details>`:`<p>${x.end}</p>`}${x.chart?.method?`<details class="expand-stat"><summary>${x.chart.summary}</summary><p>${x.chart.method}</p></details>`:''}</div></details>`
}
function interval8(v){
 const [mid,lo,hi]=[[-5,-20,10],[-6,-21,9],[6,-7,18]][v]
 const fmt=n=>n===0?'0':(n<0?'−':'')+'0,'+String(Math.abs(n)).padStart(2,'0')
 const x=n=>160+n*5;
 return `<figure class="interval-eight">
 <figcaption>Diferencia media e intervalo de confianza del 95 %</figcaption>
 <svg viewBox="0 0 320 98" role="img" aria-label="Estimación ${fmt(mid)}. Intervalo de ${fmt(lo)} a ${fmt(hi)}, incluye el cero.">
 <path d="M35 67H285 M160 6V70" fill="none" stroke="currentColor" opacity=".56" stroke-dasharray="3 2"/>
 <path d="M${x(lo)} 34H${x(hi)} M${x(lo)} 27V41 M${x(hi)} 27V41" stroke="var(--teal)" stroke-width="3" fill="none"/>
 <circle cx="${x(mid)}" cy="34" r="6" fill="var(--teal)" stroke="white" stroke-width="1.2"/>
 <g fill="currentColor" text-anchor="middle" font-size="13.7">
 ${[lo,hi].map(n=>`<text x="${x(n)}" y="57">${fmt(n)}</text>`).join('')}
 <text x="${x(mid)}" y="18" font-weight="700">${fmt(mid)}</text>
 ${[-25,0,25].map(n=>`<text x="${x(n)}" y="86">${fmt(n)}</text>`).join('')}
 </g></svg><div aria-hidden="true"><span>Mayor en monogamia</span><span>Mayor en no monogamia consensuada</span></div></figure>`
}

function marginContent(x,v){
 const [,lead,text]=x.states[v];
 return `${x.chart?countsChart(x.chart,v):''}<strong>${lead}</strong>${chapter===8?interval8(v):''}<p>${text}</p>`
}
function samplePick(btn,v){
 st.margin[chapter]=v;save();
 document.querySelectorAll('[data-sample]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 $('#detailSample').innerHTML=marginContent(D[chapter-1].margin,v);
}
function countsChart(chart,v){
 const state=chart.rows[v]
 return `<figure class="small-chart"><figcaption>${chart.label}</figcaption>
 ${state.map(([value,n],i)=>`<div class="plot-row">
 <div>${chart.groups[i]} ${chart.compact?'':`<span class="plot-n">${n} ${chart.unit}</span>`}</div>
 <div class="plot-track" aria-hidden="true"><i style="width:${100*value/chart.max}%"></i></div>
 <span class="plot-value">${String(value).replace('.',',')}</span></div>`).join('')}</figure>`
}
function dayWeighing(){
 return `<section class="mix-days" aria-label="Cambiar la frecuencia de la ayuda">
 <h4>¿Qué tendría que cambiar para que los promedios contaran otra historia?</h4>
 <p>Imagina otro período de cuarenta días, con veinte problemas leves y veinte graves. La persona sigue recibiendo ayuda en veinte de los cuarenta días. Prueba a cambiar en cuáles la recibe. Mantendremos las mismas cuatro medias de agobio para que puedas ver el efecto de la mezcla.</p>
 <label for="help-days">Días con ayuda entre los veinte más difíciles</label>
 <input type="range" id="help-days" min="1" max="19" value="16" step="1" aria-describedby="mix-result"/>
 <div id="mix-result" aria-live="polite">${weigh(16)}</div>
 <button class="lab-choice" data-resetmix>Volver al ejemplo inicial</button>
 </section>`
}
function weigh(n){
 const x=D[2].margin.chart, w=20-n;
 const withHelp=(w*x.rows[1][0][0]+n*x.rows[2][0][0])/20;
 const without=(n*x.rows[1][1][0]+w*x.rows[2][1][0])/20;
 let conclusion=n===10?'En ambos grupos hay diez días leves y diez graves. La diferencia de un punto que veías por separado se ve ahora también en el promedio general.':n>=13?'Ahora los días con ayuda parecen peores al juntarlos. Prueba a bajar el control a doce y después a diez. ¿Qué cambia?':n<10?'El grupo que recibió ayuda tiene más días fáciles. Al juntar los días, la aparente ventaja de recibir ayuda supera el punto que hay en cada nivel de dificultad.':'Ya se ve menos agobio en los días con ayuda. En cada nivel la diferencia sigue siendo de un punto. Prueba a subir a trece y fíjate en cómo se invierte el resultado al juntar todos los días.';
 return `<p>Recibe ayuda en <strong>${n===1?'un día difícil':n+' días difíciles'}</strong> y en <strong>${w===1?'un día leve':w+' días leves'}</strong>.</p>`+countsChart({...x,label:'Nuevo promedio al juntar los 40 días',rows:[[[withHelp,20],[without,20]]]},0)+'<p>'+conclusion+'</p>'
}
function changeMix(n){
 $('#help-days').value=String(n);
 $('#mix-result').innerHTML=weigh(n)
}
document.addEventListener('input',e=>{if(e.target.id==='help-days')changeMix(+e.target.value)})

function guideFor(m){
 const cap=D[m.cap-1];
 if(!cap?.guide)return '';
 const g=cap.guide, ids=g.media.map(a=>a[0]);
 const at=ids.includes(m.key)?g.at:g.listen?.find(([key])=>key===m.key)?.[1];
 return at?'<a class="back-to-leaf" href="'+lessonHref(m.cap,at)+'">'+ico('book',16)+'En el curso · '+readingTitle(m.cap,at)+'</a>':''
}
function resourceCue(m){
 return [m.author,accessName(m),m.cue?(m.cue.includes('–')?'Minutos ':'')+m.cue:''].filter(Boolean).join(' · ')
}
function guideLink(m,cue,primary=false){
 const action=m.type==='Vídeo'?'Ver vídeo':'Escuchar';
 return `<div class="cue-source">
 <div class="row"><div><div class="cue-author">${m.author}</div><h4>${m.title}</h4></div>${saveBtn(m.key,m.title,'icon-save')}</div>
 <p class="cue-meta">${[accessName(m),m.cue?(m.cue.includes('–')?'Fragmento ':'')+m.cue:''].filter(Boolean).join(' · ')}</p>
 <p>${cue}</p>
 <div class="inline cue-actions">
 <a class="${primary?'cue-play':'source inline'}" aria-label="${action} · ${m.title}, se abre en otra pestaña" href="${m.url}" target="_blank" rel="noopener noreferrer">${ico(m.type==='Vídeo'?'play':'audio',17)}${action}</a>
 ${m.transcript&&m.transcript!==m.url?`<a class="source" href="${m.transcript}" target="_blank" rel="noopener noreferrer">${m.transcriptLang==='es'?'Transcripción en español':'Transcripción en inglés'}</a>`:''}
 <button class="review ${seen(m.url)?'done':''}" data-seen="${m.key}" aria-pressed="${seen(m.url)}">${ico(seen(m.url)?'tick':'check',17)}${seen(m.url)?'Revisado':'Marcar revisado'}</button></div>
 ${m.support?`<details class="cue-more"><summary>Ayuda para este recurso</summary><p>${m.support}</p></details>`:''}
 </div>`
}
function audioComplement(g){
 return (g?.listen||[]).filter(([key,at])=>at===topic&&chapterMedia(chapter).some(m=>m.key===key)).map(([key,at,label,cue])=>{
 const m=byKey.get(key);
 return `<details class="cue-extra"><summary>${ico(m.type==='Vídeo'?'screen':'audio',18)}<span>${label}</span>${ico('down',17)}</summary>${guideLink(m,cue)}</details>`
 }).join('')
}
function pauseBlock(g){
 if(!g||g.at!==topic)return audioComplement(g);
 const materials=g.media.filter(([k])=>chapterMedia(chapter).some(m=>m.key===k));
 const [[key,watch],...more]=materials,m=byKey.get(key);
 const choice=st.listen[chapter];
 const before=choice?.before,after=choice?.after;
 return `<section class="listen" aria-label="Pausa audiovisual">
 <div class="eyebrow">${ico(m.type==='Vídeo'?'screen':'audio',18)}Pausa audiovisual · Opcional</div>
 <h3>${g.title}</h3><p>${g.setup}</p>
 <div class="cue-vote" role="group" aria-label="Tu primera impresión">${g.options.map((label,k)=>`<button class="lab-choice" data-before="${k}" aria-pressed="${k===before}">${label}</button>`).join('')}</div>
 ${guideLink(m,watch,true)}
 ${more.map(([k,line])=>`<details class="cue-more cue-alternative"><summary>Otra opción · ${byKey.get(k).author}</summary>${guideLink(byKey.get(k),line)}</details>`).join('')}
 <details class="cue-more text-cut" ${choice?.read?'open':''}><summary>Seguir aquí con la idea clave</summary><p>${g.idea}</p></details>
 <div class="after-vote"><h4>${g.again}</h4>
 <div class="answers">${g.reply.map(([label],k)=>`<button class="option" data-after="${k}" aria-pressed="${k===after}"><span>${'AB'[k]}</span>${label}</button>`).join('')}</div>
 <div id="hearBack" aria-live="polite">${after==null?'':'<div class="lab-note">'+hearFeedback(g,before,after)+'</div>'}</div></div>${g.further?`<a class="source" target="_blank" rel="noopener noreferrer" href="${g.further[0]}">${g.further[1]}</a>`:''}</section>`
}
function hearFeedback(g,before,after){
 return (before!=null?'<p class="cue-origin"><b>Al principio elegiste «'+g.options[before]+'».</b> '+g.point[before]+'</p>':'')+'<p>'+g.reply[after][1]+'</p>'
}
function hearVote(btn,when,i){
 const r=st.listen[chapter]??={};r[when]=i;save();
 document.querySelectorAll('[data-'+when+']').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 const g=D[chapter-1].guide;
 if(r.after!=null){
  const out=$('#hearBack');
  out.innerHTML='<div class="lab-note">'+hearFeedback(g,r.before,r.after)+'</div>';
  if(when==='after'&&out.getBoundingClientRect().bottom>window.innerHeight-12)out.scrollIntoView({block:'nearest'})
 }
}

function reader(d){
 const l=d.lesson,t=l.topics[topic-1],first=topic===1,last=topic===4,key=readKey(chapter,topic);
 return `<div class="where" id="whereRead" hidden><div class="wrap"><button data-inside="top" aria-label="Ir al inicio del tema">${num(chapter)}.${topic}</button><div class="now-reading"><strong>${t.concept}</strong><span id="whereName"></span></div><button data-modal="index">${ico('list',18)}Índice</button></div></div><div class="spread">
 <aside class="rail"><img src="img/${chapter}.webp" alt="" width="831" height="465">
 <div class="railtitle"><div class="eyebrow">Capítulo ${num(chapter)}</div><h2>${names[chapter-1]}</h2><small>${duration(chapter)} · 4 temas</small></div>
 <nav class="toc" aria-label="Temas del capítulo">${unitLinks(chapter)}</nav>
 <a class="rail-library" href="#biblioteca/${chapter}">${ico('screen',17)}Vídeos y audios</a><a class="rail-recap" href="#repaso/${chapter}">${ico('layers',17)}Repasar lo aprendido</a></aside>
 <article class="leaf">
 <div class="row leaf-head"><span class="eyebrow">Tema ${topic} de 4 · ${topicMinutes(t)} min de lectura</span><div class="inline"><button class="back inline smallindex" data-modal="index">${ico('list',17)}Temas</button>${saveBtn(key,t.title,'icon-save')}</div></div>
 <div class="leaves" aria-hidden="true">${[1,2,3,4].map(j=>`<i class="${j<=topic?'filled':''}"></i>`).join('')}</div>
 ${backToCase()}
 <h1 id="headingLesson" tabindex="-1">${first?d.text.hook:t.title}</h1>
 ${t.objective?`<div class="objective"><b>${t.concept}</b><p>${t.objective}</p></div>
 <div class="in-topic-row">${guideOutline(t)}
 <button id="returnHere" class="take-back" ${st.places[key]==null?'hidden':''} data-inside="${st.places[key]??'top'}">Retomar · ${st.places[key]==='end'?'Idea clave':t.blocks[+st.places[key]]?.h||''}</button></div>`:''}
 ${first?`<p class="vignette">${d.text.scene}</p>`:`<details class="memory"><summary>Recordar la historia hasta aquí</summary><p>${d.prev?.[topic-2]||d.text.scene}</p></details>`}
 ${t.paragraphs.map(paragraph).join('')}
 ${sections(t,key,l)}
 ${last&&[6,7,8].includes(chapter)?`<div class="epilogue"><span class="eyebrow">${ico('book',17)}Cómo terminó la historia</span><p>${l.closing}</p></div>`:''}
 <div id="partend" class="remember-it" tabindex="-1"><span class="eyebrow">Idea clave · ${t.concept}</span><p>${t.take||t.title}</p>${saveIdea(t,key)}</div>
 ${chapter===5&&topic===1?twoEvents():d.guide?.at===topic?'':t.activity?lessonChoice(t,key):demoSpec[chapter-1].at===topic?'':contrast(t)}
 ${marginBox(d)}
 ${pauseBlock(d.guide)}
 ${chapter!==4&&chapter!==6&&demoSpec[chapter-1].at===topic?demoBox():''}
 ${last&&![6,7,8].includes(chapter)?`<div class="epilogue"><span class="eyebrow">${ico('book',17)}Cómo terminó la historia</span><p>${l.closing}</p></div>`:''}
 ${last?`<details class="fold recap-mini"><summary>Las cuatro ideas del capítulo</summary>${learnings(chapter)}</details>`:''}

 ${t.blocks?`<a class="source inline all-sources" href="#fuentes/${chapter}">${ico('book',16)}Bibliografía del capítulo</a>`:`<details class="fold trail"><summary>${t.refs.length===1?'La fuente de este tema':'Fuentes de este tema ('+t.refs.length+')'}</summary>${t.refs.map(i=>sourceEntry(l.sources[i-1])).join('')}</details>`}
 ${backToCase()}
 <div class="turnpage"><a class="back inline" href="${first?'#inicio':lessonHref(chapter,topic-1)}">${ico('left',17)}${first?'Mi curso':'Tema anterior'}</a>
 <a class="cta" href="${last?'#capitulo/'+chapter+'/2':lessonHref(chapter,topic+1)}">${last?'Contrastar con los datos':'Siguiente tema'}</a></div>
 ${last?'':`<p class="nexttitle">A continuación · ${l.topics[topic].title} · ${topicMinutes(l.topics[topic])} min</p>`}
 </article></div>`
}
function evidence(d){
 const notes=['¿Cambia el amor con los años?','¿Qué mide un cuestionario de apego?','¿Cómo se mide el apoyo recibido?','¿Y las preferencias al elegir pareja?','¿Toda pausa cumple la misma función?','¿Por qué puede discrepar un estudio?','¿Cómo se relacionan el apego y la satisfacción sexual?','¿Influye cómo se plantea el dilema?'];
 const t=d.text;
 return `<div class="reading study-view"><div class="eyebrow">Capítulo ${num(chapter)} · ${names[chapter-1]}</div>
 <h1>${d.bridge?.[0]||skills[chapter-1][0]}</h1><p>${d.bridge?.[1]||skills[chapter-1][1]}</p>
 ${chapter===4?observeConflict()+mxReport():studyCard(d.study)}
 ${chapter===5?'<div id="afterStudy"></div>':marginBox(d,0)}
 <details class="fold"><summary>${d.bridge?.[2]||notes[chapter-1]}</summary><p>${t.caution}</p><a href="${t.citation.url}" target="_blank" rel="noopener noreferrer" class="source">${t.citation.label}</a></details>
 <a class="inline shelf-link" href="#fuentes/${chapter}">${ico('book',18)}Consultar la bibliografía del capítulo</a></div>`
}
const skills=[
 ['¿Cómo se mide algo tan personal?','Imagina que «compromiso» evoca promesas en una ciudad y obligaciones en otra. Antes de comparar los números hay que comprobar que las preguntas miden algo parecido.'],
 ['Una reacción y una trayectoria','Si solo viéramos a Martín el día de la exposición, ¿qué diríamos de él? Un estudio longitudinal vuelve a preguntar a las mismas personas. Así permite distinguir una alteración breve de un cambio más persistente.'],
 ['Lo que se pierde al hacer memoria','Julia y Dani podrían resumir el último mes de manera muy distinta. Los diarios reducen el tiempo entre lo ocurrido y el recuerdo. Además, permiten comparar un día especialmente bueno con los días habituales de esa misma persona.'],
 ['¿Quién quería que algo cambiara?','En vez de comparar dos parejas, observa a la misma pareja dos veces. Esta vez cambia quién quiere resolver el problema. ¿Se reparten igual los papeles?'],
 ['El minuto después del conflicto','Para estudiar cómo se recupera una pareja hay que decidir qué conducta observar. En este estudio se eligió una transición entre tareas. Piensa en qué parte de la historia de Alba y Raúl quedaría fuera de cámara.'],
 ['¿Qué pesa más al decidir quedarse?','Un estudio pequeño puede dar una imagen parcial. Al combinar muchas muestras podemos estimar una tendencia media y preguntarnos qué pasa cuando los resultados difieren entre grupos.'],
 ['Las ganas de hoy y las de ayer','Una encuesta sobre el último año te diría quién suele tener más deseo. Para conocer qué distingue los días en que Eva tiene más ganas de los demás días de Eva, hay que cambiar la escala de observación.'],
 ['Comparar acuerdos y cambiar de acuerdo','Si Alex y Sam se preguntan cómo estarían con otro acuerdo, quizá quieran conocer a parejas que ya lo practican. Antes de escuchar los resultados, piensa en quién pudo elegir cada acuerdo y quién quedó fuera de la comparación.']
];
function chapterPage(){
 const d=D[chapter-1],name=names[chapter-1];
 if(!otherChapter&&!fromReview){
 if(!st.complete.includes(chapter))st.last=chapter;
 st.at[chapter]=stage;if(stage===1)st.topics[chapter]=topic;save();
 }
 const chap=`<div class="eyebrow">Capítulo ${num(chapter)} · ${name}</div>`;
 const view=stage===1?reader(d):stage===2?evidence(d):stage===3?`<div class="lab">${chap}<div id="lab"></div></div>`:`<div class="quiz">${chap}<div id="cases"></div></div>`;
 main.innerHTML=`<div class="wrap learn">${chapterNav()}<section class="content-section">${view}</section>
 ${stage===1?'':`<div class="step-actions row"><a class="back inline" href="${stage===2?lessonHref(chapter,4):'#capitulo/'+chapter+'/'+(stage-1)}">${ico('left',17)}${stage===2?'Volver al tema 4':steps[stage-2]}</a>
 ${stage<4?`<a class="cta" href="#capitulo/${chapter}/${stage+1}">${stage===2?'Probar la simulación':'Practicar con casos'}</a>`:''}</div>`}</div>`;
 if(stage===3)window.labs[chapter]($('#lab'));
 if(stage===4)renderQuestion();
}
function shelves(kind){
 const n=filter.cap==='all'?'':'/'+filter.cap;
 return `<nav class="shelves" aria-label="Secciones de la biblioteca"><a href="#biblioteca${n}" ${kind==='media'?'aria-current="page"':''}>${ico('screen',19)}Vídeos y audios</a><a href="#fuentes${n}" ${kind==='books'?'aria-current="page"':''}>${ico('book',19)}Bibliografía</a></nav>`
}
function sourceLibrary(){
 const ids=D.map((_,i)=>i+1).filter(n=>filter.cap==='all'||+filter.cap===n);
 main.innerHTML=`<section class="wrap subpage"><h1>Biblioteca</h1>${shelves('books')}
 <p class="desc">Cada referencia incluye una guía en español para interpretar sus resultados. Los enlaces llevan al trabajo original o a su resumen. Algunos textos completos requieren suscripción.</p>
 <div class="filters">${selector('Capítulo','cap',[['all','Todos los capítulos'],...names.map((n,i)=>[''+(i+1),num(i+1)+' · '+n])])}<span>${ids.reduce((s,n)=>s+book[n-1].sources.length,0)} referencias de lectura</span></div>
 <div class="sourcebooks">${ids.map(n=>`<details class="index-block" ${ids.length===1?'open':''}><summary><b>${num(n)}</b>${names[n-1]}${ico('down',18)}</summary><section>
 ${book[n-1].sources.map((s,i)=>`<div>${sourceEntry(s)}<div class="topic-use">${book[n-1].topics.map((t,j)=>t.refs.includes(i+1)?`<a class="inline" href="${lessonHref(n,j+1)}">${ico('book',15)}${t.title}</a>`:'').join('')}</div></div>`).join('')}
 <a class="cta" href="#capitulo/${n}/2">Estudio interactivo del capítulo ${num(n)}</a></section></details>`).join('')}</div></section>`
}
function favTopics(){
 const rows=book.flatMap((l,i)=>l.topics.map((t,j)=>{
  if(!saved(readKey(i+1,j+1)))return '';
  const q=D[i].quiz[j];
  return `<article class="save-lesson">
   <div class="row"><a class="readlink" href="${lessonHref(i+1,j+1)}/guardados"><b>${num(i+1)}.${j+1}</b>${t.concept}</a>${saveBtn(readKey(i+1,j+1),t.title,'icon-save')}</div>
   <p class="helptext">${topicMinutes(t)} min de lectura</p><p>${t.objective||t.title}</p>
   <details><summary>Recordar la idea clave</summary><p>${t.take||q.takeaway}</p></details>
   <details><summary>Repasar el caso de práctica</summary><p>${q.scene}</p><p>${q.question}</p><ol type="A">${q.options.map(o=>'<li>'+o.label+'</li>').join('')}</ol>
   <details class="open-solution"><summary>Comparar mi respuesta</summary><b>${q.options[q.best].label}</b><p>${q.options[q.best].feedback}</p></details></details>
  </article>`
 })).join('');
 return rows?`<h2>Temas para repasar</h2><div class="saved-guides">${rows}</div>`:''
}
function saveIdea(t,key){
 return `<button class="review-topic" data-save="${key}" aria-pressed="${saved(key)}" title="${saved(key)?'Quitar de guardados':'Guardar'} · ${t.title}">${ico('save',17)}<span>${saved(key)?'Guardado para repasar':'Guardar para repasar'}</span></button>`
}
function syncMarks(key,active){
 document.querySelectorAll('[data-save]').forEach(b=>{
   if(b.dataset.save!==key)return;
   b.setAttribute('aria-pressed',active);
   b.title=(active?'Quitar de guardados':'Guardar')+' · '+b.title.split(' · ').slice(1).join(' · ');
   const label=b.querySelector('span');
   if(label)label.textContent=active?'Guardado para repasar':'Guardar para repasar';
   b.setAttribute('aria-label',b.title)
 })
}
function connection(){
 const [n,j,prompt]=[
 [6,2,'Clara y Leo quieren seguir viéndose. ¿Qué perderían si terminaran su relación y qué echarían de menos aunque siguieran juntos a distancia?'],
 [5,4,'Martín e Irene han quedado en hablar mañana de lo que pasó al elegir las fotos. ¿Qué tendría que ocurrir mañana para que les resultara más fácil hacer una pausa en otra discusión?'],
 [4,1,'A Dani le vendría bien hablar con Julia antes de llamar a su padre. Si ella siempre se ofrece primero, ¿qué perderías de vista si solo contaras las veces que él le pide compañía?'],
 [3,3,'Imagina que Paula acepta tomarse un café con Óscar la víspera del examen. ¿Qué te gustaría saber sobre lo que pasó la última vez que ella prefirió quedarse estudiando?'],
 [3,4,'¿Qué tendría que dejar de comprobar Alba para que el nuevo reparto también le aliviara la carga mental?'],
 [1,3,'Si Mar acepta el trabajo, ¿qué conversación con Elena te permitiría entender si el compromiso entre ellas también ha cambiado?'],
 [2,2,'Si a Tomás le inquietara sentirse rechazado, ¿cómo podría expresar esa inseguridad respetando la decisión de Eva?'],
 [4,2,'¿Cómo averiguarían Alex y Sam si lo que echan de menos es la cantidad de tiempo juntos o sentirse elegidos?']
 ][chapter-1];
 return `<details class="fold"><summary>El caso desde otro capítulo</summary><p>${prompt}</p><a class="source" href="${lessonHref(n,j)}/desde/${chapter}">Capítulo ${num(n)} · ${readingTitle(n,j)}</a></details>`
}

const demoSpec=[
 {at:4,name:'¿Cuándo podrían verse?',cue:'Clara y Leo necesitan un día entero libre a la vez. Cambia un turno de Leo y compara sus calendarios.',buttons:['Horario previsto','Si le cambian el turno']},
 {at:2,name:'¿Qué le cuesta decir a Martín?',cue:'Martín piensa en pedirle a Irene que se quede un rato al teléfono. Activa una preocupación, las dos o ninguna y prueba a imaginar qué diría en voz alta.',buttons:['Teme que Irene se aleje','Le cuesta pedir apoyo'],multi:true},
 {at:4,name:'¿Quién sigue pendiente?',cue:'Dani va a comprar y lleva la comida a casa de su padre. Las cuatro tareas siguientes pueden repartirse de muchas maneras. Activa cada una para asignársela a Dani. Vuelve a pulsarla para dejársela a Julia.',buttons:['Anticipar qué faltará','Buscar opciones','Decidir qué comprar','Comprobar el resultado'],multi:true},
 {at:2,name:'Dos dibujos por persona',cue:'Elige una situación o mueve los controles. El primer dibujo indica cómo vive cada uno la relación actual. El segundo representa la relación que le gustaría tener.',buttons:['El mismo ideal','Dos ideales distintos','Más y menos espacio']},
 {at:4,name:'El jueves, después de la disculpa',cue:'En las cuatro versiones Raúl se ha disculpado por subir el volumen del televisor. Elige si ya pagaron la factura y si pudieron hablar de lo que le dolió a cada uno.',buttons:['Pagaron la factura','Se escucharon'],multi:true},
 {at:4,name:'¿Subió la satisfacción?',cue:'Seis parejas ficticias valoran su relación de 0 a 10. Un año después, A y B se han separado. Prueba dos desenlaces para las otras cuatro. En uno conservan su puntuación y en el otro todas pierden un punto.',buttons:['Al inicio','Sin cambios','Pierden un punto','Solo las que siguen']},
 {at:2,name:'¿Qué diferencia hay entre las dos noches?',cue:'Imagina que el jueves Eva durmió poco y tenía pendiente una charla de trabajo. En otra ocasión, mientras escuchaba la misma canción, le fue mucho más fácil disfrutar de la compañía de Tomás. Prueba a cambiar una o varias condiciones de esa segunda noche. ¿Qué comparación te ayuda a explorar si influyó el trabajo?',multi:true,buttons:['En un hotel','Con más descanso','Ya dio la charla']},
 {at:2,name:'¿En qué momento había que avisar?',cue:'En estas tres versiones, Sam acepta la invitación el miércoles a las cuatro, avisa a las cinco y sale el viernes. Cambia una palabra del acuerdo. ¿Cuándo llega tarde el aviso?',buttons:['Antes de aceptar','Antes de salir','Solo «antes»']}
];
function closenessDemo(v){
 const sets=[[3,6,6,6],[3,3,6,6],[5,3,5,6]];
 const x=st.closeView||sets[v]||sets[0];
 return `<div class="closeness-box">
 ${['Paula','Óscar'].map((name,i)=>`<fieldset><legend>${name}</legend><div class="circle-control">
 ${['Hoy','Ideal'].map((label,k)=>{const j=i*2+k;return `<div><label for="circle-${j}">${label}</label>
 <div id="shape-${j}">${circlePair(x[j])}</div>
 <input type="range" data-circ="${j}" id="circle-${j}" min="1" max="7" step="1" value="${x[j]}" aria-label="Cercanía ${k?'deseada':'actual'} de ${name}">
 <output id="degree-${j}" for="circle-${j}">${x[j]} de 7</output></div>`}).join('')}</div></fieldset>`).join('')}</div>
 <div id="circleResponse" aria-live="polite">${pairChange(x)}</div>
 <p class="helptext">Ejemplo ficticio. Los dibujos ordenan las opciones de menor a mayor cercanía. Un paso hacia la derecha puede significar cosas distintas para cada persona.</p>`
}
function circlePair(n){
 const k=[42,36,30,24,18,12,6][n-1];
 return `<svg viewBox="0 0 168 86" aria-hidden="true"><circle cx="${84-k}" cy="43" r="36" fill="#80beac" fill-opacity=".52" stroke="#206151" stroke-width="2"/><circle cx="${84+k}" cy="43" r="36" fill="#ee9e7d" fill-opacity=".48" stroke="#964222" stroke-width="2"/></svg>`
}
function pairChange([p,pi,o,oi]){
 const describe=(name,x,y)=>name+(x===y?' siente la cercanía que desea.':x<y?' querría más cercanía.':' querría algo más de espacio.');
 const lead=describe('Paula',p,pi)+' '+describe('Óscar',o,oi);
 const story=pi===oi?(p===o?'Eligen los mismos dibujos. Si solo pudieras preguntarles por una tarde en que se sintieron así, ¿imaginas que recordarían la misma?':'Los dos eligen el mismo ideal. ¿Qué entenderías de la situación si vieras solo esos dos dibujos?'):
   p===pi&&o===oi?'Sus ideales son distintos y cada uno se siente a gusto con la cercanía que tiene. ¿Cómo podría ser un domingo que les sirviera a los dos?':
   (pi-p)*(oi-o)<0?'Quieren cambios en sentidos opuestos. ¿Y si uno estuviera pensando en hablar de sus miedos y el otro, en reservarse una tarde a la semana para ver a sus amigos?':
   p===o?'Coinciden en cómo ven la relación hoy. ¿Qué podría pasar si dieran por hecho que también quieren lo mismo?':
   'Las respuestas de hoy son distintas, igual que sus ideales. Antes de compararlos entre sí, mira las dos elecciones de cada uno. ¿A quién le gustaría cambiar algo de lo que están viviendo?';
 return `<strong>${lead}</strong><p>${story}</p>`
}
document.addEventListener('input',e=>{
 if(e.target.dataset?.circ==null)return;
 const j=+e.target.dataset.circ,n=+e.target.value;
 const state=st.closeView=Array.from({length:4},(_,k)=>+$('#circle-'+k).value);
 save();
 $('#shape-'+j).innerHTML=circlePair(n);
 $('#degree-'+j).textContent=n+' de 7';
 $('#circleResponse').innerHTML=pairChange(state);
 document.querySelectorAll('[data-variant]').forEach(b=>b.setAttribute('aria-pressed','false'))
})

function demoBox(){
 const d=demoSpec[chapter-1],v=st.models[chapter]??(chapter===2?1:chapter===8?2:0);
 return `<section class="model"><div class="eyebrow">${ico('layers',17)}Explora la escena</div><h3>${d.name}</h3><p>${d.cue}</p>
 <div class="model-picks">${d.buttons.map((b,i)=>`<button class="lab-choice" data-variant="${i}" aria-pressed="${d.multi?!!(v&(1<<i)):i===v&&!(chapter===4&&st.closeView)}">${b}</button>`).join('')}</div>
 <div id="modelOutput" aria-live="polite">${modelOutput(v)}</div></section>`
}
function changeDemo(i){
 if(chapter===4)delete st.closeView;
 const d=demoSpec[chapter-1],prev=st.models[chapter]??(chapter===2?1:chapter===8?2:0);
 const v=st.models[chapter]=d.multi?prev^(1<<i):i;save();
 document.querySelectorAll('[data-variant]').forEach((btn,j)=>btn.setAttribute('aria-pressed',d.multi?!!(v&(1<<j)):v===j));
 $('#modelOutput').innerHTML=modelOutput(v)
}
function modelOutput(v){
 let html='',note='';
 const matrix=(labels,rows,mark=-1)=>`<div class="modeltable" style="--columns:${labels.length}"><span></span>${labels.map(l=>`<b>${l}</b>`).join('')}${rows.map(([name,cells])=>`<strong>${name}</strong>${cells.map((val,i)=>`<span class="${mark===i?'together':''}">${val}</span>`).join('')}`).join('')}</div>`;
 switch(chapter){
 case 1:{
  html=matrix(['Vie','Sáb','Dom'],[['Clara',['Turno','Libre','Libre']],['Leo',v?['Turno','Libre','Turno']:['Libre','Turno','Turno']]],v?1:-1);
  note=v?'El sábado coinciden. Falta saber si el cambio de turno es sostenible y cómo repartirán los viajes.':'Ambos quieren verse. Ningún día coincide. Si solo cuentas los encuentros, ¿cómo distinguirías esta semana de otra en la que ya no hay interés?';break
 }
 case 2:{
  html=`<div class="thought">${['«Voy a preguntarle si puede quedarse un rato conmigo».','«Quiero pedirle que se quede. ¿Y si me dice que se cansó de mí?»','«Sé que se quedaría. Lo que me da pena es que sepa cuánto la necesito».','«¿Y si se cansa de mí? Me da vergüenza que sepa cuánta falta me hace. Escribo el mensaje y lo borro».'][v]}</div>`;
  note=['Martín confía en que Irene quiere hablar con él y se siente cómodo pidiéndole compañía.','A Martín le resulta fácil decir lo que quiere. Lo inquieta que Irene pueda estar cansándose de él.','Puede confiar en la disponibilidad de otra persona y sentirse incómodo al recurrir a ella.','Martín teme la respuesta y también se siente incómodo al pedir ayuda. ¿Qué habrías podido deducir si solo lo hubieras visto borrar el mensaje?'][v];break
 }
 case 3:{
  html=`<div class="chain">${['Anticipar','Buscar','Decidir','Revisar'].map((l,i)=>`<span class="${v&(1<<i)?'on':''}">${l}<strong>${v&(1<<i)?'Dani':'Julia'}</strong></span>`).join('')}</div>`;
  const assigned=[0,1,2,3].map(k=>v&(1<<k)?'Dani':'Julia');
  const relays=assigned.slice(1).reduce((n,who,k)=>n+Number(assigned[k]!==who),0);
  const feedback=[
   'Dani lleva las bolsas y Julia se ocupa de pensar la compra de principio a fin. Si Julia sigue durmiendo y falta algo en el mercado, ¿quién puede decidir con qué sustituirlo?',
   'Dani puede enterarse el jueves de lo que falta. ¿Qué necesita saber Julia para hacer el resto de los planes?',
   'Para buscar opciones, Dani necesita conocer las necesidades de su padre y después contarle a Julia lo que encontró. ¿Cuándo compensa hacer esas dos consultas?',
   'Dani se ocupa de prever y averiguar. ¿Para qué compras es importante que Julia tome la decisión final?',
   'Julia anticipa las necesidades y busca opciones. Dani decide en la tienda. Para comprobar lo que falta, Julia tendrá que saber qué compró.',
   'Dani prevé qué hará falta y decide qué llevar. Julia busca opciones y comprueba el resultado. ¿Qué gana ella y qué sigue ocupando su atención?',
   'Julia tiene que saber qué falta al principio y comprobar el resultado al final. ¿Cuánto tiempo puede desconectarse de la tarea entre esos dos momentos?',
   'Julia comprueba al final. ¿Es importante que haya dos personas pendientes o podría verificarlo Dani con su padre?',
   'Dani le pregunta a su padre si todo llegó bien. Si se quedó corto de algo, ¿quién lo tendrá presente la semana que viene?',
   'Dani se ocupa del principio y del final. Para que Julia pueda elegir, ¿qué información necesita sobre lo que consume el padre de Dani?',
   'Cada paso le toca a alguien distinto del anterior. ¿Les facilita el trabajo que uno conozca mejor los productos y el otro tenga más tiempo para buscar?',
   'Julia decide qué se compra. ¿Hay un presupuesto o una necesidad que le convendría discutir antes con Dani?',
   'Si el producto cambia de precio, Dani puede elegir otro y verificar qué tal le fue a su padre. Julia sigue teniendo que prever qué hará falta.',
   'Julia busca opciones y Dani se ocupa de lo demás. ¿Qué hace que la búsqueda valga la pena para ella y para los otros dos?',
   'Solo queda en manos de Julia recordar qué hará falta. Si deja de llamar el jueves, ¿hay alguien más que vaya a enterarse a tiempo?',
   'Dani puede llevar todo el encargo. ¿Qué margen tendrá para pedir un relevo en una semana difícil? ¿Qué prefiere hacer su padre por sí mismo?'
  ];
  note=feedback[v]+(relays>0?' Las tareas de organización cambian de manos '+(relays===1?'una vez.':relays+' veces.')+' ¿Cómo se pasan la información?':'');break
 }
 case 4:return closenessDemo(v);
 case 5:{
  html=matrix(['Factura pagada','Escucha mutua'],[['El jueves',[v&1?'Sí':'Aún no',v&2?'Sí':'Aún no']]]);
  note=[
   'Se acerca el vencimiento y Alba y Raúl aún no han hablado de lo que pasó. Si pudieran hacer una sola cosa esta noche, ¿cómo decidirían cuál atender primero?',
   'Alba ve el comprobante en la mesa. Ya no tiene que preguntarse si habrán pagado esa factura. Todavía le cuesta acercarse al sofá cuando el televisor está encendido. ¿Qué podría cambiar ahí?',
   'Alba entiende por qué a Raúl le cuesta concentrarse cuando llega a casa. Él se ha enterado de lo mal que duerme ella. Tienen una decisión urgente que tomar. ¿Cómo van a ocuparse del vencimiento de mañana?',
   'Los dos dicen que pudieron hacerse entender y la factura está pagada. ¿Qué les permitiría confiar en que con la siguiente podrán llegar a este mismo punto antes de que alguien suba el volumen?'
  ][v]; break
 }
 case 6:{
  const initial=[2,4,6,6,8,10];
  const marks=initial.map((s,i)=>i<2&&v?null:s-(v===2?1:0));
  const kept=marks.filter(x=>x!==null);
  const avg=kept.reduce((a,b)=>a+b,0)/kept.length;
  const when=v===0||v===3?'al inicio':'un año después';
  html=`<div class="sample" aria-label="Puntuaciones ${when}">${marks.map((s,i)=>`<div class="${s===null?'out':''}"><strong>${s??'—'}</strong><i style="height:${(s??initial[i])*6}px"></i><b>${'ABCDEF'[i]}</b></div>`).join('')}</div><b>Media ${String(avg).replace('.',',')} sobre 10 · ${kept.length} parejas ${when}</b>`;
  note=[
   'Las puntuaciones suman 36. Al dividir por seis obtenemos la media inicial. Imagina que nadie mejora. ¿Cuánto esperas que valga la media dentro de un año?',
   'Las cuatro parejas que siguen juntas suman 30 puntos. Su media es 1,5 puntos mayor que la del grupo original. Ninguna ha mejorado. ¿Qué pasará si cada una pierde un punto?',
   'Las cuatro que siguen juntas puntúan su relación un punto por debajo de hace un año y, aun así, el promedio supera el 6 inicial. Elige «Solo las que siguen» para ver con qué valor habría que comparar ese 6,5.',
   'Al principio, las cuatro que siguieron juntas ya promediaban 7,5. Un año después, su media sigue en 7,5 o baja a 6,5, según el desenlace. Compararlas con el grupo de seis ocultaría esa caída. Es un ejemplo de sesgo de supervivencia. Para saber cómo les ha ido a las personas que se separaron tendrías que hacerles otra pregunta.'
  ][v]; break
 }
 case 7:{
  const row=[v&1?'Hotel':'Casa',v&2?'Bueno':'Escaso',v&4?'Hecha':'Pendiente'];
  html=matrix(['Lugar','Descanso','Charla'],[['Jueves',['Casa','Escaso','Pendiente']],['Otra noche',row]],v===4?2:v===2?1:v===1?0:-1);
  note=[
   'En la tabla todo coincide y Eva disfrutó más la segunda noche. ¿Habían discutido el jueves? ¿Le preocupaba más la charla? Prueba a cambiar una sola condición.',
   'Cambia el lugar. Es la comparación más directa para explorar la influencia del entorno. Hasta en el mismo hotel podrían variar la privacidad, el ruido o las interrupciones.',
   'Solo cambia el descanso. La charla seguía pendiente, aunque estar descansada podría haber hecho que a Eva le resultara más fácil dejar de ensayarla.',
   'Dormir más y salir de casa van juntos. Quita una de las dos diferencias. ¿Qué te permite explorar la comparación que queda?',
   'Solo cambia la charla. Es la comparación más útil de las que puedes construir aquí para explorar el papel del trabajo. ¿Seguía Eva pendiente del trabajo? Hasta después de dar la charla podría seguir repasando una pregunta que no supo contestar.',
   'Eva ya dio la charla y está en un hotel. Si cuentas con otras dos noches en casa, una antes y otra después de dar la charla, ¿qué más te gustaría saber sobre ellas?',
   'Eva ya dio la charla y durmió mejor. Quizá le costaba conciliar el sueño mientras preparaba la presentación. Comparar dos noches con igual descanso podría ocultar parte de lo que le costó ese trabajo.',
   'Esta comparación se parece al recuerdo que tiene Tomás de las vacaciones. Cambia todo a la vez. Deja activado solo «Ya dio la charla» para explorar la influencia del trabajo.'
  ][v];break
 }
 case 8:{
  html=`<div class="chain">${['Mié · 16 h','Mié · 17 h','Vie · 19 h'].map((l,i)=>`<span class="${i===1?'on':''}">${l}<strong>${['Acepta','Avisa','Sale'][i]}</strong></span>`).join('')}</div>`;
  note=['Para este acuerdo, avisar a las cinco fue tarde. Si Alex propone que en adelante el aviso llegue antes de aceptar, ¿está pidiendo una regla nueva o que se cumpla lo acordado?','Cumplió el acuerdo tal como está formulado. Aún queda espacio para hablar de cómo se sintió Alex.','No sabemos a cuál de los dos momentos se referían. Aclararlo hoy ayuda a decidir qué harán la próxima vez.'][v];break
 }}
 return html+`<p class="model-note">${note}</p>`
}

function backToCase(){
 if(fromReview==='guardados')return `<a class="source inline resume-test" href="#guardados">${ico('left',15)}Volver a Guardados</a>`
 if(fromReview)return `<a class="source inline resume-test" href="#repaso/${chapter}/${topic}">${ico('left',15)}Volver a la pregunta ${topic} del repaso</a>`
 if(otherChapter)return `<a class="source inline resume-test" href="#cierre/${otherChapter}">${ico('left',15)}Volver al cierre del capítulo ${num(otherChapter)}</a>`
 const pos=st.caseAt?.[chapter]
 if(pos==null||st.answers[chapter]?.[pos]==null)return ''
 const q=D[chapter-1].quiz[pos]
 if((q.topic||pos+1)!==topic)return ''
 return `<a class="source inline resume-test" href="#capitulo/${chapter}/4">${ico('left',15)}Volver al caso ${pos+1} · ${book[chapter-1].topics[topic-1].concept}</a>`
}
function compareLines7(answer){
 const values=[[3,4,7],[7,3,6],[9,17,11]][answer];
 const curve=(y,max,color,title)=>{
  const x=[52,148,244], pos=n=>102-78*n/max;
  return `<figure><figcaption>${title}</figcaption>
   <svg role="img" viewBox="0 0 272 136" aria-label="${title}. Los tres valores son ${y[0]}, ${y[1]} y ${y[2]}.">
    ${[0,max/2,max].map(n=>`<line x1="30" x2="258" y1="${pos(n)}" y2="${pos(n)}" stroke="#c9d5cc" stroke-width="1"/><text x="22" y="${pos(n)+4}" text-anchor="end" font-size="13">${n}</text>`).join('')}
    <polyline points="${y.map((n,i)=>x[i]+','+pos(n)).join(' ')}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linejoin="round"/>
    ${y.map((n,i)=>`<circle cx="${x[i]}" cy="${pos(n)}" r="4.5" fill="${color}"/>
      <text x="${x[i]}" y="${pos(n)-10}" text-anchor="middle" font-weight="700" font-size="16">${n}</text>
      <text x="${x[i]}" y="123" text-anchor="middle" font-size="13">${['Inicio','Mitad','Final'][i]}</text>`).join('')}
   </svg></figure>`
 };
 return `<div class="curves-seven">${curve([3,7,4],10,'#236356','Lo que ella indica · de 0 a 10')}${curve(values,20,'#a94730','Sensor · opción '+'ABC'[answer])}</div>
 <p class="curve-caption">Datos ficticios. En cada tramo, compara si los valores suben o bajan. Cada gráfico tiene su propia escala. Cambia de respuesta para ver otro registro del sensor.</p>`
}

function renderQuestion(scroll=false){
 (st.caseAt??={})[chapter]=question;save();
 const arr=D[chapter-1].quiz, q=arr[question], answers=st.answers[chapter]||{},sel=answers[question], answered=sel!=null, final=question===arr.length-1;
 const caseEl=$('#cases');
 const linked=book[chapter-1].topics[q.topic?q.topic-1:question];
 caseEl.innerHTML=`<div class="row q-head"><h1>¿Qué te dice esta escena?</h1><span>Caso ${question+1} de ${arr.length}</span></div>
 <div class="q-meter">${arr.map((o,i)=>`<span class="${i===question?'active':answers[i]!=null?'answered':''}"></span>`).join('')}</div>
 <p class="q-scene">${q.scene}</p>
 <h2>${q.question}</h2>
 <div class="answers">${q.options.map((item,i)=>`<button data-answer="${i}" class="option" aria-pressed="${i===sel}"><span>${'ABC'[i]}</span>${item.label}${i===sel?ico('check'):''}</button>`).join('')}</div>
 <div id="answerFeedback" aria-live="polite">${answered?`<div class="lab-note ${q.best===sel?'clear':''}"><div class="eyebrow">${ico('brain',20)}${q.best===sel?'Qué permite concluir':'Otra perspectiva'}</div><p>${q.options[sel].feedback}</p>${chapter===7&&question===1?compareLines7(sel):""}
 ${sel===q.best?`<p><b>Para recordar</b> · ${q.takeaway}</p>`:`<details><summary>Ver la opción mejor respaldada</summary><p>${q.options[q.best].label} ${q.options[q.best].feedback}</p></details>`}</div>`:'<p class="helptext">Explora las tres opciones. Puedes cambiar de opinión en cualquier momento.</p>'}</div>
 ${answered?`<a class="back-to-leaf" href="${lessonHref(chapter,q.topic||question+1)}">${ico('book',16)}Volver al concepto · ${linked.concept}</a>`:''}
 <div class="row quiz-nav"><div>${question>0?`<button class="back inline" data-q="${question-1}">${ico('left',16)}Caso anterior</button>`:''}</div>
 ${answered?`<button class="cta" ${final?'data-complete':'data-q="'+(question+1)+'"'}>${final?'Completar capítulo':'Siguiente caso'}</button>`:''}</div>`;
 if(scroll)caseEl.scrollIntoView({block:'start'});
}
function finishChapter(){
 if(st.caseAt)delete st.caseAt[chapter];
 if(!st.complete.includes(chapter))st.complete.push(chapter);
 st.at[chapter]=1;st.last=nextChapter(chapter%8+1);save();
 page='cierre';location.hash='#cierre/'+chapter;head();renderEnd()
}
function chooseCase(v){
 const answers=st.answers[chapter]??={};
 const early=(st.firstAnswers??={})[chapter]??={};
 early[question]??=answers[question]??v;
 answers[question]=v;
 save();renderQuestion();
}
function reflectChoices(n){
 const cap=D[n-1],last=st.answers[n]||{},first=st.firstAnswers?.[n]||{};
 const have=cap.quiz.some((q,i)=>q.options[last[i]]);
 const pick=(q,id,tag)=>`<div class="choice-ref"><span>${tag}</span><p><b>${q.options[id].label}</b></p><p>${q.options[id].feedback}</p></div>`;
 return `<details class="fold changes"><summary>${have?'Revisar tus decisiones en los cuatro casos':'Repasar las cuatro ideas de los casos'}</summary>
 <p class="helptext">${have?'Si probaste varias respuestas, puedes comparar la primera y la última. ¿Qué detalle de la historia te haría cambiar de opinión ahora?':'Abre un caso para recordar la idea que pone en juego.'}</p>
 ${cap.quiz.map((q,i)=>{
   const a=first[i],b=last[i],changed=q.options[a]&&a!==b;
   const chosen=q.options[b]?(changed?pick(q,a,'Primera elección')+pick(q,b,'Última elección'):pick(q,b,'Tu elección')):'';
   return `<details class="choice-wrap"><summary>Caso ${i+1} · ${cap.lesson.topics[(q.topic||i+1)-1].concept}</summary>
   <p>${q.scene}</p><p><b>${q.question}</b></p>${chosen}
   ${q.options[b]&&b!==q.best&&(!changed||a!==q.best)?`<details><summary>Contrastar con otra respuesta</summary>${pick(q,q.best,'La opción mejor respaldada')}</details>`:''}
   <p class="explain-one">${q.takeaway}</p></details>`
 }).join('')}</details>`
}

function renderEnd(){
 const all=st.complete.length===8,n=nextChapter(chapter%8+1);
 main.innerHTML=`<section class="wrap ending"><div class="eyebrow">${ico('tick')}Capítulo ${num(chapter)} completado</div><h1>${names[chapter-1]}</h1>${insights(chapter)}<a class="quiet deck-inline" href="#tarjetas/${chapter}">${ico('brain',17)}Practicar las 4 ideas con tarjetas</a>${fieldWork()}${connection()}${reflectChoices(chapter)}
 <div class="actions"><a class="cta" href="${all?'#fin':goal(n)}">${all?'Ir al caso final':'Continuar con el capítulo '+num(n)}</a>
 <button class="quiet" data-retry>${ico('redo',17)}Reiniciar los cuatro casos</button></div><details class="fold"><summary>Para seguir explorando</summary><div class="inline"><a class="source" href="#fuentes/${chapter}">Bibliografía</a><a class="source" href="#biblioteca/${chapter}">Vídeos y audios opcionales</a></div></details><a class="back inline" href="#inicio">${ico('left',17)}Volver al curso</a></section>`;
 scrollTo(0,0); main.focus({preventScroll:true})
}
function studyCard(s){
 return `<section class="research"><div class="eyebrow">${ico('explore',19)}Antes de ver los datos</div>
 <h3>${s.title}</h3><p>${s.method}</p><div class="answers">${s.options.map((v,i)=>`<button class="option" data-study="${i}" aria-pressed="false"><span>${'ABC'[i]}</span>${v}</button>`).join('')}</div>
 <button class="source show-study" data-reveal>Ver los resultados sin hacer una predicción</button><div id="researchResult" aria-live="polite"></div></section>`
}
function correlations(){
 return `<figure class="coeff"><figcaption>Correlación con el compromiso en relaciones de pareja</figcaption>${[['Satisfacción',67],['Inversiones',54],['Alternativas',-48]].map(([label,val])=>`<div><span>${label}</span><i aria-hidden="true"><b style="left:${50+Math.min(0,val/2)}%;width:${Math.abs(val/2)}%;background:var(--${val>0?'teal':'accent'})"></b></i><strong>${val>0?'+':'−'}0,${Math.abs(val)}</strong></div>`).join('')}<div><span></span><small><span>−1</span><span>0</span><span>+1</span></small></div></figure>`
}
function respond(btn,key,id,html){
 document.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 const dest=$('#'+id);dest.innerHTML=`<div class="lab-note">${html}</div>`;
 if(dest.getBoundingClientRect().bottom>window.innerHeight-12)dest.scrollIntoView({block:'nearest'})
}
function revealStudy(btn,i){
 const s=D[chapter-1].study;
 if(chapter===5&&!$('#afterStudy').innerHTML)$('#afterStudy').innerHTML=marginBox(D[chapter-1],0);
 respond(btn,'study','researchResult',`<strong>${i===s.best?'Tu predicción coincide con los datos.':'Esto encontró el equipo.'}</strong><p>${s.result}</p>${chapter===6?correlations():''}<p><b>Hasta dónde llega el resultado</b></p><p>${s.limit}</p>
 <a class="source" target="_blank" rel="noopener noreferrer" href="${s.url}">${s.author} · ${s.linkLabel||'Resumen en inglés'}</a>${s.full?`<p><a class="source" target="_blank" rel="noopener noreferrer" href="${s.full}">${s.fullLabel||'Consultar el manuscrito en inglés · Tabla 2, fila «Romantic relationship»'}</a></p>`:''}`)
}
function practiceList(ids){
 return ids.map(i=>`<div class="row guide-item"><a href="#aplica/${i}" data-close><b>${num(i)}</b>${D[i-1].field.title}</a>${saveBtn('p'+i,D[i-1].field.title,'icon-save')}</div>`).join('')
}
function fieldWork(){
 const f=D[chapter-1].field;
 return `<section class="field">
 <div class="row"><div class="eyebrow">${ico('chat',19)}Para probar en la vida diaria</div>${saveBtn('p'+chapter,f.title,'icon-save')}</div>
 <h2>${f.title}</h2><p>${f.case}</p>
 ${chapter===2?'<p class="safety">Si te preocupa que tu pareja te castigue por reservarte algo, puedes practicar a solas y buscar apoyo en alguien de confianza.</p>':''}
 ${[5,7,8].includes(chapter)?'<p class="safety">Si hay miedo, presión o amenazas, prioriza tu seguridad y busca apoyo de confianza. Puedes omitir esta conversación.</p>':''}
 <blockquote>«${f.start}»</blockquote>
 <h3>Elige lo que responde la otra persona</h3>
 <div class="answers">${f.branches.map(([l],i)=>`<button class="option" aria-pressed="false" data-branch="${i}"><span>${'AB'[i]}</span>${l}</button>`).join('')}</div>
 <div id="reply" aria-live="polite"></div>
 <div class="observe"><b>Qué observar después</b><p>${f.check}</p></div>
 <details class="fold"><summary>Para practicar a solas</summary><p>${f.solo}</p></details></section>`
}
function directPractice(){
 const pos=st.caseAt?.[chapter]
 const resume=pos!=null?`<a class="source inline resume-test" href="#capitulo/${chapter}/4">${ico('left',15)}Retomar el caso ${pos+1}</a>`:st.complete.includes(chapter)?`<a class="source inline resume-test" href="#cierre/${chapter}">${ico('left',15)}Volver al cierre del capítulo ${num(chapter)}</a>`:'';
 main.innerHTML=`<section class="wrap ending guide"><div class="row"><button class="back inline" data-modal="situations">${ico('left',17)}Todas las prácticas</button><a class="back" href="#inicio">Mi curso</a></div>
 <h1 class="sr">${D[chapter-1].field.title}</h1>${resume}${fieldWork()}<div class="actions"><a class="cta" href="#capitulo/${chapter}/1">Explorar el capítulo ${num(chapter)}</a><a class="quiet" href="#capitulo/${chapter}/3">Ir al experimento</a></div></section>`
}
const finalSteps=[{"n":4,"j":1,"title":"¿A quién le hace más falta la llamada?","scene":"Lara y Simón llevan seis años juntos. Hace un mes, Simón se fue a trabajar a otra provincia con un contrato de doce semanas. Esta semana hablaron por teléfono seis noches. Lara llamó cinco veces y Simón una. El domingo, al despedirse, ella le dijo «Si yo no te llamara, nos pasaríamos la semana sin hablar». ¿Qué te gustaría averiguar primero?","choices":[["Quién llamaba más cuando vivían cerca.","Hasta que Simón se fue apenas se llamaban. Iban juntos al trabajo y hablaban durante todo el trayecto.","La iniciativa cambia con la distancia. Averiguar qué pasó con aquella conversación de camino al trabajo puede ayudarte más que comparar los registros de llamadas."],["Cómo terminaron las llamadas.","Cuatro noches Lara tuvo que despedirse diciendo «Ahora sí me tengo que acostar». Las cuatro veces, a Simón le quedaban cosas por contar. De las otras dos despedidas sabemos poco.","Una persona puede proponer más conversaciones y la otra querer que duren más. ¿Quién se quedó con ganas de hablar la noche en que no llamó nadie?"],["Cuántas noches quería hablar cada uno.","Por separado, ambos dicen que les gustaría hablar un rato todos los días. A Lara le pesa sobre todo sentir que, si se descuida, el contacto se pierde.","La frecuencia deseada coincide. Queda por averiguar qué le comunicaría a Lara una llamada espontánea y qué espera Simón cuando decide si marcar o esperar."]]},{"n":1,"j":4,"title":"Una frase antes de subir al ómnibus","scene":"Los dos quieren hablar todos los días. Hace un mes, justo antes de salir de viaje, Simón le preguntó a Lara a qué hora terminaban sus clases de la noche. «Yo te llamo cuando esté libre», le dijo ella. Simón recuerda esas palabras cada vez que está a punto de marcar. ¿Qué preguntarías?","choices":[["«Lara, ¿para qué día era el plan?»","«Solo para el día en que llegaba él. A partir de ahí supuse que llamaría quien tuviera algo que contar».","Convertir un acuerdo de una noche en una costumbre de tres meses cambia por completo a quién le toca estar pendiente."],["«Simón, ¿qué crees que pasaría si llamaras tú?»","«Me da miedo interrumpir una clase. La primera vez que llamé, colgó enseguida».","El recuerdo le da una razón para esperar. También puede averiguar si lo que pasó aquella noche le sirve para tomar la misma decisión todos los días."],["«¿Cómo se ponen de acuerdo para otras cosas?»","Les preguntas a los dos por separado y coinciden. Para cada viaje, quien sale antes del trabajo busca los pasajes y propone una fecha.","Hay costumbres que los dos interpretan igual. La pregunta es si en este asunto tienen tantos ejemplos compartidos como con los pasajes."]]},{"n":2,"j":1,"title":"«Quédate un momento»","scene":"Acuerdan que cualquiera de los dos puede llamar. Si el otro está ocupado, propondrá una hora. El lunes siguiente, Simón llama al terminar su turno. Quiere pedir un cambio de equipo porque en el otro le enseñarían la parte del oficio que más le interesa. Lleva media hora ensayando la petición y le tiembla la voz. «Quédate ahí un momento», le dice. ¿Qué te gustaría oír de ella?","choices":[["«Aquí estoy. ¿Te hago compañía un rato?»","Simón asiente. Al darse cuenta de que Lara no puede verlo, dice «Sí, por favor». Pasan un minuto sin hablar.","A veces la primera ayuda consiste en recuperar la calma en compañía. Es posible que después le sirva algo distinto."],["«¿Quieres ensayar conmigo lo que vas a decir?»","«Sí, pero primero dame un segundo. Todavía tengo el corazón en la garganta».","Ensayar podría darle confianza para defender su petición. Simón te está indicando en qué momento lo ayudaría."],["«¿Qué es lo que más te preocupa?»","«Que, si pido el cambio y me dicen que no, todos van a saber que me quiero ir».","Ahora conoces el riesgo que él percibe. Para apoyarlo sigue siendo útil preguntarle qué papel quiere que tengas en su decisión."]]},{"n":3,"j":2,"title":"La llamada desde la escalera","scene":"Después de un rato de compañía y un ensayo, Simón pidió el cambio. El martes llama desde la escalera del trabajo. «¡Me dijeron que sí!». A Lara se le escapa una sonrisa. También se pregunta si le pagarán lo mismo. ¿Por dónde seguirías la conversación?","choices":[["«¿Y qué va a pasar con el sueldo?»","«Me van a pagar lo mismo. ¿Sabes qué fue lo mejor?».","La pregunta despeja una duda real. Simón te ofrece otra oportunidad para compartir qué significó para él que le dijeran que sí."],["«¡Cuéntame cómo fue!»","Simón imita la voz de su jefa. «En cuanto quieras. Pensábamos proponértelo el mes que viene». Los dos se ríen.","Al reconstruir la escena, él puede disfrutar otra vez de la sorpresa y ella se entera de algo que no cabía en la noticia."],["«¡Qué alegría! ¿Se lo contamos a mi hermana?»","«Espera, déjame contárselo yo. Fue ella quien me dio la idea».","Compartir el entusiasmo puede hacerle bien. Preguntarle antes de difundir la noticia le deja elegir con quién quiere revivirla."]]},{"n":5,"j":4,"title":"Otra vez «más tarde»","scene":"El cambio trae un horario nuevo. El miércoles Lara pregunta si Simón podrá ir a verla el sábado. Él dice que todavía no lo sabe. Ella insiste, esta vez en un tono más alto. Él se queda un rato en silencio. «Más tarde, por favor». Queda un solo pasaje barato y ella tiene que salir en media hora. ¿Qué distinguiría una pausa de otra forma de dejarle el problema en las manos?","choices":[["Que Simón proponga a qué hora volverá.","«Son las cinco. Reviso los turnos y te llamo a las cinco y diez».","Si cumple, les quedarán veinte minutos para decidir juntos. Una hora concreta vale por lo que todavía permite hacer a los dos."],["Que Lara acepte esperar hasta la noche.","«Está bien. Si se vende ese pasaje, yo no tengo para el otro».","Ella acepta la espera y acaba de ponerle un precio. ¿Lo entendieron los dos? Una pausa puede decidir el viaje sin que nadie diga que no va a ir."],["Que acuerden quién se ocupará del pasaje.","«Yo reviso los turnos y te aviso en diez minutos. Si tengo libre, lo compro yo. Si no, buscamos otra fecha».","Así dejan de depender de que Lara vuelva a preguntar. Queda por comprobar si ambos quieren el mismo viaje y si Simón retoma el asunto cuando prometió."]]},{"n":7,"j":3,"title":"Un sábado sin reloj","scene":"Esa tarde volvieron a hablar y consiguieron el pasaje. El sábado, ya juntos, Lara le propone a Simón quedarse en casa. Quiere tener un rato de intimidad. Simón prepara café y saca el dominó. Al cabo de un rato, ella le dice «Pensé que ibas a tener más ganas de verme». ¿Qué te ayudaría a entender ese desencuentro?","choices":[["Preguntar qué había imaginado cada uno.","Él llevaba todo el camino pensando en la revancha de la última partida. Ella había imaginado que harían el amor.","Hay una diferencia de planes. Para hablar de una diferencia de deseo falta saber qué le apetecía a cada uno y qué creyó que quería el otro."],["Preguntar qué le habría gustado oír a Lara.","«Que me extrañaba. Que había tenido ganas de acostarse conmigo. Después a lo mejor yo misma escogía el dominó».","Oír que te desean y querer tener relaciones en ese momento son dos deseos que pueden ir por separado."],["Preguntar qué quieren hacer ahora.","«A mí me vendría bien un abrazo», dice él. A ella también le apetece.","Acaban de elegir algo que quieren los dos. Nada de lo que imaginaron antes de verse los obliga a seguir después del abrazo."]]},{"n":8,"j":3,"title":"Una voz conocida","scene":"Esa misma tarde, Lara recibe un audio de su hermana. Simón reconoce la voz. «¿Está bien? La oí llorando». Su cuñada le ayudó a cambiar de equipo y él le tiene cariño. Lara sabe que su hermana quiere mantener en reserva lo que pasó. ¿Qué respuesta explorarías?","choices":[["«Necesita compañía. ¿Te parece bien que la vea esta tarde?»","«Claro, ¿te recojo en casa de tu hermana para ir a cenar?». Los dos reorganizan la tarde sin entrar en detalles de lo que le ha pasado a ella.","Una parte de la noticia afecta a sus planes. La historia de la hermana le corresponde a ella."],["«Voy a preguntarle si le gustaría que la llamaras».","La hermana responde «Hoy prefiero que vengas tú. Mañana lo llamo yo».","La hermana puede decidir cuándo y con quién hablar. Simón puede mostrarle interés sin que Lara tenga que reproducirle el mensaje entero."],["«Prefiero que te lo cuente ella. ¿Qué te preocupa?»","«Habíamos quedado en que yo la llevaría a la terminal mañana. ¿La llamo para confirmar la hora?».","Simón puede confirmar el viaje sin preguntarle a Lara qué dice el audio. ¿Qué te pareció que le preocupaba cuando oíste la primera pregunta?"]]},{"n":6,"j":1,"title":"La primera semana de vuelta","scene":"Simón regresó el domingo por la tarde a la provincia donde trabaja. Hoy, una semana después, Lara se da cuenta de que desde el lunes han hablado las siete noches. Él llamó cuatro veces y ella tres. Lara se siente más buscada. A Simón le ofrecen prolongar el contrato. Un amigo dice «Ahora que ya resolvieron lo de las llamadas, seguro que les va bien otros tres meses». ¿Qué averiguarías antes de darlo por hecho?","choices":[["Lo que disfruta cada uno y lo que le cuesta.","Lara disfruta las llamadas y extraña volver del trabajo con él. Simón está contento en el nuevo equipo y detesta pasar tantas horas viajando.","La satisfacción con una parte de su vida mejoró. Para valorar la relación completa conviene escuchar a ambos, incluidos los costos que no aparecen en el teléfono."],["Qué quiere cada uno para los próximos meses.","Los dos quieren seguir juntos. Lara quiere que Simón vuelva cuando acaben las doce semanas. Él quiere pedir una prórroga de un mes.","El deseo de seguir juntos no responde por sí solo a la pregunta del contrato. Ahora tienen dos propuestas concretas que comparar."],["Si les ha ido bien otras veces a distancia.","«Una vez pasamos cuatro meses así. Seguimos juntos», cuenta Simón. Lara recuerda esos meses como los más difíciles de sus seis años en pareja.","Durar y estar a gusto son cosas distintas. ¿Qué les preguntarías dentro de tres meses para saber cómo le fue a cada cual?"]]}];
const callViews=[
 ['Iniciativa','Llamó cinco noches.','Llamó una noche.','Al contar quién tomó la iniciativa, la balanza se inclina hacia Lara. ¿Qué habría hecho Simón si el teléfono hubiera tardado diez minutos más en sonar?'],
 ['Despedidas','Cuatro noches dijo que tenía que irse a dormir.','Esas cuatro noches aún tenía cosas que contar.','Ahora quizá pienses en Simón. Que él quisiera seguir hablando a esa hora tampoco te dice cuántos minutos habría querido conversar Lara si hubieran empezado más temprano.'],
 ['Frecuencia deseada','Quería hablar las siete noches.','Quería hablar las siete noches.','Aquí coinciden. Sabes cuántas noches de conversación deseaban. Todavía tendrías que preguntar cuánto tiempo quería hablar cada uno y qué esperaba de la llamada.'],
 ['Quejas','«Si yo no te llamara, nos pasaríamos la semana sin hablar».','En el relato no aparece ninguna queja suya.','Lara quería que a Simón se le ocurriera buscarla. ¿Cuántas veces habrá recibido Simón justo lo que quería sin tener que pedirlo?']
];
function compareCalls(k){
 const v=callViews[k];
 return `<div class="caller-pair"><div><b>Lara</b><p>${v[1]}</p></div><div><b>Simón</b><p>${v[2]}</p></div></div><p>${v[3]}</p>`
}
function callLab(){
 const k=st.finalV5?.measure??0;
 return `<section class="call-lab"><h3>Cuatro maneras de leer la primera semana</h3>
 <p>Si solo pudieras observar una cosa, ¿quién te parecería más interesado en hablar? Elige qué mirar y compara las respuestas.</p>
 <div class="model-picks" role="group" aria-label="Qué observar en la primera semana">${callViews.map(([label],j)=>`<button class="lab-choice" data-calls="${j}" aria-pressed="${k===j}">${label}</button>`).join('')}</div>
 <div id="callView" aria-live="polite">${compareCalls(k)}</div></section>`
}
function setCalls(k){
 if(!st.finalV5||!callViews[k])return;
 st.finalV5.measure=k;save()
 document.querySelectorAll('[data-calls]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.calls===k))
 $('#callView').innerHTML=compareCalls(k)
}
function finale(){
 const idx=st.finalV5?.at??0;
 main.innerHTML=`<section class="wrap ending last-story">
 <div class="eyebrow">${ico('sun',22)}${st.complete.length===8?'Ocho capítulos completados':'Caso final · Ocho capítulos'}</div>
 <h1>La llamada del domingo</h1>
 <p class="desc">Todo empieza con una queja un domingo por la noche. Elige por dónde seguir la conversación. Puedes probar varias opciones en cada escena y comparar al final tu primera elección con la última.</p>
 <div id="lastScene" tabindex="-1">${finalScene(idx)}</div>
 <div class="actions"><a href="#inicio" class="quiet">Volver al curso</a><a href="#guardados" class="quiet">Ver guardados</a></div></section>`
}
function finaleResult(i,j){
 const c=finalSteps[i],t=D[c.n-1].lesson.topics[c.j-1];
 const a=c.choices[j]
 return `<div class="lab-note">
 <p class="follow-story">${a[1]}</p><div class="eyebrow">${num(c.n)}.${c.j} · ${t.concept}</div><p>${a[2]}</p>
 <div class="actions"><button class="cta" data-advance="${i+1}">${i===finalSteps.length-1?'Volver a la pregunta inicial':'Siguiente escena'}</button>
 ${saveIdea(t,readKey(c.n,c.j))}</div></div>`
}
function finalScene(i){
 const state=st.finalV5||{first:{},seen:{}}
 const end=i===finalSteps.length;
 const progress=`<div class="row final-index"><span class="eyebrow">${end?'El desenlace':'Escena '+(i+1)+' de '+finalSteps.length}</span>
 ${i?`<button class="back inline" data-advance="${i-1}">${ico('left',15)}Escena anterior</button>`:''}</div>
 <progress aria-label="Escenas exploradas" value="${Object.keys(state.first).length}" max="${finalSteps.length}"></progress>`
 if(end){
   const first=state.first[0];
   return progress+`<h2>¿Quién quería hablar más?</h2>
   <p>Empezaste por averiguar <b>${['quién llamaba más cuando vivían cerca','cómo terminaron las llamadas','cuántas noches quería hablar cada uno'][first]}</b>. ${['Ahora sabes que perdieron un rato de conversación al dejar de ir juntos al trabajo.','A Simón le quedaron cosas por contar al menos cuatro noches, aunque solo tomó la iniciativa una vez.','Descubriste que ambos deseaban hablar cada noche. En el registro de llamadas habría sido difícil adivinarlo.'][first]}</p>
   <div class="call-table"><table><caption>¿Quién llamó primero? Número de noches en cada semana</caption><thead><tr><th scope="col">Semana</th><th scope="col">Lara</th><th scope="col">Simón</th><th scope="col">Nadie</th></tr></thead><tbody>
   <tr><th scope="row">Semana de la queja</th><td>5</td><td>1</td><td>1</td></tr><tr><th scope="row">Semana del regreso</th><td>3</td><td>4</td><td>0</td></tr></tbody></table></div>
   ${callLab()}
   <p>Si contaras las llamadas para decidir quién necesita más atención, tu respuesta cambiaría de una semana a otra. Primero dirías que Lara y después, que Simón. ¿Qué ocurrió entre esas dos semanas? Cambió el horario de Simón, se vieron en persona y aclararon por qué él solía esperar a que ella llamara. El recuento por sí solo no permite saber qué influyó más.</p>
   <p>A los dos les apetecía hablar cada día. A Lara, además, le importaba sentirse buscada. La próxima vez que oigas «Siempre soy yo quien te llama», quizá quieras hacer una pregunta antes de echar cuentas.</p>
   <p class="last-line">«Cuando soy yo quien te llama, ¿qué cambia para ti?»</p>
   <p>Es domingo otra vez. Simón empieza a contarle a Lara lo que ha pensado sobre el contrato y se interrumpe. «Espera. ¿Cómo te fue con el grupo de la noche?». Lara se acomoda en el sofá. «¿Tienes un buen rato? Porque hoy sí que tengo cosas que contarte».</p>
   <details class="fold story-back across">
   <summary>¿Se quejan más las mujeres de que les falta atención?</summary>
   <p>Imagina que mañana diez personas te cuentan una historia parecida a la de Lara. Nueve son mujeres. ¿Cuántos hombres y cuántas mujeres de tu entorno no te contaron nada sobre su relación? ¿Cuántos se lo habrán contado a alguien más?</p>
   <p>Hay una pregunta para la que sí tenemos una pista. En el estudio de Heyman y sus colegas con familias que criaban hijos pequeños, tanto las mujeres como los hombres querían, en promedio, recibir más atención. Ellas deseaban un aumento mayor. Al tener en cuenta cuánto quería cambiar cada persona en los otros 33 aspectos de su relación, la diferencia en atención dejó de ser clara.</p>
   <p>¿Y las quejas? El cuestionario medía qué querían cambiar. Para averiguar quién se queja más a menudo hace falta otra medida.</p>
   <details class="expand-stat"><summary>¿Cómo lo investigarías?</summary>
   <p>Para empezar, elegiría a las parejas antes de saber si tienen algo que reclamar. Durante dos semanas preguntaría a cada persona por separado si ese día echó de menos alguna forma de atención, si la pidió y si expresó malestar por no recibirla. Pediría también a su pareja que dijera qué percibió. Una misma frase puede ser una invitación para quien la dice y sonar a reproche para quien la oye.</p>
   <p>Probemos con dos diarios inventados. Inés echó de menos un rato de conversación diez de las catorce noches y se quejó en seis de ellas. Luis echó de menos ese rato tres noches y se quejó las tres veces. ¿Quién se quejó con más frecuencia?</p>
   <div class="call-table diary-compare"><table><caption>Los mismos diarios, dos preguntas</caption>
   <thead><tr><th scope="col">¿Qué contamos?</th><th scope="col">Inés</th><th scope="col">Luis</th></tr></thead>
   <tbody><tr><th scope="row">¿Cuántas noches se quejaron en total?</th><td><b>6 de 14</b></td><td>3 de 14</td></tr>
   <tr><th scope="row">¿Cuántas veces se quejaron cuando les faltó conversación?</th><td>6 de 10<br>60 %</td><td><b>3 de 3<br>100 %</b></td></tr></tbody></table></div>
   <details><summary>¿Por qué se invierte el resultado?</summary>
   <p>Según los diarios, Inés se quejó el doble de noches que Luis. Sin embargo, cada vez que Luis echó de menos la conversación, se quejó. A Inés le faltó esa conversación cuatro noches en que no se quejó. Tal vez hizo una petición tranquila o tal vez guardó silencio. ¿Cómo lo averiguarías si solo llevaras la cuenta de las quejas?</p>
   <p>¿Y si mañana Luis extraña la conversación y decide irse a dormir sin decir nada? Al añadir una noche, su porcentaje bajaría del 100 % al 75 %. Y si alguien estuvo a gusto las catorce noches, la segunda proporción ni siquiera se puede calcular. Sigue abierta la pregunta de qué haría esa persona si algo le faltara.</p></details></details>
   <div class="actions"><a class="source" href="#repaso/4/3">Repasar cómo se interpreta el promedio</a>
   <a class="source" target="_blank" rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2778212/#T2">Heyman y colaboradores (2009) · Tabla 2</a></div></details>
   <h2>Ocho ideas para volver a usar</h2>
   <p>Abre una escena para comparar tus elecciones. Puedes guardar conceptos para practicar en <a class="source inline" href="#guardados">Guardados</a>.</p><a class="quiet deck-inline" href="#tarjetas/final">${ico('brain',17)}Practicar las 8 ideas con tarjetas</a>
   ${finalSteps.map((c,k)=>{
     const t=D[c.n-1].lesson.topics[c.j-1],a=state.first[k],b=state.seen[k]
     const show=(j,label)=>`<p><b>${label}</b> · ${c.choices[j][0]}</p><p>${c.choices[j][1]}</p><p>${c.choices[j][2]}</p>`
     return `<details class="fold story-back"><summary>${k+1}. ${c.title}<span class="case-concept">${num(c.n)}.${c.j} · ${t.concept}</span></summary>
      <p>${c.scene}</p>${show(a,a===b?'Tu elección':'Primera elección')}${a!==b?show(b,'Última elección'):''}
      <p><b>${t.concept}</b> · ${t.take}</p>
      <div class="actions"><button class="quiet" data-advance="${k}">Probar otra pregunta</button>${saveIdea(t,readKey(c.n,c.j))}</div>
      <a href="#repaso/${c.n}/${c.j}" class="source">Repasar el tema ${num(c.n)}.${c.j}</a></details>`
   }).join('')}
   <div class="actions"><button class="cta" data-modal="situations">Elegir una práctica para esta semana</button><button class="quiet" data-advance="0">Releer la historia</button></div>`
 }
 const c=finalSteps[i],selected=state.seen[i]
 return progress+`<h2>${c.title}</h2><p>${c.scene}</p>
 <div class="answers">${c.choices.map(([v],j)=>`<button class="option" aria-pressed="${j===selected}" data-final="${j}" data-moment="${i}"><span>${'ABC'[j]}</span>${v}</button>`).join('')}</div>
 <div aria-live="polite" id="reflection">${selected!=null?finaleResult(i,selected):''}</div>
 ${Object.keys(state.first).length===8?`<button class="back inline" data-advance="8">Ver el desenlace</button>`:''}`
}
function finalReply(btn,i,j){
 const s=st.finalV5??={first:{},seen:{},at:i}
 s.first[i]??=j;s.seen[i]=j;s.at=i;save()
 document.querySelectorAll('[data-final]').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 const dest=$('#reflection')
 dest.innerHTML=finaleResult(i,j)
 $('#lastScene progress').value=Object.keys(s.first).length
 if(dest.getBoundingClientRect().bottom>window.innerHeight-4)dest.scrollIntoView({block:'nearest'})
}
function advanceFinal(i){
 const s=st.finalV5
 if(!s||i<0||i>8||i>Object.keys(s.first).length)return
 s.at=i;save()
 const el=$('#lastScene');el.innerHTML=finalScene(i);el.focus({preventScroll:true});el.scrollIntoView({block:'start'})
}

function render(){
 head();
 let title='Psicología de las relaciones de pareja';
 if(page==='cierre'&&st.complete.includes(chapter)){title='Cierre · '+names[chapter-1];renderEnd()}
 else if(page==='cierre'||page==='repaso'){title='Repaso · '+names[chapter-1];main.innerHTML=mapReview(chapter)}
 else if(page==='capitulo'){title=names[chapter-1]+' · '+(stage===1?readingTitle(chapter,topic):steps[stage-1]);chapterPage()}
 else if(page==='fuentes'){title='Bibliografía';sourceLibrary()}
 else if(page==='aplica'){title=D[chapter-1].field.title;directPractice()}
 else if(page==='biblioteca'){title='Biblioteca';library()}
 else if(page==='guardados'){title='Guardados';favorites()}
 else if(page==='tarjetas'){title='Repaso personal';beginDeck(savedQuestions(deckScope()))}
 else if(page==='fin'){title='La llamada del domingo';finale()}
 else home();
 document.title=title+' · Vínculos'
}
function route(){
 if(dialog.open)dialog.close();
 const [v,n,s,u,from,origin]=location.hash.slice(1).split('/');
 fromReview=v==='capitulo'&&s==='1'&&['repaso','guardados'].includes(from)&&/^[1-4]$/.test(u)?from:false;
 reviewAt=v==='repaso'&&/^[1-4]$/.test(s)?Number(s):0;
 otherChapter=v==='capitulo'&&s==='1'&&from==='desde'&&/^[1-8]$/.test(origin)&&st.complete.includes(+origin)?+origin:0;

 page=['capitulo','biblioteca','guardados','tarjetas','aplica','fuentes','fin','repaso','cierre'].includes(v)?v:'inicio';
 chapter=/^[1-8]$/.test(n)?+n:1;stage=/^[1-4]$/.test(s)?+s:1;
 topic=/^[1-4]$/.test(u)?+u:1;
 if(page==='biblioteca'||page==='fuentes')filter={cap:/^[1-8]$/.test(n)?n:'all',type:'all',access:'all'};
 if(page==='cierre'&&!st.complete.includes(chapter))page='repaso';
 const ans=st.answers[chapter]||{};
 const priorCase=st.caseAt?.[chapter];
 const firstOpen=[0,1,2,3].find(i=>ans[i]==null)??3;
 question=Number.isInteger(priorCase)&&priorCase>=0&&priorCase<=firstOpen?priorCase:st.complete.includes(chapter)&&Object.keys(ans).length===4?0:firstOpen;
 render();main.focus({preventScroll:true});window.scrollTo(0,0);
 if(page==='repaso'&&reviewAt){
  const item=$('#recall-'+reviewAt+' summary');
  if(item){item.focus({preventScroll:true});item.scrollIntoView({block:'center'})}
 }
}
function toggle(a,k){const i=a.indexOf(k);if(i<0)a.push(k);else a.splice(i,1);save();return i<0}
function langChange(v){
 if(v===st.lang)return;
 st.lang=v;if(v==='es'&&filter.access==='e')filter.access='all';save();library();
 $('[data-switch="'+v+'"]').focus({preventScroll:true});toast('Recursos en '+mode().toLowerCase());
}
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.matches('[data-chapter]'))location.hash=goal(+t.value);
 if(t.dataset.filter==='cap'){location.hash=page+(t.value==='all'?'':'/'+t.value);return}
 if(t.dataset.filter){filter[t.dataset.filter]=t.value;library();$('[data-filter="'+t.dataset.filter+'"]').focus({preventScroll:true})}
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');

 if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.x||e.clientX>rect.right||e.clientY<rect.y||e.clientY>rect.bottom)dialog.close()}
 if(!btn)return;
 if(btn.matches('.skip')){e.preventDefault();main.focus();main.scrollIntoView({block:'start'});return}
 const a=btn.dataset;
 if(a.drill){drillAction(a.drill);return}
 if('hideupdate'in a){st.newReading=false;save();btn.closest('.revisit')?.remove();return}
 if('five'in a)chooseFive(btn,+a.five);
 if('film'in a)changeFilm(0,+a.film);
 if('tail'in a)changeFilm(1,+a.tail);
 if('ride'in a)shareRide(+a.ride);
 if('inside'in a)inside(a.inside);
 if('probe'in a)probeAnswer(btn,+a.probe);
 if('resetmix'in a)changeMix(16);
 if('sample'in a)samplePick(btn,+a.sample);
 if('track'in a)setTrack6(+a.track);
 if('grouping'in a)changeGroup7(+a.grouping);
 if('estimate'in a)changeEstimate7(+a.estimate,+a.interest);
 if('comparison7'in a)changeWords7(+a.comparison7);
 if('overlap8'in a)chooseEight('overlap8',+a.overlap8);
 if('loc8'in a)chooseEight('loc8',+a.loc8);
 if('middle'in a)changeMiddle(+a.middle);
 if('before'in a)hearVote(btn,'before',+a.before);
 if('after'in a)hearVote(btn,'after',+a.after);
 if('decision'in a)choose(btn,+a.decision);
 if('variant'in a)changeDemo(+a.variant);
 if('close'in a)dialog.close();
 if(a.modal)showModal(a.modal);
 if(a.switch)langChange(a.switch)
 if(a.look){
   st.look=a.look;save();$('.grid').classList.toggle('list',a.look==='list');
   document.querySelectorAll('[data-look]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.look===a.look))
 }
 if(a.save){
   const active=toggle(st.saved,a.save);
   syncMarks(a.save,active);
   if(page==='guardados')favorites();
   toast(active?'Se añadió a Guardados':'Se quitó de Guardados')
 }
 if(a.seen){
  const x=byKey.get(a.seen);
  const active=toggle(st.seen,x.url);
  btn.setAttribute('aria-pressed',active);btn.classList.toggle('done',active);
  btn.innerHTML=ico(active?'tick':'check',17)+(active?'Revisado':'Marcar revisado')
 }
 if('clear'in a){if(location.hash==='#biblioteca')route();else location.hash='biblioteca'}
 if('reveal'in a||'prediction'in a||'study'in a){
  const skip='reveal'in a;
  if(chapter===4)prediction(btn,skip?-1:+a.prediction);
  else revealStudy(btn,skip?-1:+a.study);
  const openStudy=$('[data-reveal]');openStudy.hidden=true;
  if(skip){const result=$('#researchResult');result.tabIndex=-1;result.focus({preventScroll:true})}
 }
 if('answer'in a){
   chooseCase(+a.answer);
   $('[data-answer="'+a.answer+'"]').focus({preventScroll:true});
   const feedback=$('#answerFeedback');if(feedback.getBoundingClientRect().bottom>window.innerHeight-22)feedback.scrollIntoView({block:'nearest'})
 }
 if('q'in a){question=+a.q;renderQuestion(true);$('.option').focus({preventScroll:true})}
 if('complete'in a)finishChapter();
 if('retry'in a){delete st.answers[chapter];if(st.firstAnswers)delete st.firstAnswers[chapter];if(st.caseAt)delete st.caseAt[chapter];question=0;save();location.hash='#capitulo/'+chapter+'/4'}
 if('reset'in a){
   const {saved,lang,look}=st;st={...fresh(),saved,lang,look};save();dialog.close();if(location.hash==='#inicio')route();else location.hash='inicio';toast('Progreso reiniciado')
 }

 if('branch'in a)respond(btn,'branch','reply',`<strong>Una forma de seguir</strong><p>${D[chapter-1].field.branches[+a.branch][1]}</p>`);
 if('final'in a)finalReply(btn,+a.moment,+a.final);
 if('calls'in a)setCalls(+a.calls);
 if('advance'in a)advanceFinal(+a.advance)
 if(btn.getAttribute('href')===location.hash){e.preventDefault();route()}
});
window.addEventListener('hashchange',route);route();

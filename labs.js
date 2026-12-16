window.labs={};
(function(L){
const intro=(el,title,sub,html)=>el.innerHTML=`<div><h2>${title}</h2><p>${sub}</p><div class="lab-panel">${html}</div></div>`;
function choices(el,spec,state,paint){
 const area=el.querySelector('.switches');
 area.innerHTML=spec.map(([prompt,...opts],i)=>`<fieldset><legend>${prompt}</legend><div class="lab-buttons">${opts.map((o,k)=>`<button class="lab-choice" data-idx="${i}" data-val="${k}">${o}</button>`).join('')}</div></fieldset>`).join('');
 function update(){
  area.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',state[+b.dataset.idx]===+b.dataset.val));
  paint(...state)
 }
 area.onclick=e=>{const b=e.target.closest('button');if(!b)return;state[+b.dataset.idx]=+b.dataset.val;update()};
 update()
}
function sliders(el,labels,state,steps,unit,paint,presets){
 const area=el.querySelector('.sliders');
 area.innerHTML=labels.map((l,i)=>`<label class="slider-wrap"><span class="row"><strong>${l}</strong><output></output></span><input aria-label="${l}" type="range" min="0" max="${steps[i][0]}" step="${steps[i][1]}" value="${state[i]}"></label>`).join('');
 const preset=el.querySelector('.presets');
 preset.innerHTML=presets.map(([label],i)=>`<button data-preset="${i}" class="lab-choice">${label}</button>`).join('');
 function update(){
   area.querySelectorAll('label').forEach((l,i)=>{
     l.querySelector('output').textContent=state[i]+unit[i];
     const range=l.querySelector('input');range.value=state[i];range.setAttribute("aria-valuetext",state[i]+unit[i]);
     range.style.setProperty('--pos',state[i]/steps[i][0]*100+'%');
   });
   preset.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',presets[i][1].every((v,k)=>v===state[k])));
   paint(...state)
 }
 area.querySelectorAll('input').forEach((input,i)=>input.oninput=()=>{state[i]=+input.value;update()});
 preset.onclick=e=>{let b=e.target.closest('[data-preset]');if(!b)return;state=[...presets[+b.dataset.preset][1]];update()};
 update()
}
L[1]=el=>{
 intro(el,'El triángulo del amor','Elige «La oferta» y después «Probar a distancia». ¿Qué cambió entre Clara y Leo? También puedes mover los controles para imaginar otras historias.',`<div class="lab-buttons presets"></div>
 <div class="plot-grid"><svg viewBox="0 0 320 264" aria-label="Triángulo de pasión, intimidad y compromiso" role="img">
 <g fill="none" stroke="#e0dbd0" stroke-width="1.3">${[.25,.5,.75,1].map(p=>`<path d="M160 ${148-112*p}l${115*p} ${184*p}h-${230*p}Z"/>`).join('')}<path d="M160 36v112l-115 72M160 148l115 72"/></g>
 <polygon fill="#d45b3b48" stroke="#c44d32" stroke-width="2.5" stroke-linejoin="round"/>
 <g fill="var(--ink)" text-anchor="middle" font-size="15" font-weight="700"><text x="160" y="20">Pasión</text><text x="47" y="246">Intimidad</text><text x="264" y="246">Compromiso</text></g><g class="points"></g></svg>
 <div class="sliders"></div></div><div class="lab-note" aria-live="polite"></div><p class="helptext">Cada control cambia el dibujo. A partir de 6 cambia también la escena. Ese límite es una convención del ejercicio y carece de valor diagnóstico.</p>`);
 sliders(el,['Pasión','Intimidad','Compromiso'],[9,3,1],[[10,1],[10,1],[10,1]],['/10','/10','/10'],(p,i,c)=>{
   const pts=[[160,148-11.2*p],[160-11.5*i,148+7.2*i],[160+11.5*c,148+7.2*c]];
   el.querySelector('polygon').setAttribute('points',pts.map(p=>p.join(',')).join(' '));
   el.querySelector('.points').innerHTML=pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#c44d32" stroke="white" stroke-width="2"/>`).join('');
   const scene=[
    ['Una tarde sin mucho que decir','Se ven por costumbre. La conversación no termina de arrancar y ninguno menciona la próxima vez.'],
    ['Quieren seguir, aunque se sienten lejos','Después de unos meses difíciles, deciden darse tiempo. Ahora les toca averiguar qué necesitaría cada uno para volver a sentirse cerca.'],
    ['Confianza sin planes de futuro','Pueden hablar de cualquier cosa y se entienden enseguida. Podría ser una amistad o una pareja que ha decidido separarse y conserva la confianza.'],
    ['Una vida compartida','Siguen contándose el día antes de dormir y hacen planes a largo plazo. ¿Cómo vive cada uno el lugar que ocupa ahora el deseo en su relación?'],
    ['La atracción de los primeros encuentros','Tienen muchas ganas de volver a besarse. Todavía hay cosas importantes de sus vidas que ninguno se ha animado a contar.'],
    ['Una decisión rápida','Deciden mudarse juntos en pleno enamoramiento. Quizá aún les cueste decirse que alguno tiene dudas o que necesita tiempo a solas.'],
    ['Una decisión pendiente','Se desean y pueden hablar de lo que más les asusta. Uno de los dos recibió una oferta de trabajo en otra ciudad. Todavía no se han dicho si quieren seguir juntos.'],
    ['Un proyecto de los dos','Se desean, se sienten comprendidos y han decidido seguir juntos. Ahora les toca buscar una manera de verse que les convenga a los dos.']
   ][(p>=6?4:0)+(i>=6?2:0)+(c>=6?1:0)];
   const adjust=p>=6&&i>=6?'Cambia solo el compromiso. ¿Qué conversación añadirías o quitarías?':i>=6?'Cambia solo la pasión. ¿Qué podría seguir igual entre ellos?':'Sube la intimidad sin tocar las demás. ¿Qué se atreverían a contarse?';
   el.querySelector('.lab-note').innerHTML=`<strong>${scene[0]}</strong><p>${scene[1]}</p><p>${adjust}</p>`
 },[['Primera cita',[9,3,1]],['La oferta',[9,8,2]],['Probar a distancia',[9,8,8]],['Menos pasión',[3,8,8]]])
};
L[4]=el=>{
 intro(el,'Siete noches y tres historias posibles','Durante una semana cuentan quién propuso primero sentarse a conversar. Paula lo hizo cinco noches y Óscar una. La otra noche ninguno lo propuso. En promedio conversaron veinte minutos por noche. ¿Quién se quedó con ganas de más?',`
 <div class="tally" aria-label="Lunes a domingo. Paula, Paula, Óscar, Paula, nadie, Paula, Paula.">
 ${['Paula','Paula','Óscar','Paula','—','Paula','Paula'].map((who,i)=>`<div aria-hidden="true" class="tally-${who==='—'?'x':who==='Paula'?'p':'o'}"><small>${['Lu','Ma','Mi','Ju','Vi','Sá','Do'][i]}</small><b>${who}</b></div>`).join('')}</div>
 <div class="lab-buttons" data-votes>${['Paula','Óscar','Los dos por igual','Ninguno','Me faltan datos'].map((s,i)=>`<button class="lab-choice" aria-pressed="false" data-vote="${i}">${s}</button>`).join('')}</div>
 <div class="reply4" aria-live="polite"></div>
 <div class="try4" hidden>
 <h3>Lo que responde cada uno por separado</h3>
 <p>Elige una historia o cambia los minutos que cada uno quería conversar por noche. Lo que ocurrió esas siete noches se mantiene igual. Paula tomó la iniciativa cinco veces, Óscar una y el viernes ninguno. ¿En qué se distinguen las tres historias?</p>
 <div class="lab-buttons presets"></div><div class="two-sliders sliders"></div>
 <p class="lab-label">Conversaron veinte minutos por noche, en promedio</p>
 <div class="want4"></div><div class="lab-note" aria-live="polite"></div>
 <details class="expand-stat"><summary>¿Qué habría que preguntarles de verdad?</summary>
 <p>«¿Qué noche te apeteció seguir conversando? ¿Hubo alguna en que querías terminar antes?». Un promedio de veinte minutos puede esconder una noche de dos horas y otras seis de muy pocas palabras. También nos falta saber de qué querían hablar y si disfrutaron de la conversación.</p></details>
 </div><p class="helptext">Historias ficticias. Los minutos miden solo la duración de la conversación.</p>`);
 const greet=[
  'Paula tomó la iniciativa más veces. ¿Y si le bastaron los veinte minutos y a Óscar le habría gustado seguir hablando?',
  'Tal vez Óscar esperaba que Paula lo propusiera. También podría estar satisfecho con lo que conversaron.',
  'Es posible que desearan lo mismo, aunque las propuestas se repartieran de manera desigual. ¿Podrían querer cosas distintas con ese mismo reparto?',
  'Puede que la conversación les alcanzara a los dos. Hasta podrían haber preferido una charla más corta. Prueba a cambiar los minutos que querían sin tocar los que tuvieron.',
  'Sabes quién se adelantó a proponerlo. Te faltan los deseos de cada uno. Puedes probar qué cambiaría si pudieras preguntárselos.'
 ];
 const votes=[...el.querySelectorAll('[data-vote]')];
 votes.forEach((b,i)=>b.onclick=()=>{
   votes.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));
   el.querySelector('.reply4').innerHTML='<p>'+greet[i]+'</p>';
   el.querySelector('.try4').hidden=false
 });
 const explain=d=>d===0?'Justo lo que quería':Math.abs(d)+' min '+(d>0?'más de conversación':'menos de conversación');
 sliders(el,['Paula quería','Óscar quería'],[35,35],[[60,5],[60,5]],[' min',' min'],(p,o)=>{
   const a=p-20,b=o-20;
   const mess=[a,b].map((d,i)=>`<div><strong>${i?'Óscar':'Paula'}</strong><span>${d===0?explain(d):'Prefería '+explain(d)}</span><div class="want-rail" aria-hidden="true"><i style="left:${(20+Math.min(d,0))/60*100}%;width:${Math.abs(d)/60*100}%" class="${d<0?'less4':'more4'}"></i></div></div>`).join('');
   el.querySelector('.want4').innerHTML=mess;
   const who=p>o?'Paula':'Óscar',other=p>o?'Óscar':'Paula';
   let text;
   if(p===o)text=p===20?'Los dos obtuvieron el tiempo que querían en promedio. ¿Eso implica que ambos quedaron satisfechos cada noche?':p<20?'Los dos preferían conversaciones más cortas. También puedes buscar a alguien para contarle una sola cosa y terminar hablando mucho más de lo que pensabas.':'Ambos querían más tiempo, y en la misma medida. Si Paula suele adelantarse a proponer la conversación, Óscar puede quedarse a medias tantas veces como ella sin haberlo pedido primero.';
   else if(a*b<0)text=who+' prefería seguir conversando y '+other+' quería terminar antes. ¿Podrían hablar en otro momento o estar juntos un rato en silencio?';
   else if(Math.max(a,b)<=0)text='Ninguno quería más minutos. Quien propone conversar puede querer un rato breve para enterarse de algo concreto. ¿Qué te diría esa iniciativa sobre el tiempo que quería pasar hablando?';
   else if(a===0||b===0)text='Solo '+who+' quería hablar más. Para '+other+' la duración media fue justo la que quería. ¿Quién iba a proponer un cambio si se repitiera esta semana?';
   else text=p>o?'Paula quería más minutos y lo propuso primero más veces. ¿Y si hubiera sido Óscar quien deseaba más minutos? Prueba a cambiar los dos tiempos.':'Óscar lo propuso primero una sola vez y sin embargo era quien más tiempo quería. ¿Cómo lo habrías descubierto sin preguntárselo?';
   el.querySelector('.lab-note').innerHTML='<p>'+text+'</p>'
 },[['Historia 1',[35,35]],['Historia 2',[20,40]],['Historia 3',[30,10]]]);
};
L[6]=el=>{
 intro(el,'Cuatro futuros para Mar','Ensaya las dos decisiones por separado. En estas versiones Elena se queda en la ciudad. Si Mar acepta el empleo, tiene que mudarse. La casa se alquila con el taller, pero quien la alquile puede acordar compartir el local.',`<div class="switches"></div>
 <div class="lab-note" aria-live="polite"></div><details class="expand-stat"><summary>¿Qué cambia al comparar dos futuros?</summary><p>Deja fija la decisión sobre el trabajo y cambia solo la relación. Luego hazlo al revés. Si a Mar le costara llegar al taller en los dos escenarios en que acepta el empleo, ese tiempo de viaje contaría al decidir si se muda. Si el acceso de Mar dependiera de que siguieran juntas, ¿qué perdería al separarse aunque se quedara en la ciudad?</p></details>`);
 const lives=[
  ['Se quedan en la ciudad y siguen juntas','Pueden renovar el alquiler y conservar el desayuno de los domingos. Mar echa de menos la oportunidad que dejó pasar.','¿Qué querría hacer Mar con Elena aunque mañana volviera a presentarse la misma oferta?'],
  ['Se quedan en la ciudad y se separan','Elena renueva el alquiler por su cuenta. Mar encuentra una casa a dos calles. Su trayecto al trabajo sigue siendo el mismo.','Prueba el otro acuerdo sobre el taller. ¿Qué parte de la vida de Mar cambia con la separación y qué parte depende del acuerdo?'],
  ['Mar se muda y siguen juntas','Pagan dos alquileres y empiezan a consultar el horario de los autobuses. A Mar le encanta el trabajo nuevo. A las dos les cuesta acostumbrarse a los desayunos por separado.','Mar conservaría el puesto aunque terminara la relación. ¿Qué parte de su nueva semana querría reservar para Elena?'],
  ['Mar se muda y se separan','Mar se instala cerca del trabajo. Dos meses después, al hablar de lo que extraña, menciona el taller y a sus amigos del barrio.','Si siguieran juntas a distancia, ¿cuál de esas ausencias sentiría también?']
 ];
 choices(el,[['El empleo de Mar','Se queda en su puesto','Acepta la oferta'],['La relación','Siguen juntas','Se separan'],['¿De qué depende el acceso de Mar al taller?','De seguir en pareja','De un acuerdo independiente']],[0,0,0],(move,end,free)=>{
  const [title,story,ask]=lives[2*move+end];
  const key=free?'Mar puede seguir usando el taller aunque termine la relación.':'En esta versión, Mar solo podría usar el taller mientras ellas siguieran juntas.';
  const use=(free||!end)?(move?'Conserva la llave. El viaje le deja tiempo para ir un sábado al mes.':'Conserva la llave y puede ir a diario.'):'Mar devuelve la llave y tiene que llevarse sus herramientas.';
  const view=free?'Separarse, por sí solo, no le costaría el derecho a usar el local. Otra cosa es si querría seguir yendo.':(end?'Al terminar la relación ha perdido un lugar de trabajo. Ese coste puede pesarle incluso si está conforme con la separación.':'El acceso al taller es algo que podría perder si se separan. Aún falta saber cuánto le importa a Mar conservarlo.');
  el.querySelector('.lab-note').innerHTML=`<strong>${title}</strong><p>${story}</p><p><b>La llave del taller</b></p><p>${key} ${use} ${view}</p><p><b>${ask}</b></p>`
 })
};
L[7]=el=>{
 intro(el,'Lo que no se ve desde el sofá','Eva y Tomás están en el sofá. Se han preguntado si les apetece un abrazo y los dos han dicho que sí. Aquí puedes saber lo que siente cada uno. Cuando dicen que quieren un beso, cuentan que sienten deseo sexual. Verlos besarse, por sí solo, no te diría eso. Cambia una respuesta y fíjate en la conversación.',`<div class="switches"></div>
 <div class="lab-note" aria-live="polite"></div>
 <details class="expand-stat"><summary>¿Qué puedes deducir de un beso?</summary><p>Elige para ambos un momento en que aparecen las ganas y deja marcada la opción «Besarse». Cambia el momento en que aparecen las ganas de cada uno. ¿Podrías distinguir estas dos historias si solo vieras el final? Ahora conserva las ganas de ambos y elige «Seguir como están». ¿Qué se te escaparía si solo contaras los besos?</p></details>`);
 const start=['Desde antes del abrazo','Durante el abrazo','Solo quiere el abrazo'];
 const ev=['Ya venía pensando en besar a Tomás.','Mientras lo abraza, le entran ganas de besarlo.','Le encanta estar así. Quiere quedarse en el abrazo.'];
 const tom=['Ya tenía ganas de besar a Eva cuando ella se sentó en el sofá.','Hasta hace un momento solo quería un abrazo. Ahora le apetece besarla.','Disfruta del abrazo y quiere quedarse así.'];
 const talks=[
  ['«¿Te apetece que nos besemos?», pregunta Eva. «Sí», le dice Tomás. Se besan.','Los dos expresaron que les apetecía besarse. Una misma respuesta puede llegar después de dos historias distintas. Prueba a cambiar cuándo le entraron ganas a uno de los dos.'],
  ['«Me encantaría besarte, pero hoy prefiero quedarme así», dice Eva. «A mí me va bien», contesta Tomás.','Eva tiene ganas y decide quedarse en el abrazo. Tal vez tenga motivos que le gustaría contar en otro momento. También puede reservarlos para sí. A Tomás le basta con saber qué quiere Eva ahora.'],
  ['«¿Nos besamos?», pregunta Tomás. «Sí», dice Eva. Al poco rato, Tomás se aparta. Eva se detiene. «¿Estás bien?». «Sí. Quiero parar». «Claro».','La decisión cambió. Eva se detuvo al notar que Tomás se apartaba, antes de conocer el motivo. Para volver a acercarse tendrían que quererlo los dos.']
 ];
 choices(el,[['¿Cuándo le entran ganas a Eva de besar a Tomás?',...start],['¿Cuándo le entran ganas a Tomás de besar a Eva?',...start],['Si ambos tienen ganas, ¿qué deciden?', 'Besarse','Seguir como están','Besarse y parar']],[1,0,0],(e,t,d)=>{
   const both=e!==2&&t!==2;
   const last=el.querySelector('.switches').querySelectorAll('fieldset')[2];
   last.hidden=!both;last.disabled=!both;
   let [story,why]=talks[d];
   if(!both){
    if(e===2&&t===2){
     story='Cuando acaba el bolero, eligen otra canción. Siguen abrazados.';
     why='El abrazo era el plan que les apetecía a los dos. Si solo preguntaras por los besos, te perderías este rato de intimidad.';
    }else{
     story=e===2?'«¿Te apetece que nos besemos?», pregunta Tomás. «Prefiero seguir así». «Está bien», dice él.':'«¿Quieres un beso?», pregunta Eva. «Hoy solo quiero el abrazo». «Me gusta», responde Eva.';
     why='Uno de los dos tiene ganas de besar al otro. Los dos quieren el abrazo. Se quedan ahí. Cambia el momento en que aparecieron las ganas del beso. ¿Hay algún motivo para que eso cambie el deseo de la otra persona?';
    }
   }
   const timing=(e===2&&t===2)?'Lo que les apetece a los dos':(e===t)?(e?'A los dos les entran ganas durante el abrazo':'Los dos llegaron con ganas'):(both?'Las ganas aparecen en momentos distintos':(e===2?'Solo Tomás quiere un beso':'Solo Eva quiere un beso'));
   el.querySelector('.lab-note').innerHTML=`<strong>${timing}</strong><p><b>Eva</b> · ${ev[e]}</p><p><b>Tomás</b> · ${tom[t]}</p><b>Una conversación posible</b><p>${story}</p><p>${why}</p>`
 })
};
L[8]=el=>{
 intro(el,'¿Qué promesa se incumplió?','Prueba otras versiones del viernes de Alex y Sam. En todas, Sam acepta una cita romántica para esa noche y va a la cita. Alex siente celos. Hay dos decisiones distintas que reconstruir.',`<div class="switches"></div><div class="lab-note" aria-live="polite"></div><details class="expand-stat"><summary>Un reto con dos soluciones distintas</summary><p>Consigue que Sam cumpla lo acordado sobre las citas y deje a Alex esperando en el restaurante. Ahora haz lo contrario. ¿Cambiaste algo sobre los celos de Alex para conseguirlo?</p><details><summary>Comparar con dos ejemplos</summary><p>Si bastaba con avisar antes de salir, Sam podía hacerlo el jueves y después faltar a la cena que ambos habían confirmado. En cambio, si debían avisar antes de aceptar y Sam llamó al día siguiente de aceptar, incumplió el acuerdo sobre las citas. Si habían cambiado la cena de común acuerdo, no había una cena pendiente el viernes.</p></details></details>`);
 const p=el.querySelector('.lab-note');
 choices(el,[
 ['¿Qué habían acordado sobre las citas románticas?','Exclusividad','Avisar antes de aceptar','Avisar antes de salir','Solo dijeron «antes»'],
 ['¿Cuándo avisó Sam?','Antes de aceptar','Entre aceptar y salir','Al día siguiente de la cita'],
 ['¿Qué pasó con la cena del viernes?','No habían quedado','Sam dejó a Alex esperando en el restaurante','Los dos la pasaron al sábado']
 ],[3,1,0],(agreement,when,dinner)=>{
  const early=when===0,late=when===2;
  const ev=agreement===0?'breach':early?'ok':late?'breach':(['','breach','ok','open'][agreement]);
  const sequence=[
   'Sam avisó, aceptó la invitación y fue a la cita.',
   'Sam aceptó la invitación, avisó a Alex y fue a la cita.',
   'Sam aceptó la invitación y fue a la cita. Alex se enteró al día siguiente.'
  ][when];
  let reading;
  if(agreement===0)reading='El compromiso era no tener citas románticas con otras personas. '+(late?'Contarlo después no cambia ese compromiso.':'Avisar no equivale a renegociar la exclusividad. ¿Qué tendría que haber ocurrido antes de la cita para que cambiara ese acuerdo?');
  else if(agreement===3)reading=early?'Aunque la palabra «antes» les dejó una duda, Sam avisó tanto antes de aceptar como antes de salir. Esta vez las dos interpretaciones dan el mismo resultado.':late?'Avisar después queda fuera de las dos interpretaciones de «antes». La ambigüedad no impide saber eso.':'Aquí importa lo que entendieron por «antes». El aviso llegó tarde para una interpretación y a tiempo para la otra. Prueba otro momento para ver si la duda sigue importando.';
  else if(agreement===1)reading=early?'El aviso llegó antes de que Sam aceptara. No habían acordado pedir permiso.':'El acuerdo reservaba tiempo para enterarse antes de que Sam confirmara la cita. '+(late?'Alex se enteró cuando la cita ya había pasado.':'Alex se enteró antes de que salieran, pero la invitación ya estaba aceptada.');
  else reading=early?'Sam avisó incluso antes de aceptar la invitación. Bastaba con avisar antes de salir.':late?'Alex supo de la cita una vez que ya había pasado. Habían acordado avisarse antes de salir.':'Alex ya sabía de la cita cuando Sam salió. Habían acordado avisarse antes de salir, sin necesidad de avisar antes de aceptar.';
  const result={ok:'Se respetó el acuerdo sobre las citas',breach:'Se incumplió el acuerdo sobre las citas',open:'Importa qué significaba «antes»'}[ev];
  const dinnerText=[
   ['No había una cena acordada','Alex podía contar con esa noche y sentir decepción. Para hablar de una promesa de cenar juntos haría falta algo más.'],
   ['Sam incumplió el compromiso de cenar juntos','Alex se quedó esperando. Incluso si Sam avisó de la cita, había dos planes para la misma hora y Sam dejó la cena en pie.'],
   ['La cena sigue en pie para el sábado','Los dos aceptaron cambiar el día. Eso resuelve el problema del horario. La cita se valora por separado.']
  ][dinner];
  const last=dinner===1&&ev==='ok'?'Has encontrado un motivo para pedir una disculpa aunque se haya respetado el acuerdo sobre las citas. ¿Qué cambiaría si hubieran acordado pasar la cena al sábado?':
   dinner!==1&&ev==='breach'?'La cita vulneró una promesa aunque Alex no se quedara esperando en la mesa. ¿Qué ayudaría a reparar justo ese daño?':
   dinner!==1&&ev==='ok'?'Alex siente celos aun cuando se respetaron los compromisos. ¿Qué te gustaría preguntarle?':
   dinner===1&&ev==='breach'?'Imagina que Sam se disculpa por faltar a la cena. ¿Qué quedaría todavía por reconocer?':
   'Cambia solo el momento del aviso. ¿Cuándo deja de importar la diferencia entre las dos interpretaciones?';
  p.innerHTML=`<p>${sequence}</p><span class="lab-label">La cita</span><strong>${result}</strong><p>${reading}</p><span class="lab-label">La cena</span><strong>${dinnerText[0]}</strong><p>${dinnerText[1]}</p><p class="story-question">${last}</p>`;
 })
};
})(window.labs);

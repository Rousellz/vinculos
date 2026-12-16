window.labs[2] = function (el) {
  const factors = [
    ['Antes de despedirse', 'Todo iba bien', 'Quedó un desacuerdo'],
    ['¿Irene le avisó que tenía clase?', 'Sí, avisó', 'No, no avisó'],
    ['Cuando dejan algo pendiente', 'Suelen retomarlo', 'Suele quedar en el aire']
  ];
  const thoughts = [
    ['«Estará en clase. Luego hablamos».', 'Martín tiene una explicación para la demora y recuerda que suelen volver a hablar.'],
    ['«Espero que hoy sí encontremos un rato».', 'Saber dónde está Irene aclara la demora. La duda de Martín es si tendrán tiempo para hablar después.'],
    ['«Qué raro. ¿Se habrá entretenido con algo?»', 'Sin aviso, la demora llama su atención. Su experiencia le permite imaginar que hablarán más tarde.'],
    ['«Si no vuelvo a escribir, quizá se le pase».', 'Una tarde tranquila puede generar inquietud cuando otras conversaciones se han quedado a medias.'],
    ['«Me quedé con ganas de arreglarlo. La llamaré cuando salga».', 'Martín sigue pensando en el desacuerdo, aunque tiene motivos para esperar que lo retomen.'],
    ['«Sé que tiene clase. ¿Y si después cambiamos de tema otra vez?»', 'Una cosa es saber por qué Irene tarda y otra confiar en que volverán a hablar de lo ocurrido.'],
    ['«¿Seguirá molesta? La última vez pudimos hablarlo».', 'El desacuerdo hace que Martín se pregunte si hay distancia entre ellos. También recuerda otras reconciliaciones.'],
    ['«¿Y si ya no quiere hablar conmigo? ¿Le escribo otra vez?»', 'La incertidumbre, la discusión y el recuerdo de otros silencios pueden hacer que la espera se sienta más larga.']
  ];
  const state = [1, 1, 0];
  const controls = factors.map(([label, ...choices], i) => `
    <div class="sim-setting">
      <span class="sim-prompt">${label}</span>
      <div class="lab-buttons" role="group" aria-label="${label}">${choices.map((choice, j) =>
        `<button type="button" class="lab-choice" data-k="${i}" data-v="${j}">${choice}</button>`
      ).join('')}</div>
    </div>`).join('');
  el.innerHTML = `<div class="sim2">
    <h2>Tres horas sin respuesta</h2>
    <p>Ya sabes cómo terminó la espera. Imagina ahora otras versiones de esa tarde. Cambia una sola pista y observa qué explicación podría darle Martín a las tres horas de silencio.</p>
    <div class="lab-panel">
      <div class="lab-chat right"><span class="sim-who">Martín · 15:00</span>¿Tienes un rato para hablar hoy?</div>
      <div class="sim-stamp">18:00 · Sigue sin respuesta</div>
      <div class="sim-choices">${controls}</div>
      <div aria-live="polite" aria-atomic="true" class="lab-note" data-thought></div>
      <button type="button" class="lab-choice sim-reveal" aria-expanded="false" data-read>Ver la respuesta de Irene</button>
      <div data-story hidden>
        <div class="lab-chat"><span class="sim-who">Irene · 18:02</span>¡Ya salí de clase! Se me apagó el teléfono justo al llegar. ¿Te llamo?</div>
        <p>En las ocho versiones le pasó lo mismo a Irene. ¿Qué dato cambió más tu interpretación?</p>
        <details class="alt-call"><summary>¿Y si Irene no pudiera hablar hoy?</summary>
        <div class="lab-chat"><span class="sim-who">Otro desenlace · Irene</span>Se me apagó el teléfono en clase. Estoy agotada y prefiero que hablemos mañana.</div>
        <p>Martín sigue inquieto por la discusión. ¿A qué le darías prioridad durante los próximos minutos?</p>
        <div class="lab-buttons" role="group" aria-label="Opciones de Martín">
        <button type="button" class="lab-choice" data-later="0" aria-pressed="false">Acordar cuándo retomarlo</button>
        <button type="button" class="lab-choice" data-later="1" aria-pressed="false">Buscar compañía para esta tarde</button></div>
        <div data-callback aria-live="polite"></div></details>
      </div>
    </div>
  </div>`;
  const read = el.querySelector('[data-read]');
  const story = el.querySelector('[data-story]');
  const buttons = [...el.querySelectorAll('[data-k]')];
  function reveal(show) {
    read.setAttribute('aria-expanded', String(show));
    read.textContent = show ? 'Ocultar la respuesta' : 'Ver la respuesta de Irene';
    story.hidden = !show;
  }
  function paint() {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(state[+b.dataset.k] === +b.dataset.v)));
    const [thought, why] = thoughts[state[0]*4 + state[1]*2 + state[2]];
    el.querySelector('[data-thought]').innerHTML = `<span class="lab-label">Martín podría pensar</span><strong class="sim-thought">${thought}</strong><p>${why}</p>`;
  }
  buttons.forEach(b => b.onclick = () => {
    if (state[+b.dataset.k] === +b.dataset.v) return;
    state[+b.dataset.k] = +b.dataset.v;
    reveal(false);
    paint();
  });
  const endings = [
    '«Está bien. Mañana por la tarde estoy libre. Cuando sepas a qué hora puedes hablar, me avisas». A Martín le sirve proponer una hora. Si Irene está agotada, él puede dejar el teléfono y seguir con las fotos sin esperar una confirmación esta noche.',
    'Martín puede decirle a Irene que mañana le viene bien y llamar a su hermana. «Oye, ando un poco agobiado. ¿Tienes un rato para hacerme compañía mientras escojo las fotos?». Puede echar de menos a Irene y aceptar la ayuda de otra persona.'
  ];
  const later=[...el.querySelectorAll('[data-later]')];
  later.forEach((b,i)=>b.onclick=()=>{
    later.forEach(item=>item.setAttribute('aria-pressed', String(item===b)));
    el.querySelector('[data-callback]').innerHTML='<p>'+endings[i]+'</p>';
  });
  read.onclick = () => reveal(story.hidden);
  paint();
};

window.labs[3] = function(el) {
  const wishes = [
    ['Que lo escuchen', 'Todavía no quiero pensar en el próximo trabajo. Quisiera contarle lo que me da vergüenza.'],
    ['Un plan concreto', 'Mañana quiero enviar otra solicitud. Me vendría bien que alguien me ayudara a elegir.'],
    ['Un rato de calma', 'Necesito cenar en paz, aunque sea un rato. Hoy ya hablé demasiado de trabajo.']
  ]
  const offers = [
    ['Escucharlo','¿Quieres contarme cómo fue? Tengo tiempo.'],
    ['Buscar opciones','De las cinco ofertas que encontré, hay dos que te podrían interesar. ¿Las miramos?'],
    ['Darle espacio','Te dejo la cena lista. Estaré en la sala por si quieres compañía.']
  ]
  const scenes = [
    [
      ['Pensé que tenía el puesto tan seguro que hasta se lo dije a mi papá.','¿Él ya sabe lo que pasó hoy?','Me acaba de escribir. Todavía estoy pensando cómo decírselo.','Al hacerle una pregunta sobre su padre, Julia descubre qué parte de la noticia le cuesta más afrontar a Dani.'],
      ['Gracias. ¿Podemos mirarlas mañana? Hay algo que me cuesta contar.','Claro, las guardo. ¿Quieres que me quede?','Sí. Mira la foto que me mandó mi papá.','La búsqueda de trabajo podrá continuar mañana. Al cambiar lo que ofrece, Julia le deja a Dani la posibilidad de hablar de lo que le preocupa hoy.'],
      ['Qué bien huele. Oye, ¿te quedas un rato?','Sí. Voy por otro plato y cenamos juntos.','Quería contarte algo que pasó con mi papá.','La cena resuelve una tarea. El gesto de quedarse en la mesa le da a Dani tiempo para encontrar por dónde empezar.']
    ],
    [
      ['Después te cuento. Antes me gustaría pensar dónde voy a presentar la solicitud mañana.','¿Miramos dos ofertas que me llamaron la atención?','Sí. Me interesa sobre todo saber a qué hora se sale.','Dani quiere usar ese rato para decidir. La conversación le aclara a Julia en qué debe fijarse al mirar las ofertas.'],
      ['Sí, por favor. No sé por cuál empezar.','¿Qué tendría que tener el próximo trabajo para que te guste más que el anterior?','Un horario que me permita ir a casa de mi papá por las tardes.','Julia eligió dos opciones entre las cinco que encontró. Dani pone un criterio sobre la mesa y sigue decidiendo cuáles le interesan.'],
      ['Me cuesta organizarme solo. ¿Te sientas aquí diez minutos?','Por supuesto. ¿Por dónde empezamos?','Descartemos los que me queden a más de una hora de casa.','Darle espacio le dejó la iniciativa. Ahora que Dani se la pide, la compañía le sirve para resolver algo concreto.']
    ],
    [
      ['Hoy no tengo ganas de hablar de trabajo. ¿Lo dejamos para mañana?','Claro. La cena está lista.','Gracias. Necesitaba pasar un rato sin pensar en la entrevista.','Era una invitación a hablar y Dani pudo rechazarla. Importa que ese margen siga ahí cuando la respuesta resulte inesperada.'],
      ['Hoy ni siquiera puedo mirar una pantalla. ¿Me las guardas?','Sí. Las dejo aquí para cuando quieras.','Gracias. Voy a dar una vuelta antes de cenar.','Una oferta útil mañana puede sentirse como otra tarea esta noche. Guardarla le permite a Dani elegir el momento.'],
      ['Gracias. Voy a cenar despacio y después me paso a verte.','Dale, te espero en la sala.','Cuando termine de cenar, ¿te animas a ver una película?','Quiere descansar del tema del trabajo. Puede seguir teniendo ganas de pasar la noche con Julia.']
    ]
  ]
  let need=0,offer=null,advanced=false,explore=false
  const choices=(rows,kind)=>rows.map(([title],i)=>`<button class="lab-choice" type="button" data-${kind}="${i}" aria-pressed="false">${title}</button>`).join('')
  const line=(who,text)=>`<div class="lab-chat${who==='Julia'?' right':''}"><span class="sim-who">${who}</span>${text}</div>`
  el.innerHTML=`<div class="sim3"><h2>¿Qué le serviría esta noche?</h2>
   <p>Vuelve al martes justo antes de que Dani se siente a la mesa. En esta versión sabes que no le dieron el trabajo. Todavía ignoras qué quiere hacer ahora.</p>
   <div class="lab-panel"><div data-study-wish hidden>
    <div class="sim-prompt">Cambia lo que necesita Dani y deja que Julia diga lo mismo.</div>
    <div class="lab-buttons" role="group" aria-label="Qué necesita Dani">${choices(wishes,'wish')}</div>
    <div class="sim-private" aria-live="polite"></div></div>
    <div class="sim-prompt">¿Qué le ofrecerías en el lugar de Julia?</div>
    <div class="lab-buttons" role="group" aria-label="Qué ofrece Julia">${choices(offers,'offer')}</div>
    <div aria-live="polite" data-preview></div>
    <button class="cta" data-further hidden>Seguir la conversación</button>
    <button class="lab-choice keep-going" data-different hidden>Probar con otra necesidad</button>
   </div></div>`
  const one=s=>el.querySelector(s)
  const buttons=type=>[...el.querySelectorAll('[data-'+type+']')]
  const wishesUI=buttons('wish'),offersUI=buttons('offer')
  const update=()=>{
    wishesUI.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===need)))
    offersUI.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===offer)))
    one('[data-study-wish]').hidden=!explore
    one('.sim-private').textContent='«'+wishes[need][1]+'»'
    one('[data-further]').hidden=offer===null||advanced
    one('[data-different]').hidden=!advanced||explore
    const display=one('[data-preview]')
    if(offer===null){display.innerHTML='';return}
    const [a,b,c,note]=scenes[need][offer]
    display.innerHTML=line('Julia',offers[offer][1])+line('Dani',a)+(advanced?line('Julia',b)+line('Dani',c)+`<div class="lab-note">${note}</div>`:'<p class="pause-reply">Antes de seguir, piensa qué le contestarías a Dani ahora.</p>')
  }
  offersUI.forEach((b,i)=>b.onclick=()=>{offer=i;advanced=explore;update()})
  wishesUI.forEach((b,i)=>b.onclick=()=>{need=i;advanced=true;update()})
  one('[data-further]').onclick=()=>{advanced=true;update();one('[data-different]').focus({preventScroll:true});one('[data-preview]').scrollIntoView({block:'nearest'})}
  one('[data-different]').onclick=()=>{explore=true;need=(need+1)%3;update();wishesUI[need].focus({preventScroll:true});one('[data-study-wish]').scrollIntoView({block:'start'})}
  update()
}
;
window.labs[5]=function(el){
 const paths=[{"line":"Estoy agotado. Hablamos después, ¿sí?","answers":[{"reply":"Ayer dijimos lo mismo. ¿Cómo sé que esta vez sí vamos a hablar?","response":"Cuando me veas salir de la ducha, me llamas. Me siento contigo.","think":"¿A quién le toca ahora acordarse de volver al tema?","later":[["La puerta se abre","Raúl asoma la cabeza. «Oye, olvídate de llamarme tú. Ya estoy aquí. ¿Qué era lo que querías mirar?». Alba busca la libreta.","Al tomar la iniciativa, Raúl cambia lo que se esperaba de Alba. Para saber si ahora ella puede relajarse mientras espera, serviría ver qué pasa las próximas veces que él pide un descanso."],["La puerta se abre","Alba cierra el libro que lleva diez minutos intentando leer. «¿Ahora?». Raúl se sienta con ella y entre los dos hacen las cuentas.","Hablaron y pudieron hacer números. Alba seguía pendiente de la puerta para poder empezar. Si lo que más le pesaba era tener que ocuparse de recordar cada cosa, ¿cuánto cambió para ella?"]]},{"reply":"Puedo esperar. A las nueve tengo que salir y me gustaría dejar una cosa resuelta antes.","response":"Dame un rato para bañarme y cenar. Yo te busco.","think":"Los dos tienen claro el límite de las nueve. ¿Cuánto tiempo se están reservando para la conversación?","later":[["Faltan cinco para las nueve","«Ya estoy. ¿Qué pasa?». Alba está poniéndose los zapatos. Decide que ahora prefiere irse. «Lo vemos cuando regrese, si todavía estás despierto».","Raúl volvió antes de que ella saliera, tal como entendió que habían quedado. Alba había contado con tiempo para resolver algo. El límite de las nueve le daba a cada uno una idea diferente del acuerdo."],["Son las ocho y cuarto","Raúl sale de la cocina. «Ya terminé. ¿Cuánto rato tienes?». A Alba le quedan veinte minutos antes de arreglarse. Deciden qué les da tiempo a mirar.","La pregunta de Raúl les permite saber cuánto tiempo tienen de verdad. Si les quedaran cinco minutos, tal vez bastarían para averiguar qué hace falta tener a mano al volver."]]}]},{"line":"Lo vemos a las ocho. Traigo yo las cuentas.","answers":[{"reply":"Está bien. Ya tengo anotado lo que gastamos en comida.","response":"Perfecto. Voy a llamar a mi hermano antes de cenar.","think":"Faltan diez minutos para las ocho y la llamada parece ir para largo. ¿Qué podría hacer Raúl antes de que Alba tenga que ir a buscarlo?","later":[["Son las ocho y diez","Alba se asoma al cuarto. Raúl le indica con la mano que espere un minuto. Termina la llamada, va a buscar los recibos y pasa por su lado sin decir nada.","Para el pago, quizá diez minutos cambien poco. Para alguien que esperó ayer, pueden confirmar algo que ya temía. Raúl puede interesarse por lo que supuso esperar incluso si ya tiene todos los recibos."],["Faltan cinco para las ocho","Su hermano acaba de recibir una mala noticia. Raúl le pide un momento para hablar con Alba. Ella propone mirar las cuentas al levantarse. Él acepta y deja los recibos sobre la mesa.","Había una razón para aplazar la conversación. Antes de cambiar el plan, Raúl le dio a Alba la oportunidad de explicar qué podía esperar hasta mañana. Comprobar si volvieron a hablar sigue siendo importante."]]},{"reply":"A las ocho no puedo. A esa hora le doy clase a una niña por videollamada. ¿A las siete y media?","response":"A esa hora estaré cenando. ¿Podemos aprovechar la cena?","think":"Los dos han podido ofrecer otros horarios. ¿Cómo averiguarías si ahora sí pueden prestarse atención?","later":[["Durante la cena","Raúl pregunta qué le preocupa más. Alba empieza a explicarle por qué se siente sola con las cuentas. Cuando suena el aviso de la clase, quedan en revisar las fechas el miércoles al desayunar.","Mientras comen, han podido hablar de lo que pesa llevar la libreta. Para repasar los importes necesitarán otro momento. ¿Quién se encargará de que el miércoles la conversación empiece por donde la dejaron?"],["Durante la cena","Raúl se queda mirando la libreta mientras Alba le explica las fechas. «Espera. Voy a terminar de comer, que ya se me olvidó cuál era la del viernes». Ella se ríe. «A mí también».","Encontraron una hora común y también un obstáculo para aprovecharla. Pueden intentar una segunda vez con la mesa recogida. El humor ayuda a pasar el mal rato. ¿Qué sigue pendiente después de la risa?"]]}]},{"line":"Tengo la cabeza en el trabajo todavía. ¿Hay algo que necesitemos decidir hoy?","answers":[{"reply":"Sí. Antes de que compres las entradas de mañana necesito saber si hay dinero para la factura.","response":"No voy a comprarlas hasta que sepamos cuánto hay que pagar.","think":"¿Qué problema resuelve ese compromiso y cuál deja abierto?","later":[["Esa misma noche","Raúl busca el importe del mes anterior. Alba propone que aparten un poco más por si sube la cuenta. Deciden esperar a que les confirmen cuánto deben, aun a riesgo de perder las entradas.","Los dos han podido opinar sobre algo que pueden perder. Si se agotan las entradas, ¿qué diferencia podría hacer para ellos recordar cómo tomaron la decisión?"],["El miércoles por la mañana","Ya se agotaron las entradas. Raúl cuenta que estuvo a punto de comprarlas, pero que cumplió lo que dijo. Alba todavía desconoce el importe de la factura.","Raúl cumplió su palabra y se perdieron la función. ¿Habían hablado de quién iba a averiguar el importe y de cuándo sabrían si podían comprar las entradas?"]]},{"reply":"Lo que necesito hoy es poder dormir. Llevo días haciendo cuentas en la cabeza.","response":"¿Desde cuándo estás así? Yo pensé que estabas viendo una serie cuando te quedabas despierta.","think":"Raúl parece sorprendido. ¿Qué podría ofrecerle a Alba para que no tenga que seguir haciendo cuentas en la cama?","later":[["Antes de dormir","Raúl guarda la libreta en un cajón. «Mañana me encargo yo de todo». Alba espera a que se duerma para volver a mirar las fechas. Le preocupa que él no sepa dónde se paga cada cosa.","Él ha ofrecido ayuda y ella sigue en vela. Aún les falta saber qué daría a Alba suficiente tranquilidad como para poder dejar la libreta en el cajón."],["Antes de dormir","«¿Quieres que repasemos las fechas?». «En realidad, hoy me vendría bien que te quedaras un rato conmigo». Apagan el televisor. Al día siguiente queda por decidir cómo se repartirán los pagos.","Alba ha podido precisar qué necesita esta noche. Si mañana reaparece la preocupación, eso no borra el valor de la compañía de hoy. ¿En qué momento les vendría bien hablar del origen de tantas noches en vela?"]]}]}];
 let i=null,j=null,k=null;
 const bubble=(who,line)=>`<div class="lab-chat${who==='Raúl'?' right':''}"><span class="sim-who">${who}</span>${line}</div>`
 el.innerHTML=`<div class="sim5">
  <h2>La conversación y lo que pasó después</h2>
  <p>Imagina otras versiones de la noche del martes. En estas historias, Alba no tiene pendiente lo del turno del sábado. Decide qué dice cada uno y compara dos desenlaces para las mismas palabras.</p>
  <div class="lab-panel">${bubble('Alba','¿Podemos hablar de los gastos?')}
    <div data-story></div><div data-options></div><div class="sim-tools"></div>
  </div></div>`
 const story=el.querySelector('[data-story]'),options=el.querySelector('[data-options]'),tools=el.querySelector('.sim-tools')
 const button=(label,act,value,css='lab-choice')=>`<button type="button" class="${css}" data-step="${act}" data-value="${value}">${label}</button>`
 function draw(move){
   const path=paths[i],turn=path?.answers[j],end=turn?.later[k]
   const prompt=turn?turn.think:path?'¿Qué responde Alba?':'¿Qué dice Raúl al llegar?'
   const buttons=turn?button('Ver qué pasó después','later',0):path?path.answers.map((c,id)=>button(c.reply,'second',id)).join(''):paths.map((p,id)=>button(p.line,'first',id)).join('')
   story.innerHTML=(path?bubble('Raúl',path.line):'')+(turn?bubble('Alba',turn.reply)+bubble('Raúl',turn.response):'')
   options.innerHTML=end?`<div class="sim-turn" data-focus tabindex="-1"><span class="lab-label">Desenlace ${k+1} de 2</span><strong class="sim-prompt">${end[0]}</strong><p>${end[1]}</p></div>
   <div class="lab-note"><p>${end[2]}</p></div>
   <div class="lab-buttons">${button(k===0?'Mismas palabras, otro desenlace':'Comparar con el primer desenlace','later',1-k)}</div>`:
   `<div class="sim-turn" data-focus tabindex="-1"><span class="lab-label">${turn?'Antes de seguir':path?'Turno 2 de 2':'Turno 1 de 2'}</span><strong class="sim-prompt">${prompt}</strong></div>
   <div class="lab-buttons" role="group" aria-label="${turn?'Continuación':path?'Respuesta de Alba':'Respuesta de Raúl'}">${buttons}</div>`
   tools.innerHTML=(turn?button('Cambiar la respuesta de Alba','second','undo','lab-reset'):'')+(path?button('Probar otro inicio','first','undo','lab-reset'):'')
   if(move){
      const focus=el.querySelector('[data-focus]')
      focus.focus({preventScroll:true})
      if(focus.getBoundingClientRect().bottom>window.innerHeight-90||focus.getBoundingClientRect().top<100)focus.scrollIntoView({block:'center'})
   }
 }
 el.addEventListener('click',function turn(e){
   const b=e.target.closest('[data-step]')
   if(!b||!el.contains(b)||!el.contains(story))return
   const v=b.dataset.value==='undo'?null:+b.dataset.value
   if(b.dataset.step==='first'){i=v;j=k=null}
   else if(b.dataset.step==='second'){j=v;k=null}
   else k=v
   draw(true)
 })
 draw(false)
}
;

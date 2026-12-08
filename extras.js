// AprobadoYa - extras globales + demo de portada
(function(){
  const $=s=>document.querySelector(s);
  // barra de progreso + botón subir
  const bar=document.createElement('div');bar.id='scrollbar';document.body.appendChild(bar);
  const top=document.createElement('button');top.id='toTop';top.setAttribute('aria-label','Volver arriba');top.innerHTML='<i class="fas fa-arrow-up"></i>';
  top.onclick=()=>scrollTo({top:0});document.body.appendChild(top);
  addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';top.classList.toggle('show',h.scrollTop>500)},{passive:true});

  // quiz de señales (solo portada)
  const qz=$('#qz');if(qz){
    const base=qz.dataset.base||'';
    const S=[
      {i:'stop.png',a:'Stop: detención obligatoria',w:['Ceda el paso','Prohibido aparcar'],t:'Debes detenerte siempre, aunque no venga nadie.'},
      {i:'Ceda el paso.png',a:'Ceda el paso',w:['Stop: detención obligatoria','Calzada preferente'],t:'Cedes el paso, pero solo paras si hay tráfico.'},
      {i:'Prohibido-adelantar.png',a:'Prohibido adelantar',w:['Prohibido el paso','Fin de prohibición'],t:'No puedes adelantar a vehículos de más de dos ruedas.'},
      {i:'Zona peatonal.png',a:'Zona peatonal',w:['Paso de peatones','Calle residencial'],t:'Calle reservada a peatones, salvo excepciones señalizadas.'},
      {i:'Parking.png',a:'Estacionamiento',w:['Zona de carga','Parada de autobús'],t:'Indica un lugar donde está permitido aparcar.'}
    ];
    let n=0,ok=0,idx=Math.floor(Math.random()*S.length);
    const el=id=>qz.querySelector(id);
    function show(){
      const q=S[idx%S.length];
      el('#qzImg').src=base+'img/'+encodeURI(q.i);
      const o=[q.a,...q.w].sort(()=>Math.random()-.5);
      el('#qzOpts').innerHTML='';el('#qzFb').textContent='';el('#qzNext').style.display='none';
      o.forEach(t=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{
        el('#qzOpts').querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add('ok')});
        n++;if(t===q.a){ok++;el('#qzFb').textContent='✅ ¡Correcto! '+q.t}else{b.classList.add('ko');el('#qzFb').textContent='❌ Era «'+q.a+'». '+q.t}
        el('#qzScore').textContent=ok+'/'+n;el('#qzNext').style.display='inline-block';el('#qzNext').focus()};
        el('#qzOpts').appendChild(b)});
    }
    el('#qzNext').onclick=()=>{idx++;show()};show();
  }

  // planificador de examen
  const pd=$('#planDate');if(pd){
    const K='aya_examen',L='aya_racha';
    function paint(){
      const v=localStorage.getItem(K);if(v)pd.value=v;
      const d=v?Math.ceil((new Date(v)-new Date().setHours(0,0,0,0))/864e5):null;
      $('#planDays').textContent=d===null?'—':Math.max(d,0);
      $('#planMsg').textContent=d===null?'Elige tu fecha y te digo cuánto te toca estudiar cada día.':d<=0?'¡Hoy es el gran día! Confía en lo que has practicado.':'Si haces '+Math.max(1,Math.ceil(20/d))+' tema(s) al día llegas con los 20 repasados.';
      $('#planFill').style.width=d===null?'0':Math.min(100,Math.max(5,100-d*2))+'%';
      const r=JSON.parse(localStorage.getItem(L)||'{"n":0,"d":""}');
      $('#streak').textContent=r.n+(r.n===1?' día':' días')+' de racha';
    }
    pd.onchange=()=>{localStorage.setItem(K,pd.value);paint()};
    $('#planCheck').onclick=()=>{
      const hoy=new Date().toDateString(),r=JSON.parse(localStorage.getItem(L)||'{"n":0,"d":""}');
      if(r.d!==hoy){const ayer=new Date(Date.now()-864e5).toDateString();r.n=r.d===ayer?r.n+1:1;r.d=hoy;localStorage.setItem(L,JSON.stringify(r))}
      paint();
    };
    paint();
  }
})();
document.querySelectorAll('.aya-year').forEach(e=>e.textContent=new Date().getFullYear());

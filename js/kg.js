/* Troca de frente, vídeos, horário e entradas */
(function(){
  var d=document.documentElement,q=function(s){return [].slice.call(document.querySelectorAll(s))};
  var cor={karen:'#ddd1c2',clinica:'#43080f',instituto:'#0e1632'},tema=document.querySelector('meta[name=theme-color]');
  function videos(){q('video').forEach(function(v){
    var r=v.getBoundingClientRect(),ve=r.height>0&&r.bottom>-80&&r.top<innerHeight+80;
    if(ve){if(v.paused){v.muted=true;var p=v.play();if(p)p.catch(function(){})}}else if(!v.paused)v.pause()})}
  function frente(f,rola){
    d.dataset.frente=f;tema.content=cor[f];document.getElementById('zap').href=ZAP[f];
    q('.troca button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.ir===f)});
    if(window.Fios)Fios.toque();
    if(rola)scrollTo({top:0});
    setTimeout(videos,60)}
  q('[data-ir]').forEach(function(b){b.addEventListener('click',function(){
    var f=b.dataset.ir;history.replaceState(null,'','#'+f);frente(f,b.classList.contains('porta'))})});
  var abas=q('.troca button');
  abas.forEach(function(b,i){b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?2:0;if(n){var o=abas[(i+n)%3];o.focus();o.click()}})});
  addEventListener('hashchange',function(){var h=location.hash.slice(1);if(cor[h])frente(h)});
  frente(d.dataset.frente);
  var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');ob.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
  q('.ap').forEach(function(e){ob.observe(e)});
  var pend;function rol(){pend=0;d.classList.toggle('rolou',scrollY>500);d.classList.toggle('passou',scrollY>innerHeight*.35);videos()}
  addEventListener('scroll',function(){if(!pend)pend=requestAnimationFrame(rol)},{passive:true});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)videos()});
  ['touchstart','click'].forEach(function(e){addEventListener(e,videos,{passive:true})});rol();
  document.querySelector('.redondos .s').addEventListener('click',function(e){e.preventDefault();scrollTo({top:0,behavior:'smooth'})});
  try{var p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'2-digit',hourCycle:'h23',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});
    var fer=['01-01','04-21','05-01','09-07','10-12','11-02','11-15','11-20','12-24','12-25','12-31'].indexOf(p.month+'-'+p.day)>=0;
    if(!fer&&!/Sat|Sun/.test(p.weekday)&&+p.hour>=9&&+p.hour<19)document.getElementById('agora').textContent='Aberta agora, até as 19h'}catch(e){}
  d.classList.add('pronto');
})();

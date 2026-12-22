/* Perfil em fios dourados que a pessoa esculpe com o dedo */
(function(){
  var B=document.getElementById('bancada'),cv=B.querySelector('canvas'),c=cv.getContext('2d'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* pontos do perfil: avanço para a frente do rosto e altura (0 a 1) */
  var P=[[-.075,-.03],[.02,.03],[.082,.10],[.108,.17],[.115,.235],[.112,.275],[.086,.322],[.1,.36],[.132,.405],[.168,.45],[.2,.492],[.203,.517],[.182,.538],[.15,.552],[.122,.566],[.121,.592],[.139,.618],[.136,.636],[.115,.648],[.13,.664],[.126,.688],[.098,.712],[.098,.738],[.112,.768],[.104,.802],[.066,.835],[.0,.856],[-.062,.88],[-.088,.925],[-.098,.98],[-.11,1.04]];
  var alvo={d:0,x:0,y:0},atual={d:0,x:0,y:0},INI={d:.85,x:.15,y:-.8},W,H,vis=false,t0=0,t1=0,mexeu=false,N=30;
  var pd=B.querySelector('[data-p=dorso]'),pp=B.querySelector('[data-p=ponta]');
  function pontos(e){return P.map(function(p,i){
    var x=p[0],y=p[1],g=function(m,s){return Math.exp(-Math.pow((i-m)/s,2))};
    x+=e.d*.03*g(8,1.25);                                   /* dorso: giba ou curva */
    var k=i>=9&&i<=13?[.45,1,1,.8,.35][i-9]:0;
    x+=e.x*.032*k;y-=e.y*.026*k;                            /* ponta: projeção e altura */
    return [x,y]})}
  function curva(p,m){var o=[];for(var i=0;i<p.length-1;i++){var a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],f=p[Math.min(p.length-1,i+2)];
    for(var k=0;k<m;k++){var t=k/m,u=t*t,v=u*t;o.push([0,1].map(function(q){return .5*(2*b[q]+(d[q]-a[q])*t+(2*a[q]-5*b[q]+4*d[q]-f[q])*u+(3*b[q]-a[q]-3*d[q]+f[q])*v)}))}}o.push(p[p.length-1]);return o}
  function mede(){var D=Math.min(devicePixelRatio||1,2);W=B.clientWidth;H=B.clientHeight;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0)}
  var X=function(x){return W*.36-x*H},Y=function(y){return y*H};   /* rosto voltado para a esquerda */
  function trilha(o,desl,w,onda,s,k){c.beginPath();for(var i=0;i<o.length;i++){var x=X(o[i][0]*w-.0)+desl+onda*Math.sin(o[i][1]*9+s*.9+k*.35)*1.6,y=Y(o[i][1]);i?c.lineTo(x,y):c.moveTo(x,y)}}
  function desenha(s,forma){
    c.clearRect(0,0,W,H);var o=curva(pontos(atual),6),g=curva(pontos(INI),6),k;
    var lg=(W*.66)/N;
    for(k=N;k>=0;k--){
      var w=Math.exp(-k*.085)*forma,des=k*lg*(1+k*.004);
      trilha(o,des,w,k?1:.0,s,k);
      var br=k?(.72*Math.exp(-k*.075)+.07)*(.75+.25*Math.sin(s*1.1-k*.5)):1;
      c.strokeStyle=k?'rgba(224,180,138,'+br.toFixed(3)+')':'#f6dcbc';c.lineWidth=k?1:2.6;
      if(!k){c.shadowColor='rgba(240,190,140,.75)';c.shadowBlur=14}c.stroke();c.shadowBlur=0}
    if(mexeu){trilha(g,0,forma,0,s,0);c.setLineDash([3,6]);c.strokeStyle='rgba(248,236,220,.5)';c.lineWidth=1.2;c.stroke();c.setLineDash([])}
    /* brilho que percorre o fio */
    if(!calmo&&forma>.98){var q=o[Math.floor((s*.16%1)*o.length)],bx=X(q[0]),by=Y(q[1]),r=c.createRadialGradient(bx,by,0,bx,by,16);r.addColorStop(0,'rgba(255,246,228,.95)');r.addColorStop(1,'rgba(255,220,180,0)');c.fillStyle=r;c.fillRect(bx-16,by-16,32,32)}
    var m=pontos(atual);poe(pd,m[8]);poe(pp,m[10]);
  }
  function poe(b,m){b.style.transform='translate('+(X(m[0])-(b===pd?20:20))+'px,'+Y(m[1])+'px)';b.style.opacity=t1>.9?1:0}
  function quadro(t){
    if(!vis)return;if(!t0)t0=t;t1=calmo?1:Math.min(1,(t-t0)/2000);var f=1-Math.pow(1-t1,3);
    for(var k in atual)atual[k]+=(alvo[k]-atual[k])*(calmo?1:.2);
    desenha(t/1000,f);requestAnimationFrame(quadro)}
  function nome(){
    var d=alvo.d,y=alvo.y,x=alvo.x,D=d>.45?'com curvatura':d>-.3?'reto':'levemente curvo',T=y>.35?'elevada':y>-.35?'neutra':'baixa';
    if(x>.55)T+=', projetada';else if(x<-.55)T+=', discreta';
    document.getElementById('l-dorso').textContent=D.charAt(0).toUpperCase()+D.slice(1);document.getElementById('l-ponta').textContent=T.charAt(0).toUpperCase()+T.slice(1);
    pd.setAttribute('aria-valuenow',Math.round(d*100));pd.setAttribute('aria-valuetext',D);pp.setAttribute('aria-valuenow',Math.round(y*100));pp.setAttribute('aria-valuetext',T);
    document.getElementById('levar').href='https://wa.me/5521986869781?text='+encodeURIComponent(mexeu?'Olá! Vim pela bio da Dra. Karen Gomes e quero avaliar o meu nariz. No desenho, imaginei: dorso '+D+' e ponta '+T+'.':'Olá! Vim pela bio da Dra. Karen Gomes e quero avaliar o meu nariz.')}
  var lim=function(v){return Math.max(-1,Math.min(1,v))};
  function usou(){if(!mexeu){mexeu=true;B.classList.add('mexeu')}nome()}
  [pd,pp].forEach(function(b){var p0=null;
    b.addEventListener('pointerdown',function(e){p0={x:e.clientX,y:e.clientY,a:{d:alvo.d,x:alvo.x,y:alvo.y}};b.setPointerCapture(e.pointerId);e.preventDefault();b.focus({preventScroll:true})});
    b.addEventListener('pointermove',function(e){if(!p0)return;var dx=(p0.x-e.clientX)/H,dy=(p0.y-e.clientY)/H;
      if(b===pd)alvo.d=lim(p0.a.d+dx/.03);else{alvo.x=lim(p0.a.x+dx/.032);alvo.y=lim(p0.a.y+dy/.026)}usou()});
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(n){b.addEventListener(n,function(){p0=null})});
    b.addEventListener('keydown',function(e){var k={ArrowLeft:[1,0],ArrowRight:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!k)return;e.preventDefault();
      if(b===pd)alvo.d=lim(alvo.d+(k[0]||k[1])*.15);else{alvo.x=lim(alvo.x+k[0]*.15);alvo.y=lim(alvo.y+k[1]*.15)}usou()})});
  function volta(){for(var k in INI)alvo[k]=INI[k];mexeu=false;B.classList.remove('mexeu');nome()}
  document.getElementById('refaz').addEventListener('click',volta);
  mede();volta();for(var k in INI)atual[k]=INI[k];
  new ResizeObserver(mede).observe(B);
  new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(quadro)}vis=v},{threshold:.15}).observe(B);
})();

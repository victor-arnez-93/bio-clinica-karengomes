/* Cortina de fios dourados: abre em volta da doutora e vibra ao toque */
(function(){
  var cv=document.getElementById('fios'),topo=cv.parentNode,img=document.getElementById('foto'),c=cv.getContext('2d');
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,W,H,E=null,borda=[],n,passo,vis=true,ini=0,toques=[],cor=[122,76,44];
  /* contorno da foto recortada: bordas esquerda e direita, de cima para baixo */
  E=[[0.512,0.55],[0.444,0.581],[0.425,0.6],[0.412,0.613],[0.4,0.625],[0.394,0.644],[0.381,0.656],[0.375,0.669],[0.369,0.675],[0.369,0.681],[0.362,0.688],[0.356,0.694],[0.35,0.7],[0.35,0.7],[0.344,0.706],[0.338,0.713],[0.331,0.713],[0.331,0.719],[0.325,0.719],[0.325,0.725],[0.319,0.725],[0.319,0.731],[0.319,0.731],[0.312,0.738],[0.312,0.744],[0.306,0.756],[0.306,0.762],[0.306,0.769],[0.306,0.769],[0.3,0.775],[0.3,0.744],[0.294,0.744],[0.287,0.744],[0.281,0.75],[0.269,0.75],[0.269,0.756],[0.269,0.75],[0.269,0.75],[0.269,0.744],[0.269,0.744],[0.287,0.75],[0.294,0.75],[0.294,0.75],[0.281,0.744],[0.281,0.744],[0.294,0.738],[0.3,0.738],[0.3,0.738],[0.275,0.738],[0.206,0.731],[0.181,0.731],[0.156,0.744],[0.144,0.769],[0.138,0.781],[0.131,0.794],[0.125,0.806],[0.119,0.825],[0.113,0.838],[0.106,0.838],[0.1,0.844],[0.094,0.85],[0.087,0.856],[0.087,0.856],[0.081,0.856],[0.081,0.863],[0.075,0.863],[0.075,0.869],[0.069,0.875],[0.069,0.875],[0.062,0.881],[0.062,0.887],[0.056,0.887],[0.056,0.887],[0.05,0.894],[0.044,0.894],[0.044,0.894],[0.044,0.894],[0.044,0.894],[0.044,0.894],[0.037,0.894],[0.037,0.9],[0.037,0.9],[0.044,0.906],[0.044,0.906],[0.037,0.906],[0.037,0.912],[0.037,0.912],[0.037,0.919],[0.037,0.919],[0.025,0.925],[0.019,0.925],[0.013,0.931],[0.013,0.938],[0.013,0.944],[0.019,0.944],[0.013,0.95],[0.006,0.95],[0.0,0.95],[0.0,0.956],[0.0,0.963]];
  function mede(){var b=topo.getBoundingClientRect(),r=img.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,2);
    W=b.width;H=b.height;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0);passo=W<700?11:16;n=Math.ceil(W/passo)+1;
    borda=[];if(!E)return;
    var y0=img.offsetTop+img.parentNode.offsetTop,h=img.offsetHeight,w=img.offsetWidth,x0=img.parentNode.offsetLeft+img.parentNode.offsetWidth/2-w/2,suav=[];
    for(var y=0;y<=H;y+=10){var t=(y-y0)/h,e=t>=0&&t<1?E[Math.floor(t*E.length)]:null;suav.push(e?[x0+e[0]*w,x0+e[1]*w,1]:[x0+w*.5,x0+w*.5,0])}
    var cx=x0+w*.5;
    for(var i=0;i<suav.length;i++){var L=0,R=0,S=0;for(var k=-7;k<=7;k++){var s=suav[Math.max(0,Math.min(suav.length-1,i+k))],p=Math.exp(-k*k/18);L+=(cx-s[0])*p;R+=(s[1]-cx)*p;S+=p}
      borda.push([L/S+(L/S>4?10:0),R/S+(R/S>4?10:0),cx])}}
  function lerCor(){var v=getComputedStyle(document.documentElement).getPropertyValue('--fio').split(',').map(Number);if(v.length===3)for(var i=0;i<3;i++)cor[i]+=(v[i]-cor[i])*.08}
  function quadro(t){
    if(!ini)ini=t;var s=(t-ini)/1000;lerCor();c.clearRect(0,0,W,H);
    var abre=calmo?1:1-Math.pow(1-Math.min(1,Math.max(0,(s-.45)/1.5)),3);
    toques=toques.filter(function(o){return t-o.t<1900});
    for(var i=0;i<n;i++){
      var x=i*passo+passo*.3,desce=calmo?1:Math.min(1,Math.max(0,s*1.5-Math.abs(i/n-.5)*.7));
      if(!desce)continue;var fim=H*(1-Math.pow(1-desce,3));
      c.beginPath();
      for(var j=0;j<=H/10&&j*10<=fim;j++){
        var y=j*10,b=borda[j],X=x;
        if(b){var dx=x-b[2],m=dx<0?b[0]:b[1],a=Math.abs(dx);if(m>1){var al=m*1.9;if(a<al)X=b[2]+(dx<0?-1:1)*(a+(m*(1-a/al))*abre)}}
        if(!calmo){X+=Math.sin(s*.7+i*.21+y*.006)*1.3;
          for(var k=0;k<toques.length;k++){var o=toques[k],g=(t-o.t)/1000,d=x-o.x,f=Math.exp(-d*d/(2*o.r*o.r))*Math.exp(-g*2.6)*Math.sin(Math.PI*Math.min(1,y/H));X+=Math.sin(g*30+i*.8)*o.f*f}}
        j?c.lineTo(X,y):c.moveTo(X,y)}
      var br=.26+.2*Math.pow(.5+.5*Math.sin(i*.9+s*.6),3);
      c.strokeStyle='rgba('+(cor[0]|0)+','+(cor[1]|0)+','+(cor[2]|0)+','+br+')';c.lineWidth=i%4?0.8:1.4;c.stroke()}
    if(vis&&!calmo)requestAnimationFrame(quadro)}
  var ult=0;
  function dedo(e){var b=topo.getBoundingClientRect(),t=performance.now();if(t-ult<70)return;ult=t;toques.push({x:e.clientX-b.left,t:t,r:26,f:7});if(toques.length>7)toques.shift()}
  topo.addEventListener('pointermove',dedo,{passive:true});topo.addEventListener('pointerdown',dedo,{passive:true});
  window.Fios={toque:function(){toques.push({x:(W||0)/2,t:performance.now(),r:(W||300)*.6,f:9});if(calmo)setTimeout(function(){cor=getComputedStyle(document.documentElement).getPropertyValue('--fio').split(',').map(Number);mede();quadro(performance.now())},30)}};
  function liga(){mede();new ResizeObserver(function(){mede();if(calmo)quadro(performance.now())}).observe(topo);
    if(!calmo)new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;requestAnimationFrame(quadro)}vis=v}).observe(topo);
    requestAnimationFrame(quadro)}
  if(img.complete&&img.naturalWidth)liga();else{img.onload=liga;img.onerror=liga}
})();

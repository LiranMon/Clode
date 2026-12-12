/* ================= full-screen canvas games: shared engine ================= */
const GAMES={};let P=null;
const hit=(px,py,r)=>px>=r[0]&&px<=r[0]+r[2]&&py>=r[1]&&py<=r[1]+r[3];
function brushed(x,X,Y,w,h,seed,c1='#e9edf1',c2='#b9c1ca'){x.save();rrPath(x,X,Y,w,h,Math.min(14,h/3));x.clip();x.fillStyle=lg(x,0,Y,0,Y+h,[[0,c1],[1,c2]]);x.fillRect(X,Y,w,h);
  const r=rng(seed);for(let i=0;i<Math.min(400,w*h/400);i++){const y=Y+r()*h,x0=X+r()*w;x.fillStyle=r()<.5?'rgba(255,255,255,.35)':'rgba(80,90,100,.12)';x.fillRect(x0,y,30+r()*160,1)}
  x.fillStyle=lg(x,X,0,X+w,0,[[0,'rgba(255,255,255,0)'],[.35,'rgba(255,255,255,.28)'],[.45,'rgba(255,255,255,0)'],[1,'rgba(0,0,0,.06)']]);x.fillRect(X,Y,w,h);x.restore()}
function wood(x,X,Y,w,h,seed,base='#a8683a',dark='#6e3d1c',plank=0){x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.fillStyle=lg(x,0,Y,0,Y+h,[[0,mixHex(base,'#ffffff',.08)],[1,mixHex(base,'#000000',.12)]]);x.fillRect(X,Y,w,h);
  const r=rng(seed);x.lineWidth=1.4;for(let i=0;i<h/3;i++){const y=Y+r()*h;x.beginPath();x.moveTo(X,y);for(let k=0;k<=8;k++)x.lineTo(X+k*w/8,y+Math.sin(k*1.3+i)*2.5*r());x.strokeStyle=`rgba(${r()<.5?'60,30,10':'255,220,180'},${.08+r()*.12})`;x.stroke()}
  if(plank){x.fillStyle='rgba(40,20,5,.35)';for(let px=X+plank;px<X+w;px+=plank)x.fillRect(px,Y,2,h)}x.restore()}
function glowRect(x,X,Y,w,h,t,r=18){const a=.55+.45*Math.sin(t*6);x.save();rrPath(x,X,Y,w,h,r);x.shadowColor=`rgba(255,200,40,${a})`;x.shadowBlur=26;x.strokeStyle=`rgba(255,214,80,${.6+.4*a})`;x.lineWidth=6;x.stroke();x.restore()}
function glowCircle(x,cx,cy,rx,ry,t){const a=.55+.45*Math.sin(t*6);x.save();x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);x.shadowColor=`rgba(255,200,40,${a})`;x.shadowBlur=26;x.strokeStyle=`rgba(255,214,80,${.6+.4*a})`;x.lineWidth=6;x.stroke();x.restore()}
function sprite(key,w,h,fn,ss=1){const k=key+'|'+(P?P.sc:1);const c=P&&P.cache;if(c&&c[k])return c[k];const s=Math.max(.2,(P?P.sc:1)*ss);const cv=document.createElement('canvas');cv.width=Math.ceil(w*s);cv.height=Math.ceil(h*s);const x=cv.getContext('2d');x.scale(s,s);fn(x);if(c)c[k]=cv;return cv}
function layerDraw(x,key,fn){const c=$('#pcv');let L=P.cache['L:'+key];if(!L){L=document.createElement('canvas');L.width=c.width;L.height=c.height;const lx=L.getContext('2d');lx.setTransform(P.sc,0,0,P.sc,P.ox,P.oy);fn(lx);P.cache['L:'+key]=L}
  x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(L,0,0);x.restore()}
function textOut(x,t,X,Y,size,fill='#fff',stroke='rgba(0,0,0,.55)',align='center'){x.save();x.font=`700 ${size}px Rubik,system-ui,sans-serif`;x.textAlign=align;x.textBaseline='middle';x.lineJoin='round';x.lineWidth=size*.18;x.strokeStyle=stroke;x.strokeText(t,X,Y);x.fillStyle=fill;x.fillText(t,X,Y);x.restore()}
function coinSfx(){tone(1320,0,.08,'square',.06);tone(1760,.07,.18,'square',.06)}
function startPlay(id,lv){
  closeWin();playStop();const g=GAMES[id];P={id,g,lv,W:g.W||1600,H:g.H||1000,st:{},cache:{},t:0};
  $('#playTitle').textContent=`${g.name} · שלב ${lv+1}`;$('#playProg').textContent='';show('play');sizePlay();
  g.start(P.st,lv);P.last=performance.now();P.raf=requestAnimationFrame(loopPlay);
}
function sizePlay(){if(!P||$('#play').hidden)return;const st=$('#pstage'),c=$('#pcv');const w=st.clientWidth,h=st.clientHeight;if(w<20||h<20){requestAnimationFrame(sizePlay);return}const d=Math.min(devicePixelRatio||1,2.5);
  c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.width=w+'px';c.style.height=h+'px';
  const sc=Math.min(w/P.W,h/P.H);P.sc=sc*d;P.ox=(w-P.W*sc)/2*d;P.oy=(h-P.H*sc)/2*d;P.d=d;P.cache={};
  P.V={x:-P.ox/P.sc,y:-P.oy/P.sc,w:c.width/P.sc,h:c.height/P.sc};}
function loopPlay(now){if(!P)return;if(!P.V){P.last=now;P.raf=requestAnimationFrame(loopPlay);return}const dt=Math.min(.05,(now-P.last)/1000);P.last=now;P.t+=dt;
  const c=$('#pcv'),x=c.getContext('2d');x.setTransform(P.sc,0,0,P.sc,P.ox,P.oy);x.imageSmoothingQuality='high';
  try{P.g.frame(x,P.st,dt,P.t)}catch(e){console.error(e)}if(P)P.raf=requestAnimationFrame(loopPlay)}
function playStop(){if(!P)return;cancelAnimationFrame(P.raf);try{P.g.stop&&P.g.stop(P.st)}catch(e){}P=null}
function toLogical(e){const r=$('#pcv').getBoundingClientRect();return[((e.clientX-r.left)*P.d-P.ox)/P.sc,((e.clientY-r.top)*P.d-P.oy)/P.sc]}
const pcv=$('#pcv');const pdown=new Set();
pcv.addEventListener('pointerdown',e=>{if(!P)return;e.preventDefault();unlockAudio();try{pcv.setPointerCapture(e.pointerId)}catch(_){}pdown.add(e.pointerId);const[a,b]=toLogical(e);P.g.down&&P.g.down(P.st,a,b,e.pointerId)});
pcv.addEventListener('pointermove',e=>{if(!P)return;e.preventDefault();const[a,b]=toLogical(e);P.g.move&&P.g.move(P.st,a,b,pdown.has(e.pointerId),e.pointerId)});
const pup2=e=>{pdown.delete(e.pointerId);if(!P)return;const[a,b]=toLogical(e);P.g.up&&P.g.up(P.st,a,b,e.pointerId)};
pcv.addEventListener('pointerup',pup2);pcv.addEventListener('pointercancel',pup2);
function finishLevel(){if(!P)return;const {id,lv}=P;markDone(`${id}-${lv}`);
  celebrate({kind:'win',delay:900,buttons:[lv<4?['לשלב הבא','',()=>startPlay(id,lv+1)]:['שוב פעם','',()=>startPlay(id,lv)],['לבחירת שלב','alt',()=>{playStop();renderGamesLv(id);show('gamesLv')}]]})}
function renderGamesLv(id){const g=GAMES[id];$('#gamesLvTitle').textContent=g.name;$('#gamesLvSub').textContent=g.sub;const gr=$('#gamesLvGrid');gr.innerHTML='';
  for(let i=0;i<5;i++){const b=document.createElement('button');b.className='card';b.style.setProperty('--edge',g.edge);
    b.appendChild(cover640(x=>g.cover(x,i)));
    const badge=document.createElement('div');badge.className='lvl-badge';badge.textContent=i+1;b.appendChild(badge);
    if(done[`${id}-${i}`]){const st=document.createElement('div');st.className='done-star';st.innerHTML=ICON.star;b.appendChild(st)}
    const nm=document.createElement('div');nm.className='name';nm.textContent=g.levels[i];b.appendChild(nm);
    b.onclick=()=>startPlay(id,i);gr.appendChild(b)}}
function gameHubCard(id){const g=GAMES[id];const n=[0,1,2,3,4].filter(l=>done[`${id}-${l}`]).length;
  return{name:g.name,edge:g.edge,meta:`${n} מתוך 5 כוכבים`,cover:()=>cover640(x=>g.cover(x,-1)),go:()=>{renderGamesLv(id);show('gamesLv')}}}
$('#playBack').onclick=()=>{const id=P&&P.id;closeWin();playStop();if(id){renderGamesLv(id);show('gamesLv')}else show('home')};
addEventListener('resize',()=>{clearTimeout(window.__playRT);window.__playRT=setTimeout(sizePlay,120)});

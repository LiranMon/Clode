/* ================= burger restaurant ================= */
/* --- people (semi-realistic illustration) --- */
const SKINS=['#f6dcc6','#f1cfb1','#e2b391','#c98e66','#a86e4a','#7a4c31'];
const HAIRS=['#2a1c14','#4a3020','#7b4a26','#b07a3e','#d8b56e','#151515','#9a9a9a'];
const SHIRTS=['#2f6fb5','#c0392b','#27ae60','#8e44ad','#f39c12','#34495e','#e67e22','#16a085','#d35480','#5d6d7e'];
const EYES=['#5b3a1e','#3b2614','#2f5d8a','#4f7a3a','#6b6b6b'];
function makePerson(seed){const r=rng(seed);const kid=r()<.25;const st=['short','long','bun','curly','cap','bald','short','long'][Math.floor(r()*8)];
  return{skin:SKINS[Math.floor(r()*SKINS.length)],hair:HAIRS[Math.floor(r()*HAIRS.length)],style:st,shirt:SHIRTS[Math.floor(r()*SHIRTS.length)],eye:EYES[Math.floor(r()*EYES.length)],
    glasses:!kid&&r()<.22,beard:!kid&&(st==='bald'||st==='short'||st==='cap')&&r()<.35,stripe:r()<.3,collar:r()<.4,kid,seed}}
function drawPerson(x,p,mood=0,blink=false){
  const sk=p.skin,skD=mixHex(sk,'#5a2a10',.22),skL=mixHex(sk,'#ffffff',.2),sh=p.shirt,shD=mixHex(sh,'#000000',.3),shL=mixHex(sh,'#ffffff',.18),hr=p.hair,hrL=mixHex(hr,'#ffffff',.22),hrD=mixHex(hr,'#000000',.3);
  x.save();if(p.kid)x.scale(.8,.8);
  // long hair behind
  if(p.style==='long'){x.beginPath();x.moveTo(-58,-330);x.bezierCurveTo(-80,-260,-86,-200,-70,-170);x.lineTo(70,-170);x.bezierCurveTo(86,-200,80,-260,58,-330);x.closePath();x.fillStyle=lg(x,0,-340,0,-170,[[0,hr],[1,hrD]]);x.fill()}
  // arms
  [-1,1].forEach(sd=>{x.beginPath();x.moveTo(sd*92,-236);x.quadraticCurveTo(sd*122,-226,sd*124,-180);x.lineTo(sd*116,10);x.lineTo(sd*80,10);x.lineTo(sd*84,-200);x.closePath();x.fillStyle=lg(x,sd*80,0,sd*124,0,[[0,shD],[1,sh]]);x.fill()});
  // torso
  x.beginPath();x.moveTo(-60,-250);x.quadraticCurveTo(-100,-244,-108,-215);x.lineTo(-94,10);x.lineTo(94,10);x.lineTo(108,-215);x.quadraticCurveTo(100,-244,60,-250);x.closePath();
  x.fillStyle=lg(x,-108,0,108,0,[[0,shD],[.3,sh],[.6,shL],[1,shD]]);x.fill();
  if(p.stripe){x.save();x.clip();for(let y=-230;y<10;y+=28){x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-120,y,240,9)}x.restore()}
  
  // neck
  x.fillStyle=lg(x,0,-275,0,-236,[[0,skD],[1,sk]]);x.fillRect(-21,-282,42,44);
  if(p.collar){[-1,1].forEach(sd=>{x.beginPath();x.moveTo(sd*8,-236);x.lineTo(sd*46,-252);x.lineTo(sd*40,-216);x.closePath();x.fillStyle=mixHex(sh,'#ffffff',.75);x.fill()})}
  else{x.beginPath();x.moveTo(-30,-250);x.quadraticCurveTo(0,-222,30,-250);x.lineTo(24,-252);x.quadraticCurveTo(0,-232,-24,-252);x.closePath();x.fillStyle=shD;x.fill()}
  // head
  const hs=p.kid?1.12:1;x.save();x.translate(0,-280);x.scale(hs,hs);x.translate(0,280);
  [-1,1].forEach(sd=>{Ep(x,sd*50,-305,9,15,0,skD);Ep(x,sd*50,-305,5,10,0,sk)});
  x.beginPath();x.moveTo(0,-370);x.bezierCurveTo(38,-370,52,-340,50,-305);x.bezierCurveTo(48,-272,28,-250,0,-248);x.bezierCurveTo(-28,-250,-48,-272,-50,-305);x.bezierCurveTo(-52,-340,-38,-370,0,-370);x.closePath();
  x.fillStyle=rg(x,0,-310,5,70,[[0,skL],[.7,sk],[1,skD]],-14,-18);x.fill();
  Ep(x,-28,-285,11,7,0,'rgba(230,110,110,.18)');Ep(x,28,-285,11,7,0,'rgba(230,110,110,.18)');
  // eyes
  [-1,1].forEach(sd=>{const ex=sd*19,ey=-306;if(blink){x.beginPath();x.moveTo(ex-9,ey);x.quadraticCurveTo(ex,ey+3,ex+9,ey);x.strokeStyle=hrD;x.lineWidth=2.4;x.lineCap='round';x.stroke();return}
    x.save();x.beginPath();x.ellipse(ex,ey,10,6.6,0,0,TAU);x.fillStyle='#fbfbf8';x.fill();x.clip();Cp(x,ex+(mood>0?0:.5),ey,5.4,rg(x,ex,ey,1,5.4,[[0,mixHex(p.eye,'#ffffff',.3)],[1,p.eye]]));Cp(x,ex,ey,2.5,'#111');Cp(x,ex+1.8,ey-1.8,1.5,'#fff');x.restore();
    x.beginPath();x.ellipse(ex,ey,10,6.6,0,Math.PI*1.05,Math.PI*1.95);x.strokeStyle='#2a1a12';x.lineWidth=2.2;x.stroke()});
  // brows
  x.lineCap='round';[-1,1].forEach(sd=>{x.beginPath();x.moveTo(sd*9,-319-(mood>0?2:0));x.quadraticCurveTo(sd*19,-325-(mood>0?3:0),sd*30,-319);x.strokeStyle=hrD;x.lineWidth=3.6;x.stroke()});
  // nose
  x.beginPath();x.moveTo(-2,-300);x.quadraticCurveTo(-7,-283,-2,-279);x.quadraticCurveTo(3,-277,7,-281);x.strokeStyle=skD;x.lineWidth=2.4;x.stroke();Ep(x,0,-276,8,2.5,0,'rgba(90,40,20,.12)');
  // mouth
  if(mood>0){x.beginPath();x.moveTo(-17,-266);x.quadraticCurveTo(0,-248,17,-266);x.quadraticCurveTo(0,-260,-17,-266);x.closePath();x.fillStyle='#7a2222';x.fill();x.save();x.clip();x.fillStyle='#fff';x.fillRect(-17,-268,34,6);x.restore()}
  else{x.beginPath();x.moveTo(-12,-265);x.quadraticCurveTo(0,-260,12,-265);x.strokeStyle='#a5544a';x.lineWidth=3;x.stroke()}
  if(p.beard){x.beginPath();x.moveTo(-49,-300);x.bezierCurveTo(-48,-266,-28,-246,0,-244);x.bezierCurveTo(28,-246,48,-266,49,-300);x.lineTo(42,-298);x.bezierCurveTo(38,-280,22,-272,14,-274);x.quadraticCurveTo(0,-280,-14,-274);x.bezierCurveTo(-22,-272,-38,-280,-42,-298);x.closePath();
    x.fillStyle=lg(x,0,-300,0,-244,[[0,hr],[1,hrD]]);x.fill();x.beginPath();x.moveTo(-16,-268);x.quadraticCurveTo(0,-264,16,-268);x.strokeStyle=hr;x.lineWidth=6;x.stroke()}
  if(p.glasses){x.strokeStyle='#222';x.lineWidth=3;[-1,1].forEach(sd=>{rrPath(x,sd*19-15,-317,30,22,7);x.stroke()});x.beginPath();x.moveTo(-4,-308);x.lineTo(4,-308);x.stroke();
    [-1,1].forEach(sd=>{x.fillStyle='rgba(255,255,255,.18)';x.fillRect(sd*19-11,-314,8,5)})}
  // hair front
  const hg=lg(x,0,-380,0,-300,[[0,hrL],[1,hr]]);
  const cap=()=>{x.beginPath();x.moveTo(-52,-308);x.bezierCurveTo(-58,-360,-30,-382,0,-382);x.bezierCurveTo(30,-382,58,-360,52,-308);x.quadraticCurveTo(46,-334,20,-340);x.quadraticCurveTo(-10,-326,-44,-336);x.quadraticCurveTo(-50,-326,-52,-308);x.closePath();x.fillStyle=hg;x.fill()};
  if(p.style==='short'||p.style==='bun')cap();
  if(p.style==='bun'){Cp(x,0,-388,24,rg(x,0,-388,3,24,[[0,hrL],[1,hrD]],-6,-6))}
  if(p.style==='long'){cap();[-1,1].forEach(sd=>{x.beginPath();x.moveTo(sd*52,-320);x.quadraticCurveTo(sd*60,-270,sd*54,-220);x.lineTo(sd*42,-226);x.quadraticCurveTo(sd*48,-280,sd*42,-320);x.closePath();x.fillStyle=hr;x.fill()})}
  if(p.style==='curly'){const q=rng(p.seed);for(let i=0;i<16;i++){const a=Math.PI*(1.0+i/15),d=50+q()*4;Cp(x,Math.cos(a)*d,-318+Math.sin(a)*(d+8),15+q()*5,rg(x,Math.cos(a)*d,-318+Math.sin(a)*(d+8),2,20,[[0,hrL],[1,hr]],-4,-4))}}
  if(p.style==='cap'){x.beginPath();x.moveTo(-54,-318);x.bezierCurveTo(-56,-372,56,-372,54,-318);x.closePath();x.fillStyle=lg(x,0,-372,0,-318,[[0,mixHex(sh,'#ffffff',.2)],[1,shD]]);x.fill();
    Ep(x,0,-318,66,10,0,shD);Cp(x,0,-366,4,shD);[-1,1].forEach(sd=>{x.fillStyle=hr;x.fillRect(sd*50-(sd>0?6:0),-318,6,20)})}
  if(p.style==='bald'){[-1,1].forEach(sd=>{x.beginPath();x.moveTo(sd*50,-330);x.quadraticCurveTo(sd*56,-310,sd*50,-292);x.lineTo(sd*45,-300);x.quadraticCurveTo(sd*48,-316,sd*44,-334);x.closePath();x.fillStyle=hr;x.fill()});Ep(x,-14,-355,18,8,-.3,'rgba(255,255,255,.25)')}
  x.restore();x.restore();
}
/* --- burger layers, side view: bottom at y, centered at cx, width w --- */
const BL={bun:40,patty:38,cheese:10,lettuce:18,tomato:16,onion:11,pickle:10,top:96};
const BNAME={bun:'לחמנייה',patty:'קציצה',cheese:'גבינה',lettuce:'חסה',tomato:'עגבנייה',onion:'בצל',pickle:'מלפפון חמוץ',top:'לחמנייה'};
function drawLayer(x,k,cx,y,w=280){const s=w/280;x.save();x.translate(cx,y);x.scale(s,s);const r=rng(k.length*13+3);
  if(k==='bun'){x.beginPath();x.moveTo(-140,-30);x.lineTo(140,-30);x.quadraticCurveTo(146,0,118,0);x.lineTo(-118,0);x.quadraticCurveTo(-146,0,-140,-30);x.fillStyle=lg(x,0,-30,0,0,[[0,'#e3a050'],[1,'#a65a1c']]);x.fill();
    RRp(x,-140,-40,280,13,6,lg(x,0,-40,0,-27,[[0,'#fbe8c4'],[1,'#e9c48c']]));for(let i=0;i<40;i++)Ep(x,-130+r()*260,-36+r()*7,1.6+r()*1.6,1,0,'rgba(170,120,60,.35)')}
  else if(k==='patty'){x.beginPath();x.moveTo(-142,-20);for(let i=0;i<=20;i++)x.lineTo(-142+i*14.2,-36-r()*5);x.quadraticCurveTo(152,-18,140,-2);x.quadraticCurveTo(0,6,-140,-2);x.quadraticCurveTo(-152,-18,-142,-20);x.closePath();
    x.fillStyle=lg(x,0,-40,0,0,[[0,'#6e3c1d'],[.5,'#4b2510'],[1,'#2a1307']]);x.fill();x.save();x.clip();for(let i=0;i<120;i++)Ep(x,-140+r()*280,-36+r()*34,1.5+r()*3,1+r()*1.6,0,r()<.5?'rgba(20,6,0,.5)':'rgba(170,100,60,.35)');
    x.fillStyle='rgba(255,230,200,.16)';x.fillRect(-120,-34,200,4);x.restore()}
  else if(k==='cheese'){x.beginPath();x.moveTo(-146,-10);x.lineTo(146,-10);x.lineTo(148,0);x.lineTo(120,0);x.quadraticCurveTo(112,22,100,0);x.lineTo(20,0);x.quadraticCurveTo(10,30,-2,0);x.lineTo(-80,0);x.quadraticCurveTo(-92,18,-104,0);x.lineTo(-148,0);x.closePath();
    x.fillStyle=lg(x,0,-10,0,24,[[0,'#ffd451'],[1,'#f29a15']]);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-130,-8,240,2.5)}
  else if(k==='lettuce'){x.beginPath();x.moveTo(-150,-12);for(let i=0;i<=24;i++){const px=-150+i*12.5;x.quadraticCurveTo(px+3,(i%2?10:2),px+6.25,-2)}x.lineTo(150,-16);for(let i=24;i>=0;i--)x.lineTo(-150+i*12.5,-17-(i%3)*2.5);x.closePath();
    x.fillStyle=lg(x,0,-20,0,10,[[0,'#b8ef8a'],[.5,'#5cc049'],[1,'#2f8a2e']]);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.5;for(let i=0;i<10;i++){x.beginPath();x.moveTo(-130+i*28,-14);x.lineTo(-124+i*28,2);x.stroke()}}
  else if(k==='tomato'){[-92,0,92].forEach((o,i)=>{const yy=i===1?-1:0;RRp(x,o-50,-16+yy,100,16,8,lg(x,0,-16,0,0,[[0,'#ff5a45'],[1,'#a8180f']]));RRp(x,o-42,-13+yy,84,5,2.5,'rgba(255,170,150,.8)');for(let k2=0;k2<4;k2++)Ep(x,o-30+k2*20,-7+yy,3,1.6,0,'#f8d27a')})}
  else if(k==='onion'){[-84,0,84].forEach(o=>{RRp(x,o-54,-11,108,11,5.5,lg(x,0,-11,0,0,[[0,'#fbf3ff'],[1,'#d9c3e6']]));x.strokeStyle='#9b59b6';x.lineWidth=2;rrPath(x,o-54,-11,108,11,5.5);x.stroke()})}
  else if(k==='pickle'){[-105,-35,35,105].forEach(o=>{Ep(x,o,-5,34,6,0,lg(x,0,-11,0,1,[[0,'#a9d35a'],[1,'#4c7d1d']]));Ep(x,o,-6,22,2.6,0,'rgba(230,255,180,.55)')})}
  else if(k==='top'){x.beginPath();x.moveTo(-142,0);x.bezierCurveTo(-146,-124,146,-124,142,0);x.quadraticCurveTo(0,8,-142,0);x.closePath();x.fillStyle=rg(x,0,-50,10,190,[[0,'#f6c77a'],[.55,'#d98a35'],[1,'#94511a']],-50,-40);x.fill();
    const q=rng(77);for(let i=0;i<26;i++){const px=-110+q()*220,lim=-8-(1-Math.pow(px/142,2))*84;const py=lim+q()*(-lim-14);x.save();x.translate(px,py);x.rotate(q()*3);Ep(x,.6,1.4,5.5,3,0,'rgba(110,55,10,.3)');Ep(x,0,0,5.5,3,0,'#fff3d6');x.restore()}
    Ep(x,-54,-70,44,13,-.3,'rgba(255,255,255,.28)')}
  x.restore()}
function stackH(list,w=280){return list.reduce((a,k)=>a+BL[k],0)*w/280}
function drawStack(x,list,cx,y,w=280,dys){let yy=y;list.forEach((k,i)=>{drawLayer(x,k,cx,yy+(dys&&dys[i]||0),w);yy-=BL[k]*w/280})}
/* --- top-view food --- */
function pattyTop(x,cx,cy,rx,ry,cook,flipped,seed=1){const c1=mixHex('#e58a90',('#7a4325'),cook),c2=mixHex('#b44b58','#3a1b0b',cook);
  Ep(x,cx,cy+ry*.18,rx*1.02,ry*1.02,0,'rgba(0,0,0,.35)');Ep(x,cx,cy,rx,ry,0,rg(x,cx,cy,rx*.1,rx,[[0,c1],[.85,c2],[1,mixHex(c2,'#000000',.3)]],-rx*.2,-ry*.3));
  x.save();x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);x.clip();const r=rng(seed);for(let i=0;i<34;i++){const a=r()*TAU,d=r()*.9;Ep(x,cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,rx*.05+r()*rx*.04,ry*.05+r()*ry*.03,0,cook>.5?'rgba(25,8,0,.45)':'rgba(255,225,225,.6)')}
  if(flipped){x.strokeStyle='rgba(20,6,0,.6)';x.lineWidth=rx*.12;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(cx+i*rx*.42-rx*.3,cy-ry);x.lineTo(cx+i*rx*.42+rx*.3,cy+ry);x.stroke()}}
  x.restore()}
function friesDraw(x,cx,y,w,h,cook=1,seed=5){const r=rng(seed);const col=mixHex('#f3e6a4','#f2b23c',cook);for(let i=0;i<18;i++){const fx=cx-w/2+r()*w,fh=h*(.55+r()*.45),rot=(r()-.5)*.25;x.save();x.translate(fx,y);x.rotate(rot);
  x.fillStyle=lg(x,-5,0,5,0,[[0,mixHex(col,'#000000',.12)],[.5,col],[1,mixHex(col,'#ffffff',.2)]]);x.fillRect(-5,-fh,10,fh);x.fillStyle=mixHex(col,'#8a4a10',.25*cook);x.fillRect(-5,-fh,10,3);x.restore()}}
function cartonDraw(x,cx,y,s=1,full=true){x.save();x.translate(cx,y);x.scale(s,s);if(full)friesDraw(x,0,-60,70,70,1,9);x.beginPath();x.moveTo(-48,-80);x.quadraticCurveTo(0,-62,48,-80);x.lineTo(36,0);x.lineTo(-36,0);x.closePath();
  x.fillStyle=lg(x,-48,0,48,0,[[0,'#a81c1c'],[.4,'#e53935'],[1,'#9c1515']]);x.fill();x.beginPath();x.arc(0,-34,14,0,TAU);x.fillStyle='#ffd23f';x.fill();x.restore()}
const DRINKS=[{k:'cola',n:'קולה',c:'#3b1a0e',c2:'#6b2e14'},{k:'orange',n:'מיץ תפוזים',c:'#ff9f1a',c2:'#ffc04d'},{k:'lemon',n:'לימונדה',c:'#f2e86d',c2:'#fbf6b8'}];
function cupDraw(x,cx,y,s,d,fill=1,lid=true){x.save();x.translate(cx,y);x.scale(s,s);const D=DRINKS[d];
  x.beginPath();x.moveTo(-40,-130);x.lineTo(40,-130);x.lineTo(30,0);x.lineTo(-30,0);x.closePath();x.save();x.clip();x.fillStyle='rgba(220,235,245,.35)';x.fillRect(-45,-135,90,140);
  const ly=-122*fill;if(fill>0){x.fillStyle=lg(x,0,ly,0,0,[[0,D.c2],[1,D.c]]);x.fillRect(-45,ly,90,-ly);if(d===0){x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<8;i++)Cp(x,-24+i*7,ly+12+(i%3)*14,2,'rgba(255,255,255,.4)')}}
  x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-30,-126,7,122);x.restore();
  x.beginPath();x.moveTo(-40,-130);x.lineTo(40,-130);x.lineTo(30,0);x.lineTo(-30,0);x.closePath();x.strokeStyle='rgba(120,140,160,.8)';x.lineWidth=2.5;x.stroke();
  if(lid){x.beginPath();x.moveTo(14,-136);x.lineTo(30,-200);x.strokeStyle='#e53935';x.lineWidth=7;x.lineCap='round';x.stroke();RRp(x,-44,-140,88,12,6,lg(x,0,-140,0,-128,[[0,'#ffffff'],[1,'#c9d3dc']]))}
  x.restore()}
/* --- static scene --- */
const BR={grill:[40,630,440,250],tray:[60,905,240,88],bins:[500,905,92,88,8],fry:[1110,620,230,375],drink:[1370,560,220,435],plate:[780,880],counterY:470};
const BINS=['bun','cheese','lettuce','tomato','onion','pickle'];
const SPOTS=[[140,758],[260,758],[380,758]];
function binRect(i){const[X,Y,w,h,g]=BR.bins;return[X+i*(w+g),Y,w,h]}
function drawBinFood(x,k,cx,cy){const r=rng(k.length);x.save();x.translate(cx,cy);
  for(let i=0;i<4;i++){const ox=(i%2?16:-16)+(r()-.5)*6,oy=(i<2?-12:12)+(r()-.5)*6;
    if(k==='bun'){Ep(x,ox,oy,24,17,0,rg(x,ox,oy,2,24,[[0,'#f6c77a'],[1,'#b8691f']],-6,-6));Ep(x,ox-6,oy-6,6,3,0,'rgba(255,255,255,.4)')}
    if(k==='cheese'){x.save();x.translate(ox,oy);x.rotate(r()*.6);x.fillStyle=lg(x,-20,-14,20,14,[[0,'#ffdb5c'],[1,'#f2a21a']]);x.fillRect(-20,-14,40,28);x.restore()}
    if(k==='lettuce'){x.save();x.translate(ox,oy);x.rotate(r()*3);x.beginPath();for(let a=0;a<12;a++){const rr=(a%2?16:22);x.lineTo(Math.cos(a/12*TAU)*rr,Math.sin(a/12*TAU)*rr*.75)}x.closePath();x.fillStyle=rg(x,0,0,2,22,[[0,'#c9f59c'],[1,'#3f9c35']]);x.fill();x.restore()}
    if(k==='tomato'){Ep(x,ox,oy,20,15,0,'#c8231a');Ep(x,ox,oy,15,11,0,'#ff6d55');for(let s2=0;s2<3;s2++){const a=s2/3*TAU;Ep(x,ox+Math.cos(a)*7,oy+Math.sin(a)*5,4,2.5,a,'#ffd9a0')}}
    if(k==='onion'){x.beginPath();x.ellipse(ox,oy,19,14,0,0,TAU);x.ellipse(ox,oy,12,9,0,0,TAU);x.fillStyle='#efe0f4';x.fill('evenodd');x.strokeStyle='#9b59b6';x.lineWidth=2;x.beginPath();x.ellipse(ox,oy,19,14,0,0,TAU);x.stroke()}
    if(k==='pickle'){Ep(x,ox,oy,17,13,0,'#4f8a22');Ep(x,ox,oy,12,9,0,'#a8d36a');for(let s2=0;s2<5;s2++)Cp(x,ox+Math.cos(s2*1.3)*6,oy+Math.sin(s2*1.3)*4,1.6,'#e7f7c4')}
  }x.restore()}
function burgerStatic(x){
  const V=P?P.V:{x:0,y:0,w:1600,h:1000};
  // wall
  x.fillStyle=lg(x,0,0,0,470,[[0,'#5a3b2a'],[1,'#3c2619']]);x.fillRect(V.x,V.y,V.w,470-V.y);
  wood(x,V.x,0,V.w,250,4,'#7a4a2c','#4a2a16',120);
  x.save();x.beginPath();x.rect(V.x,250,V.w,220);x.clip();x.fillStyle='#d7cfc2';x.fillRect(V.x,250,V.w,220);
  for(let row=0;row*30<220;row++)for(let col=-2;col*80<V.w+160;col++){const tx=V.x+col*80+(row%2?40:0),ty=250+row*30;RRp(x,tx+2,ty+2,76,26,5,lg(x,0,ty,0,ty+28,[[0,'#f7f3ec'],[1,'#d9d1c4']]))}x.restore();
  x.fillStyle='rgba(0,0,0,.25)';x.fillRect(V.x,246,V.w,6);
  // menu board
  x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=18;x.shadowOffsetY=8;RRp(x,30,70,270,220,10,'#4a2c18');x.restore();RRp(x,42,82,246,196,6,lg(x,0,84,0,296,[[0,'#2d3430'],[1,'#1c211e']]));
  x.save();x.font='700 30px Rubik,sans-serif';x.fillStyle='rgba(255,255,255,.9)';x.textAlign='center';x.fillText('תפריט',165,116);x.restore();
  drawStack(x,['bun','patty','cheese','lettuce','top'],95,215,80);cartonDraw(x,170,217,.55);cupDraw(x,240,217,.5,0);
  x.save();x.font='600 22px Rubik,sans-serif';x.fillStyle='#ffe08a';x.textAlign='center';[['₪10',95],['₪5',170],['₪4',240]].forEach(([t,px])=>x.fillText(t,px,258));x.restore();
  // door + window
  x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;RRp(x,1430,90,160,390,8,'#3b2414');x.restore();
  RRp(x,1446,106,128,360,4,lg(x,0,106,0,466,[[0,'#bfe3ff'],[.6,'#e6f4ff'],[1,'#c7d9e6']]));x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.moveTo(1460,110);x.lineTo(1510,110);x.lineTo(1460,240);x.fill();RRp(x,1452,280,10,60,5,'#c9a24a');
  // pendant lamps
  [470,880,1250].forEach(lx=>{x.fillStyle='#222';x.fillRect(lx-1.5,V.y,3,60-V.y);x.beginPath();x.moveTo(lx-40,90);x.quadraticCurveTo(lx,40,lx+40,90);x.closePath();x.fillStyle=lg(x,lx-40,0,lx+40,0,[[0,'#1f3b2f'],[.5,'#2f5d48'],[1,'#173026']]);x.fill();
    x.fillStyle=rg(x,lx,100,5,260,[[0,'rgba(255,220,150,.32)'],[1,'rgba(255,220,150,0)']]);x.beginPath();x.moveTo(lx-36,90);x.lineTo(lx-220,470);x.lineTo(lx+220,470);x.lineTo(lx+36,90);x.fill();Ep(x,lx,92,22,7,0,'#fff3c4')});
}
function burgerFront(x){const V=P?P.V:{x:0,y:0,w:1600,h:1000};
  // service counter
  x.fillStyle=lg(x,0,470,0,490,[[0,'#f4f6f8'],[1,'#9aa3ad']]);x.fillRect(V.x,470,V.w,20);
  wood(x,V.x,490,V.w,110,8,'#8a5530','#4a2a16',0);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(V.x,595,V.w,8);
  // kitchen worktop
  x.fillStyle=lg(x,0,600,0,1000,[[0,'#c9d0d7'],[1,'#8e979f']]);x.fillRect(V.x,600,V.w,V.y+V.h-600);brushed(x,V.x-20,604,V.w+40,V.y+V.h-604,5,'#dfe4e9','#a5adb6');
  // griddle
  const[gX,gY,gW,gH]=BR.grill;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=20;x.shadowOffsetY=10;RRp(x,gX,gY,gW,gH+30,16,'#5a6068');x.restore();
  RRp(x,gX+14,gY+14,gW-28,gH-28,10,rg(x,gX+gW/2,gY+gH/2,20,260,[[0,'#3a3e44'],[1,'#17191c']],-80,-60));
  x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.moveTo(gX+30,gY+20);x.lineTo(gX+150,gY+20);x.lineTo(gX+60,gY+gH-20);x.lineTo(gX+20,gY+gH-20);x.fill();
  RRp(x,gX,gY+gH,gW,30,8,lg(x,0,gY+gH,0,gY+gH+30,[[0,'#9aa3ad'],[1,'#5a6068']]));[gX+90,gX+220,gX+350].forEach(kx=>{Cp(x,kx,gY+gH+15,11,rg(x,kx,gY+gH+15,1,11,[[0,'#fff'],[1,'#222']],-3,-3))});
  // raw patty tray
  const[tX,tY,tW,tH]=BR.tray;x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=10;x.shadowOffsetY=5;RRp(x,tX,tY,tW,tH,12,'#e9eef2');x.restore();RRp(x,tX+8,tY+8,tW-16,tH-16,8,'#cfd7de');
  [[tX+60,tY+44],[tX+120,tY+40],[tX+180,tY+44]].forEach(([a,b],i)=>pattyTop(x,a,b,34,24,0,false,i+3));
  // plate
  Ep(x,BR.plate[0],BR.plate[1]+8,190,30,0,'rgba(0,0,0,.25)');Ep(x,BR.plate[0],BR.plate[1],180,28,0,lg(x,0,852,0,908,[[0,'#ffffff'],[1,'#cdd6de']]));Ep(x,BR.plate[0],BR.plate[1]-2,130,17,0,'#eef2f5');
  // bins
  BINS.forEach((k,i)=>{const[bx,by,bw,bh]=binRect(i);x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=8;x.shadowOffsetY=4;RRp(x,bx,by,bw,bh,10,'#eef2f5');x.restore();RRp(x,bx+6,by+6,bw-12,bh-12,6,'#9aa4ae');drawBinFood(x,k,bx+bw/2,by+bh/2)});
  // fryer body
  const[fX,fY,fW,fH]=BR.fry;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=18;x.shadowOffsetY=8;brushed(x,fX,fY+40,fW,fH-40,11,'#e3e7eb','#9ba4ad');x.restore();
  RRp(x,fX+18,fY+50,fW-36,70,14,'#2a2622');RRp(x,fX+24,fY+56,fW-48,58,10,lg(x,0,fY+56,0,fY+114,[[0,'#d9a441'],[1,'#8a5a14']]));
  RRp(x,fX+30,fY+150,fW-60,70,8,'#30353a');x.save();x.font='700 26px Rubik,sans-serif';x.fillStyle='#ffb74d';x.textAlign='center';x.fillText('180°',fX+fW/2,fY+194);x.restore();
  // drink machine
  const[dX,dY,dW,dH]=BR.drink;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=20;x.shadowOffsetY=10;brushed(x,dX,dY,dW,dH,12,'#f2f4f6','#a7b0b9');x.restore();
  DRINKS.forEach((D,i)=>{const cx=dX+38+i*72;RRp(x,cx-30,dY+20,60,120,10,lg(x,0,dY+20,0,dY+140,[[0,D.c2],[1,D.c]]));x.fillStyle='rgba(255,255,255,.35)';x.fillRect(cx-24,dY+26,8,108);
    RRp(x,cx-14,dY+180,28,26,5,'#4a5058');RRp(x,cx-8,dY+204,16,14,3,'#2a2e33')});
  RRp(x,dX+10,dY+dH-60,dW-20,22,6,'#3a3f45');for(let i=0;i<10;i++)x.fillRect(dX+22+i*19,dY+dH-56,10,14);
}
/* --- game --- */
const BURGER_LV=[{n:3,tops:[0,0]},{n:3,tops:[1,1]},{n:4,tops:[1,2],fries:.6},{n:4,tops:[1,2],fries:.6,drink:.7},{n:5,tops:[2,3],fries:.7,drink:.8}];
const QPOS=[{x:880,s:1},{x:1120,s:.86},{x:1290,s:.78},{x:1440,s:.72}];
function burgerOrder(lv,seed){const L=BURGER_LV[lv],r=rng(seed);const nt=L.tops[0]+Math.floor(r()*(L.tops[1]-L.tops[0]+1));const pool=['cheese','lettuce','tomato','onion','pickle'];const tops=[];
  for(let i=0;i<nt;i++){const k=pool.splice(Math.floor(r()*pool.length),1)[0];tops.push(k)}
  const b=['bun','patty',...tops,'top'];return{burger:b,fries:!!L.fries&&r()<L.fries,drink:L.drink&&r()<L.drink?Math.floor(r()*3):-1}}
GAMES.burger={name:'מסעדת ההמבורגרים',sub:'מכינים לכל לקוח בדיוק את מה שהוא הזמין',edge:'#e67e22',W:1600,H:1000,
  levels:['המבורגר פשוט','עם תוספת','עם צ׳יפס','עם שתייה','שעת עומס'],
  cover(x,lv){x.fillStyle='#3c2619';x.fillRect(0,0,640,480);x.save();x.scale(.4,.4);x.translate(0,-100);burgerStatic(x);
    const p=makePerson(lv<0?7:lv*11+3);x.save();x.translate(760,500);drawPerson(x,p,1);x.restore();burgerFront(x);drawStack(x,lv<0?['bun','patty','cheese','lettuce','tomato','top']:burgerOrder(Math.max(0,lv),lv*5+1).burger,780,880,280);x.restore()},
  start(S,lv){Object.assign(S,{lv,served:0,N:BURGER_LV[lv].n,spawned:0,cust:[],stack:[],dys:[],grill:SPOTS.map(()=>null),fry:{st:'idle',t:0},cup:null,fly:[],coins:store.get('hero-coins',0),msg:null,shake:{},smoke:[],seed:Math.floor(Math.random()*1e6),endT:0});
    for(let i=0;i<Math.min(3,S.N);i++)this.spawn(S,i*1.1);this.prog(S)},
  prog(S){$('#playProg').textContent=`· לקוח ${Math.min(S.served+1,S.N)} מתוך ${S.N}`},
  spawn(S,delay=0){const id=S.spawned++;const c={id,p:makePerson(S.seed+id*97),order:burgerOrder(S.lv,S.seed+id*31),got:{burger:false,fries:false,drink:false},x:1750+delay*300,q:S.cust.length,st:'walk',mood:0,t:0,blinkT:2+Math.random()*3};S.cust.push(c)},
  active(S){const c=S.cust[0];return c&&c.st==='wait'?c:null},
  need(S){const c=S.cust.find(c=>c.st==='wait'||c.st==='walk');if(!c)return null;return c},
  say(S,t){S.msg={t,life:2.2};say(t)},
  bump(S,k){S.shake[k]=.4;sfx.miss()},
  down(S,px,py){if(S.endT)return;const c=this.active(S);const o=c&&c.order;const bOK=()=>{if(!c){this.say(S,'מחכים ללקוח...');return false}if(c.got.burger){this.say(S,'ההמבורגר כבר אצל הלקוח');return false}return true};
    // raw patty tray
    if(hit(px,py,BR.tray)){const i=S.grill.findIndex(g=>!g);if(i<0){this.bump(S,'tray');return}S.grill[i]={cook:0,flip:0,seed:Math.random()*1e4};sfx.pick();sizzle(1.2);return}
    // grill spots
    for(let i=0;i<3;i++){const[sx,sy]=SPOTS[i];const g=S.grill[i];if(g&&Math.hypot((px-sx)/1.2,py-sy)<62){if(g.cook<1){this.say(S,'עוד רגע, הקציצה עוד לא מוכנה');return}
      if(!bOK()){this.bump(S,'g'+i);return}const nd=o.burger[S.stack.length];if(nd!=='patty'){this.bump(S,'g'+i);if(o&&S.stack.length===0)this.say(S,'קודם לחמנייה!');return}
      S.grill[i]=null;sfx.pick();const tgtY=BR.plate[1]-stackH(S.stack);this.flyTo(S,(x)=>drawLayer(x,'patty',0,0,280),sx,sy,BR.plate[0],tgtY,.55,.4,()=>{S.stack.push('patty');S.dys.push(0);sfx.snap();this.checkBurger(S)});return}}
    // bins
    for(let i=0;i<BINS.length;i++){if(hit(px,py,binRect(i))){let k=BINS[i];if(!bOK()){this.bump(S,'b'+i);return}if(S.stack.length>=o.burger.length){this.bump(S,'b'+i);return}const nd=o.burger[S.stack.length];if(k==='bun'&&nd==='top')k='top';
      if(k!==nd){this.bump(S,'b'+i);this.say(S,nd==='patty'?'קודם קציצה מהגריל!':`עכשיו ${BNAME[nd]}`);return}
      S.stack.push(k);S.dys.push(-180);sfx.pick();this.checkBurger(S);return}}
    // fryer
    if(hit(px,py,BR.fry)){const F=S.fry;if(F.st==='idle'){F.st='down';F.t=0;sizzle(1.5);sfx.pick();return}
      if(F.st==='ready'){if(!o||!o.fries||c.got.fries||c.st!=='wait'){this.bump(S,'fry');this.say(S,'הלקוח לא הזמין צ׳יפס');return}
        F.st='idle';c.got.fries='fly';this.flyTo(S,(x)=>cartonDraw(x,0,0,1),BR.fry[0]+115,BR.fry[1]+80,c.x+40,BR.counterY+6,.7,.75,()=>{c.got.fries=true;sfx.snap();this.checkDone(S,c)});return}
      return}
    // drinks
    const[dX,dY]=BR.drink;for(let i=0;i<3;i++){if(hit(px,py,[dX+8+i*72,dY,64,BR.drink[3]])){if(S.cup){return}
      if(!o||o.drink<0||c.got.drink||c.st!=='wait'){this.bump(S,'d'+i);this.say(S,o&&o.drink>=0&&!c.got.drink?'רגע, הלקוח עוד לא הגיע':'הלקוח לא הזמין שתייה');return}
      if(o.drink!==i){this.bump(S,'d'+i);this.say(S,`הוא ביקש ${DRINKS[o.drink].n}`);return}
      S.cup={d:i,t:0,c};tone(240,0,1.6,'sine',.03,300);return}}
  },
  flyTo(S,draw,x0,y0,x1,y1,s0,s1,cb,dur=.5){S.fly.push({draw,x0,y0,x1,y1,s0,s1,t:0,dur,cb})},
  checkBurger(S){const c=this.active(S);if(!c)return;if(S.stack.length===c.order.burger.length){S.ready=true}},
  deliverBurger(S,c){const list=S.stack.slice();S.stack=[];S.dys=[];S.ready=false;c.got.burger='fly';
    this.flyTo(S,(x)=>drawStack(x,list,0,0,280),BR.plate[0],BR.plate[1],c.x-120,BR.counterY+6,1,.42,()=>{c.got.burger=list;sfx.snap();this.checkDone(S,c)},.6)},
  checkDone(S,c){const o=c.order;if(c.got.burger&&c.got.burger!=='fly'&&(!o.fries||c.got.fries===true)&&(o.drink<0||c.got.drink===true)){
    c.st='served';c.t=0;c.mood=1;const pay=10+(o.fries?5:0)+(o.drink>=0?4:0);S.coins+=pay;store.set('hero-coins',S.coins);
    for(let i=0;i<6;i++)setTimeout(coinSfx,i*90);S.coinPop={x:c.x,y:150,t:0,v:pay};
    const t=praise('small');if(S.served+1<S.N)say(t);S.msg={t:'תודה! '+t,life:1.8}}},
  frame(x,S,dt,t){
    // logic
    S.cust.forEach((c,i)=>{c.blinkT-=dt;if(c.blinkT<-.12)c.blinkT=2+Math.random()*3;
      if(c.st==='leave'){c.x-=420*dt;return}
      const tx=QPOS[Math.min(i,3)].x;if(Math.abs(c.x-tx)>2){c.x+=Math.sign(tx-c.x)*Math.min(Math.abs(tx-c.x),360*dt);c.walking=true}else{c.x=tx;c.walking=false;if(i===0&&c.st==='walk'){c.st='wait';c.t=0;this.prog(S);
        if(!S.greeted||Math.random()<.5){S.greeted=true;say(pick(['שלום! אפשר להזמין?','היי! אני רעב!','אפשר בבקשה את מה שבתמונה?']))}}}
      c.t+=dt;if(c.st==='served'&&c.t>1.5){c.st='leave';S.served++;this.prog(S);if(S.spawned<S.N)this.spawn(S,.3)}});
    S.cust=S.cust.filter(c=>c.x>-300);
    if(!S.endT&&S.served>=S.N&&!S.cust.length){S.endT=t;finishLevel()}
    const A=this.active(S);if(S.ready&&A&&!A.got.burger)this.deliverBurger(S,A);
    S.grill.forEach(g=>{if(!g)return;g.cook=Math.min(1,g.cook+dt/4.2);if(g.cook>.5&&!g.flipT){g.flipT=t}});
    const F=S.fry;F.t+=dt;if(F.st==='down'&&F.t>.4){F.st='frying';F.t=0}if(F.st==='frying'&&F.t>3.4){F.st='up';F.t=0;tone(1320,0,.4,'sine',.15)}if(F.st==='up'&&F.t>.4){F.st='ready';F.t=0}
    if(S.cup){S.cup.t+=dt;if(S.cup.t>1.8&&!S.cup.flying){S.cup.flying=true;const cu=S.cup,c=cu.c;c.got.drink='fly';const cx=BR.drink[0]+38+cu.d*72;
      this.flyTo(S,(x)=>cupDraw(x,0,0,1,cu.d,1,true),cx,BR.drink[1]+BR.drink[3]-62,c.x+130,BR.counterY+6,1,.62,()=>{c.got.drink=true;sfx.snap();this.checkDone(S,c)});S.cup=null}}
    S.dys.forEach((d,i)=>{if(d<0)S.dys[i]=Math.min(0,d+dt*900)});
    Object.keys(S.shake).forEach(k=>{S.shake[k]-=dt;if(S.shake[k]<=0)delete S.shake[k]});
    // draw
    layerDraw(x,'bg',burgerStatic);
    for(let i=S.cust.length-1;i>=0;i--){const c=S.cust[i];const s=c.st==='leave'?1:QPOS[Math.min(i,3)].s*(i===0?1:1);const bob=c.walking||c.st==='leave'?Math.abs(Math.sin(t*9+c.id))*-8:Math.sin(t*1.6+c.id)*2;
      const spr=sprite(`p${c.id}-${c.mood}-${c.blinkT<0?1:0}`,280,420,(px)=>{px.translate(140,410);drawPerson(px,c.p,c.mood,c.blinkT<0)});
      const waist=500-(1-s)*100;x.save();x.translate(c.x,waist+bob);x.scale(s,s);x.drawImage(spr,-140,-410,280,420);x.restore()}
    layerDraw(x,'front',burgerFront);
    // delivered items on counter
    S.cust.forEach(c=>{if(c.st==='leave')return;const y=BR.counterY+6;if(Array.isArray(c.got.burger)){Ep(x,c.x-120,y,70,10,0,'rgba(0,0,0,.2)');drawStack(x,c.got.burger,c.x-120,y,118)}if(c.got.fries===true)cartonDraw(x,c.x+40,y,.75);if(c.got.drink===true)cupDraw(x,c.x+130,y,.62,c.order.drink)});
    // order bubble
    if(A&&A.st==='wait'){const o=A.order;const items=[o.burger.length?1:0,o.fries?1:0,o.drink>=0?1:0];const pop=Math.min(1,A.t*4);const bw=o.fries&&o.drink>=0?360:o.fries||o.drink>=0?280:200,bx=A.x-200-bw,by=110;
      x.save();x.translate(bx+bw,by+90);x.scale(pop,pop);x.translate(-bx-bw,-by-90);x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;x.shadowOffsetY=6;RRp(x,bx,by,bw,180,22,'#fffdf8');x.restore();
      x.beginPath();x.moveTo(bx+bw-6,by+70);x.lineTo(bx+bw+34,by+96);x.lineTo(bx+bw-6,by+110);x.fillStyle='#fffdf8';x.fill();
      drawStack(x,o.burger,bx+100,by+160,150);if(A.got.burger&&A.got.burger!=='fly')this.tick(x,bx+150,by+40);
      let ix=bx+200;if(o.fries){cartonDraw(x,ix+40,by+160,.9);if(A.got.fries===true)this.tick(x,ix+70,by+40);ix+=80}
      if(o.drink>=0){cupDraw(x,ix+40,by+160,.7,o.drink);if(A.got.drink===true)this.tick(x,ix+70,by+40)}x.restore()}
    // grill patties + smoke
    S.grill.forEach((g,i)=>{if(!g)return;const[sx,sy]=SPOTS[i];let sy2=1,hop=0;if(g.flipT){const f=Math.min(1,(t-g.flipT)/.45);sy2=Math.abs(Math.cos(f*Math.PI))||.05;hop=-Math.sin(f*Math.PI)*40}
      pattyTop(x,sx,sy+hop,52,36*sy2,g.cook,g.flipT&&t-g.flipT>.22,g.seed);if(g.cook>=1)glowCircle(x,sx,sy,60,42,t);
      if(Math.random()<dt*8)S.smoke.push({x:sx+(Math.random()-.5)*60,y:sy-10,vx:(Math.random()-.5)*10,vy:-40-Math.random()*30,life:1.6,r:10})});
    S.smoke.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*18});S.smoke=S.smoke.filter(p=>p.life>0);
    S.smoke.forEach(p=>Cp(x,p.x,p.y,p.r,`rgba(240,240,240,${.18*p.life/1.6})`));
    // burger on plate
    if(S.stack.length)drawStack(x,S.stack,BR.plate[0],BR.plate[1],280,S.dys);
    // fryer basket
    {const[fX,fY,fW]=BR.fry;const F=S.fry;let lift=F.st==='idle'||F.st==='ready'?1:F.st==='down'?1-ease(Math.min(1,F.t/.4)):F.st==='up'?ease(Math.min(1,F.t/.4)):0;
      const by=fY+60-lift*70;x.save();x.beginPath();x.rect(fX,fY-200,fW,256);x.clip();
      {const cook=F.st==='ready'||F.st==='up'?1:F.st==='frying'?F.t/3.4:0;if(F.st!=='idle')friesDraw(x,fX+fW/2,by+30,110,60,cook,3)}
      x.strokeStyle='#8a939c';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.moveTo(fX+52+i*18,by-8);x.lineTo(fX+52+i*18,by+40);x.stroke()}RRp(x,fX+46,by+36,138,8,3,'#8a939c');x.restore();
      x.fillStyle='#222';x.fillRect(fX+fW/2-5,by-60,10,60);RRp(x,fX+fW/2-26,by-78,52,22,8,'#1b1b1b');
      if(F.st==='frying'||F.st==='down'){for(let i=0;i<6;i++){const bx2=fX+40+((i*53+t*60)%(fW-80)),r2=3+((t*7+i)%1)*5;Cp(x,bx2,fY+84+Math.sin(t*9+i)*6,r2,'rgba(255,240,180,.55)')}}
      if(F.st==='ready')glowRect(x,fX+6,fY-30,fW-12,160,t)}
    // drink cup being filled
    if(S.cup){const cu=S.cup;const cx=BR.drink[0]+38+cu.d*72,base=BR.drink[1]+BR.drink[3]-62;x.fillStyle=DRINKS[cu.d].c2;x.fillRect(cx-4,BR.drink[1]+218,8,base-122*.6-(BR.drink[1]+218));cupDraw(x,cx,base,.6,cu.d,Math.min(1,cu.t/1.6),cu.t>1.6)}
    // hints for a 4.5-year-old: glow on the next thing to tap
    if(!S.fly.length){const c=this.active(S);if(c){const o=c.order;
      if(!c.got.burger&&S.stack.length<o.burger.length){const nd=o.burger[S.stack.length];if(nd==='patty'){const gi=S.grill.findIndex(g=>g&&g.cook>=1);if(gi<0&&!S.grill.some(g=>g))glowRect(x,...BR.tray,t)}
        else{const bi=BINS.indexOf(nd==='top'?'bun':nd);glowRect(x,...binRect(bi),t)}}
      else if(c.st==='wait'){if(o.fries&&!c.got.fries&&S.fry.st==='idle')glowRect(x,BR.fry[0]+6,BR.fry[1]+40,BR.fry[2]-12,BR.fry[3]-40,t);
        else if(o.drink>=0&&!c.got.drink&&!S.cup&&(!o.fries||c.got.fries))glowRect(x,BR.drink[0]+8+o.drink*72,BR.drink[1]+10,60,210,t)}}}
    // shakes = red flash
    Object.keys(S.shake).forEach(k=>{let r=null;if(k==='tray')r=BR.tray;else if(k==='fry')r=BR.fry;else if(k[0]==='b')r=binRect(+k.slice(1));else if(k[0]==='d')r=[BR.drink[0]+8+(+k.slice(1))*72,BR.drink[1],64,BR.drink[3]];else if(k[0]==='g'){const[sx,sy]=SPOTS[+k.slice(1)];r=[sx-60,sy-45,120,90]}
      if(r){x.save();rrPath(x,...r,14);x.strokeStyle=`rgba(255,60,60,${S.shake[k]*2})`;x.lineWidth=6;x.stroke();x.restore()}});
    // flying
    S.fly.forEach(f=>{f.t+=dt;const p=Math.min(1,f.t/f.dur),e=ease(p);const fx=lerp(f.x0,f.x1,e),fy=lerp(f.y0,f.y1,e)-Math.sin(p*Math.PI)*140,s=lerp(f.s0,f.s1,e);x.save();x.translate(fx,fy);x.scale(s,s);f.draw(x);x.restore();if(p>=1&&!f.doneF){f.doneF=true;f.cb&&f.cb()}});
    S.fly=S.fly.filter(f=>!f.doneF);
    // coins HUD
    {const hx=1200,hy=40;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=10;RRp(x,hx,hy-26,170,52,26,'rgba(20,12,6,.7)');x.restore();Cp(x,hx+28,hy,18,rg(x,hx+28,hy,2,18,[[0,'#fff3a0'],[1,'#d99a00']],-5,-5));textOut(x,String(S.coins),hx+100,hy+2,30,'#ffe08a','rgba(0,0,0,.4)')}
    if(S.coinPop){const cp=S.coinPop;cp.t+=dt;if(cp.t<1.4){const a=1-Math.max(0,cp.t-1)/.4;x.save();x.globalAlpha=a;textOut(x,`+${cp.v}`,cp.x,cp.y-cp.t*60,48,'#ffe08a','#5a3a00');x.restore()}}
    if(S.msg){S.msg.life-=dt;if(S.msg.life>0){x.save();x.globalAlpha=Math.min(1,S.msg.life*2);x.font='700 34px Rubik,sans-serif';const w=x.measureText(S.msg.t).width+60;RRp(x,800-w/2,540,w,64,32,'rgba(20,12,6,.8)');textOut(x,S.msg.t,800,573,34,'#fff','rgba(0,0,0,0)');x.restore()}else S.msg=null}
  },
  tick(x,cx,cy){Cp(x,cx,cy,20,'#27ae60');x.beginPath();x.moveTo(cx-9,cy);x.lineTo(cx-2,cy+7);x.lineTo(cx+10,cy-7);x.strokeStyle='#fff';x.lineWidth=5;x.lineCap='round';x.lineJoin='round';x.stroke()},
  stop(S){}
};

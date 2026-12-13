/* ================= burger restaurant (realistic) ================= */
const BH={bun:44,top:100,patty:40,cheese:12,lettuce:20,tomato:18,onion:12,pickle:11,bacon:16,egg:26,ketchup:8,mustard:8,mayo:8,avocado:16};
const BNAME={bun:'תחתית לחמנייה',top:'מכסה לחמנייה',patty:'קציצה',cheese:'גבינה',lettuce:'חסה',tomato:'עגבנייה',onion:'בצל',pickle:'חמוצים',bacon:'בייקון',egg:'ביצה',ketchup:'קטשופ',mustard:'חרדל',mayo:'מיונז',avocado:'אבוקדו',rawPatty:'קציצה'};
const SAUCE={ketchup:['#c8102e','#8e0a1f'],mustard:['#f2b600','#b98700'],mayo:['#fbf6e4','#d9d1b6']};
function texIn(x,box,soft=.32,grain=.14,blot=0){tex(x,'soft',box,soft,'overlay');if(grain)tex(x,'grain',box,grain,'overlay');if(blot)tex(x,'blotch',box,blot,'multiply')}
function layerArt(x,k){const r=rng(k.length*31+7);
  if(k==='bun'){x.save();x.beginPath();x.moveTo(-140,-30);x.lineTo(140,-30);x.quadraticCurveTo(152,-4,122,0);x.lineTo(-122,0);x.quadraticCurveTo(-152,-4,-140,-30);x.closePath();
      x.fillStyle=lg(x,0,-30,0,0,[[0,'#d98d3c'],[.5,'#b8661f'],[1,'#7c3f10']]);x.fill();x.clip();texIn(x,[-150,-34,300,36],.4,.18,.25);x.restore();
    x.save();x.beginPath();x.ellipse(0,-36,143,11,0,0,TAU);x.fillStyle=lg(x,0,-47,0,-25,[[0,'#fcedd0'],[1,'#ecc993']]);x.fill();x.clip();tex(x,'grain',[-150,-50,300,30],.16,'multiply');for(let i=0;i<60;i++)Ep(x,-130+r()*260,-40+r()*8,1.4+r()*2.2,.8+r(),0,'rgba(150,100,40,.35)');x.restore()}
  else if(k==='top'){x.save();x.beginPath();x.moveTo(-142,-6);x.bezierCurveTo(-148,-128,148,-128,142,-6);x.quadraticCurveTo(144,2,128,2);x.lineTo(-128,2);x.quadraticCurveTo(-144,2,-142,-6);x.closePath();
      x.fillStyle=rg(x,-30,-70,8,200,[[0,'#f2b866'],[.45,'#d4862f'],[.8,'#a85a18'],[1,'#6e3608']]);x.fill();x.clip();texIn(x,[-150,-110,300,115],.42,.14,.35);
      x.fillStyle=lg(x,0,-30,0,4,[[0,'rgba(0,0,0,0)'],[1,'rgba(60,25,0,.45)']]);x.fillRect(-150,-30,300,36);
      const q=rng(77);for(let i=0;i<34;i++){const px=-118+q()*236,lim=-10-(1-Math.pow(px/142,2))*88;const py=lim+q()*(-lim-16);x.save();x.translate(px,py);x.rotate(q()*3);Ep(x,1,1.8,6,3.2,0,'rgba(90,40,0,.35)');Ep(x,0,0,6,3.2,0,rg(x,0,0,.5,6,[[0,'#fffaf0'],[1,'#e8d6b0']],-2,-1.5));x.restore()}
      x.save();x.globalCompositeOperation='screen';x.fillStyle=rg(x,-55,-78,4,80,[[0,'rgba(255,240,210,.55)'],[1,'rgba(255,240,210,0)']]);x.fillRect(-150,-130,300,130);x.restore();x.restore()}
  else if(k==='patty'){x.save();x.beginPath();x.moveTo(-144,-18);for(let i=0;i<=24;i++)x.lineTo(-144+i*12,-35-r()*7);x.quadraticCurveTo(156,-20,142,-3);x.quadraticCurveTo(0,6,-142,-3);x.quadraticCurveTo(-156,-18,-144,-18);x.closePath();
      x.fillStyle=lg(x,0,-42,0,2,[[0,'#5e2f14'],[.35,'#4a230e'],[.7,'#351707'],[1,'#1e0b02']]);x.fill();x.clip();texIn(x,[-160,-46,320,52],.5,.45,.45);
      for(let i=0;i<70;i++)Ep(x,-140+r()*280,-38+r()*34,1.5+r()*3.5,1+r()*2,r()*3,r()<.6?'rgba(15,4,0,.55)':'rgba(190,110,60,.35)');
      x.strokeStyle='rgba(255,225,190,.28)';x.lineWidth=2;for(let i=0;i<9;i++){const sx=-120+r()*230,sy=-30+r()*20;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+10,sy-3,sx+24,sy+1);x.stroke()}x.restore()}
  else if(k==='cheese'){x.save();x.beginPath();x.moveTo(-148,-12);x.lineTo(148,-12);x.lineTo(150,-1);x.quadraticCurveTo(140,1,132,-1);x.bezierCurveTo(128,18,116,30,108,0);x.lineTo(46,0);x.bezierCurveTo(40,22,26,36,18,0);x.lineTo(-64,0);x.bezierCurveTo(-70,16,-86,26,-92,0);x.lineTo(-150,0);x.closePath();
      x.fillStyle=lg(x,0,-12,0,30,[[0,'#ffd24a'],[.5,'#f7b425'],[1,'#e08a0c']]);x.fill();x.clip();tex(x,'soft',[-160,-14,320,50],.2,'overlay');x.fillStyle='rgba(255,255,255,.55)';x.fillRect(-140,-10,260,2.5);x.restore()}
  else if(k==='lettuce'){for(let L=0;L<2;L++){x.save();x.beginPath();x.moveTo(-154+L*8,-10);for(let i=0;i<=26;i++){const px=-154+L*8+i*11.6;x.quadraticCurveTo(px+3,(i%2?12:1)+L*-3,px+5.8,-2-L*3)}x.lineTo(152-L*6,-18-L*2);for(let i=26;i>=0;i--)x.lineTo(-152+i*11.6,-17-(i%3)*3-L*2);x.closePath();
      x.fillStyle=lg(x,0,-22,0,12,L?[[0,'#d4f7a6'],[.5,'#8fd65a'],[1,'#4c9e2f']]:[[0,'#9ee36e'],[.5,'#56b23a'],[1,'#2a7a24']]);x.fill();x.clip();tex(x,'soft',[-160,-26,320,42],.3,'overlay');
      x.strokeStyle='rgba(240,255,220,.55)';x.lineWidth=1.6;for(let i=0;i<12;i++){x.beginPath();x.moveTo(-140+i*24,-16);x.quadraticCurveTo(-134+i*24,-6,-138+i*24,6);x.stroke()}x.restore()}}
  else if(k==='tomato'){[-96,0,96].forEach((o,i)=>{const yy=i===1?-2:0;x.save();rrPath(x,o-52,-18+yy,104,18,9);x.fillStyle=lg(x,0,-18,0,0,[[0,'#ff4d3a'],[.5,'#d8261a'],[1,'#8c0f08']]);x.fill();x.clip();
      RRp(x,o-44,-14+yy,88,8,4,'rgba(255,120,95,.85)');for(let k2=0;k2<5;k2++){Ep(x,o-34+k2*17,-10+yy,4,2,0,'rgba(255,210,140,.9)');Ep(x,o-34+k2*17,-10.5+yy,1.6,.9,0,'#fff3c4')}tex(x,'soft',[o-55,-20,110,22],.25,'overlay');x.restore()})}
  else if(k==='onion'){[-86,0,86].forEach(o=>{x.save();rrPath(x,o-56,-12,112,12,6);x.fillStyle=lg(x,0,-12,0,0,[[0,'rgba(255,250,255,.95)'],[1,'rgba(220,200,235,.95)']]);x.fill();x.strokeStyle='#8e44ad';x.lineWidth=2.4;x.stroke();x.restore();x.fillStyle='rgba(142,68,173,.35)';x.fillRect(o-50,-7,100,1.5)})}
  else if(k==='pickle'){[-108,-36,36,108].forEach(o=>{x.save();x.beginPath();x.ellipse(o,-5.5,36,6.5,0,0,TAU);x.fillStyle=lg(x,0,-12,0,1,[[0,'#7aa83a'],[1,'#36581a']]);x.fill();Ep(x,o,-6.5,27,3.2,0,'rgba(220,240,170,.75)');for(let s2=0;s2<4;s2++)Ep(x,o-15+s2*10,-6.5,2,1,0,'#f1f7d6');x.restore()})}
  else if(k==='bacon'){[-1,1].forEach(sd=>{x.save();x.beginPath();x.moveTo(-156,-8+sd*3);for(let i=0;i<=12;i++)x.lineTo(-156+i*26,-12+sd*3+Math.sin(i*1.3+sd)*5);for(let i=12;i>=0;i--)x.lineTo(-156+i*26,-2+sd*3+Math.sin(i*1.3+sd)*5);x.closePath();
      x.fillStyle=lg(x,0,-16,0,4,[[0,'#b2452c'],[.35,'#f0c9a8'],[.55,'#8c2a17'],[.8,'#e8b892'],[1,'#6a1e0e']]);x.fill();x.clip();texIn(x,[-160,-20,320,26],.35,.3);x.restore()})}
  else if(k==='egg'){x.save();x.beginPath();x.moveTo(-150,-2);x.bezierCurveTo(-148,-16,-100,-14,-60,-12);x.bezierCurveTo(-20,-14,40,-10,90,-13);x.bezierCurveTo(130,-15,152,-10,150,-2);x.quadraticCurveTo(0,4,-150,-2);x.closePath();
      x.fillStyle=lg(x,0,-16,0,2,[[0,'#ffffff'],[1,'#e6e1d6']]);x.fill();x.strokeStyle='rgba(200,140,60,.7)';x.lineWidth=3;x.stroke();x.restore();
      x.beginPath();x.ellipse(-10,-12,46,18,0,Math.PI,0);x.closePath();x.fillStyle=rg(x,-24,-24,2,50,[[0,'#ffe27a'],[.6,'#ffb300'],[1,'#e08600']]);x.fill();Ep(x,-26,-22,14,5,-.2,'rgba(255,255,255,.6)')}
  else if(SAUCE[k]){const[c1,c2]=SAUCE[k];x.save();x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-130,-4);for(let i=0;i<=12;i++)x.lineTo(-130+i*21.6,-4+(i%2?-5:3));x.strokeStyle=c2;x.lineWidth=11;x.stroke();x.strokeStyle=c1;x.lineWidth=8;x.stroke();
      [[-90,16],[10,22],[95,14]].forEach(([dx,dl])=>{x.beginPath();x.moveTo(dx,-2);x.lineTo(dx,dl);x.strokeStyle=c1;x.lineWidth=7;x.stroke();Cp(x,dx,dl,5,c1)});
      x.beginPath();x.moveTo(-126,-7);for(let i=0;i<=12;i++)x.lineTo(-126+i*21,-7+(i%2?-5:3));x.strokeStyle='rgba(255,255,255,.45)';x.lineWidth=2;x.stroke();x.restore()}
  else if(k==='avocado'){[-96,-32,32,96].forEach(o=>{x.save();x.beginPath();x.ellipse(o,-8,34,8,0,0,TAU);x.fillStyle=lg(x,0,-16,0,0,[[0,'#d7ec8c'],[.6,'#9cc94a'],[1,'#3d5e1a']]);x.fill();x.restore()})}
}
const VY=1.32,PT=30,PB=40;
function draw3D(x,list,cx,y,w,o){if(typeof B3D==="undefined"||!B3D||B3D.fail())return false;const s=P?P.sc:1.5;const r=B3D.img(list,w*s,o);if(!r)return false;if(!(o&&o.el>.5))Ep(x,cx+w*.03,y+w*.02,w*.5,w*.1,0,'rgba(30,15,5,.28)');x.drawImage(r.c,cx-r.ax/s,y-r.ay/s,r.c.width/s,r.c.height/s);return true}
function drawLayer(x,k,cx,y,w=280){const s=w/280,sy=s*VY;const h=BH[k];
  if(draw3D(x,[k],cx,y,w))return;
  if(P){const spr=sprite('L-'+k+'-'+Math.round(w),w+20*s,(h+PT+PB)*sy,xx=>{xx.translate(w/2+10*s,(h+PT)*sy);xx.scale(s,sy);layerArt(xx,k)});x.drawImage(spr,cx-w/2-10*s,y-(h+PT)*sy,w+20*s,(h+PT+PB)*sy);return}
  x.save();x.translate(cx,y);x.scale(s,sy);layerArt(x,k);x.restore()}
function stackH(list,w=280){if(typeof B3D!=="undefined"&&B3D&&!B3D.fail())return B3D.stackPx(list,w);return list.reduce((a,k)=>a+BH[k],0)*w/280*VY}
function drawStack(x,list,cx,y,w=280,dys){if(list.length&&draw3D(x,list,cx,y,w))return;let yy=y;list.forEach((k,i)=>{const dy=dys&&dys[i]||0;x.save();x.shadowColor='rgba(40,15,0,.35)';x.shadowBlur=6;x.shadowOffsetY=2;drawLayer(x,k,cx,yy+dy,w);x.restore();yy-=BH[k]*w/280*VY})}
/* 3D patty on the grill: crossfade raw -> done -> burnt */
function grill3D(x,sx,sy,sy2,cook,seed){if(typeof B3D==="undefined"||!B3D||B3D.fail())return false;const s=P?P.sc:1;const W=150,o={el:.75,seed:seed%3};
  const lay=(st,a)=>{if(a<=0)return true;const r=B3D.img(['patty'],W*s,{...o,state:st});if(!r)return false;x.save();x.globalAlpha=a;x.translate(sx,sy+18);x.scale(1,sy2);x.drawImage(r.c,-r.ax/s,-r.ay/s,r.c.width/s,r.c.height/s);x.restore();return true};
  const flipped=cook>.56;if(!flipped){return lay('raw',1)&&lay('',Math.max(0,cook-.3)*.5)}
  const d=Math.min(1,(cook-.56)/.44),b=Math.min(1,Math.max(0,(cook-1.35)/.4));return lay('',1)&&(d>=1||lay('raw',(1-d)*.7))&&lay('burnt',b)}
/* top-view food for grill and tray */
function pattyTop(x,cx,cy,rx,ry,cook,flipped,seed=1){const burnt=Math.max(0,cook-1.4)/.6;const c1=mixHex(mixHex('#e07b84','#7a4325',Math.min(1,cook)),'#1a0d06',Math.min(1,burnt)),c2=mixHex(mixHex('#a8424f','#3a1b0b',Math.min(1,cook)),'#0a0502',Math.min(1,burnt));
  Ep(x,cx,cy+ry*.2,rx*1.03,ry*1.03,0,'rgba(0,0,0,.4)');x.save();x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);x.fillStyle=rg(x,cx,cy,rx*.1,rx,[[0,c1],[.85,c2],[1,mixHex(c2,'#000000',.35)]],-rx*.2,-ry*.3);x.fill();x.clip();
  tex(x,'grain',[cx-rx,cy-ry,rx*2,ry*2],.45,'overlay');tex(x,'blotch',[cx-rx,cy-ry,rx*2,ry*2],cook<.5?.35:.25,cook<.5?'soft-light':'multiply');
  const r=rng(seed);for(let i=0;i<30;i++){const a=r()*TAU,d=r()*.9;Ep(x,cx+Math.cos(a)*rx*d,cy+Math.sin(a)*ry*d,rx*.05+r()*rx*.04,ry*.05+r()*ry*.03,0,cook>.5?'rgba(20,6,0,.45)':'rgba(255,235,235,.55)')}
  if(flipped){x.strokeStyle=`rgba(15,4,0,${.55+.3*Math.min(1,burnt)})`;x.lineWidth=rx*.11;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(cx+i*rx*.42-rx*.3,cy-ry);x.lineTo(cx+i*rx*.42+rx*.3,cy+ry);x.stroke()}}
  if(cook>.3&&burnt<.5){x.fillStyle='rgba(255,230,190,.18)';x.beginPath();x.ellipse(cx-rx*.25,cy-ry*.35,rx*.35,ry*.18,-.3,0,TAU);x.fill()}x.restore()}
function trayArt(x,k,w,h){const r=rng(k.length*5+1);const cx=w/2,cy=h/2;
  if(!['ketchup','mustard','mayo'].includes(k)&&typeof B3D!=="undefined"&&B3D&&!B3D.fail()){const L=k==='rawPatty'?'patty':k,o={el:.75,state:k==='rawPatty'?'raw':'',seed:3};const iw=k==='cheese'||k==='lettuce'?96:86;
    const ok=[[-52,1],[52,2]].every(([dx,sd])=>draw3D(x,[L],cx+dx,cy+18-(k==='top'?18:0),iw,{...o,seed:sd}));if(ok)return}
  const many=(n,fn)=>{for(let i=0;i<n;i++){const t=n===1?.5:i/(n-1);fn(lerp(w*.24,w*.76,t)+(r()-.5)*10,cy+(i%2?10:-8)+(r()-.5)*6,i)}};
  if(k==='rawPatty')many(3,(a,b,i)=>pattyTop(x,a,b,34,26,0,false,i+4));
  if(k==='bun')many(3,(a,b)=>{Ep(x,a,b+4,34,25,0,'rgba(0,0,0,.3)');Ep(x,a,b,34,25,0,'#b8661f');x.save();x.beginPath();x.ellipse(a,b,29,21,0,0,TAU);x.fillStyle=rg(x,a,b,2,30,[[0,'#fbe8c2'],[1,'#e9c58a']]);x.fill();x.clip();tex(x,'grain',[a-30,b-22,60,44],.22,'multiply');x.restore()});
  if(k==='top')many(3,(a,b)=>{Ep(x,a,b+5,34,26,0,'rgba(0,0,0,.35)');x.save();x.beginPath();x.ellipse(a,b,34,26,0,0,TAU);x.fillStyle=rg(x,a,b,3,34,[[0,'#f0b565'],[.7,'#c97a2a'],[1,'#8a4812']],-10,-9);x.fill();x.clip();tex(x,'soft',[a-34,b-26,68,52],.4,'overlay');
    const q=rng(a|0);for(let i=0;i<10;i++){const sx=a+(q()-.5)*44,sy=b+(q()-.5)*30;x.save();x.translate(sx,sy);x.rotate(q()*3);Ep(x,0,0,3.4,1.9,0,'#fff6dd');x.restore()}x.restore();Ep(x,a-10,b-10,12,5,-.4,'rgba(255,255,255,.3)')});
  if(k==='cheese')for(let i=0;i<4;i++){x.save();x.translate(cx-30+i*18,cy-4+i*3);x.rotate(-.25+i*.12);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=4;RRp(x,-34,-28,68,56,4,lg(x,-34,-28,34,28,[[0,'#ffd954'],[1,'#f0a018']]));x.restore()}
  if(k==='lettuce')for(let i=0;i<5;i++){const a=cx-50+i*25+(r()-.5)*8,b=cy+(r()-.5)*16;x.save();x.translate(a,b);x.rotate(r()*3);x.beginPath();for(let q=0;q<16;q++){const rr=(q%2?22:30)*(.85+r()*.3);x.lineTo(Math.cos(q/16*TAU)*rr,Math.sin(q/16*TAU)*rr*.8)}x.closePath();
    x.fillStyle=rg(x,0,0,2,30,[[0,'#e2fbbd'],[.6,'#86d455'],[1,'#3c9230']]);x.fill();x.strokeStyle='rgba(240,255,220,.7)';x.lineWidth=1.5;x.beginPath();x.moveTo(-20,0);x.lineTo(20,0);x.stroke();x.restore()}
  if(k==='tomato')many(3,(a,b)=>{Cp(x,a,b+3,28,'rgba(0,0,0,.3)');Cp(x,a,b,28,'#b8180c');Cp(x,a,b,24,'#f2432f');for(let s2=0;s2<4;s2++){const an=s2/4*TAU+.4;Ep(x,a+Math.cos(an)*12,b+Math.sin(an)*12,7,4.5,an,'#ff9d84');for(let d=0;d<3;d++)Ep(x,a+Math.cos(an)*(9+d*3),b+Math.sin(an)*(9+d*3),1.6,1,an,'#fff1b8')}Cp(x,a,b,5,'#ffb29e')});
  if(k==='onion')many(3,(a,b)=>{for(let q=0;q<4;q++){x.beginPath();x.arc(a,b,26-q*6,0,TAU);x.strokeStyle=q?'rgba(240,225,248,.95)':'#9b59b6';x.lineWidth=q?3.5:3;x.stroke()}});
  if(k==='pickle')for(let i=0;i<6;i++){const a=cx-60+(i%3)*58,b=cy-14+Math.floor(i/3)*26;Cp(x,a,b+2,18,'rgba(0,0,0,.3)');Cp(x,a,b,18,'#3e6b1d');Cp(x,a,b,14,'#a9cf6a');for(let s2=0;s2<5;s2++)Cp(x,a+Math.cos(s2*1.25)*6,b+Math.sin(s2*1.25)*6,1.8,'#f0f8d8')}
  if(k==='bacon')for(let i=0;i<3;i++){x.save();x.translate(cx,cy-18+i*18);x.beginPath();x.moveTo(-70,0);for(let q=0;q<=10;q++)x.lineTo(-70+q*14,Math.sin(q*1.4+i)*5-6);for(let q=10;q>=0;q--)x.lineTo(-70+q*14,Math.sin(q*1.4+i)*5+6);x.closePath();
    x.fillStyle=lg(x,0,-8,0,8,[[0,'#a8402a'],[.4,'#f2cdb0'],[.6,'#8a2a17'],[1,'#e2b18e']]);x.fill();x.restore()}
  if(k==='egg')many(2,(a,b)=>{x.save();x.beginPath();for(let q=0;q<14;q++){const rr=34*(.85+r()*.25);x.lineTo(a+Math.cos(q/14*TAU)*rr,b+Math.sin(q/14*TAU)*rr*.78)}x.closePath();x.fillStyle='#fbfaf6';x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=5;x.fill();x.restore();
    Cp(x,a+4,b-2,13,rg(x,a+4,b-2,1,13,[[0,'#ffe27a'],[.6,'#ffb300'],[1,'#e08600']],-4,-4));Cp(x,a,b-6,3.5,'rgba(255,255,255,.75)')});
  if(SAUCE[k]){const[c1,c2]=SAUCE[k];x.save();x.translate(cx,cy+6);x.rotate(-1.35);RRp(x,-22,-46,44,84,14,lg(x,-22,0,22,0,[[0,c2],[.4,c1],[.6,mixHex(c1,'#ffffff',.25)],[1,c2]]));
    x.beginPath();x.moveTo(-14,-46);x.lineTo(-6,-66);x.lineTo(6,-66);x.lineTo(14,-46);x.closePath();x.fillStyle=k==='mayo'?'#2e86de':'#f4f4f4';x.fill();x.fillStyle=k==='mayo'?'#1b4f72':'#ddd';x.fillRect(-3,-76,6,12);
    RRp(x,-16,-18,32,26,5,'rgba(255,255,255,.85)');x.restore()}
  if(k==='avocado')many(2,(a,b)=>{x.save();x.translate(a,b);x.beginPath();x.moveTo(0,-30);x.bezierCurveTo(26,-30,30,4,24,18);x.bezierCurveTo(16,34,-16,34,-24,18);x.bezierCurveTo(-30,4,-26,-30,0,-30);x.closePath();x.fillStyle='#2f4a14';x.fill();
    x.scale(.85,.85);x.fill();x.fillStyle=rg(x,0,6,2,30,[[0,'#f1f5a8'],[.7,'#b5d75c'],[1,'#6c9a2c']]);x.fill();Cp(x,0,8,11,rg(x,0,8,1,11,[[0,'#b07a46'],[1,'#6b3f1a']],-3,-3));x.restore()});
}
const DRINKS=[{k:'cola',n:'קולה',c:'#3b1a0e',c2:'#6b2e14'},{k:'orange',n:'מיץ תפוזים',c:'#ff9f1a',c2:'#ffc04d'},{k:'lemon',n:'לימונדה',c:'#f2e86d',c2:'#fbf6b8'}];
function friesDraw(x,cx,y,w,h,cook=1,seed=5){const r=rng(seed);const col=mixHex('#f3e6a4','#f0ac33',cook);for(let i=0;i<22;i++){const fx=cx-w/2+r()*w,fh=h*(.55+r()*.45),rot=(r()-.5)*.25;x.save();x.translate(fx,y);x.rotate(rot);
  x.fillStyle=lg(x,-5,0,5,0,[[0,mixHex(col,'#000000',.15)],[.5,col],[1,mixHex(col,'#ffffff',.25)]]);x.fillRect(-5,-fh,10,fh);x.fillStyle=mixHex(col,'#7a3a08',.3*cook);x.fillRect(-5,-fh,10,3);x.restore()}}
function cartonDraw(x,cx,y,s=1,full=true){x.save();x.translate(cx,y);x.scale(s,s);if(full)friesDraw(x,0,-60,74,74,1,9);x.beginPath();x.moveTo(-50,-82);x.quadraticCurveTo(0,-62,50,-82);x.lineTo(36,0);x.lineTo(-36,0);x.closePath();
  x.fillStyle=lg(x,-50,0,50,0,[[0,'#8e1515'],[.35,'#e53935'],[.55,'#ff6659'],[1,'#8e1515']]);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.fillRect(-30,-40,60,4);x.fillRect(-28,-30,56,2);x.restore()}
function cupDraw(x,cx,y,s,d,fill=1,lid=true){x.save();x.translate(cx,y);x.scale(s,s);const D=DRINKS[d];
  x.beginPath();x.moveTo(-40,-130);x.lineTo(40,-130);x.lineTo(30,0);x.lineTo(-30,0);x.closePath();x.save();x.clip();x.fillStyle='rgba(220,235,245,.35)';x.fillRect(-45,-135,90,140);
  const ly=-122*fill;if(fill>0){x.fillStyle=lg(x,0,ly,0,0,[[0,D.c2],[1,D.c]]);x.fillRect(-45,ly,90,-ly);for(let i=0;i<10;i++)Cp(x,-24+i*6,ly+12+(i%3)*18,1.8,'rgba(255,255,255,.45)');RRp(x,-28,ly+18,56,22,6,'rgba(230,245,255,.35)')}
  x.fillStyle='rgba(255,255,255,.4)';x.fillRect(-30,-126,6,122);x.restore();
  x.beginPath();x.moveTo(-40,-130);x.lineTo(40,-130);x.lineTo(30,0);x.lineTo(-30,0);x.closePath();x.strokeStyle='rgba(120,140,160,.8)';x.lineWidth=2.5;x.stroke();
  if(lid){x.beginPath();x.moveTo(14,-136);x.lineTo(30,-200);x.strokeStyle='#e53935';x.lineWidth=7;x.lineCap='round';x.stroke();RRp(x,-44,-142,88,14,6,lg(x,0,-142,0,-128,[[0,'#ffffff'],[1,'#b9c4ce']]))}
  x.restore()}
/* ---- layout ---- */
const BR={grill:[30,488,400,272],plate:[740,738],trash:[1050,500,90,112],bell:[1095,712],fry:[1160,488,200,272],drink:[1375,470,215,290],counterY:430};
const TRAY=['rawPatty','bun','top','cheese','lettuce','tomato','onion','pickle','bacon','egg','ketchup','mustard','mayo','avocado'];
function cellRect(i){const w=216,h=104,g=8,X=20+(i%7)*(w+g),Y=774+Math.floor(i/7)*(h+g);return[X,Y,w,h]}
const SPOTS=[[132,566],[328,566],[132,686],[328,686]];
const QPOS=[{x:1040,s:1},{x:850,s:.9},{x:680,s:.82},{x:530,s:.76}];
function streetView(x,X,Y,W,H){x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.fillStyle=lg(x,0,Y,0,Y+H,[[0,'#9fd0f5'],[.6,'#d9eefc'],[1,'#c8d6df']]);x.fillRect(X,Y,W,H);
  const r=rng(42);for(let i=0;i<9;i++){const bw=90+r()*80,bx=X-20+i*88,bh=140+r()*160,by=Y+H-80-bh;const c=['#c9a27a','#a3674a','#d8c3a5','#8b9bb0','#b5835a'][i%5];x.fillStyle=lg(x,bx,0,bx+bw,0,[[0,mixHex(c,'#ffffff',.1)],[1,mixHex(c,'#000000',.2)]]);x.fillRect(bx,by,bw,bh);
    for(let wy=by+14;wy<by+bh-20;wy+=34)for(let wx=bx+10;wx<bx+bw-20;wx+=26){x.fillStyle=r()<.3?'rgba(255,240,200,.85)':'rgba(70,95,120,.85)';x.fillRect(wx,wy,15,22)}}
  x.fillStyle='#8d9499';x.fillRect(X,Y+H-80,W,22);x.fillStyle='#555b60';x.fillRect(X,Y+H-58,W,58);
  x.save();x.translate(X+240,Y+H-14);x.scale(.17,.17);drawVehicle(x,'hatch',0,0,'#2e86de');x.restore();x.save();x.translate(X+560,Y+H-18);x.scale(-.2,.2);drawVehicle(x,'pickup',0,0,'#e9ecef');x.restore();
  x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X,Y,W,H);x.restore()}
function burgerStatic(x){const V=P?P.V:{x:-200,y:-100,w:2000,h:1200};
  x.fillStyle=lg(x,0,V.y,0,430,[[0,'#e8dcc8'],[1,'#cdbd9f']]);x.fillRect(V.x,V.y,V.w,430-V.y);x.save();x.beginPath();x.rect(V.x,V.y,V.w,430-V.y);x.clip();tex(x,'soft',[V.x,V.y,V.w,440-V.y],.18,'multiply');tex(x,'grain',[V.x,V.y,V.w,440-V.y],.06,'overlay');x.restore();
  wood(x,V.x,320,V.w,110,6,'#6e4426','#3d2412',140);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(V.x,318,V.w,4);
  // window to the street
  x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=20;RRp(x,520,40,720,300,6,'#2c3135');x.restore();streetView(x,532,52,696,276);
  x.fillStyle='#2c3135';x.fillRect(758,52,10,276);x.fillRect(992,52,10,276);
  x.save();x.globalAlpha=.25;x.fillStyle='#fff';[[560,52,60],[820,52,40],[1050,52,70]].forEach(([a,b,w])=>{x.beginPath();x.moveTo(a,b);x.lineTo(a+w,b);x.lineTo(a+w-120,b+276);x.lineTo(a-120,b+276);x.fill()});x.restore();
  // door
  x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;RRp(x,30,80,170,350,6,'#3b2716');x.restore();x.save();rrPath(x,44,94,142,240,4);x.clip();streetView(x,-200,60,400,300);x.restore();RRp(x,170,240,12,60,6,'#c9a24a');
  // menu board
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=16;x.shadowOffsetY=6;RRp(x,230,60,270,200,8,'#3e2615');x.restore();RRp(x,242,72,246,176,5,lg(x,0,72,0,248,[[0,'#2b302d'],[1,'#191c1a']]));
  x.save();x.font='700 26px Rubik,sans-serif';x.fillStyle='rgba(255,255,255,.92)';x.textAlign='center';x.fillText('תפריט',365,104);x.font='600 18px Rubik,sans-serif';x.fillStyle='#ffd77a';
  [['המבורגר','₪32',134],['צ׳יפס','₪12',164],['שתייה','₪9',194],['תוספת','₪4',224]].forEach(([a,b,y])=>{x.textAlign='right';x.fillText(a,470,y);x.textAlign='left';x.fillText(b,262,y)});x.restore();
  // lamps
  [380,760,1120].forEach(lx=>{x.fillStyle='#1c1c1c';x.fillRect(lx-1.5,V.y,3,30-V.y);x.beginPath();x.moveTo(lx-34,62);x.quadraticCurveTo(lx,18,lx+34,62);x.closePath();x.fillStyle=lg(x,lx-34,0,lx+34,0,[[0,'#121212'],[.5,'#3a3a3a'],[1,'#121212']]);x.fill();
    x.fillStyle=rg(x,lx,70,4,240,[[0,'rgba(255,225,160,.28)'],[1,'rgba(255,225,160,0)']]);x.beginPath();x.moveTo(lx-30,62);x.lineTo(lx-200,430);x.lineTo(lx+200,430);x.lineTo(lx+30,62);x.fill();Ep(x,lx,63,18,5,0,'#fff3c4')});
}
function burgerFront(x){const V=P?P.V:{x:-200,y:-100,w:2000,h:1200};
  // counter top + front
  x.fillStyle=lg(x,0,430,0,458,[[0,'#f2efe9'],[1,'#b5ada0']]);x.fillRect(V.x,430,V.w,28);x.save();x.beginPath();x.rect(V.x,430,V.w,28);x.clip();tex(x,'blotch',[V.x,430,V.w,28],.18,'multiply');x.restore();
  x.fillStyle='#2b211b';x.fillRect(V.x,458,V.w,16);
  // steel work surface
  x.fillStyle='#a9b1b9';x.fillRect(V.x,474,V.w,V.y+V.h-474);brushed(x,V.x-20,474,V.w+40,300,5,'#e2e6ea','#a3abb4');
  // griddle
  const[gX,gY,gW,gH]=BR.grill;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=22;x.shadowOffsetY=10;RRp(x,gX,gY,gW,gH,14,'#4b5158');x.restore();
  x.save();rrPath(x,gX+12,gY+12,gW-24,gH-24,8);x.fillStyle=rg(x,gX+gW/2,gY+gH/2,20,260,[[0,'#3a3e44'],[1,'#141619']],-70,-50);x.fill();x.clip();tex(x,'grain',[gX,gY,gW,gH],.18,'overlay');tex(x,'blotch',[gX,gY,gW,gH],.3,'multiply');
    x.fillStyle='rgba(255,255,255,.05)';x.beginPath();x.moveTo(gX+20,gY+12);x.lineTo(gX+150,gY+12);x.lineTo(gX+60,gY+gH);x.lineTo(gX+10,gY+gH);x.fill();x.restore();
  // plate
  const[px,py]=BR.plate;Ep(x,px,py+12,250,40,0,'rgba(0,0,0,.3)');Ep(x,px,py,240,38,0,lg(x,0,py-38,0,py+38,[[0,'#ffffff'],[1,'#c4ced8']]));Ep(x,px,py-3,176,24,0,lg(x,0,py-27,0,py+21,[[0,'#e4eaef'],[1,'#ffffff']]));
  // trash
  const[tX,tY,tW,tH]=BR.trash;x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;brushed(x,tX,tY+16,tW,tH-16,21,'#d4d9de','#8b949d');x.restore();RRp(x,tX-6,tY,tW+12,20,8,lg(x,0,tY,0,tY+20,[[0,'#eef1f4'],[1,'#7d868f']]));RRp(x,tX+tW/2-14,tY-8,28,10,5,'#5d656d');
  x.strokeStyle='rgba(60,60,60,.45)';x.lineWidth=2.5;for(let i=1;i<4;i++){x.beginPath();x.moveTo(tX+i*tW/4,tY+28);x.lineTo(tX+i*tW/4,tY+tH-10);x.stroke()}
  // service bell
  const[bx,by]=BR.bell;Ep(x,bx,by+6,58,12,0,'rgba(0,0,0,.35)');RRp(x,bx-56,by-8,112,16,8,lg(x,0,by-8,0,by+8,[[0,'#3a3a3a'],[1,'#111']]));x.beginPath();x.ellipse(bx,by-8,46,46,0,Math.PI,0);x.closePath();
  x.fillStyle=rg(x,bx-14,by-34,2,56,[[0,'#ffffff'],[.4,'#e6d79a'],[1,'#a3862e']]);x.fill();RRp(x,bx-5,by-62,10,12,3,'#8a7426');Ep(x,bx,by-63,10,4,0,'#e6d79a');
  // fryer
  const[fX,fY,fW,fH]=BR.fry;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=18;x.shadowOffsetY=8;brushed(x,fX,fY,fW,fH,11,'#e3e7eb','#9ba4ad');x.restore();
  RRp(x,fX+16,fY+16,fW-32,74,12,'#24201c');x.save();rrPath(x,fX+22,fY+22,fW-44,62,9);x.fillStyle=lg(x,0,fY+22,0,fY+84,[[0,'#e2ad48'],[1,'#8a5a14']]);x.fill();x.clip();tex(x,'soft',[fX,fY,fW,90],.3,'overlay');x.restore();
  RRp(x,fX+26,fY+120,fW-52,54,8,'#2a2e33');x.save();x.font='700 26px Rubik,sans-serif';x.fillStyle='#ff9f43';x.textAlign='center';x.fillText('180°',fX+fW/2,fY+156);x.restore();
  [fX+60,fX+fW-60].forEach(kx=>Cp(x,kx,fY+222,16,rg(x,kx,fY+222,1,16,[[0,'#ffffff'],[1,'#30363b']],-4,-4)));
  // drink machine
  const[dX,dY,dW,dH]=BR.drink;x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=20;x.shadowOffsetY=10;brushed(x,dX,dY,dW,dH,12,'#f2f4f6','#a7b0b9');x.restore();
  DRINKS.forEach((D,i)=>{const cx=dX+38+i*70;x.save();rrPath(x,cx-29,dY+18,58,104,10);x.fillStyle=lg(x,0,dY+18,0,dY+122,[[0,D.c2],[1,D.c]]);x.fill();x.clip();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(cx-23,dY+22,7,100);x.restore();
    RRp(x,cx-14,dY+150,28,24,5,'#4a5058');RRp(x,cx-7,dY+172,14,12,3,'#24282c')});
  RRp(x,dX+10,dY+dH-34,dW-20,20,6,'#33383d');for(let i=0;i<10;i++){x.fillStyle='#1d2124';x.fillRect(dX+20+i*19,dY+dH-30,10,12)}
  // ingredient tray
  x.fillStyle=lg(x,0,762,0,V.y+V.h,[[0,'#6c747c'],[1,'#3f454b']]);x.fillRect(V.x,762,V.w,V.y+V.h-762);
  TRAY.forEach((k,i)=>{const[X,Y,w,h]=cellRect(i);x.save();rrPath(x,X,Y,w,h,10);x.fillStyle=lg(x,0,Y,0,Y+h,[[0,'#2a2f34'],[1,'#4a5157']]);x.fill();x.clip();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,Y,w,10);
    const spr=sprite('tray-'+k,w,h,xx=>trayArt(xx,k,w,h));x.drawImage(spr,X,Y,w,h);x.restore();rrPath(x,X,Y,w,h,10);x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=2;x.stroke()});
}
/* ---- game ---- */
const BLV=[{n:3,pool:['cheese'],tops:[0,1],hint:'always',fries:0,drink:0,dbl:0},{n:4,pool:['cheese','lettuce','tomato'],tops:[1,2],hint:'always',fries:0,drink:0,dbl:0},
  {n:4,pool:['cheese','lettuce','tomato','onion','pickle','ketchup','mustard'],tops:[2,3],hint:'idle',fries:.6,drink:0,dbl:0},
  {n:5,pool:['cheese','lettuce','tomato','onion','pickle','ketchup','mustard','bacon','egg','mayo'],tops:[3,4],hint:'idle',fries:.6,drink:.7,dbl:.3},
  {n:6,pool:['cheese','lettuce','tomato','onion','pickle','ketchup','mustard','bacon','egg','mayo','avocado'],tops:[4,6],hint:'idle',fries:.7,drink:.8,dbl:.4}];
function burgerOrder(lv,seed){const L=BLV[lv],r=rng(seed);const nt=L.tops[0]+Math.floor(r()*(L.tops[1]-L.tops[0]+1));const pool=L.pool.slice();const tops=[];
  for(let i=0;i<nt&&pool.length;i++)tops.push(pool.splice(Math.floor(r()*pool.length),1)[0]);
  let mid=['patty'],rest=tops;if(r()<L.dbl){if(tops.includes('cheese')){mid=['patty','cheese','patty'];rest=tops.filter(t=>t!=='cheese')}else mid=['patty','patty']}const all=shuffle(rest.slice());
  const b=['bun',...mid,...all,'top'];return{burger:b,fries:r()<L.fries,drink:r()<L.drink?Math.floor(r()*3):-1}}
GAMES.burger={name:'מסעדת ההמבורגרים',sub:'מכינים לכל לקוח בדיוק את מה שכתוב בהזמנה',edge:'#e67e22',W:1600,H:1000,
  levels:['המבורגר ראשון','תוספות','רטבים וצ׳יפס','כפול עם שתייה','שעת עומס'],
  cover(x,lv){x.save();x.translate(-130,-150);x.scale(.62,.62);burgerStatic(x);const p=makePerson(lv<0?7:lv*11+3);x.save();x.translate(1040,470);drawPersonAny(x,p,1);x.restore();burgerFront(x);
    drawStack(x,lv<0?['bun','patty','cheese','bacon','lettuce','tomato','top']:burgerOrder(Math.max(0,lv),lv*5+1).burger,740,738,380);x.restore()},
  start(S,lv){Object.assign(S,{lv,L:BLV[lv],served:0,N:BLV[lv].n,spawned:0,cust:[],stack:[],dys:[],grill:SPOTS.map(()=>null),fry:{st:'idle',t:0},cup:null,fly:[],coins:store.get('hero-coins',0),msg:null,shake:{},smoke:[],seed:Math.floor(Math.random()*1e6),endT:0,idle:0,wrong:0});
    for(let i=0;i<Math.min(3,S.N);i++)this.spawn(S,i*1.2);this.prog(S)},
  prog(S){$('#playProg').textContent=`· לקוח ${Math.min(S.served+1,S.N)} מתוך ${S.N}`},
  spawn(S,delay=0){const id=S.spawned++;S.cust.push({id,p:makePerson(S.seed+id*97),order:burgerOrder(S.lv,S.seed+id*31),got:{burger:false,fries:false,drink:false},x:-150-delay*260,st:'walk',mood:0,t:0,wait:0,blinkT:2+Math.random()*3})},
  active(S){const c=S.cust[0];return c&&c.st==='wait'?c:null},
  say(S,t,speak=true){S.msg={t,life:2.4};if(speak)say(t)},
  bump(S,k){S.shake[k]=.45;sfx.miss()},
  down(S,px,py){if(S.endT)return;S.idle=0;const c=this.active(S);const o=c&&c.order;
    for(let i=0;i<TRAY.length;i++){if(!hit(px,py,cellRect(i)))continue;const k=TRAY[i];
      if(k==='rawPatty'){const gi=S.grill.findIndex(g=>!g);if(gi<0){this.bump(S,'c'+i);this.say(S,'הגריל מלא');return}S.grill[gi]={cook:0,seed:Math.random()*1e4};sfx.pick();sizzle(1.4);return}
      if(S.stack.length>=14){this.bump(S,'c'+i);return}const[X,Y,w,h]=cellRect(i);sfx.pick();
      const tgt=BR.plate[1]-stackH(S.stack,380);this.flyTo(S,xx=>drawLayer(xx,k,0,0,200),X+w/2,Y+h/2,BR.plate[0],tgt,.8,1.9,()=>{S.stack.push(k);S.dys.push(0);tone(500,0,.06,'sine',.08,380)},.32);return}
    for(let i=0;i<SPOTS.length;i++){const[sx,sy]=SPOTS[i];const g=S.grill[i];if(g&&Math.hypot((px-sx)/1.25,py-sy)<58){
      if(g.cook>=1.7){S.grill[i]=null;this.say(S,'הקציצה נשרפה! הולכת לפח');this.flyTo(S,xx=>pattyTop(xx,0,0,70,48,2,true,g.seed),sx,sy,BR.trash[0]+45,BR.trash[1],1,.4,()=>tone(160,0,.2,'square',.05),.45);return}
      if(g.cook<1){this.bump(S,'g'+i);this.say(S,'עוד לא מוכנה, מחכים שתשחים');return}
      S.grill[i]=null;sfx.pick();const tgt=BR.plate[1]-stackH(S.stack,380);this.flyTo(S,xx=>drawLayer(xx,'patty',0,0,200),sx,sy,BR.plate[0],tgt,.8,1.9,()=>{S.stack.push('patty');S.dys.push(0);tone(420,0,.08,'sine',.1,300)},.4);return}}
    if(hit(px,py,[BR.trash[0]-10,BR.trash[1]-10,BR.trash[2]+20,BR.trash[3]+20])){if(!S.stack.length)return;const list=S.stack.slice();S.stack=[];S.dys=[];
      this.flyTo(S,xx=>drawStack(xx,list,0,0,380),BR.plate[0],BR.plate[1],BR.trash[0]+45,BR.trash[1]+10,1,.25,()=>tone(140,0,.25,'square',.05),.45);return}
    if(Math.hypot(px-BR.bell[0],py-BR.bell[1]+20)<64){tone(2093,0,.9,'sine',.18);tone(3136,0,.6,'sine',.06);S.bellT=.25;this.serve(S);return}
    const F=S.fry;if(hit(px,py,BR.fry)){if(F.st==='idle'){F.st='down';F.t=0;sizzle(1.6);sfx.pick();return}
      if(F.st==='ready'){if(!o||!o.fries||c.got.fries){this.bump(S,'fry');this.say(S,'הלקוח לא הזמין צ׳יפס');return}F.st='idle';c.got.fries='fly';
        this.flyTo(S,xx=>cartonDraw(xx,0,0,1),BR.fry[0]+100,BR.fry[1]+60,c.x+70,BR.counterY+10,.8,.75,()=>{c.got.fries=true;sfx.snap();this.checkDone(S,c)});return}return}
    const[dX,dY,dW,dH]=BR.drink;for(let i=0;i<3;i++){if(hit(px,py,[dX+8+i*70,dY,66,dH])){if(S.cup)return;
      if(!o||o.drink<0||c.got.drink){this.bump(S,'d'+i);this.say(S,'הלקוח לא הזמין שתייה');return}
      if(o.drink!==i){this.bump(S,'d'+i);this.say(S,`הוא ביקש ${DRINKS[o.drink].n}`);return}S.cup={d:i,t:0,c};tone(240,0,1.6,'sine',.03,300);return}}},
  serve(S){const c=this.active(S);if(!S.stack.length){this.say(S,'קודם בונים המבורגר');return}if(!c){this.say(S,'מחכים ללקוח');return}if(c.got.burger){this.say(S,'הלקוח כבר קיבל המבורגר');return}
    const want=c.order.burger,have=S.stack;const ok=want.length===have.length&&want.every((k,i)=>k===have[i]);
    if(!ok){let bad=0;while(bad<Math.min(want.length,have.length)&&want[bad]===have[bad])bad++;S.badAt={i:bad,t:2.5};c.mood=-1;c.moodT=2;S.wrong++;
      const tip=bad<want.length?(bad<have.length?`בשכבה ${bad+1} צריך ${BNAME[want[bad]]}`:`חסר ${BNAME[want[bad]]}`):'יש יותר מדי שכבות';this.say(S,'זה לא מה שהזמנתי! '+tip);
      const list=have.slice();S.stack=[];S.dys=[];this.flyTo(S,xx=>drawStack(xx,list,0,0,380),BR.plate[0],BR.plate[1],BR.trash[0]+45,BR.trash[1]+10,1,.25,null,.5);sfx.miss();return}
    const list=have.slice();S.stack=[];S.dys=[];c.got.burger='fly';this.flyTo(S,xx=>drawStack(xx,list,0,0,380),BR.plate[0],BR.plate[1],c.x-120,BR.counterY+12,1,.42,()=>{c.got.burger=list;sfx.snap();this.checkDone(S,c)},.55)},
  flyTo(S,draw,x0,y0,x1,y1,s0,s1,cb,dur=.5){S.fly.push({draw,x0,y0,x1,y1,s0,s1,t:0,dur,cb})},
  checkDone(S,c){const o=c.order;if(Array.isArray(c.got.burger)&&(!o.fries||c.got.fries===true)&&(o.drink<0||c.got.drink===true)){
    c.st='served';c.t=0;c.mood=1;const base=32+(o.fries?12:0)+(o.drink>=0?9:0);const tip=Math.max(0,Math.round(10-c.wait/6));S.coins+=base+tip;store.set('hero-coins',S.coins);
    for(let i=0;i<6;i++)setTimeout(coinSfx,i*90);S.coinPop={x:c.x,y:150,t:0,v:base+tip,tip};const t=praise('small');if(S.served+1<S.N)say(t);S.msg={t:tip>=5?'תודה! מהיר מאוד, הנה טיפ!':'תודה רבה!',life:1.8}}},
  frame(x,S,dt,t){S.idle+=dt;
    S.cust.forEach((c,i)=>{c.blinkT-=dt;if(c.blinkT<-.12)c.blinkT=2+Math.random()*3;if(c.moodT>0){c.moodT-=dt;if(c.moodT<=0&&c.mood<0)c.mood=0}
      if(c.st==='leave'){c.x+=380*dt;return}const tx=QPOS[Math.min(i,3)].x;
      if(Math.abs(c.x-tx)>2){c.x+=Math.sign(tx-c.x)*Math.min(Math.abs(tx-c.x),330*dt);c.walking=true}else{c.x=tx;c.walking=false;if(i===0&&c.st==='walk'){c.st='wait';c.t=0;this.prog(S);if(!S.greeted||Math.random()<.4){S.greeted=true;say(pick(['שלום, אפשר להזמין?','ערב טוב! הנה ההזמנה שלי','היי, אני ממש רעב']))}}}
      c.t+=dt;if(c.st==='wait')c.wait+=dt;if(c.st==='served'&&c.t>1.6){c.st='leave';S.served++;this.prog(S);if(S.spawned<S.N)this.spawn(S,.2)}});
    S.cust=S.cust.filter(c=>c.x<1800);if(!S.endT&&S.served>=S.N&&!S.cust.length){S.endT=t;finishLevel()}
    S.grill.forEach(g=>{if(g)g.cook=Math.min(2.2,g.cook+dt/5)});
    const F=S.fry;F.t+=dt;if(F.st==='down'&&F.t>.4){F.st='frying';F.t=0}if(F.st==='frying'&&F.t>3.6){F.st='up';F.t=0;tone(1320,0,.4,'sine',.15)}if(F.st==='up'&&F.t>.4){F.st='ready';F.t=0}
    if(S.cup){S.cup.t+=dt;if(S.cup.t>1.8&&!S.cup.flying){S.cup.flying=true;const cu=S.cup,c=cu.c;c.got.drink='fly';const cx=BR.drink[0]+38+cu.d*70;
      this.flyTo(S,xx=>cupDraw(xx,0,0,1,cu.d,1,true),cx,BR.drink[1]+BR.drink[3]-40,c.x+150,BR.counterY+12,.75,.62,()=>{c.got.drink=true;sfx.snap();this.checkDone(S,c)});S.cup=null}}
    Object.keys(S.shake).forEach(k=>{S.shake[k]-=dt;if(S.shake[k]<=0)delete S.shake[k]});
    // ----- draw -----
    layerDraw(x,'bg',burgerStatic);
    for(let i=S.cust.length-1;i>=0;i--){const c=S.cust[i];const s=c.st==='leave'?QPOS[0].s:QPOS[Math.min(i,3)].s;const bob=c.walking||c.st==='leave'?Math.abs(Math.sin(t*9+c.id))*-8:Math.sin(t*1.6+c.id)*2;
      const md=c.mood<0?0:c.mood;const spr=(typeof B3D!=='undefined'&&B3D&&!B3D.fail()&&B3D.personImg(c.p,md,c.blinkT<0,280*P.sc))||sprite(`p${c.id}-${md}-${c.blinkT<0?1:0}`,280,420,px=>{px.translate(140,410);drawPerson(px,c.p,md,c.blinkT<0)});
      const waist=470-(1-s)*90;x.save();x.translate(c.x,waist+bob);x.scale(s,s);if(c.mood<0){x.rotate(Math.sin(t*20)*.02)}x.drawImage(spr,-140,-410,280,420);x.restore();
      if(c.mood<0){textOut(x,'?!',c.x+70,waist-380*s,46,'#e74c3c','#fff')}}
    layerDraw(x,'front',burgerFront);
    S.cust.forEach(c=>{if(c.st==='leave'||c.st==='walk')return;const y=BR.counterY+12;if(Array.isArray(c.got.burger)){Ep(x,c.x-120,y,78,11,0,'rgba(0,0,0,.25)');drawStack(x,c.got.burger,c.x-120,y,150)}if(c.got.fries===true)cartonDraw(x,c.x+70,y,.8);if(c.got.drink===true)cupDraw(x,c.x+150,y,.62,c.order.drink)});
    // grill
    S.grill.forEach((g,i)=>{if(!g)return;const[sx,sy]=SPOTS[i];let sy2=1,hop=0;if(g.cook>.5&&g.cook<.62){const f=(g.cook-.5)/.12;sy2=Math.abs(Math.cos(f*Math.PI))||.05;hop=-Math.sin(f*Math.PI)*46}
      if(!grill3D(x,sx,sy+hop,sy2,g.cook,g.seed))pattyTop(x,sx,sy+hop,72,48*sy2,g.cook,g.cook>.56,g.seed);if(g.cook>=1&&g.cook<1.7){glowCircle(x,sx,sy,80,56,t)}
      if(g.cook>=1.35){const a=.5+.5*Math.sin(t*10);x.save();x.beginPath();x.ellipse(sx,sy,82,58,0,0,TAU);x.strokeStyle=`rgba(231,76,60,${a})`;x.lineWidth=5;x.stroke();x.restore()}
      if(Math.random()<dt*(g.cook>1.4?22:9))S.smoke.push({x:sx+(Math.random()-.5)*70,y:sy-10,vx:(Math.random()-.5)*14,vy:-50-Math.random()*30,life:1.8,r:12,dark:g.cook>1.4})});
    S.smoke.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*20});S.smoke=S.smoke.filter(p=>p.life>0);S.smoke.forEach(p=>Cp(x,p.x,p.y,p.r,p.dark?`rgba(50,45,45,${.3*p.life/1.8})`:`rgba(245,245,245,${.2*p.life/1.8})`));
    // burger on the plate
    if(S.stack.length)drawStack(x,S.stack,BR.plate[0],BR.plate[1],380);
    // fryer basket
    {const[fX,fY,fW]=BR.fry;const F=S.fry;const lift=F.st==='idle'||F.st==='ready'?1:F.st==='down'?1-ease(Math.min(1,F.t/.4)):F.st==='up'?ease(Math.min(1,F.t/.4)):0;const by=fY+52-lift*70;
      x.save();x.beginPath();x.rect(fX,fY-200,fW,222+30);x.clip();if(F.st!=='idle'){const cook=F.st==='ready'||F.st==='up'?1:F.st==='frying'?F.t/3.6:0;friesDraw(x,fX+fW/2,by+30,110,60,cook,3)}
      x.strokeStyle='#8a939c';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.moveTo(fX+44+i*16,by-8);x.lineTo(fX+44+i*16,by+40);x.stroke()}RRp(x,fX+38,by+36,124,8,3,'#8a939c');x.restore();
      x.fillStyle='#222';x.fillRect(fX+fW/2-5,by-56,10,56);RRp(x,fX+fW/2-26,by-74,52,22,8,'#1b1b1b');
      if(F.st==='frying'||F.st==='down'){for(let i=0;i<8;i++){const bx2=fX+30+((i*47+t*60)%(fW-60)),r2=2+((t*7+i)%1)*5;Cp(x,bx2,fY+50+Math.sin(t*9+i)*14,r2,'rgba(255,240,180,.6)')}}
      if(F.st==='ready')glowRect(x,fX+6,fY-40,fW-12,140,t)}
    if(S.cup){const cu=S.cup;const cx=BR.drink[0]+38+cu.d*70,base=BR.drink[1]+BR.drink[3]-40;x.fillStyle=DRINKS[cu.d].c2;x.fillRect(cx-4,BR.drink[1]+184,8,Math.max(0,base-122*.6-(BR.drink[1]+184)));cupDraw(x,cx,base,.6,cu.d,Math.min(1,cu.t/1.6),cu.t>1.6)}
    if(S.bellT>0){S.bellT-=dt;x.save();x.globalAlpha=S.bellT*3;x.beginPath();x.arc(BR.bell[0],BR.bell[1]-40,60+(1-S.bellT*4)*40,0,TAU);x.strokeStyle='#fff';x.lineWidth=3;x.stroke();x.restore()}
    // order ticket
    const A=this.active(S);this.ticket(x,S,A,t);
    // hints
    const showHint=S.L.hint==='always'||S.idle>8;if(A&&showHint&&!S.fly.length){const o=A.order;
      if(!A.got.burger){const n=S.stack.length,okSoFar=S.stack.every((k,i)=>k===o.burger[i]);
        if(!okSoFar)glowRect(x,BR.trash[0]-8,BR.trash[1]-14,BR.trash[2]+16,BR.trash[3]+20,t);
        else if(n===o.burger.length)glowCircle(x,BR.bell[0],BR.bell[1]-24,70,50,t);
        else{const nd=o.burger[n];if(nd==='patty'){const gi=S.grill.findIndex(g=>g&&g.cook>=1&&g.cook<1.7);if(gi>=0)glowCircle(x,...SPOTS[gi],80,56,t);else if(!S.grill.some(g=>g&&g.cook<1.7))glowRect(x,...cellRect(0),t)}else glowRect(x,...cellRect(TRAY.indexOf(nd)),t)}}
      else if(o.fries&&!A.got.fries&&(S.fry.st==='idle'||S.fry.st==='ready'))glowRect(x,BR.fry[0]+6,BR.fry[1]+6,BR.fry[2]-12,BR.fry[3]-12,t);
      else if(o.drink>=0&&!A.got.drink&&!S.cup)glowRect(x,BR.drink[0]+8+o.drink*70,BR.drink[1]+8,62,190,t)}
    Object.keys(S.shake).forEach(k=>{let r=null;if(k==='fry')r=BR.fry;else if(k[0]==='c')r=cellRect(+k.slice(1));else if(k[0]==='d')r=[BR.drink[0]+8+(+k.slice(1))*70,BR.drink[1],66,BR.drink[3]];else if(k[0]==='g'){const[sx,sy]=SPOTS[+k.slice(1)];r=[sx-80,sy-56,160,112]}
      if(r){x.save();rrPath(x,...r,14);x.strokeStyle=`rgba(255,60,60,${S.shake[k]*2})`;x.lineWidth=6;x.stroke();x.restore()}});
    S.fly.forEach(f=>{f.t+=dt;const p=Math.min(1,f.t/f.dur),e=ease(p);const fx=lerp(f.x0,f.x1,e),fy=lerp(f.y0,f.y1,e)-Math.sin(p*Math.PI)*120,s=lerp(f.s0,f.s1,e);x.save();x.translate(fx,fy);x.scale(s,s);f.draw(x);x.restore();if(p>=1&&!f.doneF){f.doneF=true;f.cb&&f.cb()}});S.fly=S.fly.filter(f=>!f.doneF);
    // coins
    {const hx=110,hy=46;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=10;RRp(x,hx,hy-26,180,52,26,'rgba(20,12,6,.75)');x.restore();Cp(x,hx+28,hy,18,rg(x,hx+28,hy,2,18,[[0,'#fff3a0'],[1,'#d99a00']],-5,-5));textOut(x,String(S.coins),hx+108,hy+2,30,'#ffe08a','rgba(0,0,0,.4)')}
    if(S.coinPop){const cp=S.coinPop;cp.t+=dt;if(cp.t<1.6){const a=1-Math.max(0,cp.t-1.2)/.4;x.save();x.globalAlpha=a;textOut(x,`+${cp.v}`,cp.x,cp.y-cp.t*50,48,'#ffe08a','#5a3a00');if(cp.tip>=5)textOut(x,'טיפ!',cp.x,cp.y+40-cp.t*50,30,'#7CFC9A','#0a3a1a');x.restore()}}
    if(S.msg){S.msg.life-=dt;if(S.msg.life>0){x.save();x.globalAlpha=Math.min(1,S.msg.life*2);x.font='700 30px Rubik,sans-serif';const w=x.measureText(S.msg.t).width+60;RRp(x,740-w/2,360,w,58,29,'rgba(20,12,6,.85)');textOut(x,S.msg.t,740,390,30,'#fff','rgba(0,0,0,0)');x.restore()}else S.msg=null}
  },
  ticket(x,S,A,t){const X=1262,Y=96,W=320;x.fillStyle=lg(x,0,84,0,98,[[0,'#d5dade'],[1,'#7d868f']]);x.fillRect(X-12,84,W+24,12);if(!A)return;const o=A.order;
    const pop=Math.min(1,A.t*3);const H=330;x.save();x.translate(X+W/2,Y);x.scale(pop,pop);x.rotate(Math.sin(t*1.3)*.012);x.translate(-X-W/2,-Y);
    x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=14;x.shadowOffsetY=6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+W,Y);x.lineTo(X+W,Y+H);for(let i=0;i<=16;i++)x.lineTo(X+W-i*W/16,Y+H+(i%2?8:0));x.closePath();x.fillStyle='#fffdf5';x.fill();x.restore();
    x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();tex(x,'soft',[X,Y,W,H+10],.08,'multiply');x.restore();RRp(x,X+W/2-24,Y-14,48,22,5,'#c9a24a');
    x.save();x.font='700 22px Rubik,sans-serif';x.fillStyle='#333';x.textAlign='center';x.fillText(`הזמנה #${100+S.spawned*7+S.served}`,X+W/2,Y+30);x.restore();
    const sw=o.fries||o.drink>=0?190:230,bcx=o.fries||o.drink>=0?X+W-112:X+W/2;const h=stackH(o.burger,sw);const base=Y+H-60;drawStack(x,o.burger,bcx,base,sw);
    if(S.badAt&&S.badAt.t>0){S.badAt.t-=1/60;let yy=base;for(let i=0;i<S.badAt.i&&i<o.burger.length;i++)yy-=BH[o.burger[i]]*sw/280*VY;const hh=(BH[o.burger[Math.min(S.badAt.i,o.burger.length-1)]]||10)*sw/280*VY;
      x.save();x.strokeStyle='#e74c3c';x.lineWidth=4;x.strokeRect(bcx-sw/2-8,yy-hh-6,sw+16,hh+10);x.restore()}
    let iy=Y+130;if(o.fries){cartonDraw(x,X+58,iy+40,.72);if(A.got.fries===true)this.tick(x,X+86,iy-30);iy+=120}if(o.drink>=0){cupDraw(x,X+58,iy+40,.55,o.drink);if(A.got.drink===true)this.tick(x,X+86,iy-40)}
    if(Array.isArray(A.got.burger))this.tick(x,bcx+sw/2-10,base-h-10);
    const pat=Math.max(0,1-A.wait/60);RRp(x,X+20,Y+H-26,W-40,12,6,'#e6e1d6');RRp(x,X+20,Y+H-26,Math.max(12,(W-40)*pat),12,6,pat>.5?'#2ecc71':pat>.25?'#f39c12':'#e74c3c');
    x.restore()},
  tick(x,cx,cy){Cp(x,cx,cy,18,'#27ae60');x.beginPath();x.moveTo(cx-8,cy);x.lineTo(cx-2,cy+6);x.lineTo(cx+9,cy-6);x.strokeStyle='#fff';x.lineWidth=4.5;x.lineCap='round';x.lineJoin='round';x.stroke()},
  stop(S){}
};

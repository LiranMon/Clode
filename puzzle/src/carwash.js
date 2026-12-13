/* ================= car wash ================= */
let noiseNode=null;
function noiseStart(freq=1400,q=.8,vol=.06,type='bandpass'){if(!ac||muted||noiseNode)return;try{const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const src=ac.createBufferSource();src.buffer=b;src.loop=true;const f=ac.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=ac.createGain();g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(vol,ac.currentTime+.08);
  src.connect(f);f.connect(g);g.connect(ac.destination);src.start();noiseNode={src,g}}catch(e){}}
function noiseStop(){if(!noiseNode)return;const{src,g}=noiseNode;noiseNode=null;try{g.gain.setTargetAtTime(.0001,ac.currentTime,.05);src.stop(ac.currentTime+.3)}catch(e){}}
/* --- vehicles, side view, ground at y=0, facing right --- */
function wheel(x,cx,r,rot,rim='#c9d1d9'){const cy=-r;Cp(x,cx,cy,r,rg(x,cx,cy,r*.5,r,[[0,'#2b2b2b'],[.85,'#1a1a1a'],[1,'#0d0d0d']]));
  x.beginPath();x.arc(cx,cy,r*.96,0,TAU);x.strokeStyle='rgba(255,255,255,.07)';x.lineWidth=r*.08;x.stroke();
  Cp(x,cx,cy,r*.62,rg(x,cx,cy,r*.1,r*.62,[[0,'#f4f6f8'],[.7,rim],[1,mixHex(rim,'#000000',.35)]],-r*.15,-r*.2));
  x.save();x.translate(cx,cy);x.rotate(rot);for(let i=0;i<5;i++){x.rotate(TAU/5);x.beginPath();x.moveTo(-r*.09,-r*.14);x.lineTo(-r*.14,-r*.55);x.lineTo(r*.14,-r*.55);x.lineTo(r*.09,-r*.14);x.closePath();x.fillStyle='rgba(40,45,50,.55)';x.fill()}x.restore();
  Cp(x,cx,cy,r*.15,rg(x,cx,cy,1,r*.15,[[0,'#ffffff'],[1,'#7d868f']],-3,-3))}
function glass(x,path){x.save();path();x.fillStyle=lg(x,0,-420,0,-180,[[0,'#3c4f60'],[1,'#141c24']]);x.fill();x.clip();x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.moveTo(-800,-200);x.lineTo(-500,-500);x.lineTo(-380,-500);x.lineTo(-680,-200);x.fill();
  x.beginPath();x.moveTo(100,-200);x.lineTo(400,-500);x.lineTo(460,-500);x.lineTo(160,-200);x.fill();x.restore()}
function paintFill(x,c,top,bot){return lg(x,0,top,0,bot,[[0,mixHex(c,'#ffffff',.35)],[.18,mixHex(c,'#ffffff',.1)],[.32,c],[.36,mixHex(c,'#ffffff',.3)],[.4,c],[1,mixHex(c,'#000000',.38)]])}
function archCut(x,cx,r){x.save();x.globalCompositeOperation='destination-out';Cp(x,cx,-r*.92,r*1.16,'#000');x.restore();Cp(x,cx,-r*.92,r*1.16,'rgba(0,0,0,0)')}
const VEH={
  hatch:{n:'מכונית קטנה',paint:'#d6312b',w:[[-330,80],[330,80]],box:[-560,-360,1120,360],
    body(x,c){x.beginPath();x.moveTo(505,-50);x.lineTo(518,-125);x.quadraticCurveTo(515,-170,470,-180);x.lineTo(255,-200);x.quadraticCurveTo(160,-300,80,-322);x.lineTo(-290,-326);x.quadraticCurveTo(-380,-320,-470,-235);x.quadraticCurveTo(-505,-200,-512,-140);x.lineTo(-520,-50);x.closePath();x.fillStyle=paintFill(x,c,-326,-50);x.fill()},
    win(x){glass(x,()=>{x.beginPath();x.moveTo(228,-205);x.quadraticCurveTo(150,-285,88,-305);x.lineTo(-280,-308);x.quadraticCurveTo(-360,-300,-440,-218);x.closePath()});x.fillStyle='#1a1a1a';x.fillRect(-90,-312,16,110)},
    det(x,c){x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=3;x.beginPath();x.moveTo(-82,-200);x.lineTo(-86,-60);x.moveTo(230,-200);x.lineTo(232,-70);x.stroke();
      [[150,-172],[-170,-172]].forEach(([a,b])=>RRp(x,a,b,50,12,6,lg(x,0,b,0,b+12,[[0,'#f2f2f2'],[1,'#8a8a8a']])));Ep(x,490,-150,26,18,-.2,rg(x,490,-150,2,26,[[0,'#ffffff'],[1,'#d9e3ea']]));RRp(x,-518,-200,24,50,8,'#b3161b');
      x.beginPath();x.moveTo(245,-205);x.lineTo(275,-235);x.lineTo(300,-230);x.lineTo(285,-200);x.closePath();x.fillStyle=c;x.fill();RRp(x,-530,-80,90,30,10,'#2a2a2a');RRp(x,450,-80,80,30,10,'#2a2a2a')}},
  jeep:{n:'ג׳יפ',paint:'#2c5d3f',w:[[-350,90],[350,90]],box:[-620,-420,1180,420],
    body(x,c){x.beginPath();x.moveTo(535,-60);x.lineTo(540,-205);x.lineTo(520,-225);x.lineTo(310,-240);x.lineTo(215,-385);x.lineTo(-470,-392);x.quadraticCurveTo(-520,-390,-526,-340);x.lineTo(-530,-60);x.closePath();x.fillStyle=paintFill(x,c,-392,-60);x.fill()},
    win(x){glass(x,()=>{x.beginPath();x.moveTo(290,-245);x.lineTo(205,-370);x.lineTo(-20,-372);x.lineTo(-20,-245);x.closePath();x.moveTo(-40,-245);x.lineTo(-40,-372);x.lineTo(-300,-374);x.lineTo(-300,-245);x.closePath();x.moveTo(-320,-245);x.lineTo(-320,-374);x.lineTo(-490,-372);x.lineTo(-498,-250);x.closePath()})},
    det(x,c){Cp(x,-560,-250,80,'#1b1b1b');Cp(x,-560,-250,48,mixHex(c,'#000000',.2));RRp(x,-460,-410,700,14,6,'#2b2b2b');x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=3;x.beginPath();x.moveTo(-30,-240);x.lineTo(-30,-70);x.moveTo(300,-240);x.lineTo(300,-80);x.stroke();
      [[180,-215],[-170,-215]].forEach(([a,b])=>RRp(x,a,b,56,13,6,'#c9c9c9'));RRp(x,500,-195,40,40,8,rg(x,520,-175,2,26,[[0,'#ffffff'],[1,'#d0d8de']]));RRp(x,-545,-60,120,34,8,'#222');RRp(x,430,-66,120,36,8,'#222')}},
  pickup:{n:'טנדר',paint:'#e9ecef',w:[[-370,88],[360,88]],box:[-620,-400,1180,400],
    body(x,c){x.beginPath();x.moveTo(540,-60);x.lineTo(548,-180);x.quadraticCurveTo(545,-215,505,-222);x.lineTo(320,-236);x.lineTo(230,-372);x.lineTo(-20,-376);x.quadraticCurveTo(-40,-372,-42,-350);x.lineTo(-44,-246);x.lineTo(-570,-246);x.lineTo(-575,-60);x.closePath();x.fillStyle=paintFill(x,c,-376,-60);x.fill()},
    win(x){glass(x,()=>{x.beginPath();x.moveTo(300,-242);x.lineTo(222,-358);x.lineTo(-22,-360);x.lineTo(-24,-242);x.closePath()})},
    det(x,c){x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-568,-252,526,10);x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;x.beginPath();x.moveTo(120,-240);x.lineTo(118,-70);x.stroke();RRp(x,150,-210,56,13,6,'#9aa3ab');
      RRp(x,505,-200,40,36,8,rg(x,525,-182,2,24,[[0,'#ffffff'],[1,'#d0d8de']]));RRp(x,-582,-220,20,60,6,'#c0392b');x.fillStyle='#e67e22';x.fillRect(-560,-160,1100,22);RRp(x,-590,-70,110,30,8,'#2b2b2b');RRp(x,440,-70,115,30,8,'#2b2b2b')}},
  fire:{n:'כבאית',paint:'#c81e1e',w:[[-440,88],[-250,88],[400,88]],box:[-660,-480,1310,480],
    body(x,c){x.beginPath();x.moveTo(630,-60);x.lineTo(638,-330);x.quadraticCurveTo(632,-395,575,-405);x.lineTo(380,-410);x.lineTo(360,-395);x.lineTo(-630,-395);x.lineTo(-640,-60);x.closePath();x.fillStyle=paintFill(x,c,-410,-60);x.fill()},
    win(x){glass(x,()=>{x.beginPath();x.moveTo(612,-235);x.lineTo(600,-370);x.quadraticCurveTo(590,-388,560,-390);x.lineTo(470,-392);x.lineTo(470,-235);x.closePath();x.moveTo(450,-235);x.lineTo(450,-392);x.lineTo(385,-392);x.lineTo(385,-235);x.closePath()})},
    det(x,c){x.fillStyle='#f5f5f5';x.fillRect(-635,-180,1268,26);x.fillStyle='#f1c40f';x.fillRect(-635,-154,1268,8);
      for(let i=0;i<5;i++){const dx=-610+i*190;RRp(x,dx,-370,170,170,8,lg(x,0,-370,0,-200,[[0,'#d5d9dd'],[1,'#8e979f']]));for(let k=1;k<14;k++){x.fillStyle='rgba(0,0,0,.15)';x.fillRect(dx+4,-370+k*12,162,2)}}
      x.strokeStyle='#c0c6cc';x.lineWidth=9;x.beginPath();x.moveTo(-620,-430);x.lineTo(340,-430);x.moveTo(-620,-462);x.lineTo(340,-462);x.stroke();x.lineWidth=6;for(let k=-600;k<=330;k+=40){x.beginPath();x.moveTo(k,-430);x.lineTo(k,-462);x.stroke()}
      x.fillStyle='#555';x.fillRect(-500,-430,20,35);x.fillRect(250,-430,20,35);RRp(x,420,-430,160,22,10,'#e74c3c');RRp(x,430,-428,60,16,8,'#3498db');RRp(x,600,-200,30,50,8,rg(x,615,-175,2,24,[[0,'#ffffff'],[1,'#d0d8de']]));RRp(x,-650,-70,130,30,8,'#2b2b2b');RRp(x,560,-70,90,30,8,'#2b2b2b')}},
  bus:{n:'אוטובוס',paint:'#1f6fb2',w:[[-400,90],[420,90]],box:[-680,-500,1360,500],
    body(x,c){rrPath(x,-650,-480,1300,425,40);x.fillStyle=paintFill(x,c,-480,-55);x.fill();x.save();rrPath(x,-650,-480,1300,425,40);x.clip();x.fillStyle='#f4f6f8';x.fillRect(-660,-480,1320,90);x.restore()},
    win(x){glass(x,()=>{x.beginPath();for(let i=0;i<6;i++){const wx=-610+i*170;x.rect(wx,-370,150,150)}x.rect(420,-370,90,300);x.moveTo(540,-370);x.lineTo(620,-370);x.lineTo(630,-220);x.lineTo(540,-220);x.closePath()})},
    det(x,c){x.fillStyle='#f1c40f';x.fillRect(-650,-200,1300,14);RRp(x,-600,-470,300,40,10,'#16324f');x.save();x.font='700 30px Rubik,sans-serif';x.fillStyle='#ffd54f';x.textAlign='center';x.fillText('קו 4',-450,-440);x.restore();
      RRp(x,605,-150,36,40,8,rg(x,623,-130,2,24,[[0,'#ffffff'],[1,'#d0d8de']]));RRp(x,-660,-80,1320,30,10,'#2b2b2b')}}
};
const VKEYS=['hatch','jeep','pickup','fire','bus'];
function drawVehicle(x,k,rot=0,shine=0,paint){const V=VEH[k],pc=paint||V.paint;x.save();Ep(x,0,4,V.box[2]*.48,22,0,'rgba(0,0,0,.35)');V.body(x,pc);V.win(x);V.det(x,pc);
  V.w.forEach(([wx,r])=>{x.save();x.globalCompositeOperation='source-over';Cp(x,wx,-r*.95,r*1.16,'#151515');x.restore();wheel(x,wx,r,rot)});x.restore()}
/* --- scene --- */
function washStatic(x){const V=P?P.V:{x:-200,y:-100,w:2000,h:1200};
  // concrete back wall
  x.fillStyle=lg(x,0,V.y,0,690,[[0,'#4a5056'],[.5,'#6d747b'],[1,'#5a6168']]);x.fillRect(V.x,V.y,V.w,690-V.y);
  x.save();x.beginPath();x.rect(V.x,V.y,V.w,690-V.y);x.clip();tex(x,'soft',[V.x,V.y,V.w,700],.45,'overlay');tex(x,'blotch',[V.x,V.y,V.w,700],.14,'multiply');tex(x,'grain',[V.x,V.y,V.w,700],.18,'overlay');
  x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=3;for(let i=-2;i*320<V.w+400;i++){const px=V.x+i*320+((V.x%320)+320)%320;x.beginPath();x.moveTo(px,140);x.lineTo(px,690);x.stroke()}x.beginPath();x.moveTo(V.x,420);x.lineTo(V.x+V.w,420);x.stroke();
  for(let i=0;i<40;i++){const r=rng(i+3);const px=V.x+r()*V.w;x.fillStyle=lg(x,0,600,0,690,[[0,'rgba(30,40,45,0)'],[1,'rgba(30,40,45,.35)']]);x.fillRect(px,560+r()*40,6+r()*16,130)}
  x.fillStyle=lg(x,0,600,0,690,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.35)']]);x.fillRect(V.x,600,V.w,90);x.restore();
  // ceiling + LED strips
  x.fillStyle=lg(x,0,V.y,0,140,[[0,'#15191d'],[1,'#22282e']]);x.fillRect(V.x,V.y,V.w,140-V.y);x.fillStyle='#0d1013';x.fillRect(V.x,134,V.w,8);
  for(let i=0;i<4;i++){const lx=230+i*380;RRp(x,lx-130,92,260,16,8,'#f6fbff');x.save();x.globalCompositeOperation='lighter';x.fillStyle=rg(x,lx,110,10,420,[[0,'rgba(200,225,255,.22)'],[1,'rgba(200,225,255,0)']]);x.fillRect(lx-420,100,840,600);x.restore()}
  // sign
  RRp(x,300,240,300,80,10,'#0e1a26');RRp(x,306,246,288,68,8,lg(x,0,246,0,314,[[0,'#13314d'],[1,'#0b1e30']]));x.save();x.shadowColor='#4fc3ff';x.shadowBlur=18;textOut(x,'שטיפה  •  WASH',450,281,36,'#bfe9ff','rgba(0,0,0,0)');x.restore();
  // gantry: steel posts and crossbar with nozzles
  [[70],[1530]].forEach(([gx])=>{RRp(x,gx-26,150,52,560,6,lg(x,gx-26,0,gx+26,0,[[0,'#5b646c'],[.35,'#d6dde3'],[.6,'#9aa4ad'],[1,'#4a525a']]));for(let y=180;y<690;y+=70){Cp(x,gx,y,6,'#3d454c');Cp(x,gx-1,y-1,3,'#b9c2ca')}});
  RRp(x,40,150,1520,40,6,lg(x,0,150,0,190,[[0,'#d6dde3'],[.5,'#8f99a2'],[1,'#4a525a']]));for(let i=0;i<20;i++){const nx=120+i*72;RRp(x,nx-6,188,12,20,3,'#2f363c');Ep(x,nx,210,5,3,0,'#90caf9')}
  // rotating brushes (dense cloth strands)
  [[190,'#1f5fa8'],[1410,'#1f5fa8']].forEach(([bx,c])=>{x.fillStyle='#6f7880';x.fillRect(bx-7,190,14,500);const r=rng(bx);
    for(let i=0;i<260;i++){const y=210+r()*470,w=40+r()*34,sh=r();x.strokeStyle=mixHex(c,sh<.5?'#000000':'#ffffff',Math.abs(sh-.5)*.7);x.lineWidth=2+r()*3;x.beginPath();x.moveTo(bx-w,y+r()*8);x.quadraticCurveTo(bx,y-6,bx+w,y+r()*8);x.stroke()}
    x.fillStyle=lg(x,bx-75,0,bx+75,0,[[0,'rgba(0,0,0,.45)'],[.45,'rgba(255,255,255,.08)'],[1,'rgba(0,0,0,.5)']]);x.fillRect(bx-75,205,150,480)});
  // wet epoxy floor
  x.fillStyle=lg(x,0,690,0,V.y+V.h,[[0,'#3c454c'],[.3,'#2e353b'],[1,'#1c2126']]);x.fillRect(V.x,690,V.w,V.y+V.h-690);
  x.save();x.beginPath();x.rect(V.x,690,V.w,V.y+V.h-690);x.clip();tex(x,'grain',[V.x,690,V.w,400],.22,'overlay');tex(x,'blotch',[V.x,690,V.w,400],.3,'soft-light');
  for(let i=0;i<4;i++){const lx=230+i*380;x.fillStyle=rg(x,lx,760,4,200,[[0,'rgba(220,235,255,.22)'],[1,'rgba(220,235,255,0)']]);x.save();x.translate(lx,760);x.scale(1.4,.25);x.fillRect(-200,-200,400,400);x.restore()}
  const r=rng(17);for(let i=0;i<26;i++){const px=V.x+r()*V.w,py=720+r()*250;x.fillStyle='rgba(160,190,215,.10)';x.beginPath();x.ellipse(px,py,30+r()*90,5+r()*10,0,0,TAU);x.fill()}x.restore();
  x.fillStyle='#d4a514';for(let i=-1;i*140<V.w;i++){x.save();x.translate(V.x+i*140+30,700);x.transform(1,0,-.6,1,0,0);x.fillRect(0,0,70,10);x.restore()}
  RRp(x,560,940,480,28,6,'#14181c');for(let i=0;i<30;i++){x.fillStyle='#3a434b';x.fillRect(570+i*15.5,944,8,20)}
}
const WSTEPS=[{k:'mud',n:'מורידים את הבוץ',tool:'hose'},{k:'soap',n:'סבון!',tool:'sponge'},{k:'rims',n:'מקרצפים את החישוקים',tool:'brush'},{k:'rinse',n:'שוטפים את הקצף',tool:'hose'},{k:'dry',n:'מייבשים',tool:'towel'}];
function toolDraw(x,tool,px,py,t,on){x.save();x.translate(px,py);
  if(tool==='hose'){x.save();x.translate(70,-90);x.rotate(-.55);RRp(x,-12,0,24,90,8,'#222');RRp(x,-20,-20,40,40,12,'#f1c40f');RRp(x,-8,-90,16,80,6,lg(x,-8,0,8,0,[[0,'#9aa3ab'],[.5,'#eef1f4'],[1,'#7d868f']]));x.restore()}
  if(tool==='sponge'){x.rotate(-.2);RRp(x,-60,-38,120,76,22,lg(x,0,-38,0,38,[[0,'#ffe066'],[1,'#f0a500']]));RRp(x,-60,14,120,24,10,'#2ecc71');const r=rng(4);for(let i=0;i<18;i++)Cp(x,-48+r()*96,-28+r()*36,2+r()*3,'rgba(160,100,0,.35)')}
  if(tool==='brush'){x.rotate(-.5);RRp(x,-14,-10,28,120,10,lg(x,-14,0,14,0,[[0,'#1d1d1d'],[.5,'#555'],[1,'#1d1d1d']]));RRp(x,-44,-60,88,52,10,'#c0392b');for(let i=-38;i<=38;i+=6){x.strokeStyle='#f5f0dc';x.lineWidth=3;x.beginPath();x.moveTo(i,-60);x.lineTo(i,-84);x.stroke()}}
  if(tool==='towel'){x.rotate(.15);RRp(x,-70,-44,140,88,14,lg(x,0,-44,0,44,[[0,'#5dade2'],[1,'#2471a3']]));x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=2;for(let i=-60;i<70;i+=10){x.beginPath();x.moveTo(i,-40);x.lineTo(i,40);x.stroke()}RRp(x,-70,28,140,16,8,'#1b4f72')}
  x.restore()}
GAMES.carwash={name:'שטיפת מכוניות',sub:'שוטפים, מסבנים ומייבשים עד שהרכב מבריק',edge:'#2e86de',W:1600,H:1000,levels:VKEYS.map(k=>VEH[k].n),
  cover(x,lv){x.save();x.scale(.4,.48);x.translate(0,-80);washStatic(x);x.restore();x.save();x.translate(320,330);x.scale(.36,.36);drawVehicle(x,VKEYS[Math.max(0,lv)]);x.restore();
    if(lv<0){x.save();x.translate(320,330);x.scale(.36,.36);const r=rng(3);for(let i=0;i<30;i++)Cp(x,-450+r()*900,-300+r()*260,18+r()*26,`rgba(240,248,255,${.7+r()*.3})`);x.restore()}},
  start(S,lv){const k=VKEYS[lv],V=VEH[k];const k2=Math.min(1,1300/V.box[2]);Object.assign(S,{lv,k,V,W:WSTEPS.filter(w=>w.k!=='rims'||lv>=2),K:k2,cx:-900,gy:880,step:-1,rot:0,phase:'in',t:0,parts:[],sparks:[],R:.5,last:null,prog:0,hintT:0});
    const bw=V.box[2],bh=V.box[3];S.L={};const mk=()=>{const c=document.createElement('canvas');c.width=Math.ceil(bw*S.R);c.height=Math.ceil(bh*S.R);return c};
    S.mask=mk();{const x=S.mask.getContext('2d');x.scale(S.R,S.R);x.translate(-V.box[0],-V.box[1]);V.body(x,'#000');V.win(x);V.w.forEach(([wx,r])=>{})}
    S.L.mud=mk();{const x=S.L.mud.getContext('2d');x.scale(S.R,S.R);x.translate(-V.box[0],-V.box[1]);const r=rng(lv*31+7);const n=34+lv*10;
      for(let i=0;i<n;i++){const mx=V.box[0]+r()*bw,my=-50-Math.pow(r(),1.3)*(bh-70),mr=26+r()*58;x.beginPath();for(let k=0;k<14;k++){const a=k/14*TAU,rr=mr*(.65+r()*.45);x.lineTo(mx+Math.cos(a)*rr,my+Math.sin(a)*rr)}x.closePath();
        x.fillStyle=rg(x,mx,my,mr*.1,mr,[[0,'rgba(88,60,34,.92)'],[.75,'rgba(112,80,50,.8)'],[1,'rgba(112,80,50,.35)']]);x.fill()}
      for(let i=0;i<14+lv*4;i++){const mx=V.box[0]+r()*bw,my=-60-r()*120;x.beginPath();x.moveTo(mx-30,my);x.quadraticCurveTo(mx,my-30-r()*50,mx+40+r()*60,my-10);x.strokeStyle='rgba(95,66,40,.7)';x.lineWidth=10+r()*14;x.lineCap='round';x.stroke()}
      for(let i=0;i<220;i++){const mx=V.box[0]+r()*bw,my=-40-r()*(bh-60);Cp(x,mx,my,3+r()*9,`rgba(80,55,30,${.6+r()*.4})`)}
      x.globalCompositeOperation='destination-in';x.setTransform(1,0,0,1,0,0);x.drawImage(S.mask,0,0)}
    S.L.soap=mk();S.L.drops=mk();S.L.rims=mk();{const x=S.L.rims.getContext('2d');x.scale(S.R,S.R);x.translate(-V.box[0],-V.box[1]);const r=rng(lv*5+1);
      V.w.forEach(([wx,rr])=>{Cp(x,wx,-rr,rr*.66,'rgba(48,36,26,.9)');for(let i=0;i<40;i++){const a=r()*TAU,d=r()*rr*.62;Cp(x,wx+Math.cos(a)*d,-rr+Math.sin(a)*d,4+r()*8,`rgba(${70+r()*30},${50+r()*20},30,.95)`)}})}
    this.full=this.count(S,S.mask);this.say(S,'')},
  count(S,c){const d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i]>60)n++;return n||1},
  say(S,t){},
  toLocal(S,px,py){return[(px-S.cx)/S.K,(py-S.gy)/S.K]},
  brush(S,px,py,lpx,lpy){const st=S.W[S.step];if(!st)return;const V=S.V;const L=S.L[st.k==='rinse'?'soap':st.k==='dry'?'drops':st.k];const x=L.getContext('2d');
    x.setTransform(S.R,0,0,S.R,-V.box[0]*S.R,-V.box[1]*S.R);const[ax,ay]=this.toLocal(S,lpx??px,lpy??py),[bx,by]=this.toLocal(S,px,py);const d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/20));
    for(let i=0;i<=n;i++){const qx=lerp(ax,bx,i/n),qy=lerp(ay,by,i/n);
      if(st.k==='soap'){x.globalCompositeOperation='source-over';for(let j=0;j<5;j++){const rr=14+Math.random()*26,ox=(Math.random()-.5)*110,oy=(Math.random()-.5)*90;Cp(x,qx+ox,qy+oy,rr,rg(x,qx+ox,qy+oy,rr*.1,rr,[[0,'rgba(255,255,255,.98)'],[.75,'rgba(235,245,255,.95)'],[1,'rgba(190,215,240,.9)']],-rr*.3,-rr*.3))}}
      else{x.globalCompositeOperation='destination-out';Cp(x,qx,qy,st.k==='dry'?80:st.k==='rims'?34:70,st.k==='rims'?'rgba(0,0,0,.5)':'rgba(0,0,0,.85)')}}
    if(st.k==='soap'){x.globalCompositeOperation='destination-in';x.setTransform(1,0,0,1,0,0);x.drawImage(S.mask,0,0)}x.globalCompositeOperation='source-over'},
  down(S,px,py,id){if(S.phase!=='wash')return;S.last=[px,py];S.press=true;const tool=S.W[S.step].tool;
    if(tool==='hose')noiseStart(1800,.7,.07);else if(tool==='brush')noiseStart(3000,.5,.03,'highpass');else if(tool==='towel')noiseStart(700,.6,.03,'lowpass');this.brush(S,px,py)},
  move(S,px,py,pressed){S.cur=[px,py];if(!pressed||!S.press||S.phase!=='wash')return;const l=S.last;this.brush(S,px,py,l[0],l[1]);S.last=[px,py];
    if(S.W[S.step].tool==='sponge'&&Math.random()<.12)tone(320+Math.random()*120,0,.08,'sine',.05,240)},
  up(S){S.press=false;noiseStop()},
  nextStep(S){S.step++;S.prog=0;if(S.step>=S.W.length){S.phase='shine';S.t=0;noiseStop();S.press=false;const t=praise('win');say('וואו! מבריק!');return}
    const st=S.W[S.step];if(st.k==='rinse'){}if(st.k==='dry'){const x=S.L.drops.getContext('2d');x.setTransform(S.R,0,0,S.R,-S.V.box[0]*S.R,-S.V.box[1]*S.R);const r=rng(5);
      for(let i=0;i<260;i++){const dx=S.V.box[0]+r()*S.V.box[2],dy=S.V.box[1]+r()*S.V.box[3],dr=4+r()*9;Ep(x,dx,dy,dr*.8,dr,0,rg(x,dx,dy,1,dr,[[0,'rgba(255,255,255,.95)'],[.5,'rgba(180,220,255,.55)'],[1,'rgba(120,170,220,.3)']],-dr*.3,-dr*.4))}
      x.globalCompositeOperation='destination-in';x.setTransform(1,0,0,1,0,0);x.drawImage(S.mask,0,0);x.globalCompositeOperation='source-over'}
    if(S.step>0)sfx.snap();say(st.n)},
  frame(x,S,dt,t){const V=S.V;S.t+=dt;
    if(S.phase==='in'){const p=Math.min(1,S.t/2.2),e=1-Math.pow(1-p,3);const nx=lerp(-900,800,e);S.rot+=(nx-S.cx)/(V.w[0][1]*S.K);S.cx=nx;if(p>=1){S.phase='wash';this.nextStep(S)}}
    if(S.phase==='out'){S.cx+=dt*900*Math.min(1,S.t);S.rot+=dt*900/(V.w[0][1]*S.K);if(S.cx>2600&&!S.fin){S.fin=true;finishLevel()}}
    if(S.phase==='shine'&&S.t>2.2){S.phase='out';S.t=0;tone(392,0,.25,'square',.08);tone(392,.32,.35,'square',.08)}
    // progress
    if(S.phase==='wash'){S.hintT+=dt;S.cT=(S.cT||0)+dt;if(S.cT>.25){S.cT=0;const st=S.W[S.step];const L=S.L[st.k==='rinse'?'soap':st.k==='dry'?'drops':st.k];
      const n=this.count(S,L);if(st.k==='soap')S.prog=Math.min(1,n/(this.full*.75));else{if(S.base==null||S.baseStep!==S.step){S.base=n;S.baseStep=S.step}S.prog=Math.min(1,1-n/S.base)}
      if(S.prog>=.88&&!S.adv){S.adv=true;S.fade=1;S.fadeStep=S.step}}
      if(S.fade>0){S.fade-=dt*2.5;if(S.fade<=0){const st=S.W[S.fadeStep];if(st.k!=='soap'){const L=S.L[st.k==='rinse'?'soap':st.k==='dry'?'drops':st.k];L.getContext('2d').clearRect(0,0,L.width,L.height)}else{const x2=S.L.soap.getContext('2d');x2.globalCompositeOperation='source-over';x2.fillStyle='rgba(245,250,255,.9)';x2.globalAlpha=.6;x2.fillRect(0,0,9999,9999);x2.globalAlpha=1;x2.globalCompositeOperation='destination-in';x2.drawImage(S.mask,0,0);x2.globalCompositeOperation='source-over'}
        S.adv=false;S.base=null;noiseStop();S.press=false;this.nextStep(S)}}}
    // draw
    layerDraw(x,'bg',washStatic);
    x.save();x.translate(S.cx,S.gy);x.scale(S.K,-S.K*.35);x.globalAlpha=.18;drawVehicle(x,S.k,S.rot);x.restore();
    x.save();x.translate(S.cx,S.gy);x.scale(S.K,S.K);drawVehicle(x,S.k,S.rot);
    const bx=V.box[0],by=V.box[1],bw=V.box[2],bh=V.box[3];const fa=S.fade>0?S.fade:1;
    [['mud',S.L.mud],['soap',S.L.soap],['rims',S.L.rims],['drops',S.L.drops]].forEach(([n,L])=>{const fk=S.fade>0&&S.W[S.fadeStep].k;const fading=fk&&(n===fk||(n==='soap'&&fk==='rinse')||(n==='drops'&&fk==='dry'));x.globalAlpha=fading?fa:1;x.drawImage(L,bx,by,bw,bh)});x.globalAlpha=1;
    if(S.phase==='shine'||S.phase==='out'){const r=rng(Math.floor(t*6));for(let i=0;i<8;i++){const sx=bx+r()*bw,sy=by+r()*bh*.8,ss=10+r()*18;x.save();x.translate(sx,sy);x.rotate(t);starPath(x,0,0,ss,ss*.3,4);x.fillStyle='rgba(255,255,255,.9)';x.shadowColor='#fff';x.shadowBlur=12;x.fill();x.restore()}
      x.fillStyle=lg(x,bx+((t*800)%(bw+600))-300,0,bx+((t*800)%(bw+600)),0,[[0,'rgba(255,255,255,0)'],[.5,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();x.globalCompositeOperation='source-atop';x.fillRect(bx,by,bw,bh);x.restore()}
    x.restore();
    // water / tool
    const st=S.W[S.step];if(S.phase==='wash'&&st){const cur=S.press&&S.last?S.last:null;
      if(cur&&st.tool==='hose'){for(let i=0;i<6;i++)S.parts.push({x:cur[0]+46+(Math.random()-.5)*10,y:cur[1]-70,vx:-150-Math.random()*90+(Math.random()-.5)*60,vy:220+Math.random()*120,life:.35})
        for(let i=0;i<3;i++)S.parts.push({x:cur[0]+(Math.random()-.5)*50,y:cur[1]+(Math.random()-.5)*30,vx:(Math.random()-.5)*300,vy:-100-Math.random()*200,life:.45,g:1})}
      if(cur&&st.tool==='sponge'&&Math.random()<.4)S.parts.push({x:cur[0]+(Math.random()-.5)*90,y:cur[1]-20,vx:(Math.random()-.5)*40,vy:-60-Math.random()*60,life:1.2,b:1,r:6+Math.random()*10})}
    S.parts.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.vy+=900*dt});S.parts=S.parts.filter(p=>p.life>0);
    S.parts.forEach(p=>{if(p.b){x.beginPath();x.arc(p.x,p.y,p.r,0,TAU);x.strokeStyle=`rgba(255,255,255,${p.life*.7})`;x.lineWidth=2;x.stroke();Cp(x,p.x-p.r*.3,p.y-p.r*.3,p.r*.25,`rgba(255,255,255,${p.life*.7})`)}else Cp(x,p.x,p.y,3.5,`rgba(200,230,255,${Math.min(1,p.life*3)*.85})`)});
    if(S.phase==='wash'&&st){const pos=S.press&&S.last?S.last:S.cur&&S.cur[1]<900?S.cur:null;
      if(pos)toolDraw(x,st.tool,pos[0],pos[1],t,S.press);else{const hx=800+Math.sin(t*1.6)*240,hy=560+Math.cos(t*3.2)*40;x.globalAlpha=.9;toolDraw(x,st.tool,hx,hy,t,false);x.globalAlpha=1;
        x.save();x.translate(hx+10,hy+50);Cp(x,0,0,26+Math.sin(t*6)*4,'rgba(255,255,255,.35)');x.restore()}}
    // HUD
    if(S.step>=0){const hy=118;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=14;RRp(x,520,hy-36,S.W.length>4?630:560,72,36,'rgba(15,25,35,.72)');x.restore();
      S.W.forEach((w,i)=>{const cx=580+i*70,on=i===S.step,dn=i<S.step||S.phase!=='wash';Cp(x,cx,hy,24,dn?'#27ae60':on?'#f1c40f':'rgba(255,255,255,.18)');
        if(dn){x.beginPath();x.moveTo(cx-10,hy);x.lineTo(cx-3,hy+8);x.lineTo(cx+11,hy-8);x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';x.stroke()}else textOut(x,String(i+1),cx,hy+1,22,on?'#3a2a00':'#fff','rgba(0,0,0,0)')});
      if(S.phase==='wash'){const pbx=S.W.length>4?940:870;RRp(x,pbx,hy-10,180,20,10,'rgba(255,255,255,.15)');RRp(x,pbx,hy-10,Math.max(20,180*S.prog),20,10,'#2ecc71');textOut(x,S.W[S.step].n,800,hy+66,36,'#fff')}}
  },
  stop(S){noiseStop()}
};

/* ================= firefighters (realistic night rescue) ================= */
const FIRE_LV=[{floors:2,cols:3,fires:2,res:0,brick:'#9c5a3c',roof:true,regen:0},{floors:3,cols:3,fires:3,res:1,brick:'#8e4a32',regen:0},{floors:3,cols:4,fires:4,res:1,brick:'#b8946e',regen:.02},
  {floors:4,cols:4,fires:5,res:2,brick:'#7a4a36',regen:.035},{floors:5,cols:4,fires:6,res:2,brick:'#8f5446',regen:.05}];
function bldg(lv){const L=FIRE_LV[lv],ww=112,gx=56,gy=Math.min(46,Math.max(30,560/L.floors*.28)),wh=Math.min(136,(690-(L.roof?150:0)-110)/L.floors-gy);
  const W=L.cols*ww+(L.cols+1)*gx,H=L.floors*(wh+gy)+110;const X=1040-W/2+40,Y=880-H;const wins=[];const dc=Math.floor(L.cols/2);
  for(let f=0;f<L.floors;f++)for(let c=0;c<L.cols;c++){if(f===L.floors-1&&c===dc)continue;wins.push([X+gx+c*(ww+gx),Y+40+f*(wh+gy),ww,wh,f])}
  return{X,Y,W,H,wins,L,ww,wh,door:[X+gx+dc*(ww+gx)+ww/2-58,880-176,116,176]}}
function fireStatic(x,lv){const V=P?P.V:{x:-200,y:-100,w:2000,h:1200};const B=bldg(lv);
  x.fillStyle=lg(x,0,V.y,0,880,[[0,'#060b1c'],[.6,'#17213e'],[1,'#3a2f45']]);x.fillRect(V.x,V.y,V.w,880-V.y);
  const r=rng(5);for(let i=0;i<120;i++)Cp(x,V.x+r()*V.w,V.y+r()*420,r()*1.4+.3,`rgba(255,255,255,${.3+r()*.6})`);Cp(x,240,140,34,rg(x,240,140,4,34,[[0,'#fffbe8'],[1,'#d8d2b8']],-8,-8));Cp(x,240,140,80,'rgba(255,250,220,.06)');
  for(let i=-2;i<16;i++){const bw=100+r()*120,bh=200+r()*300,bx=V.x+i*130+r()*30;x.fillStyle=`rgb(${22+r()*14},${26+r()*14},${44+r()*16})`;x.fillRect(bx,880-bh,bw,bh);
    for(let wy=880-bh+16;wy<860;wy+=30)for(let wx=bx+10;wx<bx+bw-14;wx+=22)if(r()<.35){x.fillStyle=`rgba(255,${200+r()*40},${120+r()*60},${.5+r()*.4})`;x.fillRect(wx,wy,11,16)}}
  // building
  x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=40;x.fillStyle=B.L.brick;x.fillRect(B.X,B.Y,B.W,B.H);x.restore();
  x.save();x.beginPath();x.rect(B.X,B.Y,B.W,B.H);x.clip();const q=rng(lv+9);for(let row=0;row*24<B.H;row++)for(let c=-1;c*52<B.W;c++){const bx=B.X+c*52+(row%2?26:0),by=B.Y+row*24;x.fillStyle=mixHex(B.L.brick,q()<.5?'#000000':'#ffffff',q()*.16);x.fillRect(bx+1.5,by+1.5,49,21)}
  tex(x,'soft',[B.X,B.Y,B.W,B.H],.35,'overlay');tex(x,'grain',[B.X,B.Y,B.W,B.H],.15,'overlay');x.fillStyle='rgba(10,15,40,.45)';x.fillRect(B.X,B.Y,B.W,B.H);
  x.fillStyle=lg(x,B.X,0,B.X+B.W,0,[[0,'rgba(0,0,0,.35)'],[.35,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.45)']]);x.fillRect(B.X,B.Y,B.W,B.H);
  for(let f=1;f<B.L.floors;f++){const ly=B.Y+40+f*(B.wh+(B.wins[1]?B.wins[B.L.cols]?B.wins[B.L.cols][1]-B.wins[0][1]-B.wh:40:40))-18;x.fillStyle='rgba(200,190,175,.55)';x.fillRect(B.X,ly,B.W,8)}x.restore();
  x.fillStyle='#4a4a4f';x.fillRect(B.X-14,B.Y-20,B.W+28,22);
  if(B.L.roof){x.beginPath();x.moveTo(B.X-40,B.Y);x.lineTo(B.X+B.W/2,B.Y-150);x.lineTo(B.X+B.W+40,B.Y);x.closePath();x.fillStyle=lg(x,0,B.Y-150,0,B.Y,[[0,'#3e1d16'],[1,'#2a120d']]);x.fill()}
  else{RRp(x,B.X+40,B.Y-70,90,50,4,'#6b7178');RRp(x,B.X+B.W-150,B.Y-56,60,36,4,'#5c6268')}
  const[dx,dy,dw,dh]=B.door;RRp(x,dx-10,dy-12,dw+20,dh+12,4,'#bfb4a4');RRp(x,dx,dy,dw,dh,3,lg(x,0,dy,0,dy+dh,[[0,'#3a2414'],[1,'#22150b']]));Cp(x,dx+dw-18,dy+dh/2,5,'#d4af37');
  x.beginPath();x.moveTo(dx-30,dy-14);x.lineTo(dx+dw+30,dy-14);x.lineTo(dx+dw+18,dy-46);x.lineTo(dx-18,dy-46);x.closePath();x.fillStyle='#1d5e3a';x.fill();
  // street
  x.fillStyle=lg(x,0,880,0,912,[[0,'#7d7f82'],[1,'#5c5e61']]);x.fillRect(V.x,880,V.w,32);x.fillStyle='#24272b';x.fillRect(V.x,912,V.w,V.y+V.h-912);x.save();x.beginPath();x.rect(V.x,912,V.w,V.y+V.h-912);x.clip();tex(x,'grain',[V.x,912,V.w,200],.2,'overlay');x.restore();
  x.fillStyle='rgba(255,255,255,.55)';for(let i=-1;i*200<V.w;i++)x.fillRect(V.x+i*200+40,972,110,9);
  // street lamp + hydrant
  x.fillStyle='#2b2f33';x.fillRect(1530,560,10,320);x.beginPath();x.moveTo(1535,560);x.quadraticCurveTo(1535,530,1500,528);x.lineWidth=8;x.strokeStyle='#2b2f33';x.stroke();Ep(x,1496,534,22,8,0,'#ffe9a8');
  x.fillStyle=rg(x,1496,560,5,260,[[0,'rgba(255,230,160,.25)'],[1,'rgba(255,230,160,0)']]);x.beginPath();x.moveTo(1480,540);x.lineTo(1380,912);x.lineTo(1620,912);x.lineTo(1512,540);x.fill();
  RRp(x,1440,824,40,58,10,lg(x,1440,0,1480,0,[[0,'#8e1b12'],[.5,'#e74c3c'],[1,'#8e1b12']]));RRp(x,1432,814,56,14,6,'#a8281c');Cp(x,1460,810,12,'#a8281c');
}
function drawWindowF(x,w,f,t,trapped){const[wx,wy,ww,wh]=w;RRp(x,wx-7,wy-7,ww+14,wh+14,3,'#d9d0c2');RRp(x,wx-14,wy+wh+4,ww+28,12,3,'#c9bfae');
  const burn=f&&f.hp>0?f.hp:0,burnt=f&&f.hp<=0;
  if(f&&(burnt||burn<.9)){x.fillStyle=lg(x,0,wy-90,0,wy,[[0,'rgba(15,10,8,0)'],[1,'rgba(15,10,8,.75)']]);x.beginPath();x.moveTo(wx-6,wy);x.quadraticCurveTo(wx+ww*.2,wy-70,wx+ww/2,wy-95);x.quadraticCurveTo(wx+ww*.8,wy-70,wx+ww+6,wy);x.fill()}
  x.fillStyle=burnt?lg(x,0,wy,0,wy+wh,[[0,'#120e0c'],[1,'#2b2420']]):lg(x,0,wy,0,wy+wh,[[0,'#2c3a55'],[1,'#4a5a78']]);x.fillRect(wx,wy,ww,wh);
  if(!burn&&!burnt&&(w[0]*7+w[1])%3<1){x.fillStyle='rgba(255,210,140,.55)';x.fillRect(wx,wy,ww,wh);x.fillStyle='rgba(160,60,50,.65)';x.fillRect(wx,wy,ww*.22,wh);x.fillRect(wx+ww*.78,wy,ww*.22,wh)}
  if(trapped){x.save();x.beginPath();x.rect(wx,wy,ww,wh);x.clip();x.fillStyle=lg(x,0,wy,0,wy+wh,[[0,'rgba(255,170,90,.75)'],[1,'rgba(255,220,150,.9)']]);x.fillRect(wx,wy,ww,wh);x.translate(wx+ww/2,wy+wh+30);x.scale(.38,.38);drawPersonAny(x,trapped.p,0,false);x.restore();
    const wave=Math.sin(t*8)*.5;x.save();x.translate(wx+ww/2+28,wy+wh*.55);x.rotate(-1.1+wave);RRp(x,-7,-70,14,72,7,'rgba(14,10,10,.92)');Cp(x,0,-72,9,'rgba(14,10,10,.92)');x.restore();
    const a=.5+.5*Math.sin(t*5);x.save();x.font='700 26px Rubik,sans-serif';x.textAlign='center';x.fillStyle=`rgba(255,255,255,${.6+.4*a})`;x.fillText('הצילו!',wx+ww/2,wy-18);x.restore()}
  if(burn>0){x.fillStyle=rg(x,wx+ww/2,wy+wh*.7,5,ww,[[0,`rgba(255,235,140,${.95*burn})`],[.5,`rgba(255,120,20,${.85*burn})`],[1,`rgba(120,20,0,${.6*burn})`]]);x.fillRect(wx,wy,ww,wh)}
  if(!burn&&!burnt){x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.moveTo(wx+6,wy+4);x.lineTo(wx+36,wy+4);x.lineTo(wx+6,wy+48);x.fill()}
  x.fillStyle='#d9d0c2';x.fillRect(wx+ww/2-3,wy,6,wh);x.fillRect(wx,wy+wh*.45,ww,5)}
/* firefighter, side view, standing on the street; arms + nozzle aim at angle a */
function firefighter(x,X,Y,a){x.save();x.translate(X,Y);
  RRp(x,-28,-20,26,22,6,'#1b1b1b');RRp(x,4,-20,28,22,6,'#1b1b1b');
  [[-22,-14],[4,12]].forEach(([l0,l1],i)=>{x.save();x.translate(i?14:-14,-120);x.rotate(i?-.06:.08);RRp(x,-15,0,30,104,12,lg(x,-15,0,15,0,[[0,'#7a6a42'],[.5,'#b8a56f'],[1,'#7a6a42']]));x.fillStyle='#e7f05b';x.fillRect(-15,62,30,7);x.fillStyle='#d0d0d0';x.fillRect(-15,69,30,4);x.restore()});
  x.beginPath();x.moveTo(-40,-128);x.lineTo(40,-128);x.lineTo(36,-236);x.quadraticCurveTo(0,-250,-36,-236);x.closePath();x.fillStyle=lg(x,-40,0,40,0,[[0,'#6b5a34'],[.5,'#c2ad73'],[1,'#6b5a34']]);x.fill();
  x.fillStyle='#e7f05b';x.fillRect(-40,-150,80,9);x.fillStyle='#d6d6d6';x.fillRect(-40,-141,80,4);x.fillStyle='#e7f05b';x.fillRect(-38,-206,76,8);RRp(x,-8,-236,16,108,4,'rgba(0,0,0,.18)');
  Cp(x,6,-262,24,rg(x,6,-262,3,24,[[0,'#f1cfb1'],[1,'#c48c65']],-6,-6));RRp(x,4,-268,26,10,5,'#1d1d1d');
  x.beginPath();x.moveTo(-28,-262);x.quadraticCurveTo(-26,-302,8,-302);x.quadraticCurveTo(40,-300,42,-268);x.lineTo(56,-262);x.lineTo(-34,-258);x.closePath();x.fillStyle=lg(x,0,-302,0,-258,[[0,'#ffe066'],[1,'#d4a017']]);x.fill();
  x.fillStyle='#b38600';x.fillRect(-2,-302,8,40);
  x.save();x.translate(10,-210);x.rotate(a);RRp(x,-4,-12,74,24,10,'#8d7b4d');RRp(x,60,-14,30,26,8,'#1b1b1b');RRp(x,84,-10,62,20,6,lg(x,0,-10,0,10,[[0,'#e2e6ea'],[.5,'#9aa3ab'],[1,'#5d656d']]));RRp(x,138,-13,20,26,5,'#c0392b');x.restore();
  x.restore()}
function ladderDraw(x,bx,by,ang,len,basket){x.save();x.translate(bx,by);x.rotate(ang);x.fillStyle='#c9ced3';x.fillRect(0,-14,len,5);x.fillRect(0,9,len,5);for(let k=12;k<len;k+=24)x.fillRect(k,-12,4,24);x.restore();
  if(basket){const ex=bx+Math.cos(ang)*len,ey=by+Math.sin(ang)*len;x.save();x.translate(ex,ey);RRp(x,-34,-10,68,46,6,'rgba(200,205,210,.95)');x.strokeStyle='#8a939c';x.lineWidth=3;for(let k=-26;k<=26;k+=13){x.beginPath();x.moveTo(k,-10);x.lineTo(k,36);x.stroke()}RRp(x,-38,-16,76,8,4,'#e74c3c');x.restore()}}
GAMES.fire={name:'כבאים',sub:'מכבים את השריפות ומחלצים את האנשים עם הסולם',edge:'#c0392b',W:1600,H:1000,levels:['בית בוער','חילוץ ראשון','בניין משרדים','שני לכודים','מגדל בלילה'],
  cover(x,lv){const l=Math.max(0,lv);x.save();x.translate(-60,-130);x.scale(.5,.56);fireStatic(x,l);const B=bldg(l);B.wins.forEach((w,i)=>drawWindowF(x,w,i%3===1?{hp:1}:null,0,null));
    B.wins.forEach((w,i)=>{if(i%3===1){const[wx,wy,ww]=w;x.save();x.globalCompositeOperation='lighter';for(let k=0;k<9;k++)Ep(x,wx+ww/2+(k%3-1)*24,wy-10-k*10,28,64,0,`rgba(255,${110+k*12},20,.35)`);x.restore()}});
    x.translate(330,940);x.scale(.62,.62);drawVehicle(x,'fire');x.restore()},
  start(S,lv){const B=bldg(lv);const idx=shuffle(B.wins.map((_,i)=>i));const fires=idx.slice(0,B.L.fires),res=idx.slice(B.L.fires,B.L.fires+B.L.res);
    Object.assign(S,{lv,B,fires:fires.map(i=>({w:i,hp:1,cx:B.wins[i][0]+B.wins[i][2]/2,cy:B.wins[i][1]+B.wins[i][3]*.55})),trapped:res.map((i,k)=>({w:i,p:makePerson(lv*13+k*7+2),saved:false})),
      water:[],flame:[],smoke:[],steam:[],sparks:[],truckX:-500,phase:'in',t:0,aim:[1000,500],press:false,done:false,lad:{st:'idle',p:0,len:0,ang:-.6,tgt:null},saved:[]});sirenStart()},
  nozzle(S){const a=Math.atan2(S.aim[1]-(912-210),S.aim[0]-(S.ffX+10));return[S.ffX+10+Math.cos(a)*150,912-210+Math.sin(a)*150,a]},
  down(S,px,py){if(S.phase!=='play'||S.done)return;
    const tr=S.trapped.find(q=>!q.saved&&hit(px,py,S.B.wins[q.w]));if(tr){if(S.lad.st==='idle'){S.lad={st:'out',p:0,tgt:tr};sfx.pick();tone(180,0,1.2,'sawtooth',.03,240)}return}
    S.press=true;S.aim=[px,py];noiseStart(2200,.6,.07)},
  move(S,px,py,pr){if(pr&&S.press)S.aim=[px,py]},
  up(S){S.press=false;noiseStop()},
  frame(x,S,dt,t){S.t+=dt;const B=S.B;S.ffX=S.truckX+440;
    if(S.phase==='in'){const p=Math.min(1,S.t/2.4);S.truckX=lerp(-500,300,1-Math.pow(1-p,3));if(p>=1){S.phase='play';sirenStop();say(S.trapped.length?'יש אנשים לכודים! מכבים את האש ומחלצים עם הסולם':'מכבים את האש!')}}
    const[nx,ny,na]=this.nozzle(S);
    if(S.press&&S.phase==='play'){for(let i=0;i<5;i++){const T=.5+Math.random()*.06,g=1500,tx=S.aim[0]+(Math.random()-.5)*26,ty=S.aim[1]+(Math.random()-.5)*26;S.water.push({x:nx,y:ny,vx:(tx-nx)/T,vy:(ty-ny)/T-.5*g*T,g,life:T,tx,ty})}}
    S.water.forEach(p=>{p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.life<=0){S.fires.forEach(f=>{if(f.hp>0&&Math.abs(p.tx-f.cx)<92&&Math.abs(p.ty-f.cy)<105){f.hp-=.0075;f.hitT=t;if(f.hp<=0){f.hp=0;this.out(S,f)}}});
      if(Math.random()<.4)for(let k=0;k<2;k++)S.steam.push({x:p.x,y:p.y,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,life:.5,r:4})}});
    S.water=S.water.filter(p=>p.life>0);
    S.fires.forEach(f=>{if(f.hp<=0)return;if(t-(f.hitT||0)>1.2)f.hp=Math.min(1,f.hp+B.L.regen*dt);const w=B.wins[f.w];const n=Math.ceil(dt*70*f.hp*1.3);
      for(let i=0;i<n;i++)S.flame.push({x:w[0]+10+Math.random()*(w[2]-20),y:w[1]+w[3]*.78,vx:(Math.random()-.5)*30,vy:-130-Math.random()*140,life:.6+Math.random()*.5,max:1.1,r:(16+Math.random()*22)*(.5+f.hp*.6)});
      if(Math.random()<dt*12*f.hp)S.smoke.push({x:w[0]+w[2]/2+(Math.random()-.5)*40,y:w[1]-40,vx:-14+Math.random()*30,vy:-70-Math.random()*40,life:3.2,r:30});
      if(Math.random()<dt*14*f.hp)S.sparks.push({x:w[0]+Math.random()*w[2],y:w[1],vx:(Math.random()-.5)*120,vy:-160-Math.random()*160,life:1+Math.random()})});
    [S.flame,S.smoke,S.steam,S.sparks].forEach(A=>A.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(A===S.sparks)p.vx+=Math.sin(t*3+p.y*.05)*8;p.r=(p.r||0)+dt*(A===S.smoke?24:A===S.steam?30:A===S.flame?-8:0)}));
    S.flame=S.flame.filter(p=>p.life>0&&p.r>1);S.smoke=S.smoke.filter(p=>p.life>0);S.steam=S.steam.filter(p=>p.life>0);S.sparks=S.sparks.filter(p=>p.life>0);
    // ladder rescue
    const Ld=S.lad,base=[S.truckX-120,668];if(Ld.st!=='idle'){const w=B.wins[Ld.tgt.w];const tx=w[0]+w[2]/2,ty=w[1]+w[3]+26;const full=Math.hypot(tx-base[0],ty-base[1]),ang=Math.atan2(ty-base[1],tx-base[0]);
      if(Ld.st==='out'){Ld.p=Math.min(1,Ld.p+dt/1.6);if(Ld.p>=1){Ld.st='board';Ld.bt=0}}
      else if(Ld.st==='board'){Ld.bt+=dt;if(Ld.bt>.9){Ld.st='back';Ld.tgt.saved=true;Ld.carry=Ld.tgt;say('תודה! הצלת אותי!')}}
      else if(Ld.st==='back'){Ld.p=Math.max(0,Ld.p-dt/1.6);if(Ld.p<=0){Ld.st='idle';S.saved.push(Ld.carry);Ld.carry=null;sfx.snap();this.check(S)}}
      Ld.ang=lerp(-.25,ang,ease(Math.min(1,Ld.p*1.6)));Ld.len=lerp(260,full,ease(Ld.p))}
    // ----- draw -----
    layerDraw(x,'bg',xx=>fireStatic(xx,S.lv));
    x.save();x.globalCompositeOperation='lighter';S.fires.forEach(f=>{if(f.hp<=0)return;const fl=.85+.15*Math.sin(t*13+f.w);x.fillStyle=rg(x,f.cx,f.cy,10,340,[[0,`rgba(255,120,30,${.35*f.hp*fl})`],[1,'rgba(255,80,0,0)']]);x.fillRect(f.cx-340,f.cy-340,680,680)});x.restore();
    B.wins.forEach((w,i)=>drawWindowF(x,w,S.fires.find(f=>f.w===i),t,S.trapped.find(q=>q.w===i&&!q.saved&&!(S.lad.st==='board'&&S.lad.tgt===q&&S.lad.bt>.45))));
    S.smoke.forEach(p=>Cp(x,p.x,p.y,p.r,rg(x,p.x,p.y,p.r*.1,p.r,[[0,`rgba(40,36,38,${.34*p.life/3.2})`],[1,'rgba(40,36,38,0)']])));
    x.save();x.globalCompositeOperation='lighter';S.flame.forEach(p=>{const k=p.life/p.max;const c=k>.7?'255,236,170':k>.4?'255,140,30':'210,50,10';x.save();x.translate(p.x,p.y);x.scale(.8,1.7);x.fillStyle=rg(x,0,0,0,p.r,[[0,`rgba(${c},${.6*k})`],[1,`rgba(${c},0)`]]);x.fillRect(-p.r,-p.r,p.r*2,p.r*2);x.restore()});
    S.sparks.forEach(p=>Cp(x,p.x,p.y,2,`rgba(255,200,90,${Math.min(1,p.life)})`));x.restore();
    S.steam.forEach(p=>Cp(x,p.x,p.y,p.r,`rgba(230,235,240,${.45*p.life})`));
    // truck, ladder, firefighter
    if(Ld.st!=='idle'){ladderDraw(x,base[0],base[1],Ld.ang,Ld.len,true);if(Ld.st==='back'||(Ld.st==='board'&&Ld.bt>.45)){const ex=base[0]+Math.cos(Ld.ang)*Ld.len,ey=base[1]+Math.sin(Ld.ang)*Ld.len;x.save();x.translate(ex,ey+4);x.scale(.36,.36);drawPersonAny(x,Ld.tgt.p,1,false);x.restore()}}
    x.save();x.translate(S.truckX,940);x.scale(.62,.62);drawVehicle(x,'fire',S.truckX/50);x.restore();
    {const fl=Math.floor(t*5)%2;const lx=S.truckX+300,ly=674;[[0,'255,50,50'],[34,'60,130,255']].forEach(([o,c],k)=>{const on=(fl+k)%2;Cp(x,lx+o,ly,8,`rgba(${c},.95)`);if(on){x.save();x.globalCompositeOperation='lighter';Cp(x,lx+o,ly,90,rg(x,lx+o,ly,2,90,[[0,`rgba(${c},.35)`],[1,`rgba(${c},0)`]]));x.restore()}})}
    if(S.phase!=='in'){x.beginPath();x.moveTo(S.truckX+120,880);x.bezierCurveTo(S.truckX+260,940,S.ffX-80,940,S.ffX-10,870);x.strokeStyle='#d8c9a0';x.lineWidth=10;x.stroke();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.stroke();
      firefighter(x,S.ffX,912,na)}
    x.save();S.water.forEach(p=>Cp(x,p.x,p.y,5.5,'rgba(190,225,255,.55)'));x.restore();
    S.saved.forEach((q,i)=>{x.save();x.translate(S.truckX+520+i*70,912);x.scale(.42,.42);drawPersonAny(x,q.p,1,false);x.restore()});
    if(S.phase==='play'&&!S.press&&!S.done&&Ld.st==='idle'){const tr=S.trapped.find(q=>!q.saved);const f=S.fires.find(f=>f.hp>0);const a=.5+.5*Math.sin(t*5);
      if(f){x.save();x.beginPath();x.arc(f.cx,f.cy,70+a*10,0,TAU);x.strokeStyle=`rgba(255,255,255,${.35+.4*a})`;x.lineWidth=5;x.setLineDash([16,12]);x.stroke();x.restore()}
      else if(tr){const w=B.wins[tr.w];glowRect(x,w[0]-12,w[1]-12,w[2]+24,w[3]+24,t)}}
    const left=S.fires.filter(f=>f.hp>0).length;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;RRp(x,1180,64,330,64,32,'rgba(10,8,8,.7)');x.restore();
    S.fires.forEach((f,i)=>{const fx=1214+i*32;x.save();x.translate(fx,96);x.beginPath();x.moveTo(0,15);x.bezierCurveTo(-15,9,-13,-6,-2,-19);x.bezierCurveTo(0,-8,8,-10,10,-15);x.bezierCurveTo(17,0,13,13,0,15);x.fillStyle=f.hp>0?'#ff7a1a':'rgba(255,255,255,.22)';x.fill();x.restore()});
    S.trapped.forEach((q,i)=>{const px=1214+(S.fires.length+i)*32+10;Cp(x,px,88,8,q.saved?'#2ecc71':'rgba(255,255,255,.35)');RRp(x,px-9,97,18,16,6,q.saved?'#2ecc71':'rgba(255,255,255,.35)')});
    if(S.done)textOut(x,S.trapped.length?'כל האש כבויה וכולם ניצלו!':'כל האש כבויה!',800,180,50,'#fff','rgba(0,0,0,.5)');
  },
  check(S){if(!S.done&&S.fires.every(f=>f.hp<=0)&&S.trapped.every(q=>q.saved)){S.done=true;S.press=false;noiseStop();setTimeout(()=>{if(P&&P.st===S)finishLevel()},1800);say(praise('win'))}},
  out(S,f){tone(900,0,.35,'sine',.06,200);const w=S.B.wins[f.w];for(let i=0;i<30;i++)S.steam.push({x:w[0]+Math.random()*w[2],y:w[1]+Math.random()*w[3],vx:(Math.random()-.5)*80,vy:-80-Math.random()*120,life:1,r:10});
    const left=S.fires.filter(q=>q.hp>0).length;if(left>0)say(left===1?'עוד אחת!':praise('small'));else if(S.trapped.some(q=>!q.saved))say('עכשיו מחלצים עם הסולם! לוחצים על מי שבחלון');this.check(S)},
  stop(S){noiseStop();sirenStop()}
};
let sirenT=null;function sirenStart(){sirenStop();if(muted)return;let k=0;const beep=()=>{tone(k%2?660:880,0,.42,'triangle',.05);k++};beep();sirenT=setInterval(beep,450)}
function sirenStop(){if(sirenT){clearInterval(sirenT);sirenT=null}}

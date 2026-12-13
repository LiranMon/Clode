/* ================= spot the difference ================= */
const SPOT_N=[3,4,5,5,6];
const PAL={wall:['#e9d8bc','#d9c2a5','#c9d6d8','#efd9a8','#d8b8ad'],aw:['#b53a2e','#2a6f4e','#2c4f80','#c47a1d'],door:['#2e4a62','#6b2e2a','#2e5a3b','#4b3a2a'],car:['#b8231f','#1f4f8a','#d9d9d4','#2b2b2b','#c9a227','#2e6b4a'],shirt:SHIRTS,cur:['#b03a3a','#e6dcc6','#3a6b9a','#7a9a50']};
function spotScene(seed){const r=rng(seed);const pk=a=>a[Math.floor(r()*a.length)];const p=makePerson(Math.floor(r()*999));p.kid=false;
  return{wall:pk(PAL.wall),aw:pk(PAL.aw),door:pk(PAL.door),car:{c:pk(PAL.car),k:r()<.5?'hatch':'jeep',on:true},p,cur:[pk(PAL.cur),pk(PAL.cur),pk(PAL.cur)],
    lit:[r()<.5,true,r()<.5,false,true,r()<.5],ac:true,dish:true,pot:true,cat:true,lamp:true,cakes:3,hyd:'#b8231f',tl:'red',bird:true,plane:true,bin:true,sign:true,clock:true,bike:true,cloud:true}}
const SPOT_DIFFS=[
  [D=>{D.wall=PAL.wall.find(c=>c!==D.wall)},D=>[110,330,80]],
  [D=>{D.aw=PAL.aw.find(c=>c!==D.aw)},D=>[560,300,70]],
  [D=>{D.door=PAL.door.find(c=>c!==D.door)},D=>[730,400,45]],
  [D=>{D.car.c=PAL.car.find(c=>c!==D.car.c)},D=>[470,540,70]],
  [D=>{D.p.shirt=SHIRTS.find(c=>c!==D.p.shirt)},D=>[300,478,36]],
  [D=>{D.p.glasses=!D.p.glasses},D=>[300,425,28]],
  [D=>{D.cur[1]=PAL.cur.find(c=>c!==D.cur[1])},D=>[180,145,40]],
  [D=>{D.lit[3]=true},D=>[70,245,40]],
  [D=>{D.ac=false},D=>[245,230,35]],
  [D=>{D.dish=false},D=>[55,48,34]],
  [D=>{D.pot=false},D=>[190,290,35]],
  [D=>{D.cat=false},D=>[72,175,30]],
  [D=>{D.lamp=false},D=>[335,212,32]],
  [D=>{D.cakes=2},D=>[630,390,40]],
  [D=>{D.hyd='#d4a514'},D=>[30,470,30]],
  [D=>{D.tl='green'},D=>[785,300,30]],
  [D=>{D.bird=false},D=>[640,180,30]],
  [D=>{D.plane=false},D=>[520,60,40]],
  [D=>{D.bin=false},D=>[660,460,30]],
  [D=>{D.clock=false},D=>[680,215,30]],
  [D=>{D.bike=false},D=>[415,462,40]],
  [D=>{D.cloud=false},D=>[450,110,50]]
];
function drawSpot(x,D){
  // golden-hour sky
  x.fillStyle=lg(x,0,0,0,420,[[0,'#3d6fa8'],[.55,'#a9c3d8'],[1,'#f4d7a8']]);x.fillRect(0,0,800,600);
  if(D.cloud){x.save();x.filter='blur(6px)';[[400,110,90,22],[470,98,70,26],[520,115,80,18]].forEach(([a,b,w,h])=>Ep(x,a,b,w,h,0,'rgba(255,245,235,.75)'));x.restore()}
  x.save();x.filter='blur(5px)';Ep(x,700,70,110,14,0,'rgba(255,240,230,.55)');x.restore();
  if(D.plane){x.save();x.translate(520,60);x.fillStyle='#e8ecf0';RRp(x,-22,-3,44,6,3,'#eef1f4');x.beginPath();x.moveTo(-2,0);x.lineTo(-12,-12);x.lineTo(-6,-12);x.lineTo(8,0);x.closePath();x.fill();x.beginPath();x.moveTo(-2,0);x.lineTo(-12,12);x.lineTo(-6,12);x.lineTo(8,0);x.fill();x.restore();x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=2;x.beginPath();x.moveTo(498,60);x.lineTo(380,66);x.stroke()}
  // far buildings
  const r=rng(77);for(let i=0;i<9;i++){const bx=i*95-20,bh=120+r()*90;x.fillStyle=`rgb(${120+r()*20},${130+r()*20},${150+r()*20})`;x.fillRect(bx,300-bh+120,90,bh)}
  // left apartment building
  x.fillStyle=lg(x,0,0,270,0,[[0,mixHex(D.wall,'#000000',.12)],[1,D.wall]]);x.fillRect(0,60,270,410);
  x.save();x.beginPath();x.rect(0,60,270,410);x.clip();tex(x,'soft',[0,60,270,410],.5,'overlay');tex(x,'grain',[0,60,270,410],.25,'overlay');x.fillStyle=lg(x,0,380,0,470,[[0,'rgba(0,0,0,0)'],[1,'rgba(40,30,20,.25)']]);x.fillRect(0,380,270,90);x.restore();
  RRp(x,-6,52,282,14,2,mixHex(D.wall,'#000000',.3));
  const W=(i,wx,wy)=>{RRp(x,wx-5,wy-5,70,86,2,'#f4f1ea');x.fillStyle=D.lit[i]?lg(x,0,wy,0,wy+76,[[0,'#ffd892'],[1,'#e8a95a']]):lg(x,0,wy,0,wy+76,[[0,'#3b4d62'],[1,'#6a7f94']]);x.fillRect(wx,wy,60,76);
    if(i<3){x.fillStyle=D.cur[i];x.fillRect(wx,wy,14,76);x.fillRect(wx+46,wy,14,76);x.fillStyle='rgba(0,0,0,.18)';for(let k=0;k<3;k++){x.fillRect(wx+3+k*4,wy,1.5,76);x.fillRect(wx+49+k*4,wy,1.5,76)}}
    x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.moveTo(wx+16,wy);x.lineTo(wx+34,wy);x.lineTo(wx+16,wy+30);x.fill();x.fillStyle='#f4f1ea';x.fillRect(wx+28,wy,4,76);RRp(x,wx-9,wy+76,78,8,2,'#d8d2c4')};
  W(0,30,110);W(1,150,110);W(3,30,210);W(4,150,210);W(5,30,320);W(2,150,320);
  if(D.cat){x.save();x.translate(70,186);Ep(x,0,0,14,10,0,'#3a3a3a');Cp(x,10,-10,8,'#3a3a3a');x.beginPath();x.moveTo(5,-15);x.lineTo(7,-24);x.lineTo(11,-16);x.moveTo(11,-16);x.lineTo(16,-23);x.lineTo(16,-13);x.fillStyle='#3a3a3a';x.fill();Cp(x,13,-11,1.6,'#d4e157');x.beginPath();x.moveTo(-13,2);x.quadraticCurveTo(-24,10,-18,22);x.strokeStyle='#3a3a3a';x.lineWidth=4;x.stroke();x.restore()}
  if(D.pot){RRp(x,168,282,44,20,3,'#a0522d');for(let k=0;k<12;k++){const fx=172+k*3.3,fy=272-Math.sin(k)*6;Cp(x,fx,fy,5,k%3?'#3f7f3a':'#e85a7a')}}
  if(D.ac){RRp(x,220,210,46,36,3,lg(x,0,210,0,246,[[0,'#f2f2f0'],[1,'#bcbcb8']]));x.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<5;k++)x.fillRect(224,216+k*5,38,1.5);Cp(x,252,236,6,'#9a9a96')}
  if(D.dish){x.save();x.translate(60,58);x.fillStyle='#777';x.fillRect(-2,-10,4,12);x.rotate(-.5);Ep(x,0,-18,18,9,0,lg(x,-18,0,18,0,[[0,'#d9dde0'],[1,'#9aa1a6']]));x.restore()}
  RRp(x,95,400,60,70,3,lg(x,0,400,0,470,[[0,'#5b3d26'],[1,'#3a2616']]));x.fillStyle='rgba(255,220,160,.5)';x.fillRect(102,407,46,20);
  // street lamp
  x.fillStyle='#2c3034';x.fillRect(346,220,7,260);if(D.lamp){x.beginPath();x.moveTo(349,222);x.quadraticCurveTo(349,200,330,198);x.strokeStyle='#2c3034';x.lineWidth=5;x.stroke();RRp(x,318,196,22,10,3,'#2c3034');Ep(x,329,208,9,4,0,'#ffe9a8')}
  // right shop (brick)
  x.save();x.beginPath();x.rect(380,170,420,300);x.clip();x.fillStyle='#8a4a34';x.fillRect(380,170,420,300);const q=rng(4);for(let row=0;row*14<300;row++)for(let c=-1;c*30<420;c++){x.fillStyle=mixHex('#9b543a',q()<.5?'#000000':'#ffffff',q()*.18);x.fillRect(380+c*30+(row%2?15:0)+1,170+row*14+1,28,12)}
  tex(x,'soft',[380,170,420,300],.35,'overlay');x.restore();RRp(x,374,162,432,12,2,'#5e5650');
  if(D.clock){Cp(x,680,215,16,'#2b2b2b');Cp(x,680,215,13,'#f4f1ea');x.strokeStyle='#222';x.lineWidth=2;x.beginPath();x.moveTo(680,215);x.lineTo(680,206);x.moveTo(680,215);x.lineTo(687,218);x.stroke()}
  if(D.bird){x.save();x.translate(640,176);Ep(x,0,0,9,6,0,'#6c6c72');Cp(x,7,-5,4.5,'#6c6c72');x.beginPath();x.moveTo(11,-5);x.lineTo(15,-4);x.lineTo(11,-3);x.fillStyle='#d4a514';x.fill();x.restore()}
  if(D.sign){RRp(x,420,190,220,44,6,'#1f2a33');textOut(x,'מאפייה',530,212,26,'#f5e6c8','rgba(0,0,0,0)')}
  // shop window
  RRp(x,412,290,280,170,3,'#3b3530');x.fillStyle=lg(x,0,296,0,454,[[0,'#f6dfb2'],[1,'#c99a5a']]);x.fillRect(418,296,268,158);
  RRp(x,430,410,244,10,2,'#e8e4dc');for(let k=0;k<D.cakes;k++){const cx=470+k*80;Ep(x,cx,402,30,10,0,'#fdfbf6');RRp(x,cx-26,376,52,26,6,lg(x,0,376,0,402,[[0,'#f1c27d'],[1,'#a86a32']]));RRp(x,cx-26,374,52,8,4,'#fff3e0');Cp(x,cx,368,5,'#c0392b')}
  x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.moveTo(440,296);x.lineTo(500,296);x.lineTo(430,454);x.lineTo(418,454);x.fill();
  // striped awning
  x.save();x.beginPath();x.moveTo(400,246);x.lineTo(704,246);x.lineTo(720,290);x.lineTo(384,290);x.closePath();x.clip();for(let k=0;k<12;k++){x.fillStyle=k%2?D.aw:'#f2efe8';x.fillRect(384+k*28,246,28,44)}x.fillStyle=lg(x,0,246,0,290,[[0,'rgba(0,0,0,.2)'],[1,'rgba(255,255,255,.1)']]);x.fillRect(384,246,340,44);x.restore();
  for(let k=0;k<12;k++){x.beginPath();x.arc(398+k*28,290,14,0,Math.PI);x.fillStyle=k%2?D.aw:'#f2efe8';x.fill()}
  // door
  RRp(x,705,330,62,140,3,lg(x,0,330,0,470,[[0,mixHex(D.door,'#ffffff',.12)],[1,mixHex(D.door,'#000000',.3)]]));x.fillStyle='rgba(200,220,240,.45)';x.fillRect(713,340,46,60);Cp(x,757,410,3.5,'#d4af37');
  // traffic light
  x.fillStyle='#2b2f33';x.fillRect(782,290,8,190);RRp(x,772,250,28,66,6,'#1d2124');Cp(x,786,264,8,D.tl==='red'?'#ff3b30':'#4a1714');Cp(x,786,284,8,'#3a3214');Cp(x,786,304,8,D.tl==='green'?'#34c759':'#123018');
  // sidewalk + road
  x.fillStyle=lg(x,0,470,0,515,[[0,'#b9b4ab'],[1,'#9e998f']]);x.fillRect(0,470,800,45);x.strokeStyle='rgba(0,0,0,.12)';x.lineWidth=1.5;for(let k=0;k<20;k++){x.beginPath();x.moveTo(k*44,470);x.lineTo(k*44-10,515);x.stroke()}
  x.fillStyle='#7d786f';x.fillRect(0,512,800,8);x.fillStyle=lg(x,0,520,0,600,[[0,'#3b3e42'],[1,'#2a2c30']]);x.fillRect(0,520,800,80);x.save();x.beginPath();x.rect(0,520,800,80);x.clip();tex(x,'grain',[0,520,800,80],.3,'overlay');x.restore();
  x.fillStyle='rgba(255,255,255,.6)';for(let k=0;k<6;k++)x.fillRect(20+k*150,580,80,5);
  // hydrant, bin, bike
  {const c=D.hyd;RRp(x,20,448,20,32,5,lg(x,20,0,40,0,[[0,mixHex(c,'#000000',.35)],[.5,c],[1,mixHex(c,'#000000',.35)]]));RRp(x,16,444,28,7,3,mixHex(c,'#000000',.2));Cp(x,30,442,6,c)}
  if(D.bin){RRp(x,648,436,28,46,4,lg(x,648,0,676,0,[[0,'#2f4f3a'],[.5,'#4b7a5b'],[1,'#2f4f3a']]));RRp(x,645,432,34,7,3,'#23392b')}
  if(D.bike){x.save();x.strokeStyle='#1b1b1b';x.lineWidth=3;[[392,474],[438,474]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,16,0,TAU);x.stroke()});x.strokeStyle='#2c7fb8';x.lineWidth=4;x.beginPath();x.moveTo(392,474);x.lineTo(408,452);x.lineTo(430,452);x.lineTo(438,474);x.moveTo(408,452);x.lineTo(416,474);x.lineTo(392,474);x.moveTo(430,452);x.lineTo(428,442);x.stroke();RRp(x,402,446,14,5,2,'#1b1b1b');x.restore()}
  // person
  x.save();x.translate(300,505);x.scale(.24,.24);RRp(x,-60,0,50,190,20,'#33363b');RRp(x,10,0,50,190,20,'#33363b');x.translate(0,0);drawPersonAny(x,D.p,1,false);x.restore();
  // car
  if(D.car.on){x.save();x.translate(470,586);x.scale(.24,.24);drawVehicle(x,D.car.k,0,0,D.car.c);x.restore()}
  // warm light
  x.fillStyle=lg(x,0,0,800,0,[[0,'rgba(255,190,120,.10)'],[1,'rgba(40,60,110,.10)']]);x.fillRect(0,0,800,600);
}
const SPANEL=[[16,190,775,581],[809,190,775,581]];
GAMES.spot={name:'מצא את ההבדלים',sub:'מחפשים מה שונה בין שתי התמונות',edge:'#16a085',W:1600,H:1000,levels:SPOT_N.map(n=>`${n} הבדלים`),
  cover(x,lv){const D=spotScene(lv*13+5);x.fillStyle='#1d3b36';x.fillRect(0,0,640,480);x.save();x.translate(8,123);x.scale(.39,.39);drawSpot(x,D);x.restore();const D2=spotScene(lv*13+5);SPOT_DIFFS[1][0](D2);SPOT_DIFFS[3][0](D2);x.save();x.translate(324,123);x.scale(.39,.39);drawSpot(x,D2);x.restore()},
  start(S,lv){const seed=Math.floor(Math.random()*1e6);const A=spotScene(seed),B=spotScene(seed);const n=SPOT_N[lv];const pick2=shuffle(SPOT_DIFFS.map((_,i)=>i));const diffs=[];
    for(const i of pick2){if(diffs.length>=n)break;const[pos]=[SPOT_DIFFS[i][1](A)];if(diffs.some(d=>Math.hypot(d.x-pos[0],d.y-pos[1])<d.r+pos[2]))continue;SPOT_DIFFS[i][0](B);diffs.push({x:pos[0],y:pos[1],r:Math.max(40,pos[2]),found:false})}
    Object.assign(S,{A,B,diffs,miss:[],idle:0,lv});$('#playProg').textContent=`· נמצאו 0 מתוך ${diffs.length}`;say('מצא את ההבדלים')},
  down(S,px,py){if(S.done)return;S.idle=0;for(const[i,R]of SPANEL.entries()){if(hit(px,py,R)){const sx=(px-R[0])/R[2]*800,sy=(py-R[1])/R[3]*600;
      const d=S.diffs.find(d=>!d.found&&Math.hypot(sx-d.x,sy-d.y)<d.r+18);if(d){d.found=true;d.t=0;sfx.snap();const n=S.diffs.filter(q=>q.found).length;$('#playProg').textContent=`· נמצאו ${n} מתוך ${S.diffs.length}`;
        if(n===S.diffs.length){S.done=true;setTimeout(()=>{if(P&&P.st===S)finishLevel()},900)}else say(praise('small'))}
      else{S.miss.push({x:px,y:py,t:0});sfx.miss()}return}}},
  frame(x,S,dt,t){S.idle+=dt;const V=P.V;x.fillStyle=lg(x,0,V.y,0,V.y+V.h,[[0,'#1d3b36'],[1,'#0f2420']]);x.fillRect(V.x,V.y,V.w,V.h);
    SPANEL.forEach((R,i)=>{x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=24;x.shadowOffsetY=8;RRp(x,R[0]-6,R[1]-6,R[2]+12,R[3]+12,18,'#f5efe2');x.restore();
      const spr=sprite('panel'+i,800,600,xx=>drawSpot(xx,i?S.B:S.A),R[2]/800);x.save();rrPath(x,R[0],R[1],R[2],R[3],12);x.clip();x.drawImage(spr,R[0],R[1],R[2],R[3]);x.restore()});
    S.diffs.forEach(d=>{if(d.found){d.t+=dt;const p=Math.min(1,d.t*4);SPANEL.forEach(R=>{const cx=R[0]+d.x/800*R[2],cy=R[1]+d.y/600*R[3],rr=(d.r*.97)*(1.4-.4*p);x.save();x.beginPath();x.arc(cx,cy,rr,0,TAU);x.strokeStyle='#2ecc71';x.lineWidth=7;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=6;x.stroke();x.restore()})}});
    if(S.idle>12&&!S.done){const d=S.diffs.find(d=>!d.found);if(d){const R=SPANEL[1];const a=.5+.5*Math.sin(t*4);x.save();x.beginPath();x.arc(R[0]+d.x/800*R[2],R[1]+d.y/600*R[3],d.r+20,0,TAU);x.fillStyle=`rgba(255,255,200,${.18*a})`;x.fill();x.restore()}}
    S.miss.forEach(m=>{m.t+=dt;const a=1-m.t/.7;if(a<=0)return;x.save();x.translate(m.x,m.y);x.rotate(.785);x.fillStyle=`rgba(231,76,60,${a})`;x.fillRect(-22,-5,44,10);x.fillRect(-5,-22,10,44);x.restore()});S.miss=S.miss.filter(m=>m.t<.7);
    // found markers
    S.diffs.forEach((d,i)=>{const cx=800-(S.diffs.length-1)*30+i*60;Cp(x,cx,128,20,d.found?'#2ecc71':'rgba(255,255,255,.2)');if(d.found){x.beginPath();x.moveTo(cx-9,128);x.lineTo(cx-2,135);x.lineTo(cx+10,121);x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';x.stroke()}})},
  stop(S){}
};

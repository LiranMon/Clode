/* ================= spot the difference ================= */
const SPOT_N=[3,4,5,5,6];
const PAL={house:['#e8d5b7','#f2c6a0','#cfe0e8','#f7e3a1','#d9b8c4'],roof:['#a5432f','#5d6d7e','#7b4a2c','#2e5e4e'],door:['#2e86de','#c0392b','#27ae60','#8e44ad','#f39c12'],car:['#d6312b','#2e86de','#f1c40f','#27ae60','#8e44ad','#ecf0f1'],flower:['#e74c3c','#f1c40f','#9b59b6','#ff7eb6','#ffffff'],balloon:['#e74c3c','#3498db','#f1c40f','#2ecc71']};
function spotScene(seed){const r=rng(seed);const pk=a=>a[Math.floor(r()*a.length)];
  return{sun:{on:true,x:110+r()*80,c:'#ffd54f'},clouds:[{x:300,y:90,s:1,on:true},{x:600,y:60,s:.8,on:true}],
    house:{x:360+r()*60,body:pk(PAL.house),roof:pk(PAL.roof),door:pk(PAL.door),chim:true,win3:false,cat:r()<.5},
    tree:{x:110,apples:true},pine:{x:690,on:true},car:{x:560,c:pk(PAL.car),on:true},
    flowers:{c:pk(PAL.flower),c2:pk(PAL.flower)},balloon:{x:520+r()*80,y:150,c:pk(PAL.balloon),on:true},
    bird:{on:true,x:250,y:170},kite:{on:true,c:'#e67e22'},mailbox:{on:true,c:'#2e86de'},ball:{on:true,c:'#e74c3c'},sign:{round:true},fence:{gap:false}}}
const SPOT_DIFFS=[
  [D=>{D.sun.on=false},D=>[D.sun.x,90,60]],
  [D=>{D.clouds[1].on=false},D=>[600,60,70]],
  [D=>{D.house.body=PAL.house.find(c=>c!==D.house.body)},D=>[D.house.x+20,390,90]],
  [D=>{D.house.roof=PAL.roof.find(c=>c!==D.house.roof)},D=>[D.house.x,265,80]],
  [D=>{D.house.door=PAL.door.find(c=>c!==D.house.door)},D=>[D.house.x+60,440,45]],
  [D=>{D.house.chim=false},D=>[D.house.x+70,215,40]],
  [D=>{D.tree.apples=false},D=>[110,300,80]],
  [D=>{D.pine.on=false},D=>[690,350,70]],
  [D=>{D.car.c=PAL.car.find(c=>c!==D.car.c)},D=>[D.car.x,480,80]],
  [D=>{D.balloon.c=PAL.balloon.find(c=>c!==D.balloon.c)},D=>[D.balloon.x,D.balloon.y,45]],
  [D=>{D.balloon.on=false},D=>[D.balloon.x,D.balloon.y,45]],
  [D=>{D.bird.on=false},D=>[D.bird.x,D.bird.y,35]],
  [D=>{D.kite.on=false},D=>[700,120,50]],
  [D=>{D.mailbox.on=false},D=>[240,455,40]],
  [D=>{D.ball.c='#3498db'},D=>[300,540,30]],
  [D=>{D.flowers.c=PAL.flower.find(c=>c!==D.flowers.c&&c!==D.flowers.c2)},D=>[110,550,60]],
  [D=>{D.house.win3=true},D=>[D.house.x-70,420,42]],
  [D=>{D.sign.round=false},D=>[770,420,35]],
  [D=>{D.house.cat=!D.house.cat},D=>[D.house.x+40,320,40]]
];
function drawSpot(x,D){
  x.fillStyle=lg(x,0,0,0,420,[[0,'#6fb7ff'],[1,'#d8f0ff']]);x.fillRect(0,0,800,600);
  if(D.sun.on){Cp(x,D.sun.x,90,70,'rgba(255,230,120,.3)');Cp(x,D.sun.x,90,46,rg(x,D.sun.x,90,4,46,[[0,'#fff8d0'],[1,'#ffc82e']],-10,-10))}
  D.clouds.forEach(c=>{if(!c.on)return;x.save();x.translate(c.x,c.y);x.scale(c.s,c.s);[[-40,8,30],[0,-6,40],[40,8,30],[10,14,30]].forEach(([a,b,rr])=>Cp(x,a,b,rr,rg(x,a,b,2,rr,[[0,'#ffffff'],[1,'#e6eef5']],-6,-8)));x.restore()});
  if(D.kite.on){x.beginPath();x.moveTo(700,80);x.lineTo(735,120);x.lineTo(700,170);x.lineTo(668,120);x.closePath();x.fillStyle=lg(x,668,0,735,0,[[0,D.kite.c],[1,mixHex(D.kite.c,'#000000',.25)]]);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1.5;x.beginPath();x.moveTo(700,170);x.quadraticCurveTo(680,300,740,420);x.stroke()}
  if(D.bird.on){x.beginPath();x.moveTo(D.bird.x-22,D.bird.y);x.quadraticCurveTo(D.bird.x-10,D.bird.y-14,D.bird.x,D.bird.y);x.quadraticCurveTo(D.bird.x+10,D.bird.y-14,D.bird.x+22,D.bird.y);x.strokeStyle='#2c3e50';x.lineWidth=4;x.lineCap='round';x.stroke()}
  // ground
  x.fillStyle=lg(x,0,400,0,600,[[0,'#7cc95b'],[1,'#3f8f3a']]);x.beginPath();x.moveTo(0,410);x.quadraticCurveTo(400,380,800,412);x.lineTo(800,600);x.lineTo(0,600);x.fill();
  x.fillStyle='#8f969c';x.fillRect(0,500,800,40);x.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<8;i++)x.fillRect(20+i*110,518,50,5);
  // fence
  for(let i=0;i<22;i++){if(D.fence.gap&&i>=10&&i<=12)continue;const fx=i*38;RRp(x,fx+4,440,14,58,4,'#f5f0e6')}x.fillStyle='#e8e0d0';x.fillRect(0,458,800,7);x.fillRect(0,480,800,7);
  // trees
  x.fillStyle='#6d4c33';x.fillRect(100,300,22,160);Cp(x,111,270,86,rg(x,111,270,10,86,[[0,'#7ed957'],[1,'#2e7d32']],-25,-25));
  if(D.tree.apples)[[70,250],[140,230],[110,300],[160,290],[80,310]].forEach(([a,b])=>Cp(x,a,b,11,rg(x,a,b,1,11,[[0,'#ff8a80'],[1,'#c62828']],-3,-3)));
  if(D.pine.on){x.fillStyle='#5d4037';x.fillRect(682,400,16,60);[0,1,2].forEach(i=>{x.beginPath();x.moveTo(690,250+i*45);x.lineTo(640-i*8,340+i*45);x.lineTo(740+i*8,340+i*45);x.closePath();x.fillStyle=lg(x,640,0,740,0,[[0,'#2e7d32'],[1,'#1b5e20']]);x.fill()})}
  // house
  const H=D.house,hx=H.x;if(H.chim){RRp(x,hx+50,190,40,70,3,'#8d6e63')}
  x.beginPath();x.moveTo(hx-140,280);x.lineTo(hx,180);x.lineTo(hx+140,280);x.closePath();x.fillStyle=lg(x,0,180,0,280,[[0,mixHex(H.roof,'#ffffff',.15)],[1,mixHex(H.roof,'#000000',.2)]]);x.fill();
  x.fillStyle=lg(x,hx-120,0,hx+120,0,[[0,mixHex(H.body,'#000000',.08)],[1,H.body]]);x.fillRect(hx-120,280,240,190);
  const win=(a,b)=>{RRp(x,a-4,b-4,58,58,3,'#ffffff');x.fillStyle=lg(x,0,b,0,b+50,[[0,'#8ec5ea'],[1,'#d4ecfa']]);x.fillRect(a,b,50,50);x.fillStyle='#fff';x.fillRect(a+23,b,4,50);x.fillRect(a,b+23,50,4)};
  win(hx-95,300);win(hx+10,300);if(H.win3)win(hx-95,395);
  if(H.cat){x.save();x.translate(hx+40,330);Cp(x,0,0,13,'#555');x.beginPath();x.moveTo(-11,-6);x.lineTo(-8,-20);x.lineTo(-2,-10);x.moveTo(11,-6);x.lineTo(8,-20);x.lineTo(2,-10);x.fillStyle='#555';x.fill();Cp(x,-5,-1,2.5,'#ffd54f');Cp(x,5,-1,2.5,'#ffd54f');x.restore()}
  RRp(x,hx+35,390,50,80,4,lg(x,0,390,0,470,[[0,mixHex(H.door,'#ffffff',.15)],[1,mixHex(H.door,'#000000',.25)]]));Cp(x,hx+76,432,4,'#ffd54f');
  // mailbox & sign
  if(D.mailbox.on){x.fillStyle='#555';x.fillRect(236,440,8,60);RRp(x,218,420,44,30,10,D.mailbox.c)}
  x.fillStyle='#777';x.fillRect(766,410,8,90);if(D.sign.round)Cp(x,770,410,24,'#e53935');else{x.beginPath();x.moveTo(770,384);x.lineTo(796,430);x.lineTo(744,430);x.closePath();x.fillStyle='#f1c40f';x.fill()}
  // car
  if(D.car.on){x.save();x.translate(D.car.x,530);x.scale(.2,.2);drawVehicle(x,'hatch',0,0,D.car.c);x.restore()}
  // balloon
  if(D.balloon.on){x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1.5;x.beginPath();x.moveTo(D.balloon.x,D.balloon.y+34);x.quadraticCurveTo(D.balloon.x+10,D.balloon.y+90,D.balloon.x-4,D.balloon.y+130);x.stroke();
    Ep(x,D.balloon.x,D.balloon.y,26,33,0,rg(x,D.balloon.x,D.balloon.y,2,33,[[0,mixHex(D.balloon.c,'#ffffff',.45)],[1,D.balloon.c]],-8,-10))}
  // flowers + ball
  for(let i=0;i<9;i++){const fx=40+i*18,fy=556+(i%2)*14,c=i%2?D.flowers.c2:D.flowers.c;x.fillStyle='#2e7d32';x.fillRect(fx-1,fy,3,20);for(let k=0;k<5;k++)Cp(x,fx+Math.cos(k*1.26)*6,fy+Math.sin(k*1.26)*6,5,c);Cp(x,fx,fy,3.5,'#ffd54f')}
  if(D.ball.on){Cp(x,300,550,18,rg(x,300,550,2,18,[[0,mixHex(D.ball.c,'#ffffff',.5)],[1,D.ball.c]],-5,-6));x.beginPath();x.arc(300,550,18,-.6,1.2);x.strokeStyle='#fff';x.lineWidth=3;x.stroke()}
}
const SPANEL=[[16,190,775,581],[809,190,775,581]];
GAMES.spot={name:'מצא את ההבדלים',sub:'מחפשים מה שונה בין שתי התמונות',edge:'#16a085',W:1600,H:1000,levels:SPOT_N.map(n=>`${n} הבדלים`),
  cover(x,lv){const D=spotScene(lv*13+5);x.fillStyle='#1d3b36';x.fillRect(0,0,640,480);x.save();x.translate(8,123);x.scale(.39,.39);drawSpot(x,D);x.restore();const D2=spotScene(lv*13+5);SPOT_DIFFS[2][0](D2);SPOT_DIFFS[8][0](D2);x.save();x.translate(324,123);x.scale(.39,.39);drawSpot(x,D2);x.restore()},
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

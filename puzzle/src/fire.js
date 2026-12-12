/* ================= firefighters ================= */
const FIRE_LV=[{floors:2,cols:2,fires:2,brick:'#b5643c',roof:true,regen:0},{floors:3,cols:3,fires:3,brick:'#9b4a2e',regen:0},{floors:3,cols:4,fires:4,brick:'#c9a27a',regen:.02},{floors:4,cols:4,fires:5,brick:'#8c5a3c',regen:.04},{floors:5,cols:4,fires:6,brick:'#a05b4a',regen:.05}];
function bldg(lv){const L=FIRE_LV[lv],ww=118,gx=60,gy=Math.min(48,Math.max(30,560/L.floors*.28)),wh=Math.min(140,(700-(L.roof?170:0)-90)/L.floors-gy);const W=L.cols*ww+(L.cols+1)*gx,H=L.floors*(wh+gy)+70;const X=1000-W/2+60,Y=860-H;const wins=[];
  for(let f=0;f<L.floors;f++)for(let c=0;c<L.cols;c++){const wx=X+gx+c*(ww+gx),wy=Y+40+f*(wh+gy);if(f===L.floors-1&&c===Math.floor(L.cols/2))continue;wins.push([wx,wy,ww,wh])}
  const dc=Math.floor(L.cols/2);return{X,Y,W,H,wins,L,door:[X+gx+dc*(ww+gx)+ww/2-60,860-180,120,180]}}
function fireStatic(x,lv){const V=P?P.V:{x:0,y:0,w:1600,h:1000};const B=bldg(lv);
  x.fillStyle=lg(x,0,V.y,0,700,[[0,'#ff9a5a'],[.5,'#ffc78a'],[1,'#ffe2b8']]);x.fillRect(V.x,V.y,V.w,860-V.y);
  Cp(x,250,520,90,'rgba(255,240,200,.5)');
  const r=rng(3);for(let i=-2;i<14;i++){const bw=90+r()*120,bh=180+r()*260,bx=V.x+i*140+r()*40;x.fillStyle=`rgba(${120+r()*30},${80+r()*30},${90+r()*30},.55)`;x.fillRect(bx,860-bh,bw,bh);
    x.fillStyle='rgba(255,230,160,.35)';for(let k=0;k<8;k++)x.fillRect(bx+12+(k%3)*28,860-bh+20+Math.floor(k/3)*40,14,20)}
  // main building
  x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=30;x.fillStyle=B.L.brick;x.fillRect(B.X,B.Y,B.W,B.H);x.restore();
  x.save();x.beginPath();x.rect(B.X,B.Y,B.W,B.H);x.clip();const q=rng(lv+9);for(let row=0;row*26<B.H;row++)for(let c=-1;c*56<B.W;c++){const bx=B.X+c*56+(row%2?28:0),by=B.Y+row*26;x.fillStyle=mixHex(B.L.brick,q()<.5?'#000000':'#ffffff',q()*.14);x.fillRect(bx+2,by+2,52,22)}
  x.fillStyle=lg(x,B.X,0,B.X+B.W,0,[[0,'rgba(0,0,0,.25)'],[.3,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.3)']]);x.fillRect(B.X,B.Y,B.W,B.H);x.restore();
  x.fillStyle='#6d6d6d';x.fillRect(B.X-14,B.Y-22,B.W+28,24);
  if(B.L.roof){x.beginPath();x.moveTo(B.X-40,B.Y);x.lineTo(B.X+B.W/2,B.Y-170);x.lineTo(B.X+B.W+40,B.Y);x.closePath();x.fillStyle=lg(x,0,B.Y-170,0,B.Y,[[0,'#8e3b2a'],[1,'#5e2419']]);x.fill();
    for(let i=1;i<6;i++){x.beginPath();x.moveTo(B.X-40+i*12,B.Y-i*28);x.lineTo(B.X+B.W+40-i*12,B.Y-i*28);x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=2;x.stroke()}}
  const[dx,dy,dw,dh]=B.door;RRp(x,dx-10,dy-10,dw+20,dh+10,6,'#e8e1d6');RRp(x,dx,dy,dw,dh,4,lg(x,0,dy,0,dy+dh,[[0,'#5a3a22'],[1,'#3a2414']]));Cp(x,dx+dw-20,dy+dh/2,6,'#d4af37');
  // ground
  x.fillStyle=lg(x,0,860,0,900,[[0,'#bdbdbd'],[1,'#9a9a9a']]);x.fillRect(V.x,860,V.w,40);x.fillStyle='#3d4247';x.fillRect(V.x,900,V.w,V.y+V.h-900);
  x.fillStyle='rgba(255,255,255,.7)';for(let i=-1;i*200<V.w;i++)x.fillRect(V.x+i*200+40,960,110,10);
  // hydrant
  RRp(x,1440,800,40,60,10,'#e74c3c');RRp(x,1432,790,56,14,6,'#c0392b');Cp(x,1460,786,12,'#c0392b');
}
function drawWindow(x,w,f,t){const[wx,wy,ww,wh]=w;RRp(x,wx-8,wy-8,ww+16,wh+16,4,'#efe9e0');
  const burn=f&&f.hp>0?f.hp:0,burnt=f&&f.hp<=0;x.fillStyle=burnt?lg(x,0,wy,0,wy+wh,[[0,'#2a2522'],[1,'#3e3630']]):lg(x,0,wy,0,wy+wh,[[0,'#7fb2d6'],[1,'#c9e2f2']]);x.fillRect(wx,wy,ww,wh);
  if(burn>0){x.fillStyle=rg(x,wx+ww/2,wy+wh*.7,5,ww,[[0,`rgba(255,230,120,${.9*burn})`],[.5,`rgba(255,120,20,${.8*burn})`],[1,`rgba(120,20,0,${.6*burn})`]]);x.fillRect(wx,wy,ww,wh)}
  if(!burn&&!burnt){x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.moveTo(wx+8,wy+6);x.lineTo(wx+40,wy+6);x.lineTo(wx+8,wy+50);x.fill()}
  x.fillStyle='#efe9e0';x.fillRect(wx+ww/2-4,wy,8,wh);x.fillRect(wx,wy+wh*.45,ww,7);RRp(x,wx-14,wy+wh+4,ww+28,12,4,'#d8d0c4')}
GAMES.fire={name:'כבאים',sub:'מכוונים את המים ומכבים את כל השריפות',edge:'#c0392b',W:1600,H:1000,levels:['בית קטן','בניין','חנות','בניין גבוה','מגדל'],
  cover(x,lv){const l=Math.max(0,lv);x.save();x.scale(.4,.48);fireStatic(x,l);const B=bldg(l);B.wins.forEach((w,i)=>drawWindow(x,w,i%2?{hp:1}:null,0));
    B.wins.forEach((w,i)=>{if(i%2){const[wx,wy,ww]=w;for(let k=0;k<5;k++){Ep(x,wx+ww/2+(k-2)*18,wy-20-k%2*30,26,60,0,`rgba(255,${120+k*20},20,.7)`)}}});x.translate(250,860);x.scale(.5,.5);drawVehicle(x,'fire');x.restore()},
  start(S,lv){const B=bldg(lv);const r=rng(lv*7+Date.now()%1000);const idx=shuffle(B.wins.map((_,i)=>i)).slice(0,B.L.fires);
    Object.assign(S,{lv,B,fires:idx.map(i=>({w:i,hp:1,cx:B.wins[i][0]+B.wins[i][2]/2,cy:B.wins[i][1]+B.wins[i][3]*.55})),water:[],flame:[],smoke:[],steam:[],truckX:-500,phase:'in',t:0,aim:[900,500],press:false,done:false});
    sirenStart();},
  nozzle(S){return[S.truckX+150,628]},
  down(S,px,py){if(S.phase!=='play')return;S.press=true;S.aim=[px,py];noiseStart(2200,.6,.06)},
  move(S,px,py,pr){if(pr&&S.press)S.aim=[px,py]},
  up(S){S.press=false;noiseStop()},
  frame(x,S,dt,t){S.t+=dt;const B=S.B;
    if(S.phase==='in'){const p=Math.min(1,S.t/2.4);S.truckX=lerp(-500,330,1-Math.pow(1-p,3));if(p>=1){S.phase='play';sirenStop();say('מכבים את האש!')}}
    // water
    const[nx,ny]=this.nozzle(S);if(S.press&&S.phase==='play'){for(let i=0;i<4;i++){const T=.5+Math.random()*.06,g=1500,tx=S.aim[0]+(Math.random()-.5)*26,ty=S.aim[1]+(Math.random()-.5)*26;
      S.water.push({x:nx,y:ny,vx:(tx-nx)/T,vy:(ty-ny)/T-.5*g*T,g,life:T,tx,ty})}}
    S.water.forEach(p=>{p.life-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.life<=0){S.fires.forEach(f=>{if(f.hp>0&&Math.abs(p.tx-f.cx)<95&&Math.abs(p.ty-f.cy)<110){f.hp-=.0085;f.hitT=t;if(f.hp<=0){f.hp=0;this.out(S,f)}}});
      if(Math.random()<.35)for(let k=0;k<2;k++)S.steam.push({x:p.x,y:p.y,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,life:.5,r:4,c:'w'})}});
    S.water=S.water.filter(p=>p.life>0);
    S.fires.forEach(f=>{if(f.hp>0){if(t-(f.hitT||0)>1.2)f.hp=Math.min(1,f.hp+B.L.regen*dt);const n=Math.ceil(dt*60*f.hp*1.4);for(let i=0;i<n;i++){const w=B.wins[f.w];S.flame.push({x:w[0]+10+Math.random()*(w[2]-20),y:w[1]+w[3]*.75,vx:(Math.random()-.5)*30,vy:-120-Math.random()*130,life:.6+Math.random()*.5,max:1.1,r:(18+Math.random()*22)*(.5+f.hp*.6)})}
      if(Math.random()<dt*10*f.hp){const w=B.wins[f.w];S.smoke.push({x:w[0]+w[2]/2+(Math.random()-.5)*40,y:w[1]-30,vx:-20+Math.random()*30,vy:-60-Math.random()*40,life:3,r:26})}}});
    [S.flame,S.smoke,S.steam].forEach(A=>A.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=dt*(A===S.smoke?22:A===S.steam?30:-8)}));
    S.flame=S.flame.filter(p=>p.life>0&&p.r>1);S.smoke=S.smoke.filter(p=>p.life>0);S.steam=S.steam.filter(p=>p.life>0);
    if(S.phase==='play'&&S.fires.every(f=>f.hp<=0)&&!S.done){S.done=true;S.press=false;noiseStop();setTimeout(()=>{if(P&&P.st===S)finishLevel()},1600);say(praise('win'))}
    // draw
    layerDraw(x,'bg',xx=>fireStatic(xx,S.lv));
    B.wins.forEach((w,i)=>drawWindow(x,w,S.fires.find(f=>f.w===i),t));
    x.save();x.globalCompositeOperation='source-over';S.smoke.forEach(p=>Cp(x,p.x,p.y,p.r,`rgba(60,55,55,${.22*p.life/3})`));x.restore();
    x.save();x.globalCompositeOperation='lighter';S.flame.forEach(p=>{const k=p.life/p.max;const c=k>.7?'255,236,170':k>.4?'255,140,30':'210,50,10';x.save();x.translate(p.x,p.y);x.scale(.8,1.7);x.fillStyle=rg(x,0,0,0,p.r,[[0,`rgba(${c},${.6*k})`],[1,`rgba(${c},0)`]]);x.fillRect(-p.r,-p.r,p.r*2,p.r*2);x.restore()});x.restore();
    S.steam.forEach(p=>Cp(x,p.x,p.y,p.r,`rgba(255,255,255,${.5*p.life})`));
    // truck
    x.save();x.translate(S.truckX,930);x.scale(.62,.62);drawVehicle(x,'fire',S.truckX/50);x.restore();
    if(S.phase==='in'){const fl=Math.floor(t*6)%2;Cp(x,S.truckX+290,664,fl?16:8,'rgba(255,60,60,.9)');Cp(x,S.truckX+320,664,fl?8:16,'rgba(80,140,255,.9)')}
    // water cannon on the truck roof, aimed at the finger
    const ang=Math.atan2(S.aim[1]-ny,S.aim[0]-nx);x.save();x.translate(nx-20,ny+22);RRp(x,-22,-8,44,30,8,'#7f8c8d');x.restore();
    x.save();x.translate(nx,ny);x.rotate(ang);RRp(x,-10,-12,90,24,10,lg(x,0,-12,0,12,[[0,'#f4f6f8'],[.5,'#b3bcc4'],[1,'#6f7b86']]));RRp(x,74,-15,22,30,6,'#c0392b');x.restore();
    x.save();S.water.forEach(p=>{Cp(x,p.x,p.y,6,'rgba(170,215,255,.55)')});x.restore();
    if(S.phase==='play'&&!S.press&&!S.done){const f=S.fires.find(f=>f.hp>0);if(f){const a=.5+.5*Math.sin(t*5);x.save();x.beginPath();x.arc(f.cx,f.cy,70+a*12,0,TAU);x.strokeStyle=`rgba(255,255,255,${.4+.4*a})`;x.lineWidth=6;x.setLineDash([16,12]);x.stroke();x.restore();
      x.save();x.translate(f.cx+40,f.cy+60);x.rotate(-.4);x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.moveTo(0,0);x.lineTo(16,40);x.lineTo(4,36);x.lineTo(8,64);x.lineTo(-6,64);x.lineTo(-4,36);x.lineTo(-16,40);x.closePath();x.fill();x.restore()}}
    // HUD: flames left
    const left=S.fires.filter(f=>f.hp>0).length;x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;RRp(x,1250,60,240,64,32,'rgba(20,12,6,.7)');x.restore();
    S.fires.forEach((f,i)=>{const fx=1290+i*36;const on=f.hp>0;x.save();x.translate(fx,92);x.beginPath();x.moveTo(0,16);x.bezierCurveTo(-16,10,-14,-6,-2,-20);x.bezierCurveTo(0,-8,8,-10,10,-16);x.bezierCurveTo(18,0,14,14,0,16);x.fillStyle=on?'#ff7a1a':'rgba(255,255,255,.25)';x.fill();x.restore()});
    if(left===0&&S.done)textOut(x,'כל האש כבויה!',800,160,54,'#fff','rgba(0,0,0,.5)');
  },
  out(S,f){tone(900,0,.35,'sine',.06,200);const w=S.B.wins[f.w];for(let i=0;i<30;i++)S.steam.push({x:w[0]+Math.random()*w[2],y:w[1]+Math.random()*w[3],vx:(Math.random()-.5)*80,vy:-80-Math.random()*120,life:1,r:10});
    const left=S.fires.filter(q=>q.hp>0).length;if(left>0)say(left===1?'עוד אחת!':praise('small'))},
  stop(S){noiseStop();sirenStop()}
};
let sirenT=null;function sirenStart(){sirenStop();if(muted)return;let k=0;const beep=()=>{tone(k%2?660:880,0,.42,'triangle',.05);k++};beep();sirenT=setInterval(beep,450)}
function sirenStop(){if(sirenT){clearInterval(sirenT);sirenT=null}}

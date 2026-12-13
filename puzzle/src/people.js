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
/* realistic backlit silhouette (no cartoon faces) */
function drawPersonAny(x,p,mood=0,blink=false){const k=p.kid?.82:1;x.save();x.scale(k,k);const c='rgba(14,10,10,.92)';x.fillStyle=c;
  x.beginPath();x.moveTo(-104,10);x.lineTo(-100,-200);x.quadraticCurveTo(-96,-246,-40,-256);x.lineTo(-22,-262);x.lineTo(-20,-282);x.lineTo(20,-282);x.lineTo(22,-262);x.lineTo(40,-256);x.quadraticCurveTo(96,-246,100,-200);x.lineTo(104,10);x.closePath();x.fill();
  x.beginPath();x.ellipse(0,-322,46,58,0,0,TAU);x.fill();if(p.style==='long'){x.beginPath();x.moveTo(-50,-330);x.quadraticCurveTo(-70,-240,-58,-212);x.lineTo(58,-212);x.quadraticCurveTo(70,-240,50,-330);x.fill()}if(p.style==='bun'){x.beginPath();x.arc(0,-384,22,0,TAU);x.fill()}if(p.style==='cap'){x.fillRect(-54,-360,108,12)}
  x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(-110,0,110,0);g.addColorStop(0,'rgba(255,150,60,.28)');g.addColorStop(.25,'rgba(0,0,0,0)');g.addColorStop(.75,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(255,150,60,.28)');x.fillStyle=g;x.fillRect(-120,-420,240,440);x.restore()}

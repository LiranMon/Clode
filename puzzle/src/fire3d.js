/* ================= firefighters: real-time 3D night rescue (three.js + CC0 photo textures) ================= */
const FR3=(()=>{
  if(typeof THREE==='undefined'||typeof B3D==='undefined'||!B3D||typeof TEX3DB==='undefined')return null;
  const T=THREE;let TX={},texReady=false,texP=null;
  function loadTex(){if(texP)return texP;texP=Promise.all(Object.entries(TEX3DB).map(([k,u])=>new Promise(res=>{const im=new Image();im.onload=()=>{TX[k]=im;res()};im.onerror=()=>res();im.src=u}))).then(()=>{texReady=true});return texP}
  function tt(k,rx=1,ry=1,srgb){const im=TX[k];if(!im)return null;const t=new T.Texture(im);t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
  function pbr(base,rx,ry,o={}){return new T.MeshStandardMaterial(Object.assign({map:tt(base+'_Color',rx,ry,true),normalMap:tt(base+'_NormalGL',rx,ry),roughnessMap:tt(base+'_Roughness',rx,ry)},o))}
  function canvasTex(w,h,fn,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
  const M=(o)=>new T.MeshStandardMaterial(o),MP=(o)=>new T.MeshPhysicalMaterial(o);
  function box(w,h,d,m,x,y,z,par,shadow=true){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;par.add(o);return o}
  function cyl(rt,rb,h,m,x,y,z,par,seg=24){const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;par.add(o);return o}
  /* ---- shared textures ---- */
  let C=null;function common(){if(C)return C;C={};
    C.blob=canvasTex(64,64,(c,w,h)=>{const G=c.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.35,'rgba(255,255,255,.6)');G.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=G;c.fillRect(0,0,w,h)},false);
    C.puff=canvasTex(128,128,(c,w,h)=>{for(let i=0;i<26;i++){const x=40+Math.random()*48,y=40+Math.random()*48,r=14+Math.random()*28;const G=c.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(255,255,255,.35)');G.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=G;c.fillRect(0,0,w,h)}},false);
    C.sky=canvasTex(1024,512,(c,w,h)=>{const G=c.createLinearGradient(0,0,0,h);G.addColorStop(0,'#03060f');G.addColorStop(.55,'#0b1428');G.addColorStop(1,'#2a2233');c.fillStyle=G;c.fillRect(0,0,w,h);
      for(let i=0;i<260;i++){c.fillStyle=`rgba(255,255,255,${Math.random()*.7})`;c.fillRect(Math.random()*w,Math.random()*h*.6,Math.random()<.1?2:1,Math.random()<.1?2:1)}
      const mx=170,my=90;let g=c.createRadialGradient(mx,my,0,mx,my,90);g.addColorStop(0,'rgba(255,250,225,.25)');g.addColorStop(1,'rgba(255,250,225,0)');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#f3efda';c.beginPath();c.arc(mx,my,22,0,7);c.fill();
      c.fillStyle='rgba(180,175,150,.35)';[[-6,-5,6],[7,4,4],[-2,8,3]].forEach(([a,b,r])=>{c.beginPath();c.arc(mx+a,my+b,r,0,7);c.fill()})});
    C.city=canvasTex(512,256,(c,w,h)=>{c.fillStyle='#05070c';c.fillRect(0,0,w,h);for(let y=8;y<h;y+=12)for(let x=6;x<w;x+=10)if(Math.random()<.28){c.fillStyle=`rgba(255,${190+Math.random()*50|0},${110+Math.random()*80|0},${.4+Math.random()*.5})`;c.fillRect(x,y,5,7)}});
    const room=(lit)=>canvasTex(256,256,(c,w,h)=>{const G=c.createLinearGradient(0,0,0,h);if(lit){G.addColorStop(0,'#c98a4a');G.addColorStop(1,'#6a4428')}else{G.addColorStop(0,'#1a2030');G.addColorStop(1,'#0c0f18')}c.fillStyle=G;c.fillRect(0,0,w,h);
      if(lit){const L=c.createRadialGradient(w*.5,h*.1,0,w*.5,h*.1,h*.8);L.addColorStop(0,'rgba(255,230,170,.9)');L.addColorStop(1,'rgba(255,200,120,0)');c.fillStyle=L;c.fillRect(0,0,w,h)}
      c.fillStyle=lit?'rgba(120,40,30,.85)':'rgba(40,30,40,.9)';c.fillRect(0,0,w*.2,h);c.fillRect(w*.8,0,w*.2,h);c.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<8;i++){c.fillRect(i*w*.025,0,2,h);c.fillRect(w*.8+i*w*.025,0,2,h)}
      c.fillStyle=lit?'rgba(60,35,20,.8)':'rgba(5,5,8,.8)';c.fillRect(w*.3,h*.72,w*.4,h*.28)});
    C.roomLit=room(true);C.roomDark=room(false);
    C.roomFire=canvasTex(256,256,(c,w,h)=>{const G=c.createLinearGradient(0,0,0,h);G.addColorStop(0,'#ffcf6a');G.addColorStop(.5,'#ff7a1a');G.addColorStop(1,'#8a1a04');c.fillStyle=G;c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=`rgba(255,${200+Math.random()*55|0},120,${Math.random()*.4})`;c.beginPath();c.ellipse(Math.random()*w,h*.4+Math.random()*h*.6,10+Math.random()*30,30+Math.random()*60,0,0,7);c.fill()}});
    C.roomBurnt=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#0b0908';c.fillRect(0,0,w,h);for(let i=0;i<90;i++){c.fillStyle=`rgba(${30+Math.random()*30|0},${25+Math.random()*20|0},20,.6)`;c.fillRect(Math.random()*w,Math.random()*h,4+Math.random()*30,2+Math.random()*10)}});
    C.soot=canvasTex(128,256,(c,w,h)=>{for(let i=0;i<60;i++){const x=w/2+(Math.random()-.5)*w*.6,y=h*.35+Math.random()*h*.65,r=20+Math.random()*50;const G=c.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba(8,6,5,.22)');G.addColorStop(1,'rgba(8,6,5,0)');c.fillStyle=G;c.fillRect(0,0,w,h)}});
    const sil=(up)=>canvasTex(128,160,(c,w,h)=>{c.fillStyle='rgba(12,8,8,.95)';c.beginPath();c.arc(64,58,20,0,7);c.fill();c.beginPath();c.moveTo(22,160);c.quadraticCurveTo(24,92,64,86);c.quadraticCurveTo(104,92,106,160);c.fill();
      c.lineCap='round';c.lineWidth=14;c.strokeStyle='rgba(12,8,8,.95)';c.beginPath();c.moveTo(96,104);c.lineTo(up?118:122,up?40:60);c.stroke();c.beginPath();c.arc(up?118:122,up?36:56,9,0,7);c.fillStyle='rgba(12,8,8,.95)';c.fill()});
    C.silA=sil(true);C.silB=sil(false);
    C.door=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#c8ccd0';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=10){const G=c.createLinearGradient(0,y,0,y+10);G.addColorStop(0,'#f2f4f6');G.addColorStop(.6,'#aeb4ba');G.addColorStop(1,'#7f868d');c.fillStyle=G;c.fillRect(0,y,w,10)}c.fillStyle='#3a3f44';c.fillRect(w*.42,h-22,w*.16,10)});
    C.side=canvasTex(1024,128,(c,w,h)=>{c.fillStyle='#f3f3ef';c.fillRect(0,0,w,h);c.fillStyle='#e4b30c';c.fillRect(0,h-22,w,22);c.font='700 74px Rubik,system-ui,sans-serif';c.fillStyle='#b30d12';c.textAlign='center';c.textBaseline='middle';c.fillText('כבאות והצלה',w/2,h/2-8)});
    C.tread=canvasTex(128,128,(c,w,h)=>{const G=c.createRadialGradient(64,64,20,64,64,64);G.addColorStop(0,'#2a2a2a');G.addColorStop(.75,'#161616');G.addColorStop(1,'#0b0b0b');c.fillStyle=G;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=2;c.beginPath();c.arc(64,64,52,0,7);c.stroke()});
    return C}
  /* ---- particle system (soft round billboards, colour/size ramps on the CPU) ---- */
  function PS(n,map,add){const g=new T.BufferGeometry(),pos=new Float32Array(n*3),col=new Float32Array(n*4),sz=new Float32Array(n);for(let i=0;i<n;i++)pos[i*3+1]=-999;
    g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('col',new T.BufferAttribute(col,4));g.setAttribute('size',new T.BufferAttribute(sz,1));
    const m=new T.ShaderMaterial({uniforms:{map:{value:map},uScale:{value:500}},transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,
      vertexShader:'attribute vec4 col;attribute float size;varying vec4 vC;uniform float uScale;void main(){vC=col;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*uScale/-mv.z;gl_Position=projectionMatrix*mv;}',
      fragmentShader:'uniform sampler2D map;varying vec4 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC.rgb,vC.a*t.a);}'});
    const o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=add?3:2;
    const P={o,n,pos,col,sz,vel:new Float32Array(n*3),life:new Float32Array(n),max:new Float32Array(n),i:0,
      emit(x,y,z,vx,vy,vz,life,extra){const i=this.i=(this.i+1)%n;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;this.vel[i*3]=vx;this.vel[i*3+1]=vy;this.vel[i*3+2]=vz;this.life[i]=this.max[i]=life;if(extra)extra(i);return i},
      step(dt,fn){for(let i=0;i<n;i++){if(this.life[i]<=0)continue;this.life[i]-=dt;if(this.life[i]<=0){pos[i*3+1]=-999;sz[i]=0;continue}pos[i*3]+=this.vel[i*3]*dt;pos[i*3+1]+=this.vel[i*3+1]*dt;pos[i*3+2]+=this.vel[i*3+2]*dt;fn(i,1-this.life[i]/this.max[i])}
        g.attributes.position.needsUpdate=g.attributes.col.needsUpdate=g.attributes.size.needsUpdate=true}};return P}
  /* ---- the fire truck ---- */
  function truck(){const c=common(),g=new T.Group();const red=MP({color:'#b10b10',roughness:.32,metalness:.15,clearcoat:1,clearcoatRoughness:.08}),chrome=M({color:'#eceff1',metalness:1,roughness:.14}),dark=M({color:'#16181a',roughness:.6,metalness:.3}),
      glass=MP({color:'#0b1016',roughness:.03,metalness:.1,clearcoat:1,envMapIntensity:1.5}),white=MP({color:'#f2f2ee',roughness:.4,clearcoat:.5});
    // cab with rounded profile
    const sh=new T.Shape();sh.moveTo(0,.62);sh.lineTo(2.55,.62);sh.lineTo(2.6,1.55);sh.quadraticCurveTo(2.6,2.95,2.15,2.98);sh.lineTo(.05,2.98);sh.lineTo(0,.62);
    const cg=new T.ExtrudeGeometry(sh,{depth:2.36,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:4,curveSegments:16});cg.translate(0,0,-1.18);const cab=new T.Mesh(cg,red);cab.castShadow=cab.receiveShadow=true;g.add(cab);
    const ws=new T.Mesh(new T.PlaneGeometry(2.2,1.05),glass);ws.rotation.y=Math.PI/2;ws.rotation.x=0;ws.position.set(2.67,2.25,0);ws.rotateX(-.0);ws.rotation.set(0,Math.PI/2,0);g.add(ws);ws.rotateX(-.12);
    [[1.5,1],[0.45,.9]].forEach(([x,w])=>{const p=new T.Mesh(new T.PlaneGeometry(w,.95),glass);p.position.set(x,2.3,1.245);g.add(p)});
    const strip=new T.Mesh(new T.PlaneGeometry(2.5,.34),M({map:c.side,roughness:.5}));strip.position.set(1.28,1.25,1.246);g.add(strip);
    box(.06,1.2,.02,dark,1.0,1.65,1.25,g,false);
    // headlights, grille, bumper
    [-.82,.82].forEach(z=>{const h=new T.Mesh(new T.CylinderGeometry(.14,.14,.06,24),M({color:'#ffffff',emissive:'#fff6dc',emissiveIntensity:2}));h.rotation.z=Math.PI/2;h.position.set(2.66,1.15,z);g.add(h)});
    box(.06,.55,1.1,M({color:'#1d1f22',metalness:.8,roughness:.35}),2.65,1.2,0,g);box(.28,.26,2.5,chrome,2.62,.66,0,g);
    // light bar
    W.bar=[];[[-.55,'#ff2020'],[-.18,'#2a5cff'],[.18,'#ff2020'],[.55,'#2a5cff']].forEach(([z,cl])=>{const m=M({color:cl,emissive:cl,emissiveIntensity:.2,roughness:.3});box(.32,.16,.34,m,1.3,3.1,z,g,false);W.bar.push(m)});box(.36,.05,1.5,dark,1.3,3.01,0,g,false);
    // body
    box(6.7,2.35,2.48,red,-3.45,1.8,0,g);box(6.8,.08,2.52,chrome,-3.45,3.0,0,g);box(6.7,.1,2.5,chrome,-3.45,.66,0,g);
    for(let i=0;i<4;i++){const d=new T.Mesh(new T.PlaneGeometry(1.45,1.7),M({map:c.door,metalness:.85,roughness:.32}));d.position.set(-.85-i*1.62,1.85,1.245);g.add(d)}
    const st2=new T.Mesh(new T.PlaneGeometry(6.6,.22),M({color:'#f2f2ee',emissive:'#555',roughness:.4}));st2.position.set(-3.45,.86,1.246);g.add(st2);
    // rear chevrons
    const chev=new T.Mesh(new T.PlaneGeometry(2.4,1.6),M({map:canvasTex(256,256,(q,w,h)=>{q.fillStyle='#f0c419';q.fillRect(0,0,w,h);q.fillStyle='#c0101a';for(let i=-6;i<8;i++){q.beginPath();q.moveTo(i*44,0);q.lineTo(i*44+22,0);q.lineTo(i*44+22+h,h);q.lineTo(i*44+h,h);q.fill()}}),roughness:.4}));chev.rotation.y=-Math.PI/2;chev.position.set(-6.81,1.85,0);g.add(chev);
    // chassis & wheels
    box(9.2,.32,1.9,dark,-2.0,.48,0,g);W.wheels=[];
    [[1.85],[-4.35],[-5.55]].forEach(([x])=>[-1.1,1.1].forEach(z=>{const w=new T.Group();w.position.set(x,.55,z);g.add(w);const t=new T.Mesh(new T.CylinderGeometry(.55,.55,.38,32),M({color:'#141414',roughness:.9}));t.rotation.x=Math.PI/2;t.castShadow=true;w.add(t);
      const sd=new T.Mesh(new T.CircleGeometry(.55,32),M({map:c.tread,roughness:.85}));sd.position.z=z>0?.191:-.191;if(z<0)sd.rotation.y=Math.PI;w.add(sd);
      const hub=new T.Mesh(new T.CylinderGeometry(.3,.33,.06,24),chrome);hub.rotation.x=Math.PI/2;hub.position.z=z>0?.2:-.2;w.add(hub);for(let k=0;k<8;k++){const b=new T.Mesh(new T.CylinderGeometry(.028,.028,.05,8),dark);b.rotation.x=Math.PI/2;const a=k/8*Math.PI*2;b.position.set(Math.cos(a)*.2,Math.sin(a)*.2,z>0?.235:-.235);w.add(b)}
      W.wheels.push(w)}));
    [[1.85],[-4.95]].forEach(([x])=>{box(x>0?1.5:2.7,.12,2.6,red,x,1.16,0,g)});
    // turntable + ladder
    const tt0=cyl(.85,.95,.32,M({color:'#9aa1a7',metalness:.8,roughness:.35}),-.55,3.2,0,g,32);
    const root=new T.Group();root.position.set(-.55,3.55,0);g.add(root);const yaw=new T.Group();root.add(yaw);const pitch=new T.Group();yaw.add(pitch);W.yaw=yaw;W.pitch=pitch;W.lroot=root;
    box(.9,.5,1.1,red,0,-.1,0,yaw);
    const al=M({color:'#d5dadf',metalness:.9,roughness:.3});W.sec=[];for(let k=0;k<4;k++){const s=new T.Group();pitch.add(s);const wd=1.0-k*.1,len=6.6;
      [-1,1].forEach(sd=>{box(len,.16-k*.015,.07,al,len/2,0,sd*wd/2,s);box(len,.05,.05,al,len/2,.32-k*.03,sd*wd/2,s)});
      const rg=new T.InstancedMesh(new T.CylinderGeometry(.02,.02,wd,8),al,22);const o=new T.Object3D();for(let i=0;i<22;i++){o.position.set(.15+i*.3,0,0);o.rotation.set(Math.PI/2,0,0);o.updateMatrix();rg.setMatrixAt(i,o.matrix)}rg.castShadow=true;s.add(rg);
      for(let i=0;i<7;i++){box(.03,.32-k*.03,.03,al,.3+i*1.05,.16,wd/2,s,false);box(.03,.32-k*.03,.03,al,.3+i*1.05,.16,-wd/2,s,false)}
      s.position.y=k*.06;W.sec.push(s)}
    const bk=new T.Group();pitch.add(bk);W.basket=bk;box(.9,.06,1.1,al,0,0,0,bk);[[-.45,0,1.1,.03],[.45,0,1.1,.03],[0,-.55,.03,.9],[0,.55,.03,.9]].forEach(([x,z,d,w])=>{box(w===.03?.03:.9,.05,d===.03?.03:1.1,al,x,1.05,z,bk,false)});
    for(let i=0;i<4;i++){box(.04,1.05,.04,al,i<2?-.45:.45,.52,i%2?-.55:.55,bk,false)}const bkPanel=new T.Mesh(new T.PlaneGeometry(.9,.5),M({color:'#c0101a',roughness:.4,side:T.DoubleSide}));bkPanel.position.set(0,.4,.55);bk.add(bkPanel);
    W.rider=new T.Mesh(new T.PlaneGeometry(.7,.88),new T.MeshBasicMaterial({map:common().silB,transparent:true,depthWrite:false}));W.rider.position.set(0,.6,0);W.rider.visible=false;bk.add(W.rider);
    g.traverse(o=>{if(o.isMesh&&o.castShadow===undefined)o.castShadow=true});return g}
  /* ---- the street and the building, per level ---- */
  let sc=null,cam=null,W={},bLv=-1;const ray=new T.Raycaster();
  const FLV=[{floors:2,cols:3,fires:2,res:0,roof:true,regen:0},{floors:3,cols:3,fires:3,res:1,regen:0},{floors:3,cols:4,fires:4,res:1,regen:.02},{floors:4,cols:4,fires:5,res:2,regen:.035},{floors:5,cols:4,fires:6,res:2,regen:.05}];
  const WW=1.3,WH=1.65,GX=1.15,FH=3.2,BX0=4.2;
  function dispose(){if(!sc)return;const keep=new Set(Object.values(common()));sc.traverse(o=>{if(o.geometry)o.geometry.dispose();const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];ms.forEach(m=>{for(const k in m){const v=m[k];if(v&&v.isTexture&&!keep.has(v))v.dispose()}m.dispose()})})}
  function build(lv,force){if(sc&&bLv===lv&&!force)return;dispose();bLv=lv;const c=common();sc=new T.Scene();W={};sc.background=c.sky;sc.environment=B3D.envTex();sc.fog=new T.Fog('#0a0f1c',40,95);
    const L=FLV[lv],Wb=L.cols*WW+(L.cols+1)*GX,Hb=L.floors*FH+.7;W.L=L;W.Wb=Wb;W.Hb=Hb;const bx=BX0+Wb/2;W.bx=bx;
    // street, sidewalk, curb
    const asph=pbr('asph',14,8,{color:'#5a5e63',roughness:.5,envMapIntensity:.7});const road=new T.Mesh(new T.PlaneGeometry(90,40),asph);road.rotation.x=-Math.PI/2;road.position.set(0,0,18);road.receiveShadow=true;sc.add(road);
    const conc=pbr('conc',12,1.2,{color:'#8b8f93',roughness:.7});box(90,.16,3.2,conc,0,.08,1.6,sc,false).castShadow=false;box(90,.18,.22,M({color:'#a7aaad',roughness:.8}),0,.09,3.25,sc,false);
    for(let i=-8;i<9;i++)box(2.4,.012,.16,M({color:'#d8d8d0',roughness:.6}),i*5,.006,9.5,sc,false);
    // the building
    const brick=pbr('brick',Wb/1.6,Hb/1.6,{color:lv%2?'#c9a99a':'#ffffff',roughness:.9});const bd=box(Wb,Hb,9,brick,bx,Hb/2,-4.5,sc);
    const trim=M({color:'#cfc8bb',roughness:.75});box(Wb+.4,.45,.5,trim,bx,Hb+.2,.05,sc);for(let f=1;f<L.floors;f++)box(Wb,.14,.12,trim,bx,f*FH+.1,.05,sc,false);
    if(L.roof){const s=new T.Shape();s.moveTo(-Wb/2-.5,0);s.lineTo(0,2.6);s.lineTo(Wb/2+.5,0);s.lineTo(-Wb/2-.5,0);const rg=new T.ExtrudeGeometry(s,{depth:9.6,bevelEnabled:false});rg.translate(0,0,-9.3);const r=new T.Mesh(rg,M({color:'#3a1f19',roughness:.7}));r.position.set(bx,Hb+.4,0);r.castShadow=true;sc.add(r)}
    else{box(1.4,.9,1.2,M({color:'#6b7075',metalness:.6,roughness:.5}),bx-Wb/3,Hb+.85,-2,sc);box(.9,.6,.9,M({color:'#5c6166',metalness:.6,roughness:.5}),bx+Wb/3,Hb+.7,-3,sc)}
    // neighbours and the far city
    box(9,Hb*.8+3,9,pbr('wtile',3,4,{color:'#4d4a48',roughness:.8}),bx+Wb/2+4.7,(Hb*.8+3)/2,-5.5,sc);box(8,Hb+5,9,pbr('conc',3,4,{color:'#5b5f66'}),BX0-14,(Hb+5)/2,-7,sc);
    for(let i=0;i<9;i++){const h=10+Math.random()*22,w=6+Math.random()*8;const m=new T.Mesh(new T.BoxGeometry(w,h,4),new T.MeshBasicMaterial({map:c.city,color:'#ffffff'}));m.material.map=c.city;m.position.set(-30+i*9+Math.random()*3,h/2,-34-Math.random()*8);sc.add(m)}
    // door + canopy
    const dc=Math.floor(L.cols/2),dx=BX0+GX+dc*(WW+GX)+WW/2;box(1.4,2.3,.12,M({color:'#2c1d12',roughness:.55}),dx,1.15+.16,.06,sc,false);box(1.7,.12,.12,trim,dx,2.5,.08,sc,false);box(2.2,.1,1.2,M({color:'#1d5e3a',roughness:.6}),dx,2.85,.6,sc);
    // windows
    W.wins=[];for(let f=0;f<L.floors;f++)for(let cc=0;cc<L.cols;cc++){if(f===0&&cc===dc)continue;const x=BX0+GX+cc*(WW+GX)+WW/2,y=f*FH+1.25+WH/2;const g=new T.Group();g.position.set(x,y,0);sc.add(g);
      const fr=M({color:'#e9e4da',roughness:.55});box(WW+.16,.1,.18,fr,0,WH/2+.05,.05,g,false);box(WW+.16,.1,.18,fr,0,-WH/2-.05,.05,g,false);box(.1,WH,.18,fr,-WW/2-.03,0,.05,g,false);box(.1,WH,.18,fr,WW/2+.03,0,.05,g,false);
      box(WW+.4,.09,.32,trim,0,-WH/2-.13,.12,g,false);box(.06,WH,.06,fr,0,0,.03,g,false);box(WW,.06,.06,fr,0,.12,.03,g,false);
      const lit=Math.random()<.4;const rm=new T.MeshBasicMaterial({map:lit?c.roomLit:c.roomDark,color:lit?'#ffffff':'#8a90a0'});const room=new T.Mesh(new T.PlaneGeometry(WW,WH),rm);room.position.z=.012;g.add(room);
      const gl=new T.Mesh(new T.PlaneGeometry(WW,WH),MP({color:'#0c121a',roughness:.04,metalness:0,transparent:true,opacity:.42,clearcoat:1,envMapIntensity:1.4}));gl.position.z=.035;g.add(gl);
      const soot=new T.Mesh(new T.PlaneGeometry(WW*1.7,3),new T.MeshBasicMaterial({map:c.soot,transparent:true,opacity:0,depthWrite:false}));soot.position.set(0,WH/2+1.2,.01);g.add(soot);
      const sil=new T.Mesh(new T.PlaneGeometry(1.05,1.32),new T.MeshBasicMaterial({map:c.silA,alphaTest:.5,color:'#ffffff'}));sil.position.set(0,-WH/2+.62,.02);sil.visible=false;g.add(sil);
      W.wins.push({g,x,y,f,room,rm,gl,soot,sil,lit})}
    // street lamp + hydrant
    {const pole=cyl(.07,.1,6.5,M({color:'#2a2e33',metalness:.6,roughness:.5}),BX0-2.2,3.25,2.6,sc,12);const arm=box(1.2,.08,.08,pole.material,BX0-2.75,6.45,2.6,sc,false);const head=box(.6,.12,.3,M({color:'#ffe6b0',emissive:'#ffdca0',emissiveIntensity:3}),BX0-3.3,6.38,2.6,sc,false);
      const sl=new T.SpotLight('#ffcf8a',60,22,.85,.6,1.5);sl.position.set(BX0-3.3,6.3,2.6);sl.target.position.set(BX0-3.3,0,3.5);sc.add(sl);sc.add(sl.target)}
    {const hyd=new T.Group();hyd.position.set(BX0+Wb+1.2,.16,2.4);sc.add(hyd);const hm=MP({color:'#b8140e',roughness:.4,clearcoat:.6});cyl(.17,.2,.7,hm,0,.35,0,hyd,20);cyl(.22,.22,.08,hm,0,.72,0,hyd,20);cyl(.12,.17,.14,hm,0,.83,0,hyd,20);const s=cyl(.07,.07,.5,hm,0,.45,0,hyd,12);s.rotation.z=Math.PI/2}
    // lights
    sc.add(new T.HemisphereLight('#3b4a70','#120e0c',.45));const moon=new T.DirectionalLight('#9fb4ff',.55);moon.position.set(-10,22,16);moon.target.position.set(4,0,0);sc.add(moon.target);moon.castShadow=true;moon.shadow.mapSize.set(2048,2048);
    const mc=moon.shadow.camera;mc.left=-22;mc.right=22;mc.top=20;mc.bottom=-6;mc.near=1;mc.far=70;moon.shadow.bias=-.0006;moon.shadow.normalBias=.03;sc.add(moon);
    W.fl=[];for(let i=0;i<4;i++){const p=new T.PointLight('#ff7a26',0,16,1.4);sc.add(p);W.fl.push(p)}
    W.sir=[new T.PointLight('#ff2a2a',0,30,1.2),new T.PointLight('#3060ff',0,30,1.2)];W.sir.forEach(p=>sc.add(p));
    // truck
    const tr=truck();W.truck=tr;tr.position.set(.3,0,5.3);sc.add(tr);
    // first-person nozzle
    cam=new T.PerspectiveCamera(50,1.6,.1,200);sc.add(cam);{const n=new T.Group();const brass=M({color:'#b8913f',metalness:.6,roughness:.35,envMapIntensity:.6}),blk=M({color:'#121212',roughness:.5}),hose=M({color:'#d8c79a',roughness:.85});
      const body=new T.Mesh(new T.CylinderGeometry(.05,.07,.38,24),brass);body.rotation.x=Math.PI/2;n.add(body);const tip=new T.Mesh(new T.CylinderGeometry(.035,.05,.14,24),blk);tip.rotation.x=Math.PI/2;tip.position.z=-.25;n.add(tip);
      const bale=new T.Mesh(new T.TorusGeometry(.09,.012,8,24,Math.PI),blk);bale.position.set(0,.06,-.02);bale.rotation.y=Math.PI/2;n.add(bale);const grip=new T.Mesh(new T.CylinderGeometry(.03,.034,.18,16),blk);grip.position.set(0,-.1,.06);grip.rotation.x=.3;n.add(grip);
      const curve=new T.CatmullRomCurve3([new T.Vector3(0,0,.18),new T.Vector3(0,-.05,.45),new T.Vector3(-.05,-.4,.7),new T.Vector3(-.15,-1.2,.8)]);const hs=new T.Mesh(new T.TubeGeometry(curve,24,.055,12),hose);n.add(hs);
      n.position.set(.46,-.38,-1.15);n.scale.setScalar(.85);cam.add(n);W.noz=n;W.tipLocal=new T.Vector3(0,0,-.33)}
    // particles
    W.flame=PS(1400,c.blob,true);W.ember=PS(300,c.blob,true);W.smoke=PS(500,c.puff,false);W.water=PS(3200,c.blob,false);W.steam=PS(400,c.puff,false);[W.smoke,W.steam,W.water,W.flame,W.ember].forEach(p=>sc.add(p.o));
    // camera framing: fit the truck and the whole building
    const left=-7.2,right=BX0+Wb+1.4,top=Hb+(L.roof?3:1.4);W.frame={left,right,top}}
  function setCam(aspect){const f=W.frame;cam.aspect=aspect;cam.fov=46;const vf=cam.fov*Math.PI/180,hf=2*Math.atan(Math.tan(vf/2)*aspect);const cx=(f.left+f.right)/2,cyy=f.top*.5;
    const d=Math.max((f.right-f.left)/2/Math.tan(hf/2),(f.top+1.5)/2/Math.tan(vf/2))*1.2;cam.position.set(cx-.6,1.9,d);cam.lookAt(cx,cyy,0);cam.updateProjectionMatrix();W.uScale=0}
  function render(w,h,exp=1){const R=B3D.R();R.setSize(w,h,false);R.setClearColor('#05070c',1);R.toneMappingExposure=exp;setCam(w/h);const s=h/(2*Math.tan(cam.fov*Math.PI/360));[W.flame,W.ember,W.smoke,W.water,W.steam].forEach(p=>p.o.material.uniforms.uScale.value=s);R.render(sc,cam);return R.domElement}
  return{C:common,loadTex,ready:()=>texReady,build,render,W:()=>W,cam:()=>cam,scene:()=>sc,ray,T,WW,WH,FLV,setCam}
})();
if(FR3&&B3D.init()){
  const T=THREE;let coverImg=null;
  function facade(px,py){const V=P.V,n=new T.Vector2((px-V.x)/V.w*2-1,-((py-V.y)/V.h*2-1));FR3.ray.setFromCamera(n,FR3.cam());const p=new T.Vector3();const ok=FR3.ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,0,1),-.1),p);return ok?p:null}
  function scr(v){const q=v.clone().project(FR3.cam()),V=P.V;return[V.x+(q.x+1)/2*V.w,V.y+(1-q.y)/2*V.h]}
  function simFire(S,dt,t){const W=FR3.W();
    S.fires.forEach(f=>{const w=W.wins[f.w];if(f.hp<=0)return;if(t-(f.hitT||-9)>1.2)f.hp=Math.min(1,f.hp+W.L.regen*dt);const n=Math.ceil(dt*170*(.25+f.hp));
      for(let i=0;i<n;i++)W.flame.emit(w.x+(Math.random()-.5)*FR3.WW*.9,w.y-FR3.WH/2+.25+Math.random()*.5,.15+Math.random()*.25,(Math.random()-.5)*.3,1.4+Math.random()*1.3,.25+Math.random()*.35,.55+Math.random()*.55,i2=>{W.flame.sz[i2]=(.7+Math.random()*.6)*(.5+f.hp*.6)});
      if(Math.random()<dt*14*f.hp)W.smoke.emit(w.x+(Math.random()-.5)*.8,w.y+FR3.WH/2+.6,.5,(Math.random()-.3)*.4,1.1+Math.random()*.6,.25,3.4+Math.random()*1.2);
      if(Math.random()<dt*20*f.hp)W.ember.emit(w.x+(Math.random()-.5)*FR3.WW,w.y,.4,(Math.random()-.5)*1.2,2+Math.random()*2.5,.3,1.2+Math.random())});
    W.flame.step(dt,(i,k)=>{const c=W.flame.col;const a=k<.25?1:1-(k-.25)/.75;c[i*4]=1;c[i*4+1]=lerp(.85,.25,k);c[i*4+2]=lerp(.45,.03,Math.min(1,k*1.6));c[i*4+3]=a*.55;W.flame.sz[i]*=1-dt*.9;W.flame.vel[i*3]+=Math.sin(t*7+i)*.05});
    W.ember.step(dt,(i,k)=>{const c=W.ember.col;c[i*4]=1;c[i*4+1]=.6-k*.3;c[i*4+2]=.2;c[i*4+3]=1-k;W.ember.sz[i]=.07;W.ember.vel[i*3]+=Math.sin(t*5+i*1.7)*.08});
    W.smoke.step(dt,(i,k)=>{const c=W.smoke.col;c[i*4]=c[i*4+1]=c[i*4+2]=.07+k*.05;c[i*4+3]=Math.min(1,k*5)*(1-k)*.85;W.smoke.sz[i]=1.2+k*4.5});
    W.steam.step(dt,(i,k)=>{const c=W.steam.col;c[i*4]=c[i*4+1]=c[i*4+2]=.85;c[i*4+3]=(1-k)*.5;W.steam.sz[i]=.6+k*2.6});
    // fire lights: strongest fires get the pooled lights
    const act=S.fires.filter(f=>f.hp>0).sort((a,b)=>b.hp-a.hp);W.fl.forEach((p,i)=>{const f=act[i];if(!f){p.intensity=0;return}const w=W.wins[f.w];p.position.set(w.x,w.y,1.2);p.intensity=(22+8*Math.sin(t*17+i*3)+5*Math.sin(t*29+i))*f.hp});
    S.fires.forEach(f=>{const w=W.wins[f.w];if(f.hp>0){w.rm.map=FR3.C().roomFire;w.rm.color.setRGB(1+.4*Math.sin(t*19+f.w),1,1);w.gl.visible=false;w.soot.material.opacity=Math.min(.95,w.soot.material.opacity+dt*.4)}else{w.rm.map=FR3.C().roomBurnt;w.rm.color.set('#ffffff')}})}
  GAMES.fire={name:'כבאים',sub:'מכבים את השריפות ומחלצים את האנשים עם הסולם',edge:'#c0392b',W:1600,H:1000,levels:['בית בוער','חילוץ ראשון','בניין משרדים','שני לכודים','מגדל בלילה'],
    cover(x,lv){if(!coverImg){FR3.loadTex().then(()=>{if(coverImg)return;try{const S={fires:[]};FR3.build(1,true);const W=FR3.W();mkState(S,1);S.fires.forEach(f=>f.hp=1);W.truck.position.x=.3;W.yaw.rotation.y=Math.PI;
        for(let i=0;i<70;i++)simFire(S,1/30,i/30);const g=FR3.render(640,480,1.1);coverImg=document.createElement('canvas');coverImg.width=640;coverImg.height=480;coverImg.getContext('2d').drawImage(g,0,0)}catch(e){console.error(e)}})}
      if(coverImg)x.drawImage(coverImg,0,0,640,480);else{x.fillStyle='#070a14';x.fillRect(0,0,640,480)}},
    start(S,lv){FR3.loadTex();Object.assign(S,{lv,phase:'load',t:0,press:false,done:false,saved:0,aim:null,pressT:0,lad:{st:'idle',p:0}})},
    setup(S){FR3.build(S.lv,true);mkState(S,S.lv);const W=FR3.W();W.truck.position.x=-34;W.yaw.rotation.y=Math.PI;W.pitch.rotation.z=.02;S.phase='in';S.t=0;sirenStart()},
    down(S,px,py){if(S.phase!=='play'||S.done)return;const W=FR3.W(),p=facade(px,py);
      if(p){const tr=S.trapped.find(q=>{if(q.saved)return false;const w=W.wins[q.w];return Math.abs(p.x-w.x)<FR3.WW/2+.35&&Math.abs(p.y-w.y)<FR3.WH/2+.35});if(tr){if(S.lad.st==='idle'){S.lad={st:'out',p:0,tgt:tr};sfx.pick();tone(180,0,1.2,'sawtooth',.03,240)}return}}
      S.press=true;S.pressT=0;S.aim=[px,py];noiseStart(2200,.6,.07)},
    move(S,px,py,pr){S.cur=[px,py];if(pr&&S.press)S.aim=[px,py]},
    up(S){S.press=false;noiseStop()},
    frame(x,S,dt,t){S.t+=dt;const V=P.V;
      if(S.phase==='load'){if(FR3.ready())this.setup(S);else{x.fillStyle='#070a14';x.fillRect(V.x,V.y,V.w,V.h);textOut(x,'הכבאית יוצאת...',800,500,42);return}}
      const W=FR3.W();dt=Math.min(dt,.05);
      if(S.phase==='in'){const p=Math.min(1,S.t/3),e=1-Math.pow(1-p,3);const nx=lerp(-34,.3,e),dx=nx-W.truck.position.x;W.truck.position.x=nx;W.wheels.forEach(w=>w.rotation.z-=dx/.55);
        if(p>=1){S.phase='play';sirenStop();say(S.trapped.length?'יש אנשים לכודים! מכבים את האש ומחלצים עם הסולם':'מכבים את האש!')}}
      // siren lights
      const fl=Math.floor(t*6)%2;W.bar.forEach((m,i)=>m.emissiveIntensity=(i+fl)%2?4:.15);const tp=W.truck.position;W.sir[0].position.set(tp.x+1.3,3.4,tp.z+.6);W.sir[1].position.set(tp.x+1.3,3.4,tp.z-.6);W.sir[0].intensity=fl?70:4;W.sir[1].intensity=fl?4:70;
      // water
      W.noz.visible=S.phase==='play'||S.phase==='in';const cam=FR3.cam();FR3.setCam(V.w/V.h);cam.updateMatrixWorld(true);
      let aimP=null;if(S.phase==='play'){const a=S.aim&&S.press?S.aim:S.cur||[1000,520];aimP=facade(a[0],a[1]);}
      if(aimP){const tl=new T.Vector3();W.noz.getWorldPosition(tl);const m=new T.Matrix4().lookAt(tl,aimP,new T.Vector3(0,1,0));const qw=new T.Quaternion().setFromRotationMatrix(m);const pq=new T.Quaternion();cam.getWorldQuaternion(pq);W.noz.quaternion.copy(pq.invert().multiply(qw))}
      if(S.press&&aimP&&S.phase==='play'){S.pressT+=dt;W.noz.updateMatrixWorld(true);const tip=W.tipLocal.clone().applyMatrix4(W.noz.matrixWorld);const d=aimP.clone().sub(tip),dist=d.length(),Tf=.35+dist/30;
        for(let i=0;i<Math.ceil(dt*2600);i++){const jx=(Math.random()-.5)*.35,jy=(Math.random()-.5)*.35;W.water.emit(tip.x,tip.y,tip.z,(d.x+jx)/Tf,(d.y+jy)/Tf+.5*9.8*Tf,(d.z)/Tf,Tf*(.92+Math.random()*.1),i2=>{W.water.sz[i2]=.07+Math.random()*.07})}
        if(S.pressT>Tf){const f=S.fires.find(f=>{if(f.hp<=0)return false;const w=W.wins[f.w];return Math.abs(aimP.x-w.x)<FR3.WW/2+.9&&Math.abs(aimP.y-w.y)<FR3.WH/2+1.1});
          if(f){f.hp-=dt*(.75-S.lv*.05);f.hitT=t;if(Math.random()<dt*40)W.steam.emit(aimP.x+(Math.random()-.5)*.8,aimP.y,.6,(Math.random()-.5)*1.2,1+Math.random()*1.5,.6,1.2);if(f.hp<=0){f.hp=0;this.out(S,f)}}
          else if(Math.random()<dt*30)W.steam.emit(aimP.x,aimP.y,.3,(Math.random()-.5)*1.5,-1.5,1.2,.5)}}
      W.water.step(dt,(i,k)=>{W.water.vel[i*3+1]-=9.8*dt;const c=W.water.col;c[i*4]=.8;c[i*4+1]=.9;c[i*4+2]=1;c[i*4+3]=.6*(1-k*.3);W.water.sz[i]*=1+dt*.8});
      simFire(S,dt,t);
      // trapped people wave
      S.trapped.forEach(q=>{const w=W.wins[q.w];w.sil.visible=!q.saved&&!(S.lad.st==='board'&&S.lad.tgt===q&&S.lad.bt>.45)&&!(S.lad.carry===q);w.sil.material.map=Math.floor(t*3+q.w)%2?FR3.C().silA:FR3.C().silB;w.gl.visible=false;if(!w.lit){w.rm.map=FR3.C().roomLit;w.rm.color.set('#ffffff');w.lit=true}});
      // ladder rescue
      const Ld=S.lad;if(Ld.st!=='idle'){const w=W.wins[Ld.tgt.w];const R=new T.Vector3();W.lroot.getWorldPosition(R);const tg=new T.Vector3(w.x,w.y-FR3.WH/2-.15,1.0);const d=tg.sub(R);
        const yaw=Math.atan2(-d.z,d.x),pit=Math.atan2(d.y,Math.hypot(d.x,d.z)),L=d.length();Ld.yaw=yaw;Ld.pit=pit;Ld.L=L;
        if(Ld.st==='out'){Ld.p=Math.min(1,Ld.p+dt/2.6);if(Ld.p>=1){Ld.st='board';Ld.bt=0}}
        else if(Ld.st==='board'){Ld.bt+=dt;if(Ld.bt>.45)W.rider.visible=true;if(Ld.bt>1){Ld.st='back';Ld.tgt.saved=true;Ld.carry=Ld.tgt;say('תודה! הצלת אותי!')}}
        else if(Ld.st==='back'){Ld.p=Math.max(0,Ld.p-dt/2.6);if(Ld.p<=0){Ld.st='idle';W.rider.visible=false;Ld.carry=null;S.saved++;sfx.snap();this.check(S)}}}
      {const p=Ld.p||0,a=ease(Math.min(1,p*2)),b=ease(Math.max(0,p*2-1));const yaw0=Math.PI,pit0=.02;W.yaw.rotation.y=Ld.st==='idle'?yaw0:lerpA(yaw0,Ld.yaw,a);W.pitch.rotation.z=Ld.st==='idle'?pit0:lerp(pit0,Ld.pit,a);
        const L=Ld.st==='idle'?6.6:lerp(6.6,Ld.L,b);const e=Math.max(0,(L-6.6)/3);W.sec.forEach((s,k)=>s.position.x=k*e);W.basket.position.set(L,-.1,0);W.basket.rotation.z=-W.pitch.rotation.z;W.basket.visible=Ld.st!=='idle'||true}
      // render 3D
      const c=$('#pcv');const scl=window.__k3scale||Math.min(1,1.6/P.d);const gl=FR3.render(Math.round(c.width*scl),Math.round(c.height*scl),S.done?1.15:1);x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(gl,0,0,c.width,c.height);x.restore();
      // overlay: calls for help, hints
      S.trapped.forEach(q=>{if(q.saved||Ld.carry===q)return;const w=W.wins[q.w];const[sx,sy]=scr(new T.Vector3(w.x,w.y+FR3.WH/2+.35,.2));const a=.5+.5*Math.sin(t*5);x.save();x.font='700 30px Rubik,sans-serif';x.textAlign='center';x.fillStyle=`rgba(255,255,255,${.6+.4*a})`;x.shadowColor='rgba(0,0,0,.8)';x.shadowBlur=8;x.fillText('הצילו!',sx,sy);x.restore()});
      if(S.phase==='play'&&!S.press&&!S.done&&Ld.st==='idle'&&S.t>1.5){const f=S.fires.find(f=>f.hp>0),tr=S.trapped.find(q=>!q.saved);const a=.5+.5*Math.sin(t*5);
        const w=f?W.wins[f.w]:tr?W.wins[tr.w]:null;if(w){const[sx,sy]=scr(new T.Vector3(w.x,w.y,.2));const[ex]=scr(new T.Vector3(w.x+FR3.WW/2,w.y,.2));const r=(ex-sx)*1.6+a*8;x.save();x.beginPath();x.arc(sx,sy,r,0,TAU);x.strokeStyle=`rgba(255,255,255,${.35+.4*a})`;x.lineWidth=5;x.setLineDash([16,12]);x.stroke();x.restore()}}
      // HUD
      x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=12;RRp(x,1180,Math.max(64,V.y+110),330,64,32,'rgba(10,8,8,.7)');x.restore();const hy=Math.max(64,V.y+110)+32;
      S.fires.forEach((f,i)=>{const fx=1214+i*32;x.save();x.translate(fx,hy);x.beginPath();x.moveTo(0,15);x.bezierCurveTo(-15,9,-13,-6,-2,-19);x.bezierCurveTo(0,-8,8,-10,10,-15);x.bezierCurveTo(17,0,13,13,0,15);x.fillStyle=f.hp>0?'#ff7a1a':'rgba(255,255,255,.22)';x.fill();x.restore()});
      S.trapped.forEach((q,i)=>{const px=1214+(S.fires.length+i)*32+10;Cp(x,px,hy-8,8,q.saved?'#2ecc71':'rgba(255,255,255,.35)');RRp(x,px-9,hy+1,18,16,6,q.saved?'#2ecc71':'rgba(255,255,255,.35)')});
      if(S.done)textOut(x,S.trapped.length?'כל האש כבויה וכולם ניצלו!':'כל האש כבויה!',800,220,50,'#fff','rgba(0,0,0,.5)');
    },
    check(S){if(!S.done&&S.fires.every(f=>f.hp<=0)&&S.trapped.every(q=>q.saved)){S.done=true;S.press=false;noiseStop();setTimeout(()=>{if(P&&P.st===S)finishLevel()},2200);say(praise('win'))}},
    out(S,f){tone(900,0,.35,'sine',.06,200);const W=FR3.W(),w=W.wins[f.w];for(let i=0;i<40;i++)W.steam.emit(w.x+(Math.random()-.5)*1.2,w.y+(Math.random()-.5)*1.4,.4,(Math.random()-.5)*1.4,.8+Math.random()*1.6,.5,1.4);
      const left=S.fires.filter(q=>q.hp>0).length;if(left>0)say(left===1?'עוד אחת!':praise('small'));else if(S.trapped.some(q=>!q.saved))say('עכשיו מחלצים עם הסולם! לוחצים על מי שבחלון');this.check(S)},
    stop(S){noiseStop();sirenStop()}
  };
  window.__fr3={FR3,win:i=>{const w=FR3.W().wins[i];return scr(new T.Vector3(w.x,w.y,.1))}};
  function lerpA(a,b,k){let d=b-a;while(d>Math.PI)d-=TAU;while(d<-Math.PI)d+=TAU;return a+d*k}
  function mkState(S,lv){const W=FR3.W(),L=W.L;
    const idx=shuffle(W.wins.map((_,i)=>i));const fires=idx.slice(0,L.fires),res=idx.slice(L.fires,L.fires+L.res);
    S.fires=fires.map(i=>({w:i,hp:1}));S.trapped=res.map(i=>({w:i,saved:false}));W.wins.forEach(w=>{w.gl.visible=true;w.soot.material.opacity=0;w.sil.visible=false})}
}

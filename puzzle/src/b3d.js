/* ================= real 3D food renderer (three.js, offscreen) ================= */
const B3D=(()=>{
  if(typeof THREE==='undefined')return null;
  const T=THREE;let front,R=null,scene,cam,env,key,root,ok=false;
  const rnd=s=>{let a=s|0||1;return()=>{a^=a<<13;a^=a>>>17;a^=a<<5;return((a>>>0)%1e6)/1e6}};
  const nz=(a,b,s=1)=>Math.sin(a*1.7*s+b*.3)*.5+Math.sin(a*3.1*s-b*1.3+1.7)*.3+Math.sin(a*7.3*s+b*2.1+.4)*.2;
  function cvTex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
  function speck(g,w,h,n,cols,rmin,rmax,seed){const r=rnd(seed);for(let i=0;i<n;i++){g.fillStyle=cols[Math.floor(r()*cols.length)];g.globalAlpha=.25+r()*.6;g.beginPath();g.ellipse(r()*w,r()*h,rmin+r()*(rmax-rmin),rmin+r()*(rmax-rmin),r()*3,0,6.3);g.fill()}g.globalAlpha=1}
  /* ---------- textures ---------- */
  const TX={};
  function tx(){if(TX.ok)return TX;TX.ok=1;
    TX.bunSide=cvTex(512,256,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'#f3d9a6');G.addColorStop(.25,'#d99a4c');G.addColorStop(.6,'#a85a1e');G.addColorStop(1,'#6e3410');g.fillStyle=G;g.fillRect(0,0,w,h);speck(g,w,h,900,['#7a3c12','#f6d9a0','#b86a2a'],1,4,3)});
    TX.bunTop=cvTex(512,512,(g,w,h)=>{const G=g.createLinearGradient(0,0,0,h);G.addColorStop(0,'#ecc98e');G.addColorStop(.12,'#cf8a3e');G.addColorStop(.5,'#9c4f17');G.addColorStop(1,'#7a3a10');g.fillStyle=G;g.fillRect(0,0,w,h);speck(g,w,h,1400,['#6b300c','#c77a35','#e8b36a'],1,5,5)});
    TX.crumb=cvTex(512,512,(g,w,h)=>{g.fillStyle='#ead4ad';g.fillRect(0,0,w,h);speck(g,w,h,2600,['#d9bd8c','#f7ead0','#c9a874','#fff7e6'],1,4,7);const G=g.createRadialGradient(w/2,h/2,w*.36,w/2,h/2,w*.5);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(150,80,30,.85)');g.fillStyle=G;g.fillRect(0,0,w,h)});
    TX.patty=cvTex(512,512,(g,w,h)=>{g.fillStyle='#4a2414';g.fillRect(0,0,w,h);speck(g,w,h,5000,['#2a1208','#6b3820','#3b1a0c','#8a5236','#1d0c05'],1,5,11)},[2,1]);
    TX.pattyTop=cvTex(512,512,(g,w,h)=>{g.fillStyle='#4a2515';g.fillRect(0,0,w,h);speck(g,w,h,6000,['#2a1208','#6b3820','#3b1a0c','#8a5236','#1d0c05'],1,5,13);g.strokeStyle='rgba(15,6,2,.85)';g.lineWidth=18;g.lineCap='round';for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(60,w/2+i*80-60);g.lineTo(w-60,w/2+i*80+60);g.stroke()}});
    TX.cheese=cvTex(256,256,(g,w,h)=>{g.fillStyle='#f4b21f';g.fillRect(0,0,w,h);speck(g,w,h,300,['#ffc93c','#e69d10','#ffd970'],4,14,17)});
    TX.lettuce=cvTex(512,512,(g,w,h)=>{const G=g.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);G.addColorStop(0,'#8fc44a');G.addColorStop(.6,'#5fa233');G.addColorStop(.9,'#a9d65e');G.addColorStop(1,'#cfe98a');g.fillStyle=G;g.fillRect(0,0,w,h);
      g.strokeStyle='rgba(225,245,190,.7)';const r=rnd(19);for(let i=0;i<36;i++){const a=i/36*6.283;g.lineWidth=2+r()*3;g.beginPath();g.moveTo(w/2,h/2);g.quadraticCurveTo(w/2+Math.cos(a+.2)*w*.25,h/2+Math.sin(a+.2)*h*.25,w/2+Math.cos(a)*w*.5,h/2+Math.sin(a)*h*.5);g.stroke()}speck(g,w,h,500,['#4b8a2a','#b4dc78'],2,8,21)});
    TX.tomato=cvTex(512,512,(g,w,h)=>{g.fillStyle='#d1261c';g.fillRect(0,0,w,h);const c=w/2;const G=g.createRadialGradient(c,c,0,c,c,c);G.addColorStop(0,'#f2a08c');G.addColorStop(.25,'#e0503a');G.addColorStop(.85,'#d8301f');G.addColorStop(.93,'#f05a3a');G.addColorStop(1,'#b8160e');g.fillStyle=G;g.fillRect(0,0,w,h);
      for(let i=0;i<4;i++){const a=i/4*6.283+.4;g.save();g.translate(c+Math.cos(a)*c*.5,c+Math.sin(a)*c*.5);g.rotate(a);g.fillStyle='rgba(255,140,110,.85)';g.beginPath();g.ellipse(0,0,c*.3,c*.22,0,0,6.3);g.fill();g.fillStyle='rgba(250,220,120,.95)';for(let k=0;k<9;k++){g.beginPath();g.ellipse(Math.cos(k)*c*.18,Math.sin(k*1.7)*c*.12,8,5,k,0,6.3);g.fill()}g.restore()}});
    TX.tomSkin=cvTex(64,64,(g,w,h)=>{g.fillStyle='#c41c12';g.fillRect(0,0,w,h)});
    TX.bacon=cvTex(512,128,(g,w,h)=>{for(let y=0;y<h;y++){const v=Math.sin(y/h*Math.PI*3+Math.sin(y*.2))*0.5+.5;g.fillStyle=v>.6?'#f0d2b8':v>.35?'#c0503a':'#8e2a1a';g.fillRect(0,y,w,1)}speck(g,w,h,700,['#6e1c10','#f7e0c8','#a83a24'],2,8,23)});
    TX.pickle=cvTex(256,256,(g,w,h)=>{const c=w/2;const G=g.createRadialGradient(c,c,0,c,c,c);G.addColorStop(0,'#d9e7a0');G.addColorStop(.55,'#b7cf6e');G.addColorStop(.85,'#7ea33c');G.addColorStop(1,'#3e6a1c');g.fillStyle=G;g.fillRect(0,0,w,h);g.fillStyle='rgba(245,245,200,.9)';for(let i=0;i<8;i++){const a=i/8*6.283;g.beginPath();g.ellipse(c+Math.cos(a)*c*.3,c+Math.sin(a)*c*.3,9,6,a,0,6.3);g.fill()}});
    TX.steel=cvTex(1024,1024,(g,w,h)=>{g.fillStyle='#9aa1a8';g.fillRect(0,0,w,h);const r=rnd(29);for(let i=0;i<3000;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.05)':'rgba(0,0,0,.05)';g.fillRect(0,r()*h,w,1)}},[3,3]);
    TX.wood=cvTex(1024,512,(g,w,h)=>{g.fillStyle='#7a4a28';g.fillRect(0,0,w,h);const r=rnd(31);for(let i=0;i<260;i++){g.strokeStyle=`rgba(${r()<.5?40:150},${r()<.5?20:90},${10},${.15+r()*.25})`;g.lineWidth=1+r()*3;const y=r()*h;g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=32)g.lineTo(x,y+Math.sin(x*.01+i)*6);g.stroke()}},[2,2]);
    TX.fries=cvTex(64,256,(g,w,h)=>{const G=g.createLinearGradient(0,0,w,0);G.addColorStop(0,'#c98a2c');G.addColorStop(.5,'#f7cf6a');G.addColorStop(1,'#c98a2c');g.fillStyle=G;g.fillRect(0,0,w,h);speck(g,w,h,60,['#a8661c','#ffe39a'],1,3,37)});
    return TX}
  /* ---------- geometry helpers ---------- */
  function lathe(pts,seg=96){return new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),seg)}
  function jitter(geo,amp,seed,radialOnly){const p=geo.attributes.position,r=rnd(seed);const off=r()*100;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=Math.atan2(z,x),d=Math.hypot(x,z);const n=nz(a*3+off,y*20+off)*amp;
      if(d>.02){p.setX(i,x*(1+n));p.setZ(i,z*(1+n))}if(!radialOnly)p.setY(i,y+nz(x*9+off,z*9)*amp*.25)}geo.computeVertexNormals();return geo}
  const M=(o)=>new T.MeshPhysicalMaterial(o);
  function mats(){if(mats.m)return mats.m;const t=tx();mats.m={
    bunSide:M({map:t.bunSide,roughness:.55,sheen:.5,sheenColor:new T.Color('#ffd9a0'),sheenRoughness:.6,clearcoat:.25,clearcoatRoughness:.5}),
    bunTop:M({map:t.bunTop,roughness:.45,sheen:.6,sheenColor:new T.Color('#ffd9a0'),clearcoat:.45,clearcoatRoughness:.35}),
    crumb:M({map:t.crumb,roughness:.95,bumpMap:t.crumb,bumpScale:2}),
    seed:M({color:'#f6ebcf',roughness:.4,clearcoat:.4}),
    patty:M({map:t.patty,bumpMap:t.patty,bumpScale:6,roughness:.62,clearcoat:.35,clearcoatRoughness:.4}),
    pattyTop:M({map:t.pattyTop,bumpMap:t.pattyTop,bumpScale:6,roughness:.6,clearcoat:.35,clearcoatRoughness:.45}),
    rawPatty:M({color:'#c4495a',roughness:.55,bumpMap:t.patty,bumpScale:5,clearcoat:.5}),
    cheese:M({map:t.cheese,roughness:.32,clearcoat:.6,clearcoatRoughness:.25,sheen:.3}),
    lettuce:M({map:t.lettuce,roughness:.45,clearcoat:.5,clearcoatRoughness:.3,side:T.DoubleSide}),
    tomTop:M({map:t.tomato,roughness:.25,clearcoat:1,clearcoatRoughness:.1}),
    tomSkin:M({color:'#c4180f',roughness:.2,clearcoat:1,clearcoatRoughness:.08}),
    onion:M({color:'#fbf2f8',roughness:.35,clearcoat:.8,sheen:.4,sheenColor:new T.Color('#c78ab8')}),
    onionSkin:M({color:'#a8357f',roughness:.35,clearcoat:.8}),
    pickle:M({map:t.pickle,roughness:.3,clearcoat:.9,clearcoatRoughness:.15}),
    pickleSkin:M({color:'#3f6a1e',roughness:.4,clearcoat:.6}),
    bacon:M({map:t.bacon,roughness:.45,clearcoat:.6,clearcoatRoughness:.3,bumpMap:t.bacon,bumpScale:3}),
    eggW:M({color:'#fbfaf5',roughness:.3,clearcoat:.6,sheen:.3}),
    yolk:M({color:'#ffae12',roughness:.12,clearcoat:1,clearcoatRoughness:.05}),
    ketchup:M({color:'#b3140c',roughness:.12,clearcoat:1,clearcoatRoughness:.05}),
    mustard:M({color:'#e8b10f',roughness:.2,clearcoat:1,clearcoatRoughness:.1}),
    mayo:M({color:'#fbf6e4',roughness:.18,clearcoat:1,clearcoatRoughness:.1}),
    avo:M({color:'#b6cf5a',roughness:.35,clearcoat:.7}),avoSkin:M({color:'#2f4a16',roughness:.6}),
    plate:M({color:'#fbfbf9',roughness:.15,clearcoat:1,clearcoatRoughness:.05}),
    steel:new T.MeshStandardMaterial({map:t.steel,metalness:.85,roughness:.38,color:'#cfd4d8'}),
    wood:new T.MeshStandardMaterial({map:t.wood,roughness:.7}),
    paper:M({color:'#f3efe6',roughness:.9}),red:M({color:'#c8141b',roughness:.35,clearcoat:.6}),
    fries:M({map:t.fries,roughness:.5,clearcoat:.35}),
    cup:M({color:'#ffffff',roughness:.25,clearcoat:.8}),lid:M({color:'#f2f2f2',roughness:.3}),
    straw:M({color:'#e33a3a',roughness:.3,clearcoat:.8})};return mats.m}
  /* ---------- ingredient builders (return group, height) ---------- */
  const H={bun:.13,top:.34,patty:.15,cheese:.025,lettuce:.06,tomato:.055,onion:.035,pickle:.025,bacon:.045,egg:.07,ketchup:.02,mustard:.02,mayo:.02,avocado:.05};
  const B={};
  B.bun=s=>{const m=mats(),g=new T.Group();const side=jitter(lathe([[0,0],[.44,0],[.5,.02],[.525,.06],[.515,.1],[.49,.128],[.47,.13]]),.012,s,true);g.add(new T.Mesh(side,m.bunSide));
    const top=new T.Mesh(new T.CircleGeometry(.475,96),m.crumb);top.rotation.x=-Math.PI/2;top.position.y=.129;g.add(top);return g};
  B.top=s=>{const m=mats(),g=new T.Group();const pts=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI/2;pts.push([.53*Math.pow(Math.cos(a),.62),.035+.3*Math.pow(Math.sin(a),.9)])}pts.push([0,.336]);
    const dome=jitter(lathe([[.0,0],[.47,0],[.52,.012],...pts]),.014,s+1,false);g.add(new T.Mesh(dome,m.bunTop));
    const bot=new T.Mesh(new T.CircleGeometry(.47,96),m.crumb);bot.rotation.x=Math.PI/2;bot.position.y=.001;g.add(bot);
    const r=rnd(s+5),sg=new T.SphereGeometry(1,10,6);const N=120;const im=new T.InstancedMesh(sg,m.seed,N);const o=new T.Object3D();
    for(let i=0;i<N;i++){const a=r()*Math.PI*2,t=Math.sqrt(r())*.92;const ang=Math.acos(t);const rr=.53*Math.pow(Math.cos(Math.PI/2-ang*1),.62);const el=Math.PI/2-ang;
      const rad=.53*Math.pow(Math.cos(el),.62),y=.035+.3*Math.pow(Math.sin(el),.9);o.position.set(Math.cos(a)*rad,y+.004,Math.sin(a)*rad);
      o.lookAt(Math.cos(a)*rad*2,y+.4+(1-t)*.0,Math.sin(a)*rad*2);o.rotateZ(r()*3);o.scale.set(.011,.006,.019);o.updateMatrix();im.setMatrixAt(i,o.matrix)}
    g.add(im);return g};
  B.patty=(s,st)=>{const m=mats(),g=new T.Group();const geo=new T.CylinderGeometry(.53,.54,.14,96,6);geo.translate(0,.07,0);jitter(geo,.035,s+2,false);
    const raw=st==='raw',burnt=st==='burnt';const side=raw?m.rawPatty:m.patty,top=raw?m.rawPatty:m.pattyTop;const mesh=new T.Mesh(geo,[side,top,side]);
    if(burnt){const bm=m.patty.clone();bm.color=new T.Color('#2a2a2a');mesh.material=[bm,bm,bm]}g.add(mesh);return g};
  B.cheese=s=>{const m=mats(),g=new T.Group();const geo=new T.BoxGeometry(.98,.02,.98,48,1,48);const p=geo.attributes.position,r=rnd(s);
    for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),d=Math.hypot(x,z);const over=Math.max(0,d-.42);p.setY(i,p.getY(i)-over*over*1.6-over*.18+nz(x*6,z*6)*.004)}
    geo.computeVertexNormals();const c=new T.Mesh(geo,m.cheese);c.rotation.y=s%7*.3;c.position.y=.012;g.add(c);
    for(let k=0;k<2;k++){const a=r()*6.28,dr=new T.Mesh(new T.CapsuleGeometry(.03,.02+r()*.03,6,12),m.cheese);dr.scale.z=.5;dr.position.set(Math.cos(a)*.5,-.07,Math.sin(a)*.5);dr.rotation.y=-a;g.add(dr)}return g};
  B.lettuce=s=>{const m=mats(),g=new T.Group();const geo=new T.RingGeometry(.001,.62,160,10);const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=Math.hypot(x,y),a=Math.atan2(y,x);const k=Math.pow(d/.62,2);const rr=1+.06*Math.sin(a*7+s)*k;p.setX(i,x*rr);p.setY(i,y*rr);p.setZ(i,(Math.sin(a*23+s)*.03+Math.sin(a*9)*.02)*k-k*.03)}
    geo.computeVertexNormals();const l=new T.Mesh(geo,m.lettuce);l.rotation.x=-Math.PI/2;l.position.y=.03;g.add(l);return g};
  B.tomato=s=>{const m=mats(),g=new T.Group();[[-.18,.04],[.19,-.03]].forEach(([dx,dz],i)=>{const geo=new T.CylinderGeometry(.32,.32,.05,64);const t=new T.Mesh(geo,[m.tomSkin,m.tomTop,m.tomSkin]);t.position.set(dx,.027+i*.006,dz);t.rotation.set(i?.03:-.03,i*1.3,i?-.02:.03);g.add(t)});return g};
  B.onion=s=>{const m=mats(),g=new T.Group();[[.3,.08,0],[.21,-.12,.05],[.25,.15,-.2],[.14,-.2,-.1]].forEach(([r,x,z],i)=>{const t=new T.Mesh(new T.TorusGeometry(r,.05,12,64),[m.onion]);t.rotation.x=Math.PI/2;t.scale.z=.7;t.position.set(x*.6,.018,z*.6);g.add(t);
    const t2=new T.Mesh(new T.TorusGeometry(r+.012,.006,6,64),m.onionSkin);t2.rotation.x=Math.PI/2;t2.position.copy(t.position);t2.position.y-=.006;t2.scale.z=.7;g.add(t2)});return g};
  B.pickle=s=>{const m=mats(),g=new T.Group();[[.25,.1],[-.2,.2],[-.1,-.25],[.18,-.2]].forEach(([x,z],i)=>{const t=new T.Mesh(new T.CylinderGeometry(.13,.13,.02,40),[m.pickleSkin,m.pickle,m.pickle]);t.position.set(x,.012+i*.002,z);t.rotation.set(.05*(i-1.5),0,.04);g.add(t)});return g};
  B.bacon=s=>{const m=mats(),g=new T.Group();[-.13,.13].forEach((dz,i)=>{const geo=new T.BoxGeometry(1.15,.018,.2,80,1,6);const p=geo.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,p.getY(k)+Math.sin(x*14+i*2)*.016+Math.sin(z*30+x*5)*.004-Math.max(0,Math.abs(x)-.45)*.25)}
    geo.computeVertexNormals();const b=new T.Mesh(geo,m.bacon);b.position.set(0,.022+i*.006,dz);b.rotation.y=i?.15:-.1;g.add(b)});return g};
  B.egg=s=>{const m=mats(),g=new T.Group();const sh=new T.Shape(),r=rnd(s);for(let i=0;i<=48;i++){const a=i/48*6.283,rr=.44+nz(a*1.3,s)*.06;const X=Math.cos(a)*rr,Y=Math.sin(a)*rr;i?sh.lineTo(X,Y):sh.moveTo(X,Y)}
    const geo=new T.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:true,bevelThickness:.012,bevelSize:.03,bevelSegments:6,curveSegments:64});const w=new T.Mesh(geo,m.eggW);w.rotation.x=-Math.PI/2;w.position.y=.016;g.add(w);
    const y=new T.Mesh(new T.SphereGeometry(.16,48,24,0,6.283,0,Math.PI/2),m.yolk);y.scale.y=.5;y.position.set(.04,.028,-.02);g.add(y);return g};
  const sauce=k=>s=>{const m=mats(),g=new T.Group();const sh=new T.Shape();for(let i=0;i<=60;i++){const a=i/60*6.283,rr=.34+nz(a*3,s*2)*.06+Math.max(0,Math.sin(a*5+s))*.09;const X=Math.cos(a)*rr,Y=Math.sin(a)*rr;i?sh.lineTo(X,Y):sh.moveTo(X,Y)}
    const geo=new T.ExtrudeGeometry(sh,{depth:.002,bevelEnabled:true,bevelThickness:.008,bevelSize:.03,bevelSegments:6,curveSegments:60});const b=new T.Mesh(geo,m[k]);b.rotation.x=-Math.PI/2;b.position.y=.008;g.add(b);
    const r=rnd(s+9);for(let i=0;i<2;i++){const a=r()*6.28;const d=new T.Mesh(new T.CapsuleGeometry(.022,.025+r()*.02,6,10),m[k]);d.scale.z=.6;d.position.set(Math.cos(a)*.44,-.01,Math.sin(a)*.44);d.rotation.y=-a;g.add(d)}return g};
  B.ketchup=sauce('ketchup');B.mustard=sauce('mustard');B.mayo=sauce('mayo');
  B.avocado=s=>{const m=mats(),g=new T.Group();for(let i=0;i<4;i++){const sh=new T.Shape();sh.absarc(0,0,.52,-.62,.62,false);sh.absarc(0,0,.36,.62,-.62,true);const geo=new T.ExtrudeGeometry(sh,{depth:.024,bevelEnabled:true,bevelThickness:.01,bevelSize:.012,bevelSegments:3,curveSegments:32});geo.translate(-.44,0,0);
    const a=new T.Mesh(geo,[m.avo,m.avoSkin]);a.rotation.x=-Math.PI/2;a.position.set((i-1.5)*.17,.01+i*.004,0);a.rotation.z=Math.PI/2+(i-1.5)*.06;g.add(a)}return g};
  /* ---------- scene ---------- */
  function init(){if(ok)return true;try{R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})}catch(e){return false}
    R.setPixelRatio(1);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.9;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.useLegacyLights=false;
    scene=new T.Scene();const pm=new T.PMREMGenerator(R);env=pm.fromScene(roomEnv(),.04).texture;scene.environment=env;
    key=new T.DirectionalLight('#fff4e0',2.6);key.position.set(-.7,4,1.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=6;key.shadow.bias=-.0004;const sc=key.shadow.camera;sc.left=sc.bottom=-1.5;sc.right=sc.top=1.5;sc.near=.5;sc.far=8;scene.add(key);
    const fill=new T.DirectionalLight('#cfe0ff',.6);fill.position.set(2,1.5,-1);scene.add(fill);front=new T.DirectionalLight('#fff1e6',0);front.position.set(.6,1.2,3);scene.add(front);
    cam=new T.PerspectiveCamera(28,1,.05,50);ok=true;return true}
  function roomEnv(){const s=new T.Scene();const geo=new T.BoxGeometry();const room=new T.Mesh(geo,new T.MeshStandardMaterial({side:T.BackSide,color:'#8a7f74'}));room.scale.set(30,25,30);room.position.y=10;s.add(room);
    const L=(i,p,sc)=>{const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:new T.Color(i,i*.96,i*.9)}));m.position.set(...p);m.scale.set(...sc);s.add(m)};
    L(14,[0,20,0],[8,.1,3]);L(8,[-14,10,6],[.1,5,5]);L(4,[14,9,-2],[.1,4,7]);L(6,[0,8,14],[6,5,.1]);s.add(new T.PointLight(0xffffff,120,40,2));return s}
  /* build a stacked burger group from a list of layer keys */
  const CACHE=new Map();
  function stack(list,opt={}){const key=list.join(',')+(opt.seed||0)+(opt.state||'');if(CACHE.has(key))return CACHE.get(key);const g=new T.Group();let y=0;
    list.forEach((k,i)=>{const s=(opt.seed||7)+i*13;const f=B[k];if(!f)return;const part=f(s,opt.state);part.position.y=y;part.rotation.y=(i*1.7)%6.28;g.add(part);y+=H[k]*(k==='cheese'||k==='ketchup'||k==='mustard'||k==='mayo'?.6:1)});
    g.userData.h=y;g.traverse(o=>{if(o.isMesh||o.isInstancedMesh){o.castShadow=true;o.receiveShadow=true}});if(CACHE.size>60){const f=CACHE.keys().next().value;CACHE.delete(f)}CACHE.set(key,g);return g}
  let plateG=null,ground=null;
  function plate(){if(plateG)return plateG;const m=mats();plateG=new T.Mesh(lathe([[0,0],[.62,0],[.66,.008],[.68,.02],[.88,.045],[.95,.07],[.97,.075],[.94,.08],[.86,.058],[.66,.036],[.6,.03],[0,.03]],128),m.plate);plateG.receiveShadow=true;plateG.castShadow=true;return plateG}
  function floor(kind){if(ground&&ground.userData.k===kind)return ground;const m=mats();ground=new T.Mesh(new T.PlaneGeometry(12,12),kind==='wood'?m.wood:m.steel);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;ground.userData.k=kind;return ground}
  /* render: returns the WebGL canvas (w x h) */
  function render(list,w,h,o={}){if(!init())return null;if(root)scene.remove(root);root=new T.Group();
    const g=stack(list,o);root.add(g);let hh=g.userData.h||.3;
    if(o.plate){const p=plate();root.add(p);g.position.y=.03}else g.position.y=0;
    if(o.floor){const f=floor(o.floor);f.position.y=-.001;root.add(f)}
    else{const sh=new T.Mesh(new T.PlaneGeometry(4,4),new T.ShadowMaterial({opacity:.35}));sh.rotation.x=-Math.PI/2;sh.receiveShadow=true;root.add(sh)}
    if(o.rot!=null)g.rotation.y=o.rot;scene.add(root);
    R.setSize(w,h,false);cam.aspect=w/h;const el=o.el??.32,fov=o.fov||26;cam.fov=fov;const span=Math.max(1.25*(o.zoom||1),(hh+.25)*1.25)*(o.zoom||1);const dist=span/(2*Math.tan(fov*Math.PI/360))*(w<h?1.4:1);
    const cy=(o.cy??(hh*.45));cam.position.set(0,cy+Math.sin(el)*dist,Math.cos(el)*dist);cam.lookAt(0,cy,0);cam.updateProjectionMatrix();R.render(scene,cam);return R.domElement}
  /* game sprite: orthographic, fixed scale. pxW = pixel width of the burger (diameter). returns {c,ax,ay,k} anchor = layer-stack base centre */
  const IMG=new Map();let ocam=null,shPlane=null,failed=false;
  function img(list,pxW,o={}){if(failed)return null;pxW=Math.max(24,Math.round(pxW/8)*8);const key=list.join(',')+'|'+pxW+'|'+(o.state||'')+'|'+(o.el||'')+'|'+(o.seed||'');if(IMG.has(key))return IMG.get(key);
    if(!init()){failed=true;return null}const el=o.el??.3,k=pxW/1.06;const g=stack(list,o);const hh=list.reduce((a,q)=>a+H[q]*(q==='cheese'||q==='ketchup'||q==='mustard'||q==='mayo'?.6:1),0);const top=list.includes('top')?hh+.02:hh+.08;
    const Tp=top*Math.cos(el)+.56*Math.sin(el)+.04,Bt=.56*Math.sin(el)+.12;const W=1.3,cw=Math.ceil(W*k),ch=Math.ceil((Tp+Bt)*k);if(cw*ch>16e6){return null}
    if(!ocam)ocam=new T.OrthographicCamera(-1,1,1,-1,.1,20);ocam.left=-W/2;ocam.right=W/2;ocam.top=Tp;ocam.bottom=-Bt;ocam.position.set(0,Math.sin(el)*6,Math.cos(el)*6);ocam.lookAt(0,0,0);ocam.updateProjectionMatrix();
    if(root)scene.remove(root);root=new T.Group();g.position.set(0,0,0);g.rotation.y=o.rot||0;root.add(g);
    if(!shPlane){shPlane=new T.Mesh(new T.PlaneGeometry(4,4),new T.ShadowMaterial({opacity:.38}));shPlane.rotation.x=-Math.PI/2;shPlane.receiveShadow=true}if(el>.5)root.add(shPlane);scene.add(root);
    R.setSize(cw,ch,false);R.setClearColor(0x000000,0);R.render(scene,ocam);const c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(R.domElement,0,0);
    const res={c,ax:cw/2,ay:Tp*k,k,hpx:hh*k*Math.cos(el)};if(IMG.size>160)IMG.delete(IMG.keys().next().value);IMG.set(key,res);return res}
  function stackPx(list,pxW,el=.3){const k=pxW/1.06;return list.reduce((a,q)=>a+H[q]*(q==='cheese'||q==='ketchup'||q==='mustard'||q==='mayo'?.6:1),0)*k*Math.cos(el)}
  /* ---------- 3D people (upper body, waist at y=0, ~1 unit = 100 logical px) ---------- */
  const MC={};const mat=(k,o)=>MC[k]||(MC[k]=M(o));
  const sk=c=>mat('sk'+c,{color:c,roughness:.5,sheen:.7,sheenColor:new T.Color('#ff8a70'),sheenRoughness:.45,clearcoat:.08});
  const cloth=(c,stripe)=>{if(!stripe)return mat('cl'+c,{color:c,roughness:.85,sheen:1,sheenColor:new T.Color(c).lerp(new T.Color('#ffffff'),.4),sheenRoughness:.7});
    return MC['st'+c]||(MC['st'+c]=M({map:cvTex(64,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.75)';for(let y=0;y<h;y+=32)g.fillRect(0,y,w,11)},[6,3]),roughness:.85,sheen:1,sheenColor:new T.Color('#ffffff'),sheenRoughness:.7}))};
  const hairM=c=>mat('hr'+c,{color:c,roughness:.55,sheen:1,sheenColor:new T.Color(c).lerp(new T.Color('#ffffff'),.45),sheenRoughness:.35,clearcoat:.2});
  function bumpy(geo,amp,f,seed){const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=1+amp*(Math.sin(x*f+seed)*Math.sin(y*f*1.3+seed*2)*Math.sin(z*f*.9+1));p.setXYZ(i,x*n,y*n,z*n)}geo.computeVertexNormals();return geo}
  function person(p,mood=0,blink=false){const g=new T.Group(),SK=sk(p.skin),SH=cloth(p.shirt,p.stripe),HR=hairM(p.hair);const add=(geo,m,pos,sc,rot)=>{const o=new T.Mesh(geo,m);if(pos)o.position.set(...pos);if(sc)o.scale.set(...sc);if(rot)o.rotation.set(...rot);g.add(o);return o};
    // torso + arms
    const tor=lathe([[0,0],[.8,0],[.84,.8],[.88,1.5],[.9,1.95],[.86,2.17],[.7,2.33],[.45,2.44],[.2,2.5],[0,2.52]],64);add(tor,SH,[0,0,0],[1,1,.58]);
    [-1,1].forEach(sd=>{add(new T.CapsuleGeometry(.2,1.75,8,24),cloth(p.shirt,false),[sd*.99,1.15,.02],[1,1,.9],[0,0,sd*.07]);add(new T.SphereGeometry(.31,32,24),cloth(p.shirt,false),[sd*.8,2.1,0],[1,.8,.8])});
    if(p.collar){[-1,1].forEach(sd=>{const c=add(new T.BoxGeometry(.32,.05,.22),mat('w'+p.shirt,{color:new T.Color(p.shirt).lerp(new T.Color('#ffffff'),.75),roughness:.8}),[sd*.2,2.5,.3],null,[.5,0,sd*.5])})}
    else add(new T.TorusGeometry(.28,.05,10,40),mat('d'+p.shirt,{color:new T.Color(p.shirt).multiplyScalar(.7),roughness:.85}),[0,2.52,.04],[1,1,.7],[Math.PI/2,0,0]);
    add(new T.CylinderGeometry(.17,.2,.5,32),SK,[0,2.66,0]);
    // head
    const hg=new T.Group();g.add(hg);hg.position.set(0,3.12,0);if(p.kid)hg.scale.setScalar(1.12);const H=(geo,m,pos,sc,rot)=>{const o=new T.Mesh(geo,m);if(pos)o.position.set(...pos);if(sc)o.scale.set(...sc);if(rot)o.rotation.set(...rot);hg.add(o);return o};
    const hgeo=new T.SphereGeometry(.52,64,48);{const q=hgeo.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i);if(y<0){const k=1-.22*Math.pow(-y/.52,1.6);q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*(1-.08*(-y/.52)))}}hgeo.computeVertexNormals()}
    H(hgeo,SK,[0,0,0],[1,1.16,1]);[-1,1].forEach(sd=>H(new T.SphereGeometry(.12,20,16),SK,[sd*.5,0,-.02],[.45,1,.8]));
    H(new T.SphereGeometry(.08,24,16),SK,[0,-.07,.5],[.95,1.1,1.1]);
    const EW=mat('ew',{color:'#fbfbf7',roughness:.15,clearcoat:1}),IR=mat('ir'+p.eye,{color:p.eye,roughness:.1,clearcoat:1,clearcoatRoughness:.02}),PU=mat('pu',{color:'#0a0a0a',roughness:.05,clearcoat:1});
    [-1,1].forEach(sd=>{const ex=sd*.19,ey=.08;if(blink){H(new T.CapsuleGeometry(.012,.11,4,8),hairM(p.hair),[ex,ey,.47],null,[0,0,Math.PI/2])}else{H(new T.SphereGeometry(.095,32,24),EW,[ex,ey,.405],[1.15,.85,.6]);H(new T.SphereGeometry(.056,24,16),IR,[ex,ey,.455],[1,1,.5]);H(new T.SphereGeometry(.028,16,12),PU,[ex,ey,.48],[1,1,.4])}
      H(new T.CapsuleGeometry(.024,.13,6,10),hairM(p.hair),[ex,ey+.14+(mood>0?.02:0),.46],null,[0,0,Math.PI/2+sd*(mood>0?-.12:.08)])});
    const LIP=mat('lip'+p.skin,{color:new T.Color(p.skin).lerp(new T.Color('#9b2a2a'),.55),roughness:.3,clearcoat:.6});
    if(mood>0){H(new T.TorusGeometry(.12,.024,10,32,Math.PI),LIP,[0,-.2,.47],[1,.8,1],[0,0,Math.PI]);H(new T.SphereGeometry(.1,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),mat('teeth',{color:'#ffffff',roughness:.2}),[0,-.215,.44],[1.05,.55,.5])}
    else H(new T.CapsuleGeometry(.022,.13,6,10),LIP,[0,-.22,.47],null,[0,0,Math.PI/2]);
    // hair
    const st=p.style;if(st!=='bald'&&st!=='cap'){const cap=bumpy(new T.SphereGeometry(.565,64,32,0,Math.PI*2,0,Math.PI*.5),st==='curly'?.06:.025,st==='curly'?22:12,p.seed||1);H(cap,HR,[0,.06,-.04],[1.03,1.2,1.05],[-.42,0,0]);
      [-1,1].forEach(sd=>H(new T.SphereGeometry(.2,20,16),HR,[sd*.44,.12,-.1],[.5,1,.9]))}
    if(st==='long'){const back=new T.CylinderGeometry(.56,.68,1.1,48,6,true,Math.PI*.5,Math.PI);bumpy(back,.03,14,3);H(back,mat('hrb'+p.hair,{color:p.hair,roughness:.55,sheen:1,sheenColor:new T.Color(p.hair).lerp(new T.Color('#fff'),.4),side:T.DoubleSide}),[0,-.35,-.05])}
    if(st==='bun')H(bumpy(new T.SphereGeometry(.24,32,24),.04,18,2),HR,[0,.62,-.32]);
    if(st==='curly'){const r=rnd(p.seed||5);for(let i=0;i<46;i++){const a=r()*Math.PI*2,e=r()*1.2;const v=new T.Vector3(Math.cos(a)*Math.sin(e),Math.cos(e)*1.18,Math.sin(a)*Math.sin(e)).multiplyScalar(.58);if(v.z>.3&&v.y<.45)continue;H(new T.SphereGeometry(.13,16,12),HR,[v.x,v.y+.03,v.z-.04])}}
    if(st==='cap'){const CM=mat('cap'+p.shirt,{color:new T.Color(p.shirt).multiplyScalar(.75),roughness:.7,sheen:.6});H(new T.SphereGeometry(.57,48,24,0,Math.PI*2,0,Math.PI*.48),CM,[0,.08,-.02],[1.02,1.05,1.04],[-.15,0,0]);
      H(new T.CylinderGeometry(.38,.38,.03,40,1,false,-Math.PI*.5,Math.PI),CM,[0,.12,.42],[1,1,1.1],[.12,0,0]);[-1,1].forEach(sd=>H(new T.SphereGeometry(.18,16,12),HR,[sd*.46,.0,-.12],[.5,.9,.9]))}
    if(st==='bald')[-1,1].forEach(sd=>H(new T.SphereGeometry(.2,16,12),HR,[sd*.47,.02,-.12],[.45,.8,1]));
    if(p.beard){const b=bumpy(new T.SphereGeometry(.55,48,24,0,Math.PI*2,Math.PI*.55,Math.PI*.45),.03,20,4);const bm=H(b,HR,[0,.02,.02],[.96,1.12,.98]);bm.rotation.x=.1}
    if(p.glasses){const GM=mat('gl',{color:'#1d1d1d',roughness:.3,metalness:.4});[-1,1].forEach(sd=>H(new T.TorusGeometry(.105,.014,8,32),GM,[sd*.19,.08,.5]));H(new T.CylinderGeometry(.01,.01,.1,8),GM,[0,.1,.51],null,[0,0,Math.PI/2])}
    g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});if(p.kid)g.scale.setScalar(.8);g.scale.multiplyScalar(1);return g}
  const PIMG=new Map();
  function personImg(p,mood,blink,pxW){if(failed)return null;pxW=Math.max(40,Math.round(pxW/10)*10);const key=(p.seed||0)+p.skin+p.shirt+p.style+'|'+mood+'|'+blink+'|'+pxW;if(PIMG.has(key))return PIMG.get(key);if(!init()){failed=true;return null}
    const g=person(p,mood,blink);g.rotation.y=((p.seed||0)%2?.22:-.22);if(root)scene.remove(root);root=new T.Group();root.add(g);scene.add(root);
    if(!ocam)ocam=new T.OrthographicCamera(-1,1,1,-1,.1,20);ocam.left=-1.4;ocam.right=1.4;ocam.top=4.1;ocam.bottom=-.1;ocam.position.set(0,.4,8);ocam.lookAt(0,0,0);ocam.updateProjectionMatrix();
    const cw=pxW,ch=Math.round(pxW*1.5);R.setSize(cw,ch,false);R.setClearColor(0,0);front.intensity=1.6;R.render(scene,ocam);front.intensity=0;const c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(R.domElement,0,0);
    g.traverse(o=>{if(o.geometry)o.geometry.dispose()});if(PIMG.size>80)PIMG.delete(PIMG.keys().next().value);PIMG.set(key,c);return c}
  return{B,mats,tx,lathe,R:()=>R,envTex:()=>env,init,render,stack,img,stackPx,personImg,H,ok:()=>ok&&!failed,fail:()=>failed}
})();
window.B3D=B3D;

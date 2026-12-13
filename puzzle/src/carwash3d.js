/* ================= car wash: real-time 3D bay (three.js + CC0 photo textures + CC0-based concept car) ================= */
const CW3=(()=>{
  if(typeof THREE==='undefined'||typeof B3D==='undefined'||!B3D||typeof TEX3DB==='undefined'||typeof CAR_GLB==='undefined'||typeof GLTFLoader==='undefined')return null;
  const T=THREE;let sc=null,cam=null,TX={},texReady=false,texP=null,car=null,carP=null,W={},bay=null;const ray=new T.Raycaster();
  const E0=(()=>{const c=document.createElement('canvas');c.width=c.height=2;return new T.CanvasTexture(c)})();const U={uMud:{value:E0},uRim:{value:E0},uSoap:{value:E0},uDirtRes:{value:new T.Vector2(1,1)},uDirtOff:{value:new T.Vector2(0,0)}};
  function loadTex(){if(texP)return texP;texP=Promise.all(Object.entries(TEX3DB).map(([k,u])=>new Promise(res=>{const im=new Image();im.onload=()=>{TX[k]=im;res()};im.onerror=()=>res();im.src=u}))).then(()=>{texReady=true});return texP}
  function tt(k,rx=1,ry=1,srgb){const im=TX[k];if(!im)return null;const t=new T.Texture(im);t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
  function pbr(base,rx,ry,o={}){return new T.MeshStandardMaterial(Object.assign({map:tt(base+'_Color',rx,ry,true),normalMap:tt(base+'_NormalGL',rx,ry),roughnessMap:tt(base+'_Roughness',rx,ry)},o))}
  function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
  const box=(w,h,d,m,x,y,z,par)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(par||bay).add(o);return o};
  /* screen-space grime injected into the car's own PBR materials so mud and foam get real lighting */
  function dirty(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uMud,uRim,uSoap;uniform vec2 uDirtRes,uDirtOff;')
      .replace('#include <map_fragment>',`#include <map_fragment>
        vec2 dUv=gl_FragCoord.xy/uDirtRes+uDirtOff;vec4 dM=texture2D(uMud,dUv),dR=texture2D(uRim,dUv),dS=texture2D(uSoap,dUv);
        float dirtA=max(dM.a,dR.a);vec3 dirtC=dM.a>=dR.a?dM.rgb:dR.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,dirtC,dirtA);diffuseColor.rgb=mix(diffuseColor.rgb,dS.rgb,dS.a);float dirtK=max(dirtA,dS.a);`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.97,dirtA);roughnessFactor=mix(roughnessFactor,.55,dS.a);')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-dirtK;')
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-dirtK;')
      .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=1.-dirtK;\n#endif')};
    m.customProgramCacheKey=()=>'cwdirt';m.needsUpdate=true}
  function loadCar(){if(carP)return carP;carP=new Promise(res=>{try{const b=atob(CAR_GLB),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);
    new GLTFLoader().parse(a.buffer,'',g=>{prepCar(g.scene);res(true)},e=>{console.error(e);res(false)})}catch(e){console.error(e);res(false)}});return carP}
  function prepCar(root){const g=new T.Group();g.add(root);root.rotation.y=Math.PI/2;W.paint=[];W.wheelMeshes=[];W.rimMeshes=[];W.bodyMeshes=[];
    root.updateMatrixWorld(true);const wheels=[];
    root.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;const m=o.material,n=(m.name||'');
      if(/Glass/.test(n)){o.material=new T.MeshPhysicalMaterial({color:'#0d1216',roughness:.04,metalness:0,transparent:true,opacity:.62,clearcoat:1,envMapIntensity:1.6,side:T.DoubleSide});o.castShadow=false}
      else{if(m.transmission)m.transmission=0;m.envMapIntensity=1.25}
      if(/^Paint/.test(n)){W.paint.push(o.material);o.material.clearcoat=1;o.material.clearcoatRoughness=.05;o.material.metalness=.45;o.material.roughness=.38;o.material.envMapIntensity=.9;o.material.metalnessMap=null;o.material.roughnessMap=null}
      dirty(o.material);
      const wb=new T.Box3().setFromObject(o),wc=wb.getCenter(new T.Vector3());if(/Tire|Rim|Disc/.test(n)&&wc.y<.55&&wb.max.y-wb.min.y<.9){W.wheelMeshes.push(o);if(/Rim|Disc/.test(n))W.rimMeshes.push(o)}else W.bodyMeshes.push(o)});
    // group wheel parts into four spinning hubs
    const hubs={};W.wheelMeshes.forEach(o=>{const bb=new T.Box3().setFromObject(o),c=bb.getCenter(new T.Vector3());const k=(c.x>0?'f':'r')+(c.z>0?'n':'b');(hubs[k]=hubs[k]||[]).push([o,bb])});
    W.hubs=[];Object.values(hubs).forEach(list=>{const bb=new T.Box3();list.forEach(([o,b])=>bb.union(b));const c=bb.getCenter(new T.Vector3());const p=new T.Group();p.position.copy(c);g.add(p);W.hubs.push(p);W.wheelR=(bb.max.y-bb.min.y)/2;
      list.forEach(([o])=>p.attach(o))});
    car=g;W.car=g}
  /* ---------- the wash bay ---------- */
  function build(){if(sc)return;sc=new T.Scene();sc.environment=B3D.envTex();sc.background=new T.Color('#0e1114');bay=new T.Group();sc.add(bay);
    const floor=pbr('conc',6,4,{color:'#6d7378',roughness:.42,envMapIntensity:1.1}),tile=pbr('wtile',7,2.6,{roughness:.22,color:'#eef2f4'}),steel=new T.MeshStandardMaterial({color:'#c9cfd4',metalness:.85,roughness:.32});
    const fl=new T.Mesh(new T.PlaneGeometry(24,14),floor);fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;bay.add(fl);
    const wall=new T.Mesh(new T.PlaneGeometry(24,4.2),tile);wall.position.set(0,2.1,-3.2);wall.receiveShadow=true;bay.add(wall);
    const dark=new T.MeshStandardMaterial({color:'#1a1e22',roughness:.6,metalness:.3});box(24,.25,.06,dark,0,.125,-3.17);
    // ceiling with LED panels
    const ceil=new T.Mesh(new T.PlaneGeometry(24,14),new T.MeshStandardMaterial({color:'#15191c',roughness:.8}));ceil.rotation.x=Math.PI/2;ceil.position.y=4.2;bay.add(ceil);
    const led=new T.MeshBasicMaterial({color:'#ffffff'});for(let i=-2;i<=2;i++){const p=box(2.2,.04,.24,led,i*3.2,4.17,-1.2);p.castShadow=false;const p2=box(2.2,.04,.24,led,i*3.2,4.17,1.3);p2.castShadow=false}
    // drain grate + yellow guide rails
    const grate=new T.Mesh(new T.PlaneGeometry(20,.26),new T.MeshStandardMaterial({map:canvasTex(512,32,(c,w,h)=>{c.fillStyle='#2b2f33';c.fillRect(0,0,w,h);c.fillStyle='#0a0b0c';for(let i=0;i<w;i+=8)c.fillRect(i+2,4,4,h-8)}),metalness:.7,roughness:.45}));
    grate.rotation.x=-Math.PI/2;grate.position.set(0,.004,-2.1);grate.material.map.wrapS=T.RepeatWrapping;grate.material.map.repeat.set(12,1);grate.receiveShadow=true;bay.add(grate);
    const yel=new T.MeshPhysicalMaterial({color:'#e0a800',roughness:.35,clearcoat:.6});[[-1.25],[1.25]].forEach(([z])=>{box(16,.07,.09,yel,-2,.035,z)});
    // stripes on wall
    box(24,.12,.02,new T.MeshStandardMaterial({color:'#0c5fa8',roughness:.3}),0,1.25,-3.18);
    // neon sign
    const sign=new T.Mesh(new T.PlaneGeometry(2.6,.8),new T.MeshBasicMaterial({map:canvasTex(1024,320,(c,w,h)=>{c.fillStyle='#071420';c.fillRect(0,0,w,h);c.strokeStyle='#2a3b4a';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);
      c.font='700 150px Rubik,system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.shadowColor='#59c8ff';c.shadowBlur=40;c.fillStyle='#d8f3ff';c.fillText('שטיפה',w/2,h/2+8);c.shadowBlur=20;c.fillText('שטיפה',w/2,h/2+8)})}));
    sign.position.set(-.4,2.75,-3.15);bay.add(sign);
    // gantry posts and overhead beam with nozzles (behind the car)
    [-4.3,4.3].forEach(x=>{box(.22,4.1,.22,steel,x,2.05,-2.55)});box(8.8,.24,.24,steel,0,3.6,-2.55);for(let i=-16;i<=16;i++){const n=new T.Mesh(new T.CylinderGeometry(.025,.035,.1,10),dark);n.position.set(i*.25,3.43,-2.55);bay.add(n)}
    // rotating cloth brushes
    W.brushes=[];[-3.35,3.35].forEach(x=>{const g=new T.Group();g.position.set(x,0,-1.65);bay.add(g);const core=new T.Mesh(new T.CylinderGeometry(.06,.06,3.3,12),steel);core.position.y=1.85;g.add(core);
      const N=900,strip=new T.PlaneGeometry(.5,.05);strip.translate(.25,0,0);const im=new T.InstancedMesh(strip,new T.MeshStandardMaterial({color:'#1c63b8',roughness:.75,side:T.DoubleSide}),N);const o=new T.Object3D(),col=new T.Color();
      for(let i=0;i<N;i++){o.position.set(0,.35+Math.random()*3,0);o.rotation.set((Math.random()-.5)*.6,Math.random()*Math.PI*2,-.12-Math.random()*.25);o.scale.set(.8+Math.random()*.4,1,1);o.updateMatrix();im.setMatrixAt(i,o.matrix);col.setHSL(.59,.7,.3+Math.random()*.2);im.setColorAt(i,col)}
      im.castShadow=true;g.add(im);box(.5,.12,.5,dark,0,3.55,0,g);W.brushes.push(g)});
    // hose reel + pressure unit on the wall
    {const g=new T.Group();g.position.set(3.1,1.3,-3.05);bay.add(g);const r=new T.Mesh(new T.TorusGeometry(.32,.07,12,40),new T.MeshStandardMaterial({color:'#121212',roughness:.55}));g.add(r);const h=new T.Mesh(new T.CylinderGeometry(.12,.12,.2,24),steel);h.rotation.x=Math.PI/2;g.add(h);
      box(.7,.9,.3,new T.MeshPhysicalMaterial({color:'#b5121b',roughness:.3,clearcoat:.8}),-1.1,-.6,.05,g)}
    // lights
    sc.add(new T.HemisphereLight('#dfe9f2','#2a2f33',.35));
    const key=new T.DirectionalLight('#f4f8ff',2.2);key.position.set(1.5,6,4);key.target.position.set(0,0,0);sc.add(key.target);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0005;key.shadow.normalBias=.02;key.shadow.radius=5;
    const kc=key.shadow.camera;kc.left=-6;kc.right=6;kc.top=4;kc.bottom=-4;kc.near=1;kc.far=14;sc.add(key);
    [[-3.2,3.9,.2],[0,3.9,.2],[3.2,3.9,.2]].forEach(p=>{const s=new T.SpotLight('#e8f2ff',38,9,.75,.7,1.6);s.position.set(...p);s.target.position.set(p[0],0,-.2);sc.add(s);sc.add(s.target)});
    const rim=new T.PointLight('#59c8ff',6,6,1.6);rim.position.set(-.4,2.6,-2.6);sc.add(rim);
    if(car)sc.add(car);
    // tools (3D)
    W.tools={};{const g=new T.Group();const blk=new T.MeshStandardMaterial({color:'#151515',roughness:.45}),brass=new T.MeshStandardMaterial({color:'#c9a24a',metalness:1,roughness:.25}),yl=new T.MeshPhysicalMaterial({color:'#f2b705',roughness:.35,clearcoat:.5});
      const grip=new T.Mesh(new T.CylinderGeometry(.035,.04,.2,16),blk);grip.rotation.x=.35;grip.position.set(0,-.1,.03);g.add(grip);const bd=new T.Mesh(new T.BoxGeometry(.07,.08,.26),yl);bd.position.set(0,0,-.08);g.add(bd);
      const lance=new T.Mesh(new T.CylinderGeometry(.012,.012,.55,12),new T.MeshStandardMaterial({color:'#d9dde0',metalness:.9,roughness:.25}));lance.rotation.x=Math.PI/2;lance.position.set(0,.01,-.48);g.add(lance);const tip=new T.Mesh(new T.CylinderGeometry(.022,.016,.07,14),brass);tip.rotation.x=Math.PI/2;tip.position.set(0,.01,-.77);g.add(tip);
      const trig=new T.Mesh(new T.BoxGeometry(.02,.08,.03),blk);trig.position.set(0,-.06,-.03);g.add(trig);W.tipLocal=new T.Vector3(0,.01,-.81);g.traverse(o=>{if(o.isMesh)o.castShadow=true});W.tools.hose=g}
    {const g=new T.Group();const sp=new T.Mesh(new T.CapsuleGeometry(.07,.12,6,16),new T.MeshStandardMaterial({color:'#f3c01c',roughness:.95,map:canvasTex(128,128,(c,w,h)=>{c.fillStyle='#f3c01c';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=`rgba(150,95,0,${Math.random()*.35})`;c.beginPath();c.arc(Math.random()*w,Math.random()*h,Math.random()*2.5,0,7);c.fill()}})}));
      sp.rotation.z=Math.PI/2;sp.scale.set(1,1,.55);g.add(sp);const sc2=new T.Mesh(new T.BoxGeometry(.25,.035,.13),new T.MeshStandardMaterial({color:'#1f8a3c',roughness:1}));sc2.position.y=.045;g.add(sc2);g.traverse(o=>{if(o.isMesh)o.castShadow=true});W.tools.sponge=g}
    {const g=new T.Group();const h=new T.Mesh(new T.CylinderGeometry(.018,.022,.36,14),new T.MeshPhysicalMaterial({color:'#1a1a1a',roughness:.3,clearcoat:.5}));h.position.y=.24;g.add(h);
      const head=new T.Mesh(new T.BoxGeometry(.13,.05,.08),new T.MeshPhysicalMaterial({color:'#b3121b',roughness:.35,clearcoat:.6}));head.position.y=.04;g.add(head);
      const br=new T.InstancedMesh(new T.CylinderGeometry(.003,.003,.06,4),new T.MeshStandardMaterial({color:'#efe7cf',roughness:.8}),120);const o=new T.Object3D();for(let i=0;i<120;i++){o.position.set((Math.random()-.5)*.12,-.01,(Math.random()-.5)*.07);o.updateMatrix();br.setMatrixAt(i,o.matrix)}g.add(br);g.traverse(o=>{if(o.isMesh)o.castShadow=true});W.tools.brush=g}
    {const g=new T.Group();const geo=new T.PlaneGeometry(.34,.24,16,12);const pa=geo.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i);pa.setZ(i,Math.sin(x*14)*.012+Math.cos(y*18+x*6)*.008-x*x*.5)}geo.computeVertexNormals();
      const t=new T.Mesh(geo,new T.MeshStandardMaterial({color:'#2f8fd8',roughness:1,side:T.DoubleSide,map:canvasTex(128,128,(c,w,h)=>{c.fillStyle='#2f8fd8';c.fillRect(0,0,w,h);for(let i=0;i<3000;i++){c.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?40:255},255,${Math.random()*.12})`;c.fillRect(Math.random()*w,Math.random()*h,2,2)}c.fillStyle='#1d5f94';c.fillRect(0,h-10,w,10)})}));
      t.rotation.x=-Math.PI/2;g.add(t);t.castShadow=true;W.tools.towel=g}
    Object.values(W.tools).forEach(g=>{g.visible=false;sc.add(g)});
    // water spray particles
    const N=700,pg=new T.BufferGeometry();W.pp=new Float32Array(N*3);W.pv=new Float32Array(N*3);W.pl=new Float32Array(N);pg.setAttribute('position',new T.BufferAttribute(W.pp,3));
    for(let i=0;i<N;i++){W.pp[i*3+1]=-50}W.pN=N;W.pi=0;
    const dot=canvasTex(64,64,(c,w,h)=>{const G=c.createRadialGradient(32,32,0,32,32,32);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.4,'rgba(220,240,255,.8)');G.addColorStop(1,'rgba(200,230,255,0)');c.fillStyle=G;c.fillRect(0,0,w,h)});
    W.spray=new T.Points(pg,new T.PointsMaterial({size:.035,map:dot,transparent:true,depthWrite:false,opacity:.85,color:'#e8f6ff'}));W.spray.frustumCulled=false;sc.add(W.spray);
    cam=new T.PerspectiveCamera(30,16/10,.1,60)}
  function setCam(aspect){cam.aspect=aspect;const hf=50*Math.PI/180;cam.fov=Math.max(24,2*Math.atan(Math.tan(hf/2)/aspect)*180/Math.PI);cam.position.set(1.1,2.15,7.3);cam.lookAt(.15,.62,0);cam.updateProjectionMatrix()}
  let rw=1,rh=1;
  function render(w,h,o={}){const R=B3D.R();R.setSize(w,h,false);rw=w;rh=h;U.uDirtRes.value.set(w,h);R.setClearColor('#0e1114',1);R.toneMappingExposure=o.exp||.95;setCam(w/h);R.render(sc,cam);return R.domElement}
  /* silhouette of the car (or only its rims) at mask resolution */
  function silhouette(w,h,only){const R=B3D.R();const vis=[];sc.traverse(o=>{if(o.isMesh||o.isPoints||o.isInstancedMesh){vis.push([o,o.visible]);let c=false,p=o;while(p){if(p===car){c=true;break}p=p.parent}o.visible=c}});const swap=[];const wm=new T.MeshBasicMaterial({color:'#fff'}),bm=new T.MeshBasicMaterial({color:'#000'});car.traverse(o=>{if(o.isMesh){swap.push([o,o.material]);o.material=only&&!only.includes(o)?bm:wm}});
    const bg=sc.background;sc.background=new T.Color('#000');const sh=R.shadowMap.enabled;R.shadowMap.enabled=false;const tm=R.toneMapping;R.toneMapping=T.NoToneMapping;
    R.setSize(w,h,false);setCam(w/h);R.setClearColor('#000',1);R.render(sc,cam);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(R.domElement,0,0,w,h);
    swap.forEach(([o,m])=>o.material=m);sc.background=bg;R.shadowMap.enabled=sh;R.toneMapping=tm;vis.forEach(([o,v])=>o.visible=v);
    const id=x.getImageData(0,0,w,h),d=id.data;let x0=w,y0=h,x1=0,y1=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4,a=d[k];d[k+3]=a>40?255:0;d[k]=d[k+1]=d[k+2]=255;if(a>40){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}x.putImageData(id,0,0);c.bb=[x0,y0,x1,y1];return c}
  return{loadTex,loadCar,ready:()=>texReady&&!!car,build,render,silhouette,W:()=>W,cam:()=>cam,scene:()=>sc,car:()=>car,U,T,ray,setCam,rs:()=>[rw,rh],canvasTex}
})();
if(CW3&&B3D.init()){
  const T=THREE;
  const PAINT=[['#a50d16','מכונית אדומה'],['#0e3d8c','מכונית כחולה'],['#e9eaea','מכונית לבנה'],['#17191c','מכונית שחורה'],['#d39b00','מכונית זהובה']];
  const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const ctex=c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t};
  let coverImg=null;
  function hitCar(px,py){const V=P.V,n=new T.Vector2((px-V.x)/V.w*2-1,-((py-V.y)/V.h*2-1));const cam=CW3.cam();CW3.ray.setFromCamera(n,cam);const h=CW3.ray.intersectObject(CW3.car(),true)[0];
    if(h){const nm=h.face?h.face.normal.clone().transformDirection(h.object.matrixWorld):new T.Vector3(0,0,1);if(nm.dot(CW3.ray.ray.direction)>0)nm.negate();return{p:h.point,n:nm}}
    const pl=new T.Plane(new T.Vector3(0,0,1),-1.2),p=new T.Vector3();CW3.ray.ray.intersectPlane(pl,p);return{p:p||new T.Vector3(0,.6,1.2),n:new T.Vector3(0,0,1),miss:true}}
  GAMES.carwash={name:'שטיפת מכוניות',sub:'שוטפים, מסבנים ומייבשים עד שהרכב מבריק',edge:'#2e86de',W:1600,H:1000,levels:PAINT.map(p=>p[1]),
    cover(x,lv){if(!coverImg){CW3.loadTex();CW3.loadCar().then(ok=>{if(!ok||coverImg)return;CW3.loadTex().then(()=>{try{CW3.build();coverImg=PAINT.map(p=>{CW3.W().paint.forEach(m=>m.color.set(p[0]));const g=CW3.render(640,480);const c=mkC(640,480);c.getContext('2d').drawImage(g,0,0);return c})}catch(e){console.error(e)}})})}
      if(coverImg){x.drawImage(coverImg[Math.max(0,lv)],0,0,640,480)}else{x.fillStyle='#14181c';x.fillRect(0,0,640,480);textOut(x,'🚗',320,240,120)}},
    start(S,lv){CW3.loadTex();CW3.loadCar();Object.assign(S,{lv,W:WSTEPS.filter(w=>w.k!=='rims'||lv>=2),step:-1,phase:'load',t:0,carX:-11,parts:[],prog:0,hintT:0,base:null,toolP:null})},
    setup(S){CW3.build();const W=CW3.W();W.paint.forEach(m=>m.color.set(PAINT[S.lv][0]));W.car.position.set(0,0,0);W.car.updateMatrixWorld(true);
      const V=P.V;S.MW=420;S.MH=Math.round(420*V.h/V.w);S.mask=CW3.silhouette(S.MW,S.MH);S.rmask=CW3.silhouette(S.MW,S.MH,W.rimMeshes);
      const [x0,y0,x1,y1]=S.mask.bb;S.bb=S.mask.bb;const bw=x1-x0,bh=y1-y0;S.L={mud:mkC(S.MW,S.MH),rims:mkC(S.MW,S.MH),soap:mkC(S.MW,S.MH),drops:mkC(S.MW,S.MH)};
      {const x=S.L.mud.getContext('2d');const r=rng(S.lv*31+7);const n=26+S.lv*8;
        for(let i=0;i<n;i++){const low=Math.pow(r(),1.6);const mx=x0+r()*bw,my=y1-low*bh*.8,mr=(12+r()*22)*(1.1-low*.5);x.beginPath();for(let k=0;k<16;k++){const a=k/16*TAU,rr=mr*(.6+r()*.5);x.lineTo(mx+Math.cos(a)*rr*1.3,my+Math.sin(a)*rr)}x.closePath();
          const c1=`rgba(${105+r()*35|0},${76+r()*22|0},${48+r()*14|0},.92)`;x.fillStyle=rg(x,mx,my,mr*.1,mr*1.3,[[0,c1],[.7,'rgba(128,98,66,.7)'],[1,'rgba(140,110,78,0)']]);x.fill()}
        for(let i=0;i<30+S.lv*8;i++){const mx=x0+r()*bw,my=y1-r()*bh*.45;const dl=4+r()*12;x.beginPath();x.moveTo(mx,my);x.lineTo(mx+(r()-.5)*2,my+dl);x.strokeStyle=`rgba(${100+r()*25|0},74,46,.55)`;x.lineWidth=1+r()*2;x.lineCap='round';x.stroke()}
        for(let i=0;i<160;i++){const mx=x0+r()*bw,my=y1-Math.pow(r(),2)*bh*.6;x.fillStyle=`rgba(${85+r()*45|0},${62+r()*25|0},38,${.5+r()*.5})`;x.beginPath();x.arc(mx,my,.8+r()*2.6,0,TAU);x.fill()}
        // dusty film over everything
        x.globalCompositeOperation='destination-over';const G=x.createLinearGradient(0,y0,0,y1);G.addColorStop(0,'rgba(150,130,104,.16)');G.addColorStop(.5,'rgba(138,110,80,.34)');G.addColorStop(.8,'rgba(112,84,56,.7)');G.addColorStop(1,'rgba(92,68,44,.9)');x.fillStyle=G;x.fillRect(0,0,S.MW,S.MH);x.globalCompositeOperation='destination-in';x.drawImage(S.mask,0,0)}
      {const x=S.L.rims.getContext('2d');const r=rng(S.lv*5+1);x.fillStyle='rgba(52,40,30,.9)';x.fillRect(0,0,S.MW,S.MH);for(let i=0;i<900;i++){x.fillStyle=`rgba(${40+r()*40|0},${30+r()*20|0},20,${.6+r()*.4})`;x.beginPath();x.arc(r()*S.MW,r()*S.MH,.6+r()*2,0,TAU);x.fill()}
        x.globalCompositeOperation='destination-in';x.drawImage(S.rmask,0,0);{const cm=mkC(S.MW,S.MH),q=cm.getContext('2d');const cam=CW3.cam();W.hubs.forEach(h=>{const p=new T.Vector3();h.getWorldPosition(p);const a=p.clone().project(cam),b=p.clone().add(new T.Vector3(0,W.wheelR*.75,0)).project(cam);const cx=(a.x+1)/2*S.MW,cy=(1-a.y)/2*S.MH,rr=Math.abs(b.y-a.y)/2*S.MH;q.beginPath();q.arc(cx,cy,rr,0,TAU);q.fill()});x.drawImage(cm,0,0)}if(S.lv<2)x.clearRect(0,0,S.MW,S.MH)}
      S.tex={mud:ctex(S.L.mud),rims:ctex(S.L.rims),soap:ctex(S.L.soap)};CW3.U.uMud.value=S.tex.mud;CW3.U.uRim.value=S.tex.rims;CW3.U.uSoap.value=S.tex.soap;
      this.full=this.count(S,S.mask);const v=new T.Vector3(0,.6,0).project(CW3.cam());S.c0=[v.x,v.y];W.car.position.x=S.carX;S.phase='in';S.t=0;
      if(S.lv<2)S.L.rims.getContext('2d').clearRect(0,0,S.MW,S.MH)},
    count(S,c){const d=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=8)if(d[i]>60)n++;return n||1},
    layer(S,k){return S.L[k==='rinse'?'soap':k==='dry'?'drops':k]},
    brush(S,px,py,lpx,lpy){const st=S.W[S.step];if(!st)return;const V=P.V,L=this.layer(S,st.k),x=L.getContext('2d');const f=S.MW/V.w;
      const ax=((lpx??px)-V.x)*f,ay=((lpy??py)-V.y)*f,bx=(px-V.x)*f,by=(py-V.y)*f;const d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/4));
      for(let i=0;i<=n;i++){const qx=lerp(ax,bx,i/n),qy=lerp(ay,by,i/n);
        if(st.k==='soap'){x.globalCompositeOperation='source-over';for(let j=0;j<4;j++){const rr=3+Math.random()*7,ox=(Math.random()-.5)*26,oy=(Math.random()-.5)*20;Cp(x,qx+ox,qy+oy,rr,rg(x,qx+ox,qy+oy,rr*.1,rr,[[0,'rgba(255,255,255,.97)'],[.7,'rgba(236,244,252,.93)'],[1,'rgba(200,220,240,.85)']],-rr*.3,-rr*.3))}}
        else{x.globalCompositeOperation='destination-out';Cp(x,qx,qy,st.k==='dry'?19:st.k==='rims'?8:16,st.k==='rims'?'rgba(0,0,0,.5)':'rgba(0,0,0,.8)')}}
      if(st.k==='soap'){x.globalCompositeOperation='destination-in';x.drawImage(S.mask,0,0)}x.globalCompositeOperation='source-over';
      if(st.k==='mud'){} if(S.tex){if(st.k==='mud')S.tex.mud.needsUpdate=true;if(st.k==='rims')S.tex.rims.needsUpdate=true;if(st.k==='soap'||st.k==='rinse')S.tex.soap.needsUpdate=true}},
    down(S,px,py){if(S.phase!=='wash')return;S.last=[px,py];S.press=true;const tool=S.W[S.step].tool;
      if(tool==='hose')noiseStart(1800,.7,.07);else if(tool==='brush')noiseStart(3000,.5,.03,'highpass');else if(tool==='towel')noiseStart(700,.6,.03,'lowpass');this.brush(S,px,py)},
    move(S,px,py,pressed){S.cur=[px,py];if(!pressed||!S.press||S.phase!=='wash')return;const l=S.last;this.brush(S,px,py,l[0],l[1]);S.last=[px,py];
      if(S.W[S.step].tool==='sponge'&&Math.random()<.12)tone(320+Math.random()*120,0,.08,'sine',.05,240)},
    up(S){S.press=false;noiseStop()},
    nextStep(S){S.step++;S.prog=0;if(S.step>=S.W.length){S.phase='shine';S.t=0;noiseStop();S.press=false;praise('win');say('וואו! מבריק!');return}
      const st=S.W[S.step];if(st.k==='dry'){const x=S.L.drops.getContext('2d');const r=rng(5);const[x0,y0,x1,y1]=S.bb;
        for(let i=0;i<900;i++){const dx=x0+r()*(x1-x0),dy=y0+r()*(y1-y0),dr=.5+r()*1.6;Ep(x,dx,dy,dr*.85,dr,0,rg(x,dx-dr*.3,dy-dr*.35,.1,dr,[[0,'rgba(255,255,255,.9)'],[.3,'rgba(225,238,250,.35)'],[.85,'rgba(200,220,240,.08)'],[1,'rgba(20,30,40,.18)']]))}
        x.globalCompositeOperation='destination-in';x.drawImage(S.mask,0,0);x.globalCompositeOperation='source-over'}
      if(S.step>0)sfx.snap();say(st.n)},
    frame(x,S,dt,t){S.t+=dt;const V=P.V;
      if(S.phase==='load'){if(CW3.ready()){this.setup(S)}else{x.fillStyle='#0e1114';x.fillRect(V.x,V.y,V.w,V.h);textOut(x,'הרכב בדרך...',800,500,42);return}}
      const W=CW3.W(),car=W.car;
      if(S.phase==='in'){const p=Math.min(1,S.t/2.6),e=1-Math.pow(1-p,3);const nx=lerp(-11,0,e);const dx=nx-S.carX;S.carX=nx;W.hubs.forEach(h=>h.rotation.z-=dx/W.wheelR);if(p>=1){S.phase='wash';S.t=0;this.nextStep(S)}}
      if(S.phase==='shine'&&S.t>2.4){S.phase='out';S.t=0;tone(392,0,.25,'square',.08);tone(392,.32,.35,'square',.08)}
      if(S.phase==='out'){const sp=Math.min(9,S.t*6);const dx=sp*dt;S.carX+=dx;W.hubs.forEach(h=>h.rotation.z-=dx/W.wheelR);if(S.carX>13&&!S.fin){S.fin=true;finishLevel()}}
      car.position.x=S.carX;car.updateMatrixWorld(true);
      // keep screen-space grime glued to the moving car
      {const v=new T.Vector3(S.carX,.6,0).project(CW3.cam());CW3.U.uDirtOff.value.set(-(v.x-S.c0[0])/2,-(v.y-S.c0[1])/2)}
      W.brushes.forEach((b,i)=>b.rotation.y+=dt*(S.phase==='wash'&&S.W[S.step]&&S.W[S.step].k==='soap'?7:2.2)*(i?-1:1));
      // progress
      if(S.phase==='wash'){S.hintT+=dt;S.cT=(S.cT||0)+dt;if(S.cT>.25){S.cT=0;const st=S.W[S.step],L=this.layer(S,st.k);
        const n=this.count(S,L);if(st.k==='soap')S.prog=Math.min(1,n/(this.full*.72));else{if(S.base==null||S.baseStep!==S.step){S.base=n;S.baseStep=S.step}S.prog=Math.min(1,1-n/Math.max(1,S.base))}
        if(st.k==='rims'&&S.base<40)S.prog=1;
        if(S.prog>=.88&&!S.adv){S.adv=true;S.fade=1;S.fadeStep=S.step}}
        if(S.fade>0){S.fade-=dt*2.2;const st=S.W[S.fadeStep],L=this.layer(S,st.k),lx=L.getContext('2d');
          if(st.k!=='soap'){lx.globalCompositeOperation='destination-out';lx.fillStyle='rgba(0,0,0,.25)';lx.fillRect(0,0,S.MW,S.MH);lx.globalCompositeOperation='source-over'}
          else{lx.fillStyle='rgba(246,250,255,.25)';lx.fillRect(0,0,S.MW,S.MH);lx.globalCompositeOperation='destination-in';lx.drawImage(S.mask,0,0);lx.globalCompositeOperation='source-over'}
          S.tex.mud.needsUpdate=S.tex.rims.needsUpdate=S.tex.soap.needsUpdate=true;
          if(S.fade<=0){if(st.k!=='soap')lx.clearRect(0,0,S.MW,S.MH);S.adv=false;S.base=null;noiseStop();S.press=false;this.nextStep(S)}}}
      // 3D tool follows the finger on the car's surface
      const st=S.W[S.step];Object.entries(W.tools).forEach(([k,g])=>g.visible=false);let pos=null,demo=false;
      if(S.phase==='wash'&&st){pos=S.press&&S.last?S.last:S.cur&&S.cur[1]<V.y+V.h-60&&S.cur[1]>V.y+150?S.cur:null;
        if(!pos){demo=true;const[x0,y0,x1,y1]=S.bb,f=V.w/S.MW;pos=[V.x+(x0+(x1-x0)*(.5+Math.sin(t*1.3)*.32))*f,V.y+(y0+(y1-y0)*(.62+Math.cos(t*2.6)*.12))*f]}
        const h=hitCar(pos[0],pos[1]),g=W.tools[st.tool];g.visible=true;
        if(st.tool==='hose'){const cp=CW3.cam().position;const at=h.p.clone();const base=cp.clone().lerp(at,.52).add(new T.Vector3(.45,-.55,0));g.position.copy(base);g.lookAt(at);g.rotateY(Math.PI);
          if(S.press||demo&&Math.sin(t*2)>.6){g.updateMatrixWorld(true);const tip=W.tipLocal.clone().applyMatrix4(g.matrixWorld);const dir=at.clone().sub(tip);const L=dir.length();dir.normalize();
            for(let i=0;i<14;i++){const j=W.pi=(W.pi+1)%W.pN;const s=7+Math.random()*2;W.pp[j*3]=tip.x;W.pp[j*3+1]=tip.y;W.pp[j*3+2]=tip.z;W.pv[j*3]=dir.x*s+(Math.random()-.5)*.5;W.pv[j*3+1]=dir.y*s+(Math.random()-.5)*.5;W.pv[j*3+2]=dir.z*s+(Math.random()-.5)*.5;W.pl[j]=L/s}
            for(let i=0;i<6;i++){const j=W.pi=(W.pi+1)%W.pN;W.pp[j*3]=at.x;W.pp[j*3+1]=at.y;W.pp[j*3+2]=at.z;const n=h.n;W.pv[j*3]=n.x*2+(Math.random()-.5)*3;W.pv[j*3+1]=n.y*2+Math.random()*2.5;W.pv[j*3+2]=n.z*2+(Math.random()-.5)*3;W.pl[j]=.35+Math.random()*.3}}}
        else{g.position.copy(h.p).addScaledVector(h.n,st.tool==='brush'?.05:.06);const up=new T.Vector3(0,1,0);const m=new T.Matrix4().lookAt(new T.Vector3(),h.n.clone().negate(),Math.abs(h.n.y)>.9?new T.Vector3(1,0,0):up);g.quaternion.setFromRotationMatrix(m);g.rotateX(Math.PI/2);
          if(S.press)g.position.addScaledVector(h.n,-.015+Math.sin(t*30)*.006);if(st.tool==='towel')g.rotateY(Math.sin(t*3)*.3)}
        if(st.tool==='sponge'&&S.press&&Math.random()<.5){const q=h.p.clone().project(CW3.cam());S.parts.push({x:V.x+(q.x+1)/2*V.w+(Math.random()-.5)*60,y:V.y+(1-q.y)/2*V.h-10,vx:(Math.random()-.5)*40,vy:-50-Math.random()*60,life:1.2,r:4+Math.random()*9})}}
      // particles
      {const pp=W.pp,pv=W.pv,pl=W.pl;for(let i=0;i<W.pN;i++){if(pl[i]>0){pl[i]-=dt;pv[i*3+1]-=9.8*dt;pp[i*3]+=pv[i*3]*dt;pp[i*3+1]+=pv[i*3+1]*dt;pp[i*3+2]+=pv[i*3+2]*dt;if(pl[i]<=0||pp[i*3+1]<0)pp[i*3+1]=-50,pl[i]=0}}W.spray.geometry.attributes.position.needsUpdate=true}
      // render 3D
      const c=$('#pcv');const scl=window.__k3scale||Math.min(1,1.6/P.d);const gl=CW3.render(Math.round(c.width*scl),Math.round(c.height*scl),{exp:S.phase==='shine'?1.05:.95});x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(gl,0,0,c.width,c.height);x.restore();
      // water drops (dry step) and sparkles drawn over the car
      const off=CW3.U.uDirtOff.value;const ox=-off.x*V.w,oy=off.y*V.h;
      {const fk=S.fade>0&&S.W[S.fadeStep]&&S.W[S.fadeStep].k;if(S.L&&(S.W[S.step]&&S.W[S.step].k==='dry'||fk==='dry')){x.drawImage(S.L.drops,V.x+ox,V.y+oy,V.w,V.h)}}
      if(S.phase==='shine'||S.phase==='out'){const[x0,y0,x1,y1]=S.bb,f=V.w/S.MW;const r=rng(Math.floor(t*6));for(let i=0;i<9;i++){const sx=V.x+ox+(x0+r()*(x1-x0))*f,sy=V.y+oy+(y0+r()*(y1-y0)*.7)*f,ss=10+r()*20;x.save();x.translate(sx,sy);x.rotate(t);starPath(x,0,0,ss,ss*.22,4);x.fillStyle='rgba(255,255,255,.95)';x.shadowColor='#fff';x.shadowBlur=14;x.fill();x.restore()}}
      S.parts.forEach(p=>{p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt});S.parts=S.parts.filter(p=>p.life>0);
      S.parts.forEach(p=>{x.beginPath();x.arc(p.x,p.y,p.r,0,TAU);x.strokeStyle=`rgba(255,255,255,${p.life*.6})`;x.lineWidth=1.5;x.stroke();Cp(x,p.x-p.r*.3,p.y-p.r*.3,p.r*.25,`rgba(255,255,255,${p.life*.7})`)});
      if(S.phase==='wash'&&!(S.press)&&S.hintT>1.5){const[x0,y0,x1,y1]=S.bb,f=V.w/S.MW;const hx=V.x+(x0+(x1-x0)*(.5+Math.sin(t*1.3)*.32))*f,hy=V.y+(y0+(y1-y0)*(.62+Math.cos(t*2.6)*.12))*f;x.save();x.globalAlpha=.5+Math.sin(t*6)*.2;x.strokeStyle='#fff';x.lineWidth=4;x.setLineDash([10,10]);x.beginPath();x.arc(hx,hy,46,0,TAU);x.stroke();x.restore()}
      // HUD
      if(S.step>=0){const hy=Math.max(130,V.y+160);x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=14;RRp(x,520,hy-36,S.W.length>4?630:560,72,36,'rgba(10,16,22,.72)');x.restore();
        S.W.forEach((w,i)=>{const cx=580+i*70,on=i===S.step,dn=i<S.step||S.phase!=='wash';Cp(x,cx,hy,24,dn?'#27ae60':on?'#f1c40f':'rgba(255,255,255,.18)');
          if(dn){x.beginPath();x.moveTo(cx-10,hy);x.lineTo(cx-3,hy+8);x.lineTo(cx+11,hy-8);x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';x.stroke()}else textOut(x,String(i+1),cx,hy+1,22,on?'#3a2a00':'#fff','rgba(0,0,0,0)')});
        if(S.phase==='wash'){const pbx=S.W.length>4?940:870;RRp(x,pbx,hy-10,180,20,10,'rgba(255,255,255,.15)');RRp(x,pbx,hy-10,Math.max(20,180*S.prog),20,10,'#2ecc71');textOut(x,S.W[S.step].n,800,hy+66,36,'#fff')}}
    },
    stop(S){noiseStop();const W=CW3.W();if(W.tools)Object.values(W.tools).forEach(g=>g.visible=false)}
  };
}

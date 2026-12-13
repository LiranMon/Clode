/* ================= burger restaurant: first-person 3D kitchen (three.js + CC0 photo textures) ================= */
const K3=(()=>{
  if(typeof THREE==='undefined'||typeof B3D==='undefined'||!B3D||typeof TEX3D==='undefined')return null;
  const T=THREE,F=.135;let sc=null,cam=null,TX={},texReady=false,texP=null,ray=new T.Raycaster(),W={};
  function loadTex(){if(texP)return texP;texP=Promise.all(Object.entries(TEX3D).map(([k,u])=>new Promise(res=>{const im=new Image();im.onload=()=>{TX[k]=im;res()};im.onerror=()=>res();im.src=u}))).then(()=>{texReady=true});return texP}
  function tt(k,rx=1,ry=1,srgb){const im=TX[k];if(!im)return null;const t=new T.Texture(im);t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t}
  function pbr(base,rx,ry,o={}){return new T.MeshStandardMaterial(Object.assign({map:tt(base+'_Color',rx,ry,true),normalMap:tt(base+'_NormalGL',rx,ry),roughnessMap:tt(base+'_Roughness',rx,ry)},o))}
  const box=(w,h,d,m,x,y,z,par)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(par||sc).add(o);return o};
  function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
  const TOPY=.9;
  const PANS=['rawPatty','bun','top','cheese','lettuce','tomato','onion','pickle','bacon','egg','ketchup','mustard','mayo','avocado'];
  const panPos=i=>[-.54+(i%7)*.18,TOPY,.23+Math.floor(i/7)*.15];
  const GRILL=[[-.7,-.48],[-.5,-.48],[-.7,-.26],[-.5,-.26]],BOARD=[0,-.3],BELL=[.24,-.04],TRASH=[-.27,-.05],FRY=[.41,-.47],DRINK=[.72,-.6],TRAY=[.6,-.12];
  function food(k,seed=3,state){const g=B3D.B[k==='rawPatty'?'patty':k](seed,k==='rawPatty'?'raw':state);g.scale.setScalar(F);g.traverse(o=>{if(o.isMesh||o.isInstancedMesh){o.castShadow=true;o.receiveShadow=true}});return g}
  function bottle(col){const m=B3D.mats();const g=new T.Group();const body=new T.Mesh(B3D.lathe([[0,0],[.028,0],[.03,.005],[.03,.12],[.026,.14],[.012,.15],[.006,.18],[.002,.19],[0,.19]],32),new T.MeshPhysicalMaterial({color:col,roughness:.25,clearcoat:.8}));g.add(body);
    const lab=new T.Mesh(new T.CylinderGeometry(.0305,.0305,.05,32,1,true),new T.MeshStandardMaterial({color:'#f4f1ea',roughness:.6}));lab.position.y=.07;g.add(lab);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
  /* ---------- build the static kitchen ---------- */
  function build(){if(sc)return;const R=B3D.R();sc=new T.Scene();sc.environment=B3D.envTex();sc.background=new T.Color('#20262b');
    const steel=pbr('steel',2,2,{metalness:.7,roughness:.42,color:'#eef1f3',envMapIntensity:2.4}),steelS=pbr('steel',.6,.6,{metalness:.7,roughness:.38,color:'#f2f4f6',envMapIntensity:2.4});W.steel=steelS;
    const tile=pbr('tile',4.6,2.4,{roughness:.35}),grid=pbr('grid',1,1,{metalness:.45,roughness:.6,color:'#9a9da0',envMapIntensity:1.5}),wood=pbr('wood',1,1,{roughness:.6});
    // counter + wall
    box(2.6,.05,1.5,steel,0,TOPY-.025,-.02);const wall=new T.Mesh(new T.PlaneGeometry(2.8,1.6),tile);wall.position.set(0,TOPY+.8,-.75);wall.receiveShadow=true;sc.add(wall);
    box(2.6,.012,.06,steelS,0,TOPY+.006,-.72);
    // ticket rail on the wall
    box(1.6,.018,.03,steelS,-.15,1.33,-.735);
    // cold rail: recessed pans
    box(1.32,.012,.33,new T.MeshStandardMaterial({color:'#3a3f44',metalness:.6,roughness:.5}),0,TOPY+.001,.305);
    W.pans=[];PANS.forEach((k,i)=>{const[x,y,z]=panPos(i);const g=new T.Group();g.position.set(x,y,z);sc.add(g);g.userData.hit='pan:'+k;
      box(.172,.012,.14,steelS,0,.004,0,g);const inner=box(.152,.01,.118,new T.MeshStandardMaterial({color:'#7d8388',metalness:.8,roughness:.5}),0,.006,0,g);
      // contents
      const S=['ketchup','mustard','mayo'].includes(k);if(S){const b=bottle(k==='ketchup'?'#b3140c':k==='mustard'?'#e8b10f':'#f6f1e2');b.rotation.z=Math.PI/2;b.scale.setScalar(.72);b.position.set(.068,.035,-.028);g.add(b);const b2=bottle(k==='ketchup'?'#b3140c':k==='mustard'?'#e8b10f':'#f6f1e2');b2.rotation.z=Math.PI/2;b2.scale.setScalar(.72);b2.position.set(.068,.035,.03);g.add(b2)}
      else{const n=k==='top'||k==='bun'||k==='rawPatty'?2:2;for(let j=0;j<n;j++){const f=food(k,j+2);f.position.set((j-(n-1)/2)*.072,.012+j*.004,(j%2?.01:-.01));f.rotation.y=j*1.3;f.scale.multiplyScalar(k==='lettuce'||k==='cheese'?.6:.56);g.add(f)}}
      W.pans.push(g)});
    // griddle
    {const g=new T.Group();g.position.set(-.6,TOPY,-.37);sc.add(g);g.userData.hit='grill';box(.44,.05,.42,steelS,0,.025,0,g);box(.4,.012,.38,grid,0,.056,0,g);box(.44,.08,.012,steelS,0,.09,-.205,g);box(.012,.08,.42,steelS,-.215,.09,0,g);box(.012,.08,.42,steelS,.215,.09,0,g);W.grill=g}
    // board with parchment
    {const g=new T.Group();g.position.set(BOARD[0],TOPY,BOARD[1]);sc.add(g);g.userData.hit='board';box(.4,.024,.3,wood,0,.012,0,g);const pm=new T.Mesh(new T.PlaneGeometry(.2,.2),new T.MeshStandardMaterial({map:canvasTex(256,256,(c,w,h)=>{c.fillStyle='#f3ead6';c.fillRect(0,0,w,h);c.fillStyle='rgba(180,40,30,.55)';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)c.fillRect(i*32,j*32,32,32)}),roughness:.8}));pm.rotation.set(-Math.PI/2,0,.4);pm.position.y=.0245;pm.receiveShadow=true;g.add(pm);W.board=g}
    // bell
    {const g=new T.Group();g.position.set(BELL[0],TOPY,BELL[1]);sc.add(g);g.userData.hit='bell';const base=new T.Mesh(new T.CylinderGeometry(.045,.05,.014,40),new T.MeshStandardMaterial({color:'#151515',roughness:.4}));base.position.y=.007;g.add(base);
      const dome=new T.Mesh(new T.SphereGeometry(.04,40,20,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:'#e2b55a',metalness:1,roughness:.18}));dome.position.y=.014;g.add(dome);const b=new T.Mesh(new T.CylinderGeometry(.005,.007,.014,16),dome.material);b.position.y=.06;g.add(b);
      g.traverse(o=>{if(o.isMesh)o.castShadow=true});W.bell=g;W.dome=dome}
    // trash chute
    {const g=new T.Group();g.position.set(TRASH[0],TOPY,TRASH[1]);sc.add(g);g.userData.hit='trash';const ring=new T.Mesh(new T.TorusGeometry(.065,.01,16,48),steelS);ring.rotation.x=Math.PI/2;ring.position.y=.004;g.add(ring);
      const hole=new T.Mesh(new T.CircleGeometry(.065,48),new T.MeshBasicMaterial({color:'#050505'}));hole.rotation.x=-Math.PI/2;hole.position.y=.002;g.add(hole);W.trash=g}
    // fryer
    {const g=new T.Group();g.position.set(FRY[0],TOPY,FRY[1]);sc.add(g);g.userData.hit='fryer';box(.28,.07,.4,steelS,0,.035,0,g);box(.28,.16,.014,steelS,0,.12,-.193,g);
      const oil=new T.Mesh(new T.PlaneGeometry(.22,.26),new T.MeshPhysicalMaterial({color:'#6e4a10',roughness:.05,clearcoat:1,metalness:.1}));oil.rotation.x=-Math.PI/2;oil.position.set(0,.062,-.02);g.add(oil);W.oil=oil;
      const bk=new T.Group();g.add(bk);W.basket=bk;const mesh=canvasTex(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#c9ced3';c.lineWidth=3;for(let i=0;i<=w;i+=12){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke()}});
      const wm=new T.MeshStandardMaterial({map:mesh,alphaTest:.4,transparent:true,metalness:.8,roughness:.4,side:T.DoubleSide});const bb=new T.Mesh(new T.BoxGeometry(.18,.07,.2),wm);bb.position.y=.035;bk.add(bb);
      const hd=new T.Mesh(new T.CylinderGeometry(.007,.007,.2,12),new T.MeshStandardMaterial({color:'#1d1d1d',roughness:.5}));hd.rotation.x=Math.PI/2.6;hd.position.set(0,.09,.16);bk.add(hd);
      const fr=new T.InstancedMesh(new T.BoxGeometry(.008,.008,.07),B3D.mats().fries,40);const o=new T.Object3D();for(let i=0;i<40;i++){o.position.set((Math.random()-.5)*.15,.01+Math.random()*.04,(Math.random()-.5)*.15);o.rotation.set(Math.random()*.6,Math.random()*3,Math.random()*.6);o.updateMatrix();fr.setMatrixAt(i,o.matrix)}fr.visible=false;bk.add(fr);W.fries=fr;W.friesMat=B3D.mats().fries.clone();fr.material=W.friesMat;
      bk.position.set(0,.13,-.02);g.traverse(q=>{if(q.isMesh)q.castShadow=true});W.fryer=g}
    // drink dispenser
    {const g=new T.Group();g.position.set(DRINK[0],TOPY,DRINK[1]);sc.add(g);box(.3,.46,.2,steelS,0,.23,0,g);
      const DR=['#3b1a0e','#ff9f1a','#f2e86d'];W.nozzles=[];DR.forEach((c,i)=>{const x=(i-1)*.09;const p=new T.Mesh(new T.PlaneGeometry(.08,.12),new T.MeshPhysicalMaterial({map:canvasTex(128,192,(q,w,h)=>{const G=q.createLinearGradient(0,0,0,h);G.addColorStop(0,c);G.addColorStop(1,'#111');q.fillStyle=G;q.fillRect(0,0,w,h);q.fillStyle='rgba(255,255,255,.85)';q.beginPath();q.arc(w/2,h*.42,26,0,7);q.fill();q.fillStyle=c;q.beginPath();q.arc(w/2,h*.42,20,0,7);q.fill()}),roughness:.15,clearcoat:1}));
        p.position.set(x,.33,.101);g.add(p);const n=new T.Mesh(new T.CylinderGeometry(.012,.008,.04,16),new T.MeshStandardMaterial({color:'#222',roughness:.4}));n.position.set(x,.2,.07);g.add(n);
        const hit=new T.Mesh(new T.BoxGeometry(.085,.3,.12),new T.MeshBasicMaterial({visible:false}));hit.position.set(x,.2,.06);hit.userData.hit='nozzle:'+i;g.add(hit);W.nozzles.push(n)});
      box(.3,.012,.13,new T.MeshStandardMaterial({color:'#2a2a2a',metalness:.6,roughness:.4}),0,.006,.08,g);W.drink=g}
    // service tray
    {const g=new T.Group();g.position.set(TRAY[0],TOPY,TRAY[1]);sc.add(g);g.userData.hit='tray';box(.36,.012,.24,new T.MeshPhysicalMaterial({color:'#4a2312',roughness:.35,clearcoat:.4}),0,.006,0,g);W.tray=g}
    // lights
    const amb=new T.HemisphereLight('#fff6ea','#30343a',.2);sc.add(amb);
    const key=new T.DirectionalLight('#fff3e2',1.6);key.position.set(-.5,2.6,.9);key.target.position.set(0,TOPY,-.3);sc.add(key.target);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.normalBias=.01;key.shadow.radius=4;const kc=key.shadow.camera;kc.left=-1.2;kc.right=1.2;kc.top=1;kc.bottom=-1;kc.near=.5;kc.far=5;sc.add(key);
    [[-.5,1.9,-.35],[.45,1.9,-.35]].forEach(p=>{const s=new T.SpotLight('#ffd9a8',3,3,.7,.6,1.6);s.position.set(...p);s.target.position.set(p[0],TOPY,p[2]);sc.add(s);sc.add(s.target)});
    cam=new T.PerspectiveCamera(52,16/10,.05,20);
  }
  function setCam(aspect){cam.aspect=aspect;const hf=80*Math.PI/180;cam.fov=Math.max(48,2*Math.atan(Math.tan(hf/2)/aspect)*180/Math.PI);cam.position.set(0,1.56,.84);cam.lookAt(0,TOPY-.04,-.22);cam.updateProjectionMatrix()}
  function render(w,h){const R=B3D.R();R.setSize(w,h,false);R.setClearColor('#20262b',1);R.toneMappingExposure=.82;setCam(w/h);R.render(sc,cam);return R.domElement}
  return{loadTex,ready:()=>texReady,build,render,W:()=>W,cam:()=>cam,scene:()=>sc,food,T,F,TOPY,PANS,panPos,GRILL,BOARD,BELL,TRASH,FRY,DRINK,TRAY,ray,canvasTex}
})();
if(K3&&B3D.init()){
  const T=THREE;
  const v3=(x,y,z)=>new T.Vector3(x,y,z);
  function proj(S,p){const v=p.clone().project(K3.cam());const V=P.V;return[V.x+(v.x+1)/2*V.w,V.y+(1-v.y)/2*V.h]}
  function pick(px,py){const V=P.V,n=new T.Vector2((px-V.x)/V.w*2-1,-((py-V.y)/V.h*2-1));K3.ray.setFromCamera(n,K3.cam());const hits=K3.ray.intersectObjects(K3.scene().children,true);
    for(const h of hits){let o=h.object;while(o){if(o.userData&&o.userData.hit)return{k:o.userData.hit,o,p:h.point};o=o.parent}}return null}
  const LH=k=>B3D.H[k]*(k==='cheese'||k==='ketchup'||k==='mustard'||k==='mayo'?.6:1)*K3.F;
  GAMES.burger={name:'מסעדת ההמבורגרים',sub:'מכינים כל הזמנה בדיוק כמו בפתק',edge:'#e67e22',W:1600,H:1000,levels:['המבורגר ראשון','תוספות','רטבים וצ׳יפס','כפול עם שתייה','שעת עומס'],
    cover(x,lv){x.fillStyle='#1d2328';x.fillRect(0,0,640,480);const o=lv<0?{burger:['bun','patty','cheese','bacon','lettuce','tomato','top']}:burgerOrder(Math.max(0,lv),lv*5+1);const r=B3D.img(o.burger,420,{el:.32});if(r){x.save();x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(320,410,190,26,0,0,7);x.fill();x.drawImage(r.c,320-r.ax*.8,410-r.ay*.8,r.c.width*.8,r.c.height*.8);x.restore()}},
    start(S,lv){K3.loadTex();Object.assign(S,{lv,L:BLV[lv],N:BLV[lv].n,served:0,orders:[],made:0,stack:[],objs:[],tw:[],grill:[null,null,null,null],fry:{st:'idle',t:0},cup:null,tray:{burger:null,fries:false,drink:-1,objs:[]},
      coins:store.get('hero-coins',0),msg:null,smoke:[],seed:Math.floor(Math.random()*1e6),idle:0,nextT:.6,endT:0});this.reset(S)},
    reset(S){const W=K3.W();W.tray.clear&&0;[...S.objs].forEach(o=>o.parent&&o.parent.remove(o));},
    say(S,t,c){S.msg={t,c:c||'#fff',life:2.6};say(t)},
    newOrder(S){const o=burgerOrder(S.lv,S.seed+S.made*17);S.made++;S.orders.push({o,id:100+Math.floor(Math.random()*900),wait:0});if(S.orders.length===1)this.say(S,'הזמנה חדשה!')},
    active(S){return S.orders[0]},
    tween(S,obj,to,dur,arc,done,rot){S.tw.push({obj,from:obj.position.clone(),to,t:0,dur,arc,done,rot})},
    down(S,px,py){S.idle=0;if(!K3.ready())return;const h=pick(px,py);if(!h)return;const[k,a]=h.k.split(':');const W=K3.W(),A=this.active(S);
      if(k==='pan'){if(a==='rawPatty'){const i=S.grill.findIndex(g=>!g);if(i<0){this.say(S,'הגריל מלא');return}const f=K3.food('rawPatty',i+5);f.position.copy(h.o.position);f.position.y+=.03;K3.scene().add(f);
          const raw=f;const ck=K3.food('patty',i+5);ck.visible=false;K3.scene().add(ck);const G=K3.GRILL[i];S.grill[i]={raw,ck,cook:0,flip:0};this.tween(S,raw,v3(G[0],K3.TOPY+.068,G[1]),.45,.12,()=>{S.grill[i].on=true;noiseStart(5200,.5,.025,'highpass')});sfx.pick();return}
        if(S.stack.length>=14)return;const f=K3.food(a,S.stack.length*7+3);f.position.copy(h.o.position);f.position.y+=.04;f.rotation.y=S.stack.length*1.7;K3.scene().add(f);const y=K3.TOPY+.025+S.stack.reduce((s,q)=>s+LH(q),0);
        S.stack.push(a);S.objs.push(f);this.tween(S,f,v3(K3.BOARD[0],y,K3.BOARD[1]),.42,.16,()=>tone(480,0,.06,'sine',.08,380));sfx.pick();return}
      if(k==='grill'){const i=S.grill.findIndex(g=>g&&g.on&&Math.hypot(K3.GRILL[S.grill.indexOf(g)][0]-h.p.x,K3.GRILL[S.grill.indexOf(g)][1]-h.p.z)<.09);if(i<0)return;const g=S.grill[i];
        if(g.cook>=1.7){this.toTrash(S,g.ck.visible?g.ck:g.raw);S.grill[i]=null;this.say(S,'הקציצה נשרפה! לפח');return}
        if(g.cook<1){this.say(S,'עוד לא מוכנה');return}S.grill[i]=null;const ob=g.ck;g.raw.parent&&g.raw.parent.remove(g.raw);const y=K3.TOPY+.025+S.stack.reduce((s,q)=>s+LH(q),0);S.stack.push('patty');S.objs.push(ob);
        this.tween(S,ob,v3(K3.BOARD[0],y,K3.BOARD[1]),.5,.18,()=>tone(420,0,.08,'sine',.1,300));sfx.pick();if(!S.grill.some(Boolean))noiseStop();return}
      if(k==='trash'||k==='board'&&false){if(!S.stack.length)return;S.objs.forEach(o=>this.toTrash(S,o));S.objs=[];S.stack=[];tone(140,0,.25,'square',.05);return}
      if(k==='fryer'){const F=S.fry;if(!A||!A.o.fries||S.tray.fries||F.st==='frying'){if(F.st==='frying')this.say(S,'מטגנים...');return}if(F.st==='idle'){F.st='down';F.t=0;K3.W().fries.visible=true;noiseStart(4200,.4,.04,'highpass');return}
        if(F.st==='ready'){F.st='up';F.t=0;noiseStop();return}return}
      if(k==='nozzle'){if(!A||A.o.drink<0||S.tray.drink>=0||S.cup)return;const d=+a;S.cup={d,t:0,obj:this.cup(d)};const n=K3.W().nozzles[d];const p=new T.Vector3();n.getWorldPosition(p);S.cup.obj.position.set(p.x,K3.TOPY+.012,p.z+.0);K3.scene().add(S.cup.obj);noiseStart(900,.5,.05,'lowpass');if(d!==A.o.drink)S.cup.wrong=true;return}
      if(k==='bell'){this.serve(S);return}},
    cup(d,full){const g=new T.Group();const m=new T.MeshPhysicalMaterial({map:K3.canvasTex(256,128,(c,w,h)=>{c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h);c.fillStyle=['#7a2a14','#e8871a','#d9c63a'][d];c.fillRect(0,h*.35,w,h*.3);c.fillStyle='#fff';c.font='bold 36px sans-serif';c.fillText('★',w*.45,h*.6)}),roughness:.3,clearcoat:.6});
      const body=new T.Mesh(B3D.lathe([[0,0],[.032,0],[.042,.13],[0,.13]],40),m);g.add(body);const lid=new T.Mesh(new T.CylinderGeometry(.044,.044,.008,40),new T.MeshPhysicalMaterial({color:'#f2f2f2',roughness:.3,clearcoat:.5}));lid.position.y=.134;g.add(lid);
      const straw=new T.Mesh(new T.CylinderGeometry(.004,.004,.1,12),new T.MeshPhysicalMaterial({color:'#e33a3a',roughness:.3}));straw.position.set(.01,.18,0);straw.rotation.z=.12;g.add(straw);g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g},
    carton(){const g=new T.Group();const m=new T.MeshPhysicalMaterial({color:'#c8141b',roughness:.45,clearcoat:.4});const b=new T.Mesh(new T.CylinderGeometry(.05,.036,.09,4,1,false,Math.PI/4),m);b.scale.z=.55;b.position.y=.045;g.add(b);
      const fm=B3D.mats().fries;const fr=new T.InstancedMesh(new T.BoxGeometry(.008,.07,.008),fm,22);const o=new T.Object3D();for(let i=0;i<22;i++){o.position.set((Math.random()-.5)*.06,.1+Math.random()*.02,(Math.random()-.5)*.025);o.rotation.set((Math.random()-.5)*.3,0,(Math.random()-.5)*.35);o.updateMatrix();fr.setMatrixAt(i,o.matrix)}g.add(fr);g.traverse(q=>{if(q.isMesh)q.castShadow=true});return g},
    toTrash(S,o){this.tween(S,o,v3(K3.TRASH[0],K3.TOPY-.15,K3.TRASH[1]),.45,.12,()=>{o.parent&&o.parent.remove(o)})},
    serve(S){const A=this.active(S);tone(1568,0,.5,'sine',.08);tone(2093,0,.4,'sine',.04);S.ring=.35;if(!A||!S.stack.length){return}
      const want=A.o.burger,have=S.stack;let bad=-1;for(let i=0;i<Math.max(want.length,have.length);i++)if(want[i]!==have[i]){bad=i;break}
      if(bad>=0){const tip=bad<want.length?(bad<have.length?`בשכבה ${bad+1} צריך ${BNAME[want[bad]]}`:`חסר ${BNAME[want[bad]]}`):'יש יותר מדי שכבות';this.say(S,'לא מתאים להזמנה. '+tip,'#ffb4a8');sfx.miss();S.wrongAt=bad;return}
      const base=K3.TOPY+.012;S.objs.forEach((o,i)=>{const dy=o.position.y-(K3.TOPY+.025);this.tween(S,o,v3(K3.TRAY[0]-.09,base+dy,K3.TRAY[1]),.5,.1)});S.tray.objs.push(...S.objs);S.objs=[];S.stack=[];S.tray.burger=true;sfx.snap();this.check(S)},
    check(S){const A=this.active(S);if(!A)return;const o=A.o;if(!S.tray.burger||(o.fries&&!S.tray.fries)||(o.drink>=0&&S.tray.drink<0))return;
      const base=32+(o.fries?12:0)+(o.drink>=0?9:0),tip=Math.max(0,Math.round(10-A.wait/6));S.coins+=base+tip;store.set('hero-coins',S.coins);for(let i=0;i<6;i++)setTimeout(coinSfx,i*90);
      S.pop={v:base+tip,t:0};S.served++;S.orders.shift();const objs=S.tray.objs.slice();S.tray={burger:null,fries:false,drink:-1,objs:[]};
      objs.forEach(ob=>this.tween(S,ob,ob.position.clone().add(v3(0,.05,-.9)),.8,.05,()=>ob.parent&&ob.parent.remove(ob)));
      if(S.served>=S.N){S.endT=1;this.say(S,praise('win'));setTimeout(()=>{if(P&&P.st===S)finishLevel()},1600)}else this.say(S,tip>=5?'מעולה! מהיר מאוד, קיבלת טיפ':praise('small'));S.nextT=1.2},
    frame(x,S,dt,t){const W=K3.W();if(K3.ready())K3.build();if(!K3.ready()){x.fillStyle='#1d2328';x.fillRect(P.V.x,P.V.y,P.V.w,P.V.h);textOut(x,'טוען מטבח...',800,500,40);return}
      S.idle+=dt;
      // orders
      if(!S.endT){S.nextT-=dt;if(S.nextT<=0&&S.made<S.N&&S.orders.length<(S.lv>=3?2:1)){this.newOrder(S);S.nextT=8}}S.orders.forEach(o=>o.wait+=dt);
      // tweens
      S.tw.forEach(w=>{w.t+=dt;const p=Math.min(1,w.t/w.dur),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;w.obj.position.lerpVectors(w.from,w.to,e);w.obj.position.y+=Math.sin(p*Math.PI)*(w.arc||0);if(p>=1&&!w.fin){w.fin=1;w.done&&w.done()}});S.tw=S.tw.filter(w=>!w.fin);
      // grill
      S.grill.forEach((g,i)=>{if(!g||!g.on)return;g.cook+=dt/5;const flipT=g.cook>.5&&g.cook<.62?(g.cook-.5)/.12:g.cook>=.62?1:0;const G=K3.GRILL[i];
        const ob=flipT<.5?g.raw:g.ck;g.raw.visible=flipT<.5;g.ck.visible=flipT>=.5;ob.position.set(G[0],K3.TOPY+.068+Math.sin(flipT*Math.PI)*.08,G[1]);ob.rotation.x=flipT*Math.PI*(flipT<.5?1:0)+(flipT>=.5?(1-flipT)*Math.PI:0);
        if(flipT>=.5){const burnt=Math.min(1,Math.max(0,(g.cook-1.3)/.4));g.ck.traverse(o=>{if(o.isMesh){if(!o.userData.m0){o.userData.m0=o.material;o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone()}(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.color&&m.color.setScalar(1-burnt*.8))}})}
        if(Math.random()<dt*(g.cook>1.4?24:10))S.smoke.push({p:v3(G[0]+(Math.random()-.5)*.08,K3.TOPY+.09,G[1]),life:1.6,dark:g.cook>1.4,r:10})});
      // fryer
      {const F=S.fry,bk=W.basket;F.t+=dt;if(F.st==='down'){bk.position.y=.13-Math.min(1,F.t/.4)*.11;if(F.t>.4){F.st='frying';F.t=0}}
        else if(F.st==='frying'){bk.position.y=.02+Math.sin(t*30)*.002;W.friesMat.color.set('#ffffff').lerp(new T.Color('#c98a2c'),Math.min(1,F.t/3.6)*.0);W.friesMat.color.setRGB(1,1-Math.min(1,F.t/3.6)*.12,1-Math.min(1,F.t/3.6)*.35);if(Math.random()<dt*20)S.smoke.push({p:v3(K3.FRY[0]+(Math.random()-.5)*.15,K3.TOPY+.08,K3.FRY[1]),life:1,r:6});if(F.t>3.6){F.st='ready';F.t=0;tone(880,0,.15,'sine',.06);tone(1100,.15,.2,'sine',.06)}}
        else if(F.st==='up'){bk.position.y=.02+Math.min(1,F.t/.35)*.11;if(F.t>.6){F.st='idle';W.fries.visible=false;const c=this.carton();c.position.set(K3.FRY[0],K3.TOPY+.18,K3.FRY[1]);K3.scene().add(c);S.tray.objs.push(c);this.tween(S,c,v3(K3.TRAY[0]+.07,K3.TOPY+.012,K3.TRAY[1]-.05),.55,.12,()=>{S.tray.fries=true;sfx.snap();this.check(S)})}}
        else if(F.st==='ready')bk.position.y=.02}
      // drink
      if(S.cup&&!S.cup.go){S.cup.t+=dt;if(S.cup.t>2.2){S.cup.go=1;noiseStop();const c=S.cup;if(c.wrong){this.say(S,'זו לא השתייה שהוזמנה','#ffb4a8');this.toTrash(S,c.obj);S.cup=null}else{S.tray.objs.push(c.obj);this.tween(S,c.obj,v3(K3.TRAY[0]+.12,K3.TOPY+.012,K3.TRAY[1]+.05),.6,.1,()=>{S.tray.drink=c.d;S.cup=null;sfx.snap();this.check(S)})}}}
      // bell bounce
      if(S.ring>0){S.ring-=dt;W.dome.position.y=.014-Math.sin(S.ring*40)*.002*S.ring}
      // render 3D
      const c=$('#pcv');const scl=window.__k3scale||Math.min(1,1.6/P.d);const gl=K3.render(Math.round(c.width*scl),Math.round(c.height*scl));x.save();x.setTransform(1,0,0,1,0,0);x.drawImage(gl,0,0,c.width,c.height);x.restore();
      // smoke (2D over 3D)
      S.smoke.forEach(p=>{p.life-=dt;p.p.y+=dt*.05;p.r+=dt*14});S.smoke=S.smoke.filter(p=>p.life>0);S.smoke.forEach(p=>{const[sx,sy]=proj(S,p.p);const r=p.r*2.6,c=p.dark?'50,45,45':'235,235,235',a=(p.dark?.32:.09)*Math.min(1,p.life);x.fillStyle=rg(x,sx,sy,0,r,[[0,`rgba(${c},${a})`],[1,`rgba(${c},0)`]]);x.fillRect(sx-r,sy-r,r*2,r*2)});
      // grill state rings
      S.grill.forEach((g,i)=>{if(!g||!g.on)return;const[sx,sy]=proj(S,v3(K3.GRILL[i][0],K3.TOPY+.07,K3.GRILL[i][1]));if(g.cook>=1&&g.cook<1.35){const a=.5+.5*Math.sin(t*6);x.save();x.beginPath();x.ellipse(sx,sy,78,44,0,0,TAU);x.strokeStyle=`rgba(120,255,160,${.4+.4*a})`;x.lineWidth=4;x.stroke();x.restore()}
        if(g.cook>=1.35){const a=.5+.5*Math.sin(t*12);x.save();x.beginPath();x.ellipse(sx,sy,80,46,0,0,TAU);x.strokeStyle=`rgba(255,70,50,${a})`;x.lineWidth=5;x.stroke();x.restore()}});
      if(S.fry.st==='ready'){const[sx,sy]=proj(S,v3(K3.FRY[0],K3.TOPY+.08,K3.FRY[1]));glowCircle(x,sx,sy,90,60,t)}
      if(S.cup){const[sx,sy]=proj(S,S.cup.obj.position.clone().add(v3(0,.17,0)));x.save();x.beginPath();x.arc(sx,sy-30,22,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,S.cup.t/2.2));x.strokeStyle='#fff';x.lineWidth=6;x.stroke();x.restore()}
      // hint
      const A=this.active(S);if(A&&!S.endT&&(S.L.hint==='always'||S.idle>8))this.hint(x,S,A,t);
      this.hud(x,S,t);
      if(S.msg){S.msg.life-=dt;const a=Math.min(1,S.msg.life*2);if(a>0){x.save();x.globalAlpha=a;x.font='600 34px Rubik,sans-serif';const w=x.measureText(S.msg.t).width+60;const mx=Math.max(P.V.x+24+w/2,300);RRp(x,mx-w/2,178,w,60,30,'rgba(12,14,16,.78)');textOut(x,S.msg.t,mx,209,30,S.msg.c,'rgba(0,0,0,0)');x.restore()}else S.msg=null}
      if(S.pop){S.pop.t+=dt;if(S.pop.t<1.6){x.save();x.globalAlpha=Math.min(1,(1.6-S.pop.t)*2);textOut(x,'+'+S.pop.v,240,150-S.pop.t*40,46,'#ffd166','rgba(0,0,0,.6)');x.restore()}}
    },
    hint(x,S,A,t){const W=K3.W();const need=A.o.burger[S.stack.length];let p=null;const okSoFar=S.stack.every((k,i)=>k===A.o.burger[i]);
      if(!okSoFar)p=v3(K3.TRASH[0],K3.TOPY,K3.TRASH[1]);
      else if(need==='patty'){const gi=S.grill.findIndex(g=>g&&g.on&&g.cook>=1&&g.cook<1.7);if(gi>=0)p=v3(K3.GRILL[gi][0],K3.TOPY+.07,K3.GRILL[gi][1]);else if(!S.grill.some(Boolean)){const pp=K3.panPos(0);p=v3(pp[0],pp[1],pp[2])}}
      else if(need){const i=K3.PANS.indexOf(need);const pp=K3.panPos(i);p=v3(pp[0],pp[1]+.02,pp[2])}
      else if(!S.tray.burger)p=v3(K3.BELL[0],K3.TOPY+.04,K3.BELL[1]);
      else if(A.o.fries&&!S.tray.fries&&S.fry.st!=='frying')p=v3(K3.FRY[0],K3.TOPY+.08,K3.FRY[1]);
      else if(A.o.drink>=0&&S.tray.drink<0&&!S.cup){const n=W.nozzles[A.o.drink];p=new T.Vector3();n.getWorldPosition(p)}
      if(!p)return;const[sx,sy]=proj(S,p);const a=.5+.5*Math.sin(t*5);x.save();x.beginPath();x.arc(sx,sy,46+a*8,0,TAU);x.strokeStyle=`rgba(255,214,102,${.5+.4*a})`;x.lineWidth=5;x.setLineDash([12,9]);x.stroke();x.restore()},
    hud(x,S,t){const V=P.V;
      // coins
      x.save();RRp(x,V.x+24,V.y+100,190,52,26,'rgba(12,14,16,.72)');Cp(x,V.x+52,V.y+126,15,'#f5c542');textOut(x,String(S.coins),V.x+130,V.y+127,28,'#fff','rgba(0,0,0,0)');x.restore();
      $('#playProg').textContent=`· הזמנה ${Math.min(S.N,S.served+1)} מתוך ${S.N}`;
      // tickets
      S.orders.forEach((A,i)=>{const big=i===0;const w=big?250:150,h=big?286:196;const X=big?520:790,Y=big?78:86;this.ticket(x,A,X,Y,w,h,big,S,t)})},
    ticket(x,A,X,Y,w,h,big,S,t){x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=18;x.shadowOffsetY=6;x.fillStyle='#f7f4ec';x.beginPath();x.moveTo(X,Y);x.lineTo(X+w,Y);x.lineTo(X+w,Y+h);for(let k=0;k<=12;k++)x.lineTo(X+w-k*w/12,Y+h-(k%2?8:0));x.closePath();x.fill();x.restore();
      RRp(x,X+w/2-26,Y-10,52,20,4,'#b9bec4');
      x.save();x.fillStyle='#3a3a3a';x.font=`700 ${big?22:16}px "Courier New",monospace`;x.textAlign='center';x.fillText('#'+A.id,X+w/2,Y+(big?36:28));x.fillStyle='rgba(0,0,0,.25)';x.fillRect(X+14,Y+(big?48:38),w-28,1.5);x.restore();
      const o=A.o,side=(o.fries||o.drink>=0)?(big?84:50):0;const bw=(w-side)*.78;const r=B3D.img(o.burger,bw*P.sc,{el:.3});const bx=X+(w-side)/2+(side?side*0:0),by=Y+h-(big?100:60);
      if(r){x.drawImage(r.c,bx-r.ax/P.sc+(side?-0:0),by-r.ay/P.sc,r.c.width/P.sc,r.c.height/P.sc)}
      if(big&&S.stack.length){let ok=true;const ty=Y+h-62;x.save();x.font='600 18px Rubik,sans-serif';x.textAlign='center';x.fillStyle=S.stack.every((k,i)=>k===o.burger[i])?'#1e8f4e':'#c0392b';x.fillText(`${S.stack.length}/${o.burger.length} שכבות`,X+(w-side)/2,ty+28);x.restore()}
      let iy=Y+(big?80:56);const sx=X+w-side/2-6;if(o.fries){x.save();x.translate(sx,iy+30);x.scale(big?.62:.4,big?.62:.4);cartonDraw(x,0,0,1);x.restore();if(S.tray.fries&&big)this.tick(x,sx+20,iy);iy+=big?90:56}
      if(o.drink>=0){x.save();x.translate(sx,iy+40);x.scale(big?.5:.32,big?.5:.32);cupDraw(x,0,0,1,o.drink);x.restore();if(S.tray.drink>=0&&big)this.tick(x,sx+20,iy)}
      if(S.tray.burger&&big)this.tick(x,X+(w-side)/2+bw*.4,by-60);
      const p=Math.max(0,1-A.wait/60);RRp(x,X+16,Y+h-28,w-32,7,4,'rgba(0,0,0,.12)');RRp(x,X+16,Y+h-28,(w-32)*p,7,4,p>.5?'#2ecc71':p>.25?'#f1c40f':'#e74c3c')},
    tick(x,X,Y){Cp(x,X,Y,15,'#27ae60');x.beginPath();x.moveTo(X-7,Y);x.lineTo(X-2,Y+6);x.lineTo(X+8,Y-6);x.strokeStyle='#fff';x.lineWidth=3.5;x.lineCap='round';x.stroke()},
    stop(S){noiseStop();if(K3.scene()&&K3.W().fries){[...S.objs,...S.tray.objs,...(S.cup?[S.cup.obj]:[])].forEach(o=>o.parent&&o.parent.remove(o));S.grill.forEach(g=>{if(g){[g.raw,g.ck].forEach(o=>o.parent&&o.parent.remove(o))}});S.tw.forEach(w=>w.obj.parent&&w.obj.parent.remove(w.obj));const W=K3.W();W.fries.visible=false;W.basket.position.y=.13}}
  };
  window.__k3={K3,proj:(x,y,z)=>proj(null,new T.Vector3(x,y,z))};
  delete GAMES.burger.reset;GAMES.burger.reset=function(){};
}

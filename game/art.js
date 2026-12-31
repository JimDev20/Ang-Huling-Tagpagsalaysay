// Art kit: textures, sculpted characters, animals and the village. All original, drawn in code.
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a),V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI;
const col=c=>new THREE.Color(c).convertSRGBToLinear();
// ---- textures ----
function tex(s,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=c.height=s;fn(c.getContext('2d'),s);const t=new THREE.CanvasTexture(halve(c,s));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=LITE?2:8;t.encoding=THREE.sRGBEncoding;return t}
const pick=a=>a[R()*a.length|0],spots=(g,s,n,cs,a,b,al)=>{for(let i=0;i<n;i++){g.globalAlpha=al*rr(.4,1);g.fillStyle=pick(cs);g.beginPath();g.ellipse(R()*s,R()*s,rr(a,b),rr(a,b)*.6,R()*3,0,7);g.fill()}g.globalAlpha=1};
const T={
grass:tex(512,(g,s)=>{g.fillStyle='#3f6e2b';g.fillRect(0,0,s,s);spots(g,s,500,['#2c5520','#578a35','#6d9a3f','#264a1d'],8,40,.35);for(let i=0;i<9000;i++){g.globalAlpha=.5;g.strokeStyle=pick(['#7dad4a','#2d5a20','#4d8233','#93b55a']);const x=R()*s,y=R()*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-3,3),y-rr(4,11));g.stroke()}},16,16),
dirt:tex(512,(g,s)=>{g.fillStyle='#a08a66';g.fillRect(0,0,s,s);spots(g,s,600,['#8b7552','#b59f78','#7d6a4c','#c2ad86'],6,44,.3);for(let i=0;i<420;i++){g.globalAlpha=.55;g.fillStyle=pick(['#8c8474','#b8ab92','#75695a']);g.beginPath();g.ellipse(R()*s,R()*s,rr(4,13),rr(3,9),R()*3,0,7);g.fill()}},14,14),
bark:tex(512,(g,s)=>{g.fillStyle='#75604a';g.fillRect(0,0,s,s);for(let i=0;i<650;i++){g.globalAlpha=rr(.2,.6);g.strokeStyle=pick(['#4a3a2b','#9a8265','#5d4b38','#b09a78','#5f6b3e']);g.lineWidth=rr(1,6);const x=R()*s,y=R()*s;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+rr(-14,14),y+40,x+rr(-14,14),y+80,x+rr(-10,10),y+rr(90,190));g.stroke()}},2,2),
leaf:tex(256,(g,s)=>{for(let i=0;i<190;i++){const a=R()*7,r=Math.sqrt(R())*s*.42;g.save();g.translate(s/2+Math.cos(a)*r,s/2+Math.sin(a)*r);g.rotate(R()*7);g.fillStyle=pick(['#2f5a26','#47793a','#5f9244','#254a20','#7fa650']);g.beginPath();g.ellipse(0,0,rr(9,15),rr(4,6),0,0,7);g.fill();g.restore()}}),
blade:tex(128,(g,s)=>{for(let i=0;i<26;i++){const x=rr(18,110);g.strokeStyle=['#5d9138','#3f7029','#83ad4c','#2f5b22'][i%4];g.lineWidth=rr(2,5);g.beginPath();g.moveTo(x,s);g.quadraticCurveTo(x+rr(-8,8),s*.6,x+rr(-22,22),rr(6,60));g.stroke()}}),
cloth:tex(256,(g,s)=>{g.fillStyle='#f0ede6';g.fillRect(0,0,s,s);for(let i=0;i<s;i+=3){g.globalAlpha=rr(.05,.2);g.fillStyle='#6d665a';g.fillRect(i,0,1,s);g.fillRect(0,i,s,1)}spots(g,s,60,['#a09888','#fff'],10,40,.2)},2,2),
fur:tex(256,(g,s)=>{g.fillStyle='#d8d4cc';g.fillRect(0,0,s,s);for(let i=0;i<3500;i++){g.globalAlpha=.3;g.strokeStyle=pick(['#fff','#8d877c','#b5aea2']);const x=R()*s,y=R()*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-2,2),y+rr(5,14));g.stroke()}},2,3),
noise:tex(128,(g,s)=>{for(let y=0;y<s;y+=2)for(let x=0;x<s;x+=2){const v=R()*255|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(x,y,2,2)}},2,2),
stone:tex(512,(g,s)=>{g.fillStyle='#6f6a60';g.fillRect(0,0,s,s);for(let r=0;r<8;r++)for(let c=-1;c<5;c++){const x=c*128+(r%2)*64,y=r*64;g.fillStyle=pick(['#a39c8c','#b3ab99','#958e80','#bdb5a2']);g.beginPath();g.moveTo(x+12,y+4);g.lineTo(x+118,y+6);g.lineTo(x+124,y+54);g.lineTo(x+8,y+59);g.fill()}spots(g,s,260,['#fff','#5c574d','#71804f'],3,18,.16)},3,1),
plaster:tex(512,(g,s)=>{g.fillStyle='#ebe2cd';g.fillRect(0,0,s,s);spots(g,s,260,['#d2c5a6','#fffaf0','#c2b492'],10,60,.22)}),
wood:tex(512,(g,s)=>{for(let i=0;i<8;i++){g.fillStyle=pick(['#8a5f3b','#7b5434','#946943']);g.fillRect(i*64,0,64,s);g.fillStyle='#3c2616';g.fillRect(i*64,0,4,s)}for(let i=0;i<400;i++){g.globalAlpha=.25;g.strokeStyle=pick(['#4a2f1b','#b98a5c']);const x=R()*s,y=R()*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-3,3),y+rr(30,110));g.stroke()}}),
roof:tex(512,(g,s)=>{g.fillStyle='#5d4427';g.fillRect(0,0,s,s);for(let r=0;r<9;r++)for(let i=0;i<190;i++){g.strokeStyle=pick(['#a88650','#8a6a3c','#c2a065','#6e5230']);g.lineWidth=rr(2,4);const x=R()*s,y=r*57;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-5,5),y+rr(46,70));g.stroke()}},2,1),
capiz:tex(256,(g,s)=>{g.fillStyle='#4c301b';g.fillRect(0,0,s,s);for(let y=0;y<5;y++)for(let x=0;x<5;x++){g.fillStyle=pick(['#f4ecd2','#e8dcb8','#fdf7e4','#dfe3d0']);g.fillRect(x*51+5,y*51+5,42,42)}}),
glow:tex(128,(g,k)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fffbe0');r.addColorStop(.2,'#ffe08acc');r.addColorStop(1,'#ffd06000');g.fillStyle=r;g.fillRect(0,0,k,k)}),
water:tex(512,(g,s)=>{g.fillStyle='#3d7f86';g.fillRect(0,0,s,s);for(let i=0;i<500;i++){g.globalAlpha=rr(.1,.4);g.strokeStyle=pick(['#8fc7c0','#275f6c','#cfeae0','#2f6f78']);g.lineWidth=rr(1,4);const x=R()*s,y=R()*s;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+25,y+rr(-6,6),x+rr(40,90),y);g.stroke()}},7,7)};
const M=(c,o={})=>LITE?liteMat(Object.assign({color:col(c),map:T.cloth},o)):new THREE.MeshStandardMaterial(Object.assign({color:col(c),roughness:.85,map:T.cloth},o)),P=(c,o={})=>M(c,Object.assign({map:null,roughness:.6},o));
const add=(p,g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const cyl=(a,b,h,s=18)=>new THREE.CylinderGeometry(a,b,h,seg(s)),sph=(r,t=PI)=>new THREE.SphereGeometry(r,LITE?13:24,LITE?9:18,0,PI*2,0,t),box=(a,b,c)=>new THREE.BoxGeometry(a,b,c);
const lathe=(q,a=0,b=PI*2)=>new THREE.LatheGeometry(q.map(k=>new THREE.Vector2(...k)),30,a,b);
// smooth tube whose thickness follows a list of radii; caps the ends
function tub(p,pts,rad,m,o={}){const c=new THREE.CatmullRomCurve3(pts.map(q=>q.isVector3?q:V(...q)),false,'centripetal'),n=seg(o.n||22),k=seg(o.k||12),g=new THREE.TubeGeometry(c,n,1,k),a=g.attributes.position;
 for(let i=0;i<=n;i++){const q=c.getPointAt(i/n),f=c.getUtoTmapping(i/n)*(rad.length-1),j=Math.min(rad.length-2,f|0),u=f-j,s=u*u*(3-2*u),r=rad[j]+(rad[j+1]-rad[j])*s;
  for(let e=0;e<=k;e++){const w=i*(k+1)+e,b=r*(o.rough?1+.13*Math.sin(e*2.5+i*.6):1);a.setXYZ(w,q.x+(a.getX(w)-q.x)*b*(o.sx||1),q.y+(a.getY(w)-q.y)*b,q.z+(a.getZ(w)-q.z)*b)}}
 g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<=n;i++){const u=i*(k+1),v=u+k,x=N.getX(u)+N.getX(v),y=N.getY(u)+N.getY(v),z=N.getZ(u)+N.getZ(v),l=Math.hypot(x,y,z)||1;for(const w of[u,v])N.setXYZ(w,x/l,y/l,z/l)}
 return add(p,g,m)}
const bone=(a,b,l1,l2,pole)=>{const d=b.clone().sub(a),L=Math.min(d.length(),(l1+l2)*.995);d.normalize();const e=a.clone().addScaledVector(d,L),t=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-t*t)),q=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return[a.clone().addScaledVector(d,t).addScaledVector(q,h),e]};
const along=(o,d)=>{o.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());return o};

// ---- face, painted then wrapped on a sculpted head ----
function face(o){return tex(512,(g,s)=>{g.fillStyle=o.skin;g.fillRect(0,0,s,s);
 const sh=(x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c+a);q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,s,s)};
 for(const d of[-1,1]){sh(256+d*92,318,64,'#c4533a','40');sh(256+d*70,232,62,'#4a2412','50');sh(256+d*160,330,90,'#4a2412','55')}
 sh(256,300,34,'#ffd9b0','40');if(!o.bata&&!o.mata1){for(const d of[-1,1]){sh(256+d*22,300,26,'#3a1a0c','48');sh(256+d*128,372,74,'#3a1a0c',o.babae?'28':'4a')}sh(256,440,60,'#3a1a0c','40');sh(256,404,22,'#ffd9b0','28')}sh(256,420,70,'#4a2412','30');g.lineCap='round';
 const m=o.mood;
 for(const d of o.mata1?[1]:[-1,1]){g.save();const ek=o.mata1?1.9:o.bata?.9:.78;g.translate(256+(o.mata1?0:d*(o.bata?68:64)),o.mata1?240:o.bata?250:246);g.scale(d*ek,ek);const op=m=='laban'?.78:m=='ngiti'?.86:1;
  g.beginPath();g.moveTo(-36,6);g.quadraticCurveTo(-6,-34*op,36,-6);g.quadraticCurveTo(8,26*op,-36,6);g.closePath();g.fillStyle='#efe7da';g.fill();g.save();g.clip();
  const lx=(o.look||0)*d;g.fillStyle=o.iris||'#4a2812';g.beginPath();g.arc(lx,-1,20,0,7);g.fill();g.fillStyle='#7a4a24';g.beginPath();g.arc(lx,6,12,0,7);g.fill();g.fillStyle='#0d0705';g.beginPath();g.arc(lx,-1,10,0,7);g.fill();g.fillStyle='#0003';g.fillRect(-50,-34,100,20);g.restore();
  g.fillStyle='#fff';g.beginPath();g.arc(lx-6*d,-8,4,0,7);g.fill();
  g.strokeStyle='#160c08';g.lineWidth=8;g.beginPath();g.moveTo(-37,7);g.quadraticCurveTo(-6,-36*op,40,-9);g.stroke();g.lineWidth=2.5;g.strokeStyle='#5a3020';g.beginPath();g.moveTo(-28,13);g.quadraticCurveTo(8,29*op,34,0);g.stroke();
  const inn=m=='laban'?-34:m=='ngiti'?-54:-60,out=m=='laban'?-64:m=='ngiti'?-52:-46;
  g.fillStyle=o.hair;g.beginPath();g.moveTo(-40,inn);g.quadraticCurveTo(4,Math.min(inn,out)-16,48,out);g.quadraticCurveTo(4,Math.min(inn,out)+4,-40,inn+15);g.fill();
  if(o.scar&&d==-1){g.strokeStyle='#e0a888';g.lineWidth=5;g.beginPath();g.moveTo(16,inn-26);g.lineTo(24,inn+12);g.stroke()}g.restore()}
 g.strokeStyle='#6d3a26';g.lineWidth=4;g.beginPath();g.moveTo(240,328);g.quadraticCurveTo(256,338,272,328);g.stroke();
 if(m=='laban'){g.fillStyle='#4b1510';g.beginPath();g.moveTo(218,366);g.quadraticCurveTo(256,354,294,366);g.quadraticCurveTo(284,398,256,400);g.quadraticCurveTo(228,398,218,366);g.fill();g.fillStyle='#f6efe2';g.fillRect(228,364,56,10)}
 else{g.strokeStyle='#6a2a20';g.lineWidth=6;g.beginPath();if(m=='ngiti'){g.moveTo(214,362);g.quadraticCurveTo(256,398,302,354)}else{g.moveTo(224,374);g.quadraticCurveTo(256,370,288,374)}g.stroke();g.strokeStyle='#b5604c';g.lineWidth=7;g.beginPath();g.moveTo(236,392);g.quadraticCurveTo(256,400,276,391);g.stroke()}})}
function headShape(k=1,fine){const g=fine?new THREE.SphereGeometry(1,28,24):sph(1),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const d=Math.max(0,-y),t=1-.33*Math.pow(d,1.95);
  x*=t*(1-.05*Math.max(0,y));z*=z>0?(1-.1*d):(1.08-.25*d);z=z>0?Math.pow(z,.86):z;uv.setXY(i,z>-.1?.5+x*.42:.02,.5+y*.45);p.setXYZ(i,x*.142*k,y*.18*k,z*.15*k)}g.computeVertexNormals();return g}
// joins every mesh under a group into one mesh per material, so the laptop draws far fewer objects
function bake(g,ex=[]){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),by={},rm=[];
 (function w(o){if(ex.includes(o))return;if(o.isMesh){const m=o.material,k=[m.type,m.color&&m.color.getHex(),m.map?m.map.uuid:'',m.side,m.emissive?m.emissive.getHex():'',m.transparent].join();(by[k]=by[k]||{m,l:[]}).l.push([o.geometry,inv.clone().multiply(o.matrixWorld)]);rm.push(o)}o.children.forEach(w)})(g);
 rm.forEach(o=>o.parent.remove(o));
 for(const k in by){const A={position:[],normal:[],uv:[]};let n=0;const l=by[k].l.map(([q,m])=>{const f=(q.index?q.toNonIndexed():q.clone()).applyMatrix4(m);n+=f.attributes.position.count;return f}),G=new THREE.BufferGeometry();
  for(const[a,s]of[['position',3],['normal',3],['uv',2]]){const d=new Float32Array(n*s);let i=0;for(const f of l){d.set(f.attributes[a].array,i);i+=f.attributes[a].array.length}G.setAttribute(a,new THREE.BufferAttribute(d,s))}
  const m=new THREE.Mesh(G,by[k].m);m.castShadow=m.receiveShadow=true;g.add(m)}return g}
function person(par,o){const g=new THREE.Group();g.position.set(...(o.at||[0,0,0]));g.rotation.y=o.ry||0;if(o.s)g.scale.setScalar(o.s);par.add(g);
 const skin=P(o.skin,{roughness:.7}),shirt=M(o.shirt),vest=M(o.vest,{roughness:.7}),pants=M(o.pants),boot=M(o.boot,{roughness:.55,side:2}),sash=M(o.sash),trim=M(o.trim||o.sash,{side:2}),gold=P('#d0a548',{metalness:.55,roughness:.35});
 const hip=o.hip||.86,t=new THREE.Group();t.position.set(0,hip,o.hz||0);t.rotation.set(o.lean||0,o.twist||0,0);g.add(t);t.updateMatrix();const sk=new THREE.Group();t.add(sk);const bw=o.bata?1:o.babae?.97:1.12,sl=o.long?1:.7;
 // torso: chest, belt, tunic skirt, open vest
 add(t,lathe(o.bata||o.babae?[[.001,-.05],[.13,-.04],[.142,.05],[.15,.14],[.188,.27],[.206,.37],[.19,.445],[.13,.5],[.062,.53],[.055,.6]]:[[.001,-.05],[.13,-.04],[.136,.05],[.144,.14],[.186,.26],[.208,.36],[.198,.44],[.14,.5],[.066,.535],[.056,.6]]),shirt,0,0,0,0,0,0,1.06*bw,1,.78);
 add(sk,lathe([[.256,-.26*sl],[.25,-.25*sl],[.222,-.12*sl],[.155,.05]]),shirt,0,0,0,0,0,0,1.02,1,1.04).material.side=2;
 add(sk,lathe([[.26,-.262*sl],[.252,-.225*sl]]),trim,0,0,0,0,0,0,1.02,1,1.04).material.side=2;
 const ve=add(t,lathe([[.166,-.03],[.157,.07],[.166,.15],[.203,.27],[.22,.37],[.204,.45],[.137,.505]],.42,PI*2-.84),vest,0,0,0,0,0,0,1.07*bw,1,.82);ve.material.side=2;
 for(const s of[-1,1])tub(t,[[s*.07,-.02,.134],[s*.066,.14,.137],[s*.082,.3,.16],[s*.083,.42,.146],[s*.06,.5,.09]],[.009,.009],trim,{k:6});
 add(t,cyl(.158,.163,.085,28),sash,0,.035,0,0,0,0,1.07,1,.84);add(t,sph(.034),sash,.1,.035,.115);add(t,box(.062,.056,.02),gold,-.005,.035,.142);add(t,box(.034,.028,.024),sash,-.005,.035,.144);tub(t,[[.1,.03,.12],[.12,-.09,.165],[.115,-.2,.19]],[.022,.034,.03],sash,{k:8});tub(t,[[.1,.03,.12],[.16,-.07,.14],[.17,-.15,.16]],[.02,.03,.026],sash,{k:8});
 tub(t,[[0,.48,-.005],[0,.57,.005],[0,.66,.012]],[.07,.06,.064],skin);tub(t,[[-.075,.5,-.02],[-.05,.52,.065],[.05,.52,.065],[.075,.5,-.02]],[.018,.02,.018],trim,{k:8});
 // head
 const h=new THREE.Group();h.position.y=.745;h.rotation.set(o.hx||0,o.hy||0,o.hr||0);t.add(h);const hs=(o.hs||1.06)*(o.bata?.94:.88);h.scale.setScalar(hs);
 const fm=new THREE.MeshStandardMaterial({map:face(o),roughness:.72});add(h,headShape(),fm);tub(h,[[0,.03,.136],[0,-.01,.152],[0,-.036,.161],[0,-.05,.146]],[.01,.0135,.0175,.011],skin,{k:10});for(const s of[-1,1]){add(h,sph(.0105),skin,s*.0145,-.043,.153);add(h,sph(.036),skin,s*.14,-.015,-.005,0,s*.35,0,.42,1.1,.8)}
 const hm=[P(o.hair,{roughness:.5}),P(o.hair2,{roughness:.5})];
 {const c=headShape(1.1,1),p=c.attributes.position,ix=[];for(let i=0;i<c.index.count;i+=3){let ok=1;for(let e=0;e<3;e++){const v=c.index.getX(i+e),x=p.getX(v),y=p.getY(v),z=p.getZ(v);if(y<.07+.012*Math.sin(x*70)+(z<.115?(z-.115)*2.1:0)&&z>-.1||y<-.115)ok=0}if(ok)ix.push(c.index.getX(i),c.index.getX(i+1),c.index.getX(i+2))}c.setIndex(ix);hm[0].side=2;add(h,c,hm[0])}
 const lock=(a,e,l,w,dx,dy,dz)=>{const u=V(Math.sin(a)*Math.cos(e)*.145,Math.sin(e)*.186,Math.cos(a)*Math.cos(e)*.152),n=u.clone().normalize();tub(h,[u.clone().multiplyScalar(.93),u.clone().addScaledVector(n,.028).add(V(dx*.35,dy*.35,dz*.35).multiplyScalar(l)),u.clone().addScaledVector(n,.022).add(V(dx,dy,dz).multiplyScalar(l))],[w*.95,w*.8,.001],hm[R()*2|0],{k:7,n:10})};
 for(let r=0;r<5;r++){const e=1.35-r*.33,c=[5,10,13,14,13][r];for(let i=0;i<c;i++){const a=i/c*PI*2+r*.4+rr(-.1,.1),f=Math.cos(a);if(f>.25&&e<.75)continue;if(f>.22&&e<.2)continue;if(f>.38&&e<.5)continue;lock(a,e+rr(-.08,.08),o.long?rr(.1,.15):rr(.065,.1),rr(.028,.038),Math.sin(a)*.18,o.long?-.85:rr(-.98,-.75),f*.16-(o.long?.45:.12))}}
 for(let i=0;i<11;i++){const a=-1.15+i*.23;lock(a,.72+rr(-.05,.05),o.long?.1:rr(.085,.13),rr(.026,.036),(o.long?(i<5?-1:.9):.45)*rr(.5,.9),o.long?-.35:rr(-.8,-.55),o.long?-.05:.08)}
 // jointed limbs: each piece hangs down its own -Y and is aimed every frame
 const L={};
 for(const[key,s]of[['a',1],['b',-1]]){const up=new THREE.Group(),lo=new THREE.Group();g.add(up,lo);
  tub(up,[[0,.03,0],[0,-.03,0],[0,-.15,0],[0,-.27,0]],o.bata||o.babae?[.066,.082,.069,.056]:[.08,.1,.084,.062],shirt,{k:12,n:12});add(up,sph(.075),shirt,0,.01);
  if(o.bare){add(lo,sph(.05),skin);tub(up,[[0,-.225,0],[0,-.275,0]],[.069,.067],trim);tub(lo,[[0,.01,0],[0,-.09,0],[0,-.255,0]],o.bata||o.babae?[.045,.05,.034]:[.052,.062,.039],skin,{n:12})}
  else{add(lo,sph(.058),shirt);tub(lo,[[0,.01,0],[0,-.08,0],[0,-.25,0]],[.057,.055,.038],shirt,{n:12});tub(lo,[[0,-.11,0],[0,-.245,0]],[.061,.05],boot)}
  if(o.bracelet&&s==1)tub(lo,[[0,-.2,0],[0,-.238,0]],[.046,.044],P('#e9d9ae',{emissive:col('#1c7a6c')}));
  const hd=new THREE.Group();hd.position.y=-.25;hd.rotation.x=PI;hd.scale.setScalar(1.32);lo.add(hd);add(hd,sph(.05),skin,0,.035,0,0,0,0,.95,1.05,.8);for(let i=0;i<4;i++)add(hd,sph(.021),skin,-.033+i*.022,.07-(i==0||i==3?.006:0),.026,0,0,0,.85,1.15,1.35);add(hd,sph(.02),skin,s*-.045,.045,.028,0,0,s*.5,.85,1.7,.9);
  bake(up);bake(lo);L[key]={up,lo,s}}
 for(const[key,s]of[['fa',1],['fb',-1]]){const up=new THREE.Group(),lo=new THREE.Group(),ft=new THREE.Group();g.add(up,lo,ft);
  tub(up,[[0,.05,0],[0,-.18,0],[0,-.41,0]],[.088,.086,.074],pants,{n:12});add(lo,sph(.0745),pants);tub(lo,[[0,.01,0],[0,-.14,0],[0,-.3,0]],[.074,.076,.062],pants,{n:12});
  tub(lo,[[0,-.13,0],[0,-.19,0],[0,-.32,0],[0,-.42,0]],[.104,.094,.078,.082],boot);tub(lo,[[0,-.105,0],[0,-.135,0],[0,-.185,0]],[.112,.122,.106],boot);tub(lo,[[0,-.178,0],[0,-.194,0]],[.112,.108],trim);
  ft.scale.set(1.3,1,1.22);tub(ft,[[0,-.02,-.07],[0,-.03,.02],[0,-.045,.12],[0,-.055,.19]],[.05,.07,.06,.035],boot,{k:12,sx:1.12});add(ft,box(.1,.02,.22),P('#4a2f1d'),0,-.095,.06);
  bake(up);bake(lo);bake(ft);L[key]={up,lo,ft,s}}
 const DN=V(0,-1,0),q={g,t,h,sk,gold,trim,L,fm,o,moods:{},finish(){bake(h);bake(sk);bake(t,[h,sk]);return q},
  mood(m){if(q.md!==m){q.md=m;fm.map=q.moods[m]||(q.moods[m]=face({...o,mood:m}))}},
  solve(p){t.position.set(0,p.hip,p.hz);t.rotation.set(p.lean,p.twist,p.roll);h.rotation.set(p.hx,p.hy,0);t.updateMatrix();
   for(const k of['a','b']){const l=L[k],S=V(l.s*.192*(o.bata||o.babae?.97:1.13),.425,-.005).applyMatrix4(t.matrix),[m]=bone(S,V(...p[k]),.27,.255,V(l.s*.8,-.6,-.5)),e=V(...p[k]).sub(m).normalize();l.up.position.copy(S);l.up.quaternion.setFromUnitVectors(DN,m.clone().sub(S).normalize());l.lo.position.copy(m);l.lo.quaternion.setFromUnitVectors(DN,e);l.end=m.clone().addScaledVector(e,.3)}
   for(const k of['fa','fb']){const l=L[k],f=p[k],S=V(l.s*.085,p.hip-.01,p.hz),[m,e]=bone(S,V(f[0],f[1]+.1,f[2]),.41,.4,V(l.s*(.1+p.kn),.1,1));l.up.position.copy(S);l.up.quaternion.setFromUnitVectors(DN,m.clone().sub(S).normalize());l.lo.position.copy(m);l.lo.quaternion.setFromUnitVectors(DN,e.clone().sub(m).normalize());l.ft.position.copy(e);l.ft.rotation.set(f[3],l.s*.15,0)}}};
 return q}
const GABO={bata:1,skin:'#a9714a',hair:'#1c1411',hair2:'#33241b',shirt:'#77613f',vest:'#4a2d1c',pants:'#43473d',boot:'#5b3a23',sash:'#b03a2a',trim:'#c9a86a',bare:1,bracelet:1,scar:1};
const JUAN={skin:'#c48d62',hair:'#2a1a12',hair2:'#422a1c',shirt:'#f0ead9',vest:'#2b57a0',pants:'#39415f',boot:'#6b4327',sash:'#c23f30',trim:'#d6ab4c',long:1,hs:1.03};
function libro(q){const b=new THREE.Group();b.position.set(0,.24,-.215);b.rotation.z=.12;q.t.add(b);add(b,box(.225,.3,.07),M('#6d231b',{roughness:.5}));add(b,box(.21,.285,.056),M('#ead9ac'),.014);for(const s of[-1,1])for(const u of[-1,1])add(b,box(.05,.05,.08),q.gold,s*.09,u*.127);add(b,new THREE.TorusGeometry(.045,.009,8,24),q.gold,0,0,-.037);
 tub(q.t,[[-.15,.05,-.16],[-.2,.3,-.14],[-.15,.485,-.02],[-.05,.38,.16],[.09,.2,.148],[.17,.06,.05],[.14,.05,-.14]],[.013,.013],M('#2f1d11'),{k:6,n:40})}
function cape(q,w=.2){const g=new THREE.PlaneGeometry(.5,1.0,18,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const k=.5-p.getY(i),x=p.getX(i);p.setX(i,x*(.66+k*.75)+w*k*k*.8);p.setZ(i,-.03-k*.34*(1+w)-(.25-Math.abs(x))*.12*(1-k)+Math.sin(x*26+k*2)*.03*k)}g.computeVertexNormals();add(q.t,g,M('#a02d25',{side:2}),0,-.02,-.135);for(const s of[-1,1])add(q.t,sph(.03),q.gold,s*.15,.475,.06,0,0,0,1,1,.6)}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function horse(par,o){const g=new THREE.Group();g.position.set(...o.at);g.rotation.y=o.ry;par.add(g);const c=M(o.c,{map:T.fur,roughness:.7}),dk=M(o.d,{map:T.fur,roughness:.7}),hf=P('#2c2019'),le=M('#6b3d22',{roughness:.6});
 tub(g,[[0,1.16,-.83],[0,1.2,-.66],[0,1.13,-.3],[0,1.12,.1],[0,1.16,.48],[0,1.2,.7]],[.05,.27,.285,.3,.275,.1],c,{k:20,n:36,sx:.92});
 tub(g,[[0,1.18,.5],[0,1.42,.72],[0,1.68,.93],[0,1.84,1.03]],[.24,.185,.135,.115],c,{k:16,sx:.72});
 tub(g,[[0,1.92,.98],[0,1.84,1.12],[0,1.68,1.3],[0,1.56,1.43],[0,1.53,1.47]],[.06,.13,.092,.077,.03],c,{k:16,sx:.76});
 tub(g,[[0,1.93,1.08],[0,1.76,1.3],[0,1.63,1.44]],[.012,.03,.012],P('#efe6d6'),{k:8});
 for(const s of[-1,1]){tub(g,[[s*.055,1.92,1.0],[s*.075,2.02,1.0],[s*.07,2.09,1.02]],[.034,.03,.003],c,{k:8});add(g,sph(.024),P('#140c08',{roughness:.15}),s*.085,1.82,1.17);add(g,sph(.014),hf,s*.045,1.59,1.45);tub(g,[[s*.082,1.7,1.29],[s*.13,1.66,1.02],[s*.17,1.5,.5],[s*.06,1.58,.3]],[.009,.009],le,{k:6});tub(g,[[s*.088,1.88,1.05],[s*.088,1.7,1.28]],[.011,.011],le,{k:6})}
 tub(g,[[-.08,1.7,1.29],[0,1.745,1.33],[.08,1.7,1.29]],[.012,.012],le,{k:6});
 for(const[x,z,L]of o.legs){const f=z>0;tub(g,[[x*.8,1.12,z],[x,.86,z+L[0]*.35],[x,.56,z+L[0]],[x,.3+L[2]*.6,z+(L[0]+L[1])/2],[x,.09+L[2],z+L[1]]],[f?.13:.17,f?.095:.115,.062,.043,.05],c,{k:12});add(g,cyl(.05,.072,.1),hf,x,.05+L[2],z+L[1]+.015,L[2]*2)}
 for(let i=0;i<16;i++){const u=i/15,b=V(0,1.95-.62*u,.95-.52*u);tub(g,[b.clone().add(V(0,-.05,0)),b.clone().add(V(.07,.05,-.08)),b.clone().add(V(.13,-.14,-.13-.1*(o.wind||0))),b.clone().add(V(.13,-.27,-.12-.25*(o.wind||0)))],[.03,.045,.035,.003],dk,{k:6,n:10})}
 for(let i=0;i<9;i++)tub(g,[[rr(-.03,.03),1.28,-.86],[rr(-.05,.05),1.3,-1.02],[rr(-.09,.09),1-.1*R()+(o.wind||0)*.25,-1.15-(o.wind||0)*.25],[rr(-.12,.12),.62+(o.wind||0)*.45,-1.2-(o.wind||0)*.5]],[.03,.05,.045,.004],dk,{k:6,n:12});
 add(g,lathe([[.3,-.25],[.315,0],[.3,.25]],-.95,1.9),M('#a63426',{side:2}),0,1.13,-.02,-PI/2,0,0,.96,1,1.0);tub(g,[[0,1.5,-.3],[0,1.445,-.12],[0,1.46,.1],[0,1.53,.22]],[.06,.09,.08,.03],le,{k:12,sx:1.6});return g}
function hound(par,o){const g=new THREE.Group();g.position.set(...o.at);g.rotation.set(o.rx||0,o.ry,0,'YXZ');g.scale.setScalar(o.s||1);par.add(g);const a=new THREE.MeshStandardMaterial({map:T.noise,color:0x26292c,roughness:1}),b=new THREE.MeshStandardMaterial({map:T.noise,color:0x8d9396,roughness:1}),w=P('#efeadf');
 tub(g,[[0,.74,-.62],[0,.76,-.42],[0,.7,-.1],[0,.78,.25],[0,.84,.48]],[.04,.16,.15,.225,.12],a,{k:14,n:28});tub(g,[[0,.84,.35],[0,.96,.56],[0,1.0,.74]],[.19,.15,.11],a,{k:12});
 tub(g,[[0,1.07,.68],[0,1.03,.82],[0,.99,1.0],[0,.975,1.12]],[.08,.12,.075,.04],b,{k:12});tub(g,[[0,.96,.76],[0,.87,.93],[0,.82,1.05]],[.07,.05,.02],a,{k:10});
 for(const s of[-1,1]){for(let i=0;i<4;i++){add(g,new THREE.ConeGeometry(.012,.06,5),w,s*.04,.93,1.08-i*.055,PI);add(g,new THREE.ConeGeometry(.01,.05,5),w,s*.034,.885,1.02-i*.045)}
  tub(g,[[s*.07,1.1,.74],[s*.1,1.22,.7],[s*.11,1.31,.63]],[.045,.036,.003],a,{k:8});add(g,sph(.026),new THREE.MeshBasicMaterial({color:0xffffff}),s*.072,1.07,.89);
 }
 tub(g,[[0,.8,-.6],[0,.9,-.85],[0,.8,-1.08],[0,.95,-1.28]],[.05,.07,.055,.004],a,{k:8});for(let i=0;i<12;i++){const z=.62-i*.1;tub(g,[[0,.86-.02*i+(i<5?.06:0),z],[rr(-.03,.03),1.08-.022*i,z-.1],[0,1.12-.03*i,z-.22]],[.05,.035,.002],i%2?a:b,{k:6,n:8})}
 for(let i=0;i<34;i++){const s=rr(.02,.07);add(g,box(s,s,s),i%2?a:b,rr(-.35,.35),rr(.5,1.45),rr(-1.35,.4))}return g}


const bark=new THREE.MeshLambertMaterial({map:T.bark}),leaf=new THREE.MeshLambertMaterial({map:T.leaf,alphaTest:.45,side:2});
function palmKit(sc){
function palm(x,z,s){const t=new THREE.Group();t.position.set(x,-.1,z);t.scale.setScalar(s);sc.add(t);tub(t,[[0,0,0],[.2,2,0],[.5,4,.1],[.9,5.6,.1]],[.22,.15,.13,.11],bark,{rough:1});const m=M('#5f8f3c',{side:2,map:T.fur});for(let i=0;i<13;i++){const a=i*.5+rr(-.1,.1),g=new THREE.PlaneGeometry(.62,2.7,2,10);const p=g.attributes.position;for(let j=0;j<p.count;j++){const u=(p.getY(j)+1.35)/2.7,X=p.getX(j)*Math.sin(Math.min(1,u*1.15+.08)*PI*.95);p.setXYZ(j,X,.5*Math.sin(u*2)-u*u*1.35-Math.abs(X)*.6,u*2.4)}g.computeVertexNormals();add(t,g,m,.9,5.6,.1,0,a,0)}for(let i=0;i<5;i++)add(t,sph(.14),P('#7a5a30'),.9+Math.cos(i*1.3)*.2,5.45,.1+Math.sin(i*1.3)*.2)}
return palm}

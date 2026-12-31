// ---- creatures for Levels 15, 16 and 18 ----
Object.assign(KIND,{
bungis:()=>({...manlike({skin:'#a9774f',shirt:'#6b4a2a',vest:'#8a3a22',pants:'#4a3420',hair:'#2a1a10',hair2:'#5a3a20',bare:1,iris:'#ff8a20',mata1:1,mood:'ngiti'},1.7,claws,.22),name:'Bungisngis',hp:74,r:1.05,spd:3.7,dmg:14}),
amalan:()=>({...manlike({skin:'#9fb0a0',shirt:'#cfc8b4',vest:'#8d8672',pants:'#a59d88',hair:'#dcd8cc',hair2:'#a9a598',long:1,iris:'#7dfff0'},1.12,claws,.05),name:'Amalanhig',hp:66,r:.75,spd:5.3,dmg:14}),
minoka:()=>({...flyer({c:'#5c6f86',d:'#c9d6e4',span:2.3,s:1.7,beak:'#8fa3b8',eye:0xffe070}),name:'Minokawa',hp:82,r:1.3,spd:5.4,dmg:15})});
Object.assign(KLV,{bungis:15,amalan:16,minoka:18});
Object.assign(DROP,{bungis:['balat','buto'],amalan:['buto','hiyas'],minoka:['pakpak','hiyas']});
Object.assign(FEAR,{bungis:['tusok','palo','Bungisngis'],amalan:['apoy','tusok','Amalanhig'],minoka:['tusok','hiwa','Minokawa']});
{const ok=(x,z)=>z<164&&z>12&&!badB(x,z)&&inTown(x,z,16)<0&&!foesB.some(o=>hyp(o.hx-x,o.hz-z)<(o.boss||o.elite?20:11))&&!colsB.some(c=>hyp(c.x-x,c.z-z)<c.r+1.6)&&!actsB.some(a=>a.x!=null&&hyp(a.x-x,a.z-z)<9)&&hyp(x-LK.x,z-LK.z)>16;
 for(const[k,X,Z]of[['bungis',95,45],['bungis',112,100],['amalan',112,55],['amalan',100,120],['minoka',118,30],['minoka',122,88]]){let p=null;for(let r=0;r<46&&!p;r+=3)for(let j=0;j<12&&!p;j++){const a=j*.5236+r,x=X+sin(a)*r,z=Z+cos(a)*r;if(ok(x,z))p=[x,z]}
  if(!p)continue;const keep=into;into=root;const e=spawn(foesB,k,p[0],p[1],{min:3});into=keep;e.k=k;relvl(e,KLV[k])}}

// ---- the palace can be climbed: porch, terrace, then the two round roofs ----
const PZ=116,PORCH=5.18,TERR=7.66,PALP={x:CX,z:112.8,W:12.4,D:1.35,y:PORCH,r:12,h:0,f:1,w:null},PALT={x:CX,z:117.5,W:12,D:4,y:TERR,r:12,h:0,f:1,w:null};
{const rr0=roofY;roofY=function(p,x,z){return p.f?Math.abs(x-p.x)<=p.W&&Math.abs(z-p.z)<=p.D?p.y:-1e9:rr0(p,x,z)};ROOFS.push(PALP,PALT);
 for(const p of ROOFS)if(!p.w&&!p.f&&Math.abs(p.x-CX)<14&&p.z>PZ-2&&p.z<PZ+8&&p.y>9)colsB.push({x:p.x,z:p.z,r:p.r>4?4.55:p.r>2?2.35:p.r*1.05,top:p.y,pf:p,pal:1})}
// the walls stay closed to everyone except Gabo when he is up there
function palUp(x,z){return hyp(x-gabo.x,z-gabo.z)<1.6&&(!!wallC||gabo.y>4.5&&(z<113.4||gabo.y>7.2))}
const inPal=()=>!cw&&gabo.z>108.4&&gabo.z<124&&Math.abs(gabo.x-CX)<16.5;
{const w0=wallUp;wallUp=function(){if(cw||wallC||mode!='play'||mounted||swim||climb||carry||fishing||jy>.3)return w0();
  const dx=gabo.x-CX,up=Math.abs(((gabo.ry+PI*3)%(PI*2))-PI)<1.1,go=K=>{const T=[0];for(let i=1;i<K.length;i++)T.push(T[i-1]+Math.max(.16,Math.hypot(K[i][0]-K[i-1][0],K[i][1]-K[i-1][1],K[i][2]-K[i-1][2])/2.9));wallC={t:0,K,T};atk=null;gabo.ry=0;gabo.v=0;rp.akyat=1;return true};
  if(up&&gabo.y<3&&gabo.z>106.6&&gabo.z<109&&Math.abs(dx)<14.5&&!upR){const s=dx<0?-1:1,x=CX+s*cl(Math.abs(dx),5.9,11.6);return go([[gabo.x,gabo.z,gabo.y],[x,110.6,gabo.y+1.2],[x,111.2,PORCH-.3],[x,111.7,PORCH+.05],[x,112.3,PORCH]])}
  if(up&&upR&&Math.abs(gabo.y-PORCH)<.4&&gabo.z>112.2&&gabo.z<113.6){const s=dx<0?-1:1,x=CX+s*cl(Math.abs(dx),5.9,10.8);return go([[gabo.x,gabo.z,gabo.y],[x,113.2,gabo.y+.4],[x,113.35,TERR-.2],[x,113.8,TERR+.05],[x,114.4,TERR]])}
  return w0()}}
// back on the ground inside the palace line: he is led out to the front
{const w0=wildStep;wildStep=function(dt,t){w0(dt,t);if(inPal()&&mode=='play'&&!wallC&&!upR&&jy<=.3){const b=gabo.z>120?1:-1,s=11*dt;gabo.z=gabo.oz=gabo.z+b*s;gabo.ox=gabo.x}}}

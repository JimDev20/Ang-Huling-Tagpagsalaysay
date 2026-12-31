// ---- the third book: Biag ni Lam-ang, after the old Ilocano epic. Chapter 1: the child who chose his own name ----
// rp.la={s:step,k:count,w:words found}; st.stage stays 99, so the first two books keep working as they were.
const NAL=LATER.splice(LATER.findIndex(w=>w.id=='nalbuan'),1)[0],lam=()=>rp.la||(rp.la={s:0,k:0,w:[]}),inNal=()=>cw===NAL;
WL.push(NAL);NAL.an='Lam-ang';
const LSP=(z,o)=>({x:sin(z*.06)*7+o,z}),SALITA=[['Tinig',LSP(29,-4.6)],['Tapang',LSP(2,4.8)],['Pangalan',LSP(-17,-4.8)]],LNEED=6,BATA=.56;
const namongan=()=>mk({buhok:'pusod',skin:'#a9714a',hair:'#17110e',hair2:'#2c201a',long:1,babae:1,shirt:'#f4ead4',vest:'#8a2f3a',pants:'#7a2a3a',boot:'#5b3a23',sash:'#e0b040',trim:'#f0d890',mood:'alala'},q=>{for(const s of[-1,1])add(q.h,sph(.028),q.gold,s*.15,-.04,.02)}),
 habi=()=>mk({buhok:'tirintas',skin:'#9c6844',hair:'#d8d2c4',hair2:'#b8b0a2',long:1,babae:1,shirt:'#2f7f86',vest:'#e8d8b0',pants:'#35549a',boot:'#5a3a24',sash:'#c8432c',trim:'#fff6e3',mood:'ngiti'});
function laGo(s,m){const f=lam();f.s=s;f.k=0;if(inNal())laFoes();save();sfx.ok();if(m)msg(m,4)}
function laFoes(){const f=lam(),w=NAL;w.boss.hp=0;w.boss.on=0;const p=w.puno;if(f.s==3){if(p.hp<=0){p.hp=p.mx;p.on=0;p.x=p.hx;p.z=p.hz;p.s='idle';regrow(p)}}else p.hp=0;w.npc.sc=f.s>3?.8:BATA;w.npc.q.g.scale.setScalar(w.npc.sc)}
{const b0=buildWorld;buildWorld=function(w){if(w!==NAL||w.g)return b0(w);w.st=10;b0(w);w.st=99.6;const keep=[into,cw];into=w.g;cw=w;
  w.foes.forEach((e,i)=>{if(!e.boss)relvl(e,22+(i>3)+(i>6))});
  const p=w.puno=spawn(w.foes,'kampon',LSP(-34,0).x,-34,{lvl:25,elite:1,name:'Ang Magnanakaw ng Salita'});p.g.scale.multiplyScalar(1.6);p.r*=1.5;p.mx=Math.round(p.mx*4.2);p.hp=0;
  const man=(k,A,n,x,z,ry)=>{Object.assign(A,{k,x,z,y:w.hgt(x,z),ry,at:0});WHO[k]=[n,A];w.cols.push({x,z,r:.45});return A},n=w.npc;
  w.vil={NM:man('NM',namongan(),'Namongan',n.x+1.5,n.z-.5,-.6),HB:man('HB',habi(),'Lola Sabel',LSP(20,3.6).x,20,-1.4)};
  w.sal=SALITA.map(([,p])=>{const g=new THREE.Group();g.position.set(p.x,w.hgt(p.x,p.z)+1.3,p.z);add(g,box(.8,.5,.04),new THREE.MeshBasicMaterial({color:0xfff6e3}),0,0);const l=new THREE.Sprite(new THREE.SpriteMaterial({map:T.glow,color:0x7fe8c0,transparent:true,opacity:.8,depthWrite:false}));l.scale.set(3.4,3.4,1);g.add(l);w.g.add(g);return g});
  const i=w.acts.findIndex(a=>/^Kausapin si Lam-ang/.test(a.label));if(i>=0)w.acts.splice(i,1);w.acts[0].fn=()=>enter(null,SITE.nalbuan);
  const act=(p,r,on,label,fn)=>w.acts.push({x:p.x,z:p.z,r,on,label,fn});
  act(w.vil.NM,3.2,()=>1,'Kausapin si Namongan',ina);act(w.vil.HB,2.6,()=>1,'Kausapin si Lola Sabel',lola);
  SALITA.forEach(([n,p],i)=>act(p,2.4,()=>lam().s==1&&!lam().w.includes(i),'Kunin ang salitang '+n,()=>kuha(i)));
  into=keep[0];cw=keep[1]}}
{const s0=swapWorld;swapWorld=function(w,at){s0(w,at);if(w===NAL)laFoes()}}
function kuha(i){const [n,p]=SALITA[i],f=lam(),b=NAL.foes.filter(e=>e.hp>0&&!e.boss&&hyp(e.x-p.x,e.z-p.z)<7);if(b.length){b.forEach(e=>e.on=1);return msg('May nagbabantay. Talunin muna sila.',2.5)}
 f.w.push(i);sfx.pick();burst(p.x,NAL.hgt(p.x,p.z)+1.3,p.z,40,'#7fe8c0',3);save();msg(`Nakuha ang salitang “${n}”: ${f.w.length} / 3`,3);if(f.w.length>2)laGo(2)}
function ina(){const f=lam(),a=NAL.vil.NM,n=NAL.npc;face2(a,gabo);face2(n,gabo);face2(gabo,a);WHO.N=['Lam-ang',n];
 if(!f.s)return say([['NM','Bata, may narinig ka bang boses sa daan? Kahit isang salita lang?','alala'],['G','Wala po. Bakit po, may nawawala?','alala'],['NM','Ako si Namongan. Ito ang anak ko. Kagabi lang siya isinilang, nakatayo na siya at parang may gustong sabihin.','alala'],['NM','Pero may dumaang anino. Ninakaw nito ang mga salita. Ngayon, walang boses ang anak ko, at walang makaisip ng pangalan niya.','alala'],['G','(Sa kuwento, nagsasalita na siya pagkapanganak. May bumubura nito.)','laban'],['G','Hahanapin ko po ang mga salita niya.','ngiti'],['NM','Tatlo ang nakita kong tinangay sa daan: tinig, tapang, at pangalan. Binabantayan ang mga iyon.','laban']],()=>laGo(1,'Hanapin ang tatlong salita.'));
 if(f.s==1)return say([['NM',`${3-f.w.length} pa ang kulang. Umiilaw ang mga iyon sa tabi ng daan.`,'alala']]);
 if(f.s==2)return say([['G','Heto na po. Tinig, tapang, at pangalan.','ngiti'],['N','…Ina.','ngiti'],['NM','Nagsalita ka! Anak, ano ang ipapangalan namin sa iyo?','ngiti'],['N','Huwag na po kayong mag-isip. Ako ang pipili. Lam-ang ang pangalan ko.','laban'],['G','(Siya mismo ang pumili. Ganyan nga ang kuwento.)','ngiti'],['N','Ina, nasaan ang ama ko?','alala'],['NM','Si Don Juan… umakyat siya sa kabundukan bago ka isilang. Hindi pa siya bumabalik.','alala'],['G','(Don Juan din? Ibang Don Juan ito.)','alala'],['N','Susunod ako sa kanya. Pero nasa dulo ng daan ang magnanakaw. Hindi ako makakaalis hangga\'t naroon siya.','laban']],()=>{gain(900);laGo(3,'Harapin ang Magnanakaw ng Salita.')});
 if(f.s==3)return say([['N','Nasa dulo ng daan ang magnanakaw. Malaki siya, pero mabagal bumuwelo.','laban']]);
 if(f.s==4)return say([['N','Bukas na ang daan sa bundok! Kita mo, lumaki na rin ako.','ngiti'],['NM','Isang araw ka pa lang, anak! Hindi pa kita natatahian ng damit.','alala'],['N','Hahanapin ko si Ama. Sasama ka ba, Gabo?','ngiti'],['G','Sasama po ako. Isusulat ko ang bawat hakbang.','ngiti'],['NM','Magpahinga muna kayo. Mahaba ang akyat, at malamig doon.','alala']],()=>{gain(1200);rp.gold+=600;rp.pot+=3;got('pot',3);laGo(5,'Tapos ang Kabanata 1. Susunod: ang akyat sa kabundukan.')});
 say([['N','Naghahanda pa ako para sa kabundukan. Malayo iyon. Babalikan natin ang daan kapag handa na.','ngiti']])}
function lola(){const a=NAL.vil.HB;face2(a,gabo);face2(gabo,a);say([['HB',lam().s<3?'Humahabi ako ng abel, pero nakalimutan ko ang tawag sa mga disenyo. Parang may humihila sa mga salita.':'Naalala ko na! Binakol ang tawag sa disenyong ito. Umiikot, parang alon. Panlito raw iyan sa masasamang espiritu.','ngiti']])}
{const k0=onKill;onKill=function(e){if(!inNal())return k0(e);if(e===NAL.puno&&lam().s==3){haz.forEach(h=>h.t=-1);st.hp=st.mx;sfx.roar();lateT=1.3;later=()=>say([['G','Hindi sa iyo ang mga salitang iyan. Ibabalik ko sa may-ari.','laban']],()=>{gain(1500);put('hiyas',3);got('hiyas',3);laGo(4,'Balikan sina Namongan at Lam-ang.')})}}}
{const w0=wildStep;wildStep=function(dt,t){w0(dt,t);if(!inNal()||!NAL.vil)return;const w=NAL,f=lam(),play=mode=='play';for(const k in w.vil){const A=w.vil[k],v=hyp(A.x-gabo.x,A.z-gabo.z)<45;A.q.g.visible=v;if(v){A.to=move(A,0,t+(k=='HB'?4:1));pose(A,dt)}}
  w.sal.forEach((g,i)=>{g.visible=f.s<2&&!f.w.includes(i);g.rotation.y=t*.8;g.position.y=w.hgt(SALITA[i][1].x,SALITA[i][1].z)+1.4+sin(t*2+i)*.12});
  if(play)for(const e of w.foes)if(e.hp<=0&&!e.boss&&!e.sum&&!e.elite){e.dt=(e.dt||0)+dt;if(e.dt>45&&hyp(e.hx-gabo.x,e.hz-gabo.z)>16){e.dt=0;e.hp=e.mx;e.x=e.hx;e.z=e.hz;e.on=0;e.s='idle';regrow(e)}}else e.dt=0}}
function laQuest(){const f=lam(),w=NAL,n='Nalbuan',ni=w.vil.NM;return f.s==1?[n,`Hanapin ang mga salita: ${f.w.length} / 3`,near(SALITA.filter((_,i)=>!f.w.includes(i)).map(a=>a[1]))]:f.s==3?[n,'Talunin ang Magnanakaw ng Salita',w.puno]:f.s==5?[n,'Tapos ang Kabanata 1. Malayang maglakbay',w.gate&&{x:0,z:57}]:[n,'Kausapin si Namongan',ni]}
// ---- its own gate, beside the great portal, once the second book is done ----
{const P=SITE.puwang,y0=hgt(P.x,P.z);let s=null;for(let r=7;r<15&&!s;r++)for(let a=0;a<24&&!s;a++){const x=P.x+cos(a*PI/12)*r,z=P.z+sin(a*PI/12)*r;if(Math.abs(hgt(x,z)-y0)<.7&&!badB(x,z)&&!colsB.some(c=>hyp(c.x-x,c.z-z)<c.r+2.6)&&!actsB.some(c=>hyp(c.x-x,c.z-z)<c.r+2.4))s={x,z}}
 s=s||{x:P.x+8,z:P.z-6};Object.defineProperty(SITE,'nalbuan',{value:{x:s.x,z:s.z,dx:(P.x-s.x)*.35,dz:-3,n:'Nalbuan'}});let g=null;const open=()=>st.stage==99&&fl().s>12;
 const w0=wildStep;wildStep=function(dt,t){if(!cw&&open()&&!g){const k=into;into=root;g=portal(root,s.x,s.z,hgt(s.x,s.z),Math.atan2(P.x-s.x,-3));g.on=1;into=k}w0(dt,t)};
 actsB.push({x:s.x,z:s.z,r:3,on:open,label:'Pumasok sa Nalbuan',fn:()=>lam().s?enter(NAL):say([['G','(Bagong tarangkahan. Amoy-dagat at tabako ang hangin mula sa kabila.)','ngiti'],['G','(Biag ni Lam-ang. Tahimik doon. Masyadong tahimik.)','alala']],()=>enter(NAL))});
 const q0=questNow;questNow=function(){if(inNal())return laQuest();const q=q0();return !cw&&open()&&lam().s<5&&q[1]=='Malayang maglakbay'?['Nalbuan','Pumasok sa Nalbuan',s]:q}}

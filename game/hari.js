// ---- after the Adarna is caught: the king and queen on their thrones, the bird on a golden perch between them ----
let SITK=null;const PERCH={x:.85,z:-41.9,y:2.4};
{const f0=PLAN.berbanya.folk;PLAN.berbanya.folk=o=>{f0(o);const keep=into;into=o.g;
 SITK=mk({bigote:3,balbas:1,buhok:'hati',skin:'#b98d6c',hair:'#d8d4c8',hair2:'#b4afa0',shirt:'#e8dcc0',vest:'#7a1f2c',pants:'#5a2030',boot:'#5b3a23',sash:'#d6ab4c',trim:'#e0b850',mood:'ngiti'},q=>{cape(q,0);add(q.h,cyl(.135,.12,.07,24),q.gold,0,.16,-.01);for(let i=0;i<8;i++)add(q.h,new THREE.ConeGeometry(.022,.08,5),q.gold,cos(i*.785)*.125,.23,sin(i*.785)*.125-.01)});
 Object.assign(SITK,{x:-1.5,z:-41.5,y:.3,ry:0});
 const g=new THREE.Group(),G=K('P','#e0b44c'),P=PERCH;into=g;add(g,cyl(.42,.55,.18,20),G,P.x,.39,P.z);add(g,cyl(.05,.08,1.75,12),G,P.x,1.3,P.z);add(g,sph(.12),G,P.x,1.15,P.z);add(g,sph(.1),G,P.x,2.12,P.z);
 const bar=add(g,cyl(.045,.045,1.15,12),G,P.x,2.22,P.z,0,0,PI/2);for(const s of[-1,1]){add(g,sph(.09),G,P.x+s*.6,2.22,P.z);for(let i=0;i<5;i++)add(g,sph(.05),K('cloth',i%2?'#c8432c':'#fff6e3'),P.x+s*.6+cos(i*1.257)*.09,2.22+sin(i*1.257)*.09,P.z+.07)}
 for(let i=0;i<8;i++)add(g,sph(.055),K('cloth',['#c8432c','#f2c43a','#fff6e3','#2f7f86'][i%4]),P.x+cos(i*.785)*.36,.52,P.z+sin(i*.785)*.36);
 o.g.add(g);o.cols.push({x:P.x,z:P.z,r:.6});
 o.acts.unshift({x:-1.5,z:-40.4,r:2.6,on:healed,label:'Kausapin ang hari',fn(){if(st.stage==9||st.stage==99)court();else say([['K',st.stage<13?'Magaling na ako, bata. Ang puso ko naman ang naghihintay sa bunso ko.':'Ihanda ang bulwagan. May kasal sa Berbanya!','ngiti']]);face2(gabo,SITK)}});const R=o.acts.indexOf(REYNA.act);if(R>=0)o.acts.splice(R,1);o.acts.unshift(REYNA.act);into=keep}}
{const k0=kingAt;kingAt=function(room){k0(room);if(!room&&cw&&cw.room=='berbanya'&&SITK)WHO.K=['Haring Fernando',SITK]}}
// where the Adarna rests when no scene is holding it
function birdSpot(){if(cw&&cw.room=='berbanya'){if(st.stage==9&&!st.sub&&gabo.z<-55)return{x:king.x-2,z:king.z-.6,y:king.y+1.7};if(st.stage==8||st.stage==9||st.stage==99)return PERCH}return{x:0,z:0,y:-70}}
function sitOn(A,x,t){A.x=x;A.z=-41.5;A.y=.3;A.ry=0;const o=clone(base),b=sin(t*1.5+x)*.012;o.hip=.72;o.lean=-.03;o.a=[.3,.86+b,.3];o.b=[-.3,.86+b,.3];o.fa=[.13,0,.5,0];o.fb=[-.13,0,.5,0];const d=hyp(gabo.x-x,gabo.z+41.5);if(d<7)o.hy=cl(Math.atan2(gabo.x-x,gabo.z+41.5),-.7,.7);A.to=o}
{const w0=wildStep;wildStep=function(dt,t){w0(dt,t);if(!cw&&st.stage>9&&st.stage!=13)king.q.g.visible=false;if(!cw||cw.room!='berbanya'||!SITK)return;const h=healed();SITK.q.g.visible=h&&gabo.z<-14;if(!h)return;if(SITK.q.g.visible){sitOn(SITK,-1.5,t);pose(SITK,dt)}sitOn(REYNA,3.2,t);REYNA.act.x=3.2;REYNA.act.z=-40.4;REYNA.act.r=2.6;if(REYNA.q.g.visible)pose(REYNA,dt)}}
{const q0=questNow;questNow=function(){return st.stage==9&&st.sub&&cw&&cw.room=='berbanya'?['Palasyo ng Berbanya','Kausapin ang hari sa trono',{x:-1.5,z:-39}]:q0()}}

// ---- Don Juan comes along only for his own missions; while Gabo trains alone he waits ----
const JH={x:HER.x-1.9,z:HER.z+1.3,ry:.6},JK={x:CX-6.5,z:VZ+3.5,ry:-2.4},JP={x:CX+1.8,z:104,ry:PI};let jhT=0,jhV=null;
function juanHome(){const s=st.stage;if(s==8)return JH;if(s==99)return JP;if(cw&&!cw.room||arena||trial)return null;if(s>2&&s<7||s==9||s==10&&st.sub||s==11||s==12){const r=nextReq();if(r&&lacks(r).length)return s==9?JH:JK}return null}
{const s0=step;step=function(dt){if(mode=='play'&&st.stage>2){if(T0>jhT||T0<jhT-2){jhT=T0+.3;jhV=juanHome()}const h=jhV;if(h){juan.wait=1;juan.home=1;if(cw){juan.x=juan.z=600}else if(hyp(juan.x-h.x,juan.z-h.z)>5){juan.x=h.x;juan.z=h.z;juan.y=hgt(h.x,h.z);juan.ry=h.ry;juan.ox=juan.oz=null}}else if(juan.home){juan.home=0;if(st.stage!=13)juan.wait=0}}s0(dt)}}
// his blows grow with Gabo's level and stay a little weaker than Gabo's own
function juanHit(){const X=st.pow+gs('atk'),d=(rr(10,15)+swingD()+X)*.7,p=d-X;return Math.max(1,Math.round(p>9.6?p:Math.min(9,d-st.lv)))}
// the bird belongs to the world outside; inside the palace it moves in with the king
{const home=bird.g.parent,s0=showWorld;showWorld=function(w){home.add(bird.g);s0(w);if(w&&w.room=='berbanya'&&w.g)w.g.add(bird.g)}}

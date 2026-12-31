// ---- the closing film, played inside the game like the opening one ----
// After it Gabo keeps all of Berbanya, and the great gate leads to the next book.
let wakas=null,playWakas=null;
{const pz=()=>[CX,97],G0=()=>[SITE.puwang.x,SITE.puwang.z],hh=(x,z)=>hgtB(x,z);
const pose2=(A,x,z,ry)=>{A.x=x;A.z=z;A.ry=ry;A.y=hh(x,z)},line=()=>{pose2(juan,CX-2.6,97,PI-.5);pose2(mar,CX-1.4,97,PI+.5);pose2(bros[0],CX+1.4,97,PI-.5);pose2(leo,CX+2.6,97,PI+.5);pose2(king,CX,99.4,PI);pose2(bros[1],CX+1.3,99.8,PI);return[juan,mar,...bros,leo,king]};
const petals=(x,z)=>burst(x+rr(-4,4),hh(x,z)+rr(2.6,4),z+rr(-1,2),5,pick(['#ffd6e8','#fff1c4','#ffb3c8','#ffffff']),1.4);
const FILM=[
{d:8,s:0,h:10,cast:line,g:[CX-3.9,97.8,PI-.3],a:()=>[CX-6,3.2,86],b:()=>[CX+2.4,2.1,90.4],l:()=>[CX,1.5,97],t:'Natupad ang pangako. Dalawang kasal sa iisang araw.',fx:()=>petals(CX,96)},
{d:8,s:1,h:10,a:()=>[CX-12,13,72],b:()=>[CX+12,12,80],l:u=>[CX-14+28*u,12.5+sin(u*PI)*2.4,96],bird:u=>[CX-14+28*u,12.5+sin(u*PI)*2.4,96],t:'At ang Ibong Adarna, malaya nang umaawit sa buong Berbanya.',fx:u=>burst(CX-14+28*u,12.3+sin(u*PI)*2.4,96,2,pick(['#ffe08a','#ff9a5a','#8fd8ff']),.8)},
{d:7,s:3,h:16.8,g:[HOMEP.x,HOMEP.z,.4],a:()=>[HOMEP.x+2.6,hh(HOMEP.x,HOMEP.z)+2.1,HOMEP.z+4.4],b:()=>[HOMEP.x+1.1,hh(HOMEP.x,HOMEP.z)+1.5,HOMEP.z+2.7],l:()=>[HOMEP.x,hh(HOMEP.x,HOMEP.z)+1.05,HOMEP.z],t:'“Isinulat ko po ang lahat. Hindi na ito malilimutan.”',fx:()=>burst(HOMEP.x+.2,hh(HOMEP.x,HOMEP.z)+1.1,HOMEP.z+.5,1,'#ffe9a0',.5)},
{d:7,s:2,h:18.6,a:()=>[G0()[0]+8,hh(...G0())+2.4,G0()[1]-15],b:()=>[G0()[0]+5.2,hh(...G0())+2.6,G0()[1]-12.4],l:()=>[G0()[0],hh(...G0())+3.4,G0()[1]],t:'Pero umilaw ang Dakilang Tarangkahan. May iba pang kuwentong naghihintay.',fx:()=>burst(G0()[0]+rr(-2,2),hh(...G0())+rr(1,6),G0()[1]-.6,2,'#b8e8ff',1)},
{d:7.5,s:4,h:10,a:()=>[CX+3,6.5,74],b:()=>[CX-9,12,52],l:()=>[CX,9,114],t:'Bukas pa rin ang buong Berbanya para sa iyo.',title:1}];
// the light of each scene; the player's own clock comes back when the film ends
const setHour=h=>{rp.clk=(rp.clk||0)+((h-hourOf()+24)%24)*DAYL/24};
function shot(){const s=FILM[wakas.i];wakas.o.querySelector('p').textContent=s.t;wakas.o.querySelector('h2').style.opacity=0;setHour(s.h);if(s.g){gabo.x=s.g[0];gabo.z=s.g[1];gabo.ry=s.g[2]}else{const l=s.l(0);gabo.x=l[0];gabo.z=l[2]-10;gabo.ry=0}gabo.y=hh(gabo.x,gabo.z);gabo.v=0;amb=s.d+1;if(introG&&SCORE[s.s])SCORE[s.s](s.d)}
playWakas=function(done){if(wakas)return;if(cw)showWorld(null);audio();if(ac){introG=ac.createGain();introG.gain.value=1.1;introG.connect(mg)}const o=document.createElement('div');o.id='intro';o.innerHTML='<div class="dk"></div><h2>Wakas ng Unang Aklat</h2><p></p><button type="button">Laktawan</button>';($('hud').parentNode||document.body).append(o);
 wakas={o,i:0,t:0,fx:0,done,back:[...[juan,mar,...bros,leo,king].map(A=>[A,A.x,A.y,A.z,A.ry,A.q.g.visible]),],clk:(rp.clk||0)+st.time,hid:foesB.filter(e=>e.g).map(e=>[e.g,e.g.visible])};for(const k in pwT)pwT[k]=0;mode='intro';show('hud',false);show('en',false);o.onclick=stopWakas;shot()};
function stopWakas(){if(!wakas)return;const w=wakas;wakas=null;w.o.remove();for(const[A,x,y,z,ry,v]of w.back){A.x=x;A.y=y;A.z=z;A.ry=ry;A.q.g.visible=v}const g=introG;introG=null;if(g&&ac){g.gain.setValueAtTime(g.gain.value,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+1.4);setTimeout(()=>g.disconnect(),1700)}rp.clk=w.clk-st.time;for(const[g,v]of w.hid)g.visible=v;gabo.q.g.visible=true;placeAll(CX+1.5,94,PI);mode='end';w.done&&w.done()}
const film=dt=>{const w=wakas;w.t+=dt;let s=FILM[w.i];if(w.t>=s.d){w.t=0;if(++w.i>=FILM.length)return stopWakas();shot();s=FILM[w.i]}
 const u=w.t/s.d,e=u*u*(3-2*u),A=s.a(),B=s.b(),L=s.l(u),C=s.cast?s.cast():[];
 for(const[P]of w.back){const on=C.includes(P);P.q.g.visible=on;if(on){P.to=move(P,0,T0+P.x);pose(P,Math.max(dt,.001),12)}}
 rain.visible=false;for(const[g]of w.hid)g.visible=false;gabo.q.g.visible=!!s.g;if(s.bird){const b=s.bird(u);bird.g.visible=true;bird.g.position.set(...b);bird.g.rotation.y=PI/2;bird.W.forEach((q,i)=>q.rotation.z=(i?-1:1)*sin(T0*9)*.75)}
 cam.position.set(A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e,A[2]+(B[2]-A[2])*e);cam.lookAt(L[0],L[1],L[2]);sky.position.copy(cam.position);
 w.fx-=dt;if(w.fx<0&&s.fx){w.fx=.16;s.fx(u)}
 const f=Math.min(1,w.t/.8,(s.d-w.t)/.8);w.o.querySelector('.dk').style.opacity=1-f;w.o.querySelector('p').style.opacity=f;if(s.title)w.o.querySelector('h2').style.opacity=cl((w.t-1.4)*1.4,0,1)*f};
const s0=step;step=function(dt){s0(dt);if(wakas)film(dt)};
addEventListener('keydown',e=>{if(wakas&&!e.repeat&&(e.key=='Enter'||e.key==' '||e.key=='Escape')){e.preventDefault();stopWakas()}});
// the first book ends with the film, then the results
const e0=end;end=function(){e0();playWakas(()=>show('en',true))}}

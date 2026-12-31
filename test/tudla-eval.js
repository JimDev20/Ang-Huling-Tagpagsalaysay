(()=>{const o=[];closeBag();GAME.auto=false;if(cw)swapWorld(null,{x:CX,z:100});st.stage=11;st.lv=20;st.bd=[];rp.learn=['ugat','buhawi','kidlat','alaala'];rp.eq.sandata='bolo';dress();mode='play';safe=0;const s=n=>{for(let i=0;i<n;i++){mode='play';st.hp=st.mx=9999;st.ti=100;step(.033)}};
for(const f of foes)f.on=0;const L=foesB.filter(e=>!e.elite&&!e.boss&&e.k&&!(e.min>11));const a=L[0],b=L.find(e=>e!==a&&hyp(e.x-a.x,e.z-a.z)<14)||L[1];window.TA=a;window.TB=b;const sx=a.hx,sz=a.hz;a.hp=a.mx=99999;b.hp=b.mx=99999;gabo.x=gabo.ox=sx-9;gabo.z=gabo.oz=sz;a.x=sx-6.5;a.z=sz;b.x=sx+2;b.z=sz;yaw=PI/2;gabo.ry=PI/2;s(1);a.x=sx-6.5;a.z=sz;b.x=sx+2;b.z=sz+1;s(1);
const P=e=>{TAPV.set(e.x,e.g.position.y+(e.hh||1.6)*.5,e.z).project(cam);return[(TAPV.x*.5+.5)*innerWidth,(-TAPV.y*.5+.5)*innerHeight]};const tap=(x,y)=>{for(const t of['pointerdown','pointerup'])cv.dispatchEvent(new PointerEvent(t,{pointerId:7,pointerType:'touch',clientX:x,clientY:y,bubbles:true}))};
tap(...P(b));o.push('tapped far one: locked '+(lock===b)+' at '+P(b).map(Math.round)+' of '+innerWidth+'x'+innerHeight);s(1);o.push('label "'+$('e1').textContent+'" want '+b.name+' Lv '+b.lvl+' visible '+$('e').style.opacity);
for(let i=0;i<PW.length;i++){if(/Tapang|Shield|Alaala/.test(PW[i].n))continue;pwC[i]=0;castT=0;st.ti=100;lock=b;a.hp=b.hp=99999;a.s=b.s='idle';b.x=sx+2;b.z=sz;a.x=sx-6.5;a.z=sz;gabo.x=sx-9;gabo.z=sz;const x=gabo.x;power(i);o.push(PW[i].n+': target '+(99999-b.hp|0)+(b.s=='stun'?' stunned':'')+' near '+(99999-a.hp|0)+' gabo stayed '+(gabo.x==x))}
castT=0;st.ti=100;lock=b;b.hp=a.hp=99999;chant();o.push('Bigkas: target '+(99999-b.hp|0));
lock=a;a.x=sx-7.5;b.x=sx-8;b.z=sz+.8;atk=null;atkCd=0;strike();o.push('sword faces locked '+(Math.abs(gabo.ry-Math.atan2(a.x-gabo.x,a.z-gabo.z))<.6));
tap(...P(a));o.push('tap again clears '+(lock===null));lock=a;a.hp=0;s(2);o.push('dead clears '+(lock===null));a.hp=a.mx;return o.join('\n')})()
//SHOT
(()=>{const s=n=>{for(let i=0;i<n;i++){mode='play';st.hp=9999;step(.033)}};for(const f of foes)f.on=0;const b=TB,a=TA;a.hp=b.hp=99999;const x=a.hx,z=a.hz;window.pos=()=>{gabo.x=gabo.ox=x-3;gabo.z=gabo.oz=z;a.x=x;a.z=z;b.x=x+1;b.z=z+2.5;gabo.ry=yaw=PI/2;a.s=b.s='stun';a.t=b.t=9;lock=a};window.go=s;pos();s(12);pos();gabo.x=gabo.ox=a.x-1.7;s(2);atk=null;atkCd=0;combo=0;T0+=2;strike();let n=0;while(atk&&atk.t<.52&&n++<30)step(.02);ren.render(sc,cam);return 'swing '+FXP.filter(p=>p.t>0).length})()
//SHOT
(()=>{pos();castT=0;pwC.fill(0);st.ti=100;power(3);go(8);ren.render(sc,cam);return 'Huling Salita'})()
//SHOT
(()=>{go(50);pos();pwC.fill(0);st.ti=100;castT=0;power(PW.findIndex(p=>p.n=='Kidlat'));go(5);ren.render(sc,cam);return 'Kidlat'})()
//SHOT
(()=>{go(50);pos();pwC.fill(0);st.ti=100;castT=0;power(PW.findIndex(p=>p.n=='Buhawi'));go(10);ren.render(sc,cam);return 'Buhawi'})()
//SHOT
(()=>{go(50);pos();pwC.fill(0);st.ti=100;castT=0;power(PW.findIndex(p=>p.n=='Ugat'));go(12);pwC.fill(0);st.ti=100;power(1);go(6);ren.render(sc,cam);return 'Ugat, Shield'})()

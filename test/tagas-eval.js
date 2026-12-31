(async()=>{// A clumsy player presses everything, everywhere, for a long time (a soak test). Nothing may break, freeze, leak or become NaN.
const o=[],E={},Z=()=>new Promise(r=>setTimeout(r,0));let sd=777;const old=Math.random;Math.random=()=>{sd=sd*1664525+1013904223>>>0;return sd/4294967296};const r=()=>Math.random(),pick=a=>a[r()*a.length|0];
let ph='',lastA='';const did={};const bad=(k,x='')=>{const q=ph+' | '+k;if(!E[q])E[q]={n:0,x:String(x).slice(0,240),a:lastA};E[q].n++};
const ce=console.error;console.error=(...a)=>bad('console',a.map(e=>e&&e.stack||e).join(' '));addEventListener('error',e=>bad('error',e.message+' '+e.lineno));addEventListener('unhandledrejection',e=>bad('promise',e.reason&&e.reason.stack));
const fin=(n,v)=>{if(!Number.isFinite(v))bad('not a number: '+n,v)};
let sameT=0,sameM='',far=0;
const check=()=>{for(const k of['x','y','z','ry'])fin('gabo.'+k,gabo[k]);for(const k of['hp','mx','xp','lv','time'])fin('st.'+k,st[k]);for(const k in rp){const v=rp[k];if(typeof v=='number')fin('rp.'+k,v)}for(const k in rp.mat||{}){fin('mat.'+k,rp.mat[k]);if(rp.mat[k]<0)bad('negative '+k)}
 if(rp.gold<0)bad('negative gold',rp.gold);if(st.hp>st.mx+.01)bad('hp over max',st.hp+'/'+st.mx);if(misOn&&misOn().length>3)bad('more than 3 missions',misOn().length);
 const f=floor(gabo.x,gabo.z);if(!swim&&!climb&&gabo.y<f-1.2)bad('below ground',[gabo.x,gabo.y,gabo.z,f].map(v=>v.toFixed(1)));
 for(const e of foes){if(!Number.isFinite(e.x+e.z+e.hp)){bad('foe NaN',(e.name||e.k)+' '+[e.x,e.z,e.hp]);break}}
 if(lock&&lock.hp<=0)bad('locked on the dead');
 if(mode==sameM&&(mode=='fade'||mode=='dead')){if((sameT+=.25)>25){bad('stuck in '+mode);mode='play';sameT=0}}else{sameM=mode;sameT=0}};
const P=[];for(const k of['Q','Bigkas','kb'])P.push(k);const NO=/burahin|bura|reset|i-delete|simula|title/i;
const act=()=>{const n=r();const w=lastA.split(' ')[0];did[w]=(did[w]||0)+1;try{
 if(mode=='talk'){lastA='next';talk.age=9;const c=[...document.querySelectorAll('#talk button,#ch button,.ch button')].filter(b=>b.offsetParent);if(c.length&&r()<.6){const b=pick(c);lastA='choice '+b.textContent;b.click()}else next();return}
 if(mode=='map'){lastA='closeMap';closeMap();return}
 if(mode=='bag'){if(r()<.12){lastA='closeBag';closeBag();return}const b=[...document.querySelectorAll('#bag button,#bag [data-a],#bag [data-t],#bag [data-k],#bag [data-b]')].filter(b=>b.offsetParent&&!b.disabled&&!NO.test(b.textContent));if(b.length){const x=pick(b);lastA='bag '+tab+': '+x.textContent.slice(0,40);x.click()}else closeBag();return}
 if(mode!='play')return;
 if(n<.3){keys.w=1;yaw+=(r()-.5)*2.5}else if(n<.36)keys.w=0;else if(n<.42){lastA='jump';jump()}else if(n<.6){lastA='strike';strike()}else if(n<.66){lastA='chant';chant()}
 else if(n<.78){const q=near1();lastA='interact '+(q&&q[0]);interact()}else if(n<.84){const b=[...document.querySelectorAll('#pw button,[id^=pw]')].filter(b=>b.offsetParent);if(b.length){const x=pick(b);lastA='power '+(x.id||x.title);st.ti=100;x.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));x.click()}}
 else if(n<.9){const t=pick(['gamit','kakayahan','misyon','lihim','libro','halimaw']);lastA='open '+t;if(t!='halimaw'||rp.foeBook)openBag(t)}else if(n<.93){const e=foes.filter(e=>e.hp>0&&e.on)[0];if(e){lastA='lock';lock=e}}
 else if(n<.97){const e=pick(foes.filter(e=>e.hp>0&&(!e.min||e.min<=st.stage)));if(e){lastA='go to '+e.k;gabo.x=gabo.ox=e.x+1.5;gabo.z=gabo.oz=e.z}}
}catch(e){bad('act '+lastA.replace(/\d+/g,'#').slice(0,40),e.stack)}};
const mem=()=>{ren.render(sc,cam);const m=ren.info.memory;let n=0;sc.traverse(()=>n++);return{g:m.geometries,t:m.textures,n,d:document.querySelectorAll('*').length}};
const soak=async(name,sec)=>{ph=name;keys.w=0;if(mode=='bag')closeBag();mode='play';const G=[];let slow=0,tot=0,steps=0;const m0=mem();for(let t=0;t<sec;t+=.25){act();for(let i=0;i<8;i++){const a=performance.now();try{step(.0333)}catch(e){bad('step',e.stack)}const d=performance.now()-a;tot+=d;steps++;if(d>slow)slow=d}check();if(st.hp<st.mx*.3&&r()<.7)st.hp=st.mx;if((t*4|0)%20==0){ren.render(sc,cam);if((t*4|0)%80==0)G.push(ren.info.memory.geometries);await Z()}}
 keys.w=0;const m1=mem();o.push(`${name}: ${sec}s, step ${(tot/steps).toFixed(1)}ms (max ${slow|0}), geometries ${m0.g}>${m1.g}, textures ${m0.t}>${m1.t}, objects ${m0.n}>${m1.n}, tags ${m0.d}>${m1.d} | every 20 s: ${G.join(' ')}`)};
GAME.auto=false;closeBag();const S=+(window.KULIT||120);
const base=()=>{rp.gold=5000;rp.foeBook=1;rp.joined=1;st.lv=14;st.mx=300;st.hp=300;st.ti=100};
for(const stg of[8]){start({stage:stg,day:[0,1,2,3,4,5,6],fish:0,mx:100,time:9});base();try{step(.03)}catch(e){ph='start '+stg;bad('step',e.stack)}await soak('Berbanya s'+stg,S);
 // the saved game must come back the same
 ph='save s'+stg;const a=JSON.stringify(pack());if(/null/.test(a))bad('null in save',(a.match(/.{40}null.{10}/)||[''])[0]);try{if(mode=='bag')closeBag();start(JSON.parse(a));step(.03);const b=JSON.parse(JSON.stringify(pack())),c=JSON.parse(a);for(const k in c)if(k!='time'&&k!='at'&&JSON.stringify(c[k])!=JSON.stringify(b[k]))bad('changed after load: '+k,JSON.stringify(c[k]).slice(0,110)+' => '+(JSON.stringify(b[k])||'').slice(0,110))}catch(e){bad('load',e.stack)}}
for(const w of []){ph='enter '+w.id;try{base();if(mode=='bag')closeBag();mode='play';swapWorld(w,{x:0,z:0});const n=w.npc||{x:0,z:0};placeAll(n.x-1.6,n.z+1,0);step(.03);await soak(w.id,S*.6)}catch(e){bad('enter',e.stack)}try{if(mode=='bag')closeBag();mode='play';if(cw)swapWorld(null,{x:CX,z:100});step(.03)}catch(e){bad('leave',e.stack)}await Z()}
{const g=new Set,t=new Set;const add=o=>o.traverse(m=>{if(m.geometry)g.add(m.geometry);for(const x of[].concat(m.material||[]))for(const k in x)if(x[k]&&x[k].isTexture)t.add(x[k])});add(sc);for(const w of WL)if(w.g)add(w.g);const m=ren.info.memory;let never=0;o.push(`in the world: ${g.size} shapes, ${t.size} pictures | on the card: ${m.geometries}, ${m.textures}`);const b=m.geometries;for(const x of g)x.dispose();o.push('left after freeing the world: '+m.geometries)}Math.random=old;console.error=ce;const L=Object.entries(E);return o.join('\n')+'\ndid '+Object.entries(did).map(e=>e.join(' ')).join(', ')+'\nPROBLEMS '+L.length+'\n'+L.map(([k,v])=>`* ${k} x${v.n} [${v.a}] ${v.x}`).join('\n')})()

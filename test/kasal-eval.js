(async()=>{// The Adarna story from the rescue to the two weddings, then free roaming. Uses the same prompts a player gets.
GAME.auto=false;const o=[],W=(n,f)=>{for(let i=0;i<n;i++){st.hp=st.mx;step(.033);if(f&&f())return true}},T=()=>{for(let k=0;k<8;k++){let n=0;while(mode=='talk'&&n++<80){talk.age=9;next()}W(30)}},S=x=>o.push(`${x}: stage ${st.stage}.${st.sub} mode ${mode} world ${cw?cw.id:'-'} quest ${(questNow()||[])[1]}`),go=(x,z)=>{placeAll(x,z,gabo.ry);W(4)},act=()=>{const n=near1();const l=n&&n[0];if(n)n[1]();T();return l};
try{start({stage:8,day:[0,1,2,3,4,5,6],fish:0,mx:300,time:9});st.lv=24;st.pow=23;st.mx=400;rp.joined=1;rp.done=MIS.slice(0,12).map(q=>q.id);rp.pot=9;rp.gold=9999;rp.top=24;st.bd.push('Dambuhalang Buwaya','Berberoka ng Lawa');staging();W(5);
go(HER.x-1,HER.z+1.4);o.push('hermit prompt '+act());S('rescue');
const king_=()=>{if(cw)swapWorld(null,{x:CX,z:100});showWorld(mkRoom('berbanya'));placeAll(-1.5,-39.2,PI);W(12);const p=near1();const l=p&&p[0];court();T();if(cw)showWorld(null),gabo.x=CX,gabo.z=100;W(10);return l};
o.push('king '+king_());S('bird told');if(st.stage==9){o.push('king '+king_());S('healed')}
const world=async(w,sx,sz)=>{go(sx,sz);let l=act();S('door '+l);if(!cw){l=act();S('door again '+l)}if(cw!==w){o.push('NOT ENTERED '+w.id);return}
 const a=w.npc;go(a.x-1.6,a.z+.6);o.push('ally '+act());for(const e of w.foes)if(!e.boss)while(e.hp>0)hurt(e,999,.3);W(50);T();S('foes gone');
 for(const k of w.keyL||[]){go(k.x,k.z+1.2);o.push('trial '+act())}
 let n=0;while(w.boss.hp>0&&n++<900){gabo.x=w.boss.x;gabo.z=w.boss.z+3;W(3);if(mode=='talk')T();if(!w.boss.inv)hurt(w.boss,Math.max(30,w.boss.mx/60),.1)}o.push('boss '+w.boss.name+' hp '+Math.max(0,Math.round(w.boss.hp)));W(60);T();W(60);T();S('after boss')};
await world(WL[0],SITE.balon.x-1.5,SITE.balon.z+1.8);
await world(WL[1],SITE.cristales.x-1.5,SITE.cristales.z-1.5);
if(cw){let k=0;gabo.x=cw.px(40);gabo.z=40;while(cw&&k++<400){const z=Math.min(57,gabo.z+4);yaw=Math.atan2((z>50?0:cw.px(z))-gabo.x,z-gabo.z);keys.w=1;W(3);if(mode=='talk')T();if(gabo.z>54){keys.w=0;const n=near1();if(n){n[1]();T()}}}keys.w=0}S('escape');
go(mar.x+1.4,mar.z-.6);o.push('maria '+act());S('maria');
{o.push('wedding '+king_());W(60);T()}S('wedding');{let q=0;while(wakas&&q++<2000)step(.033);o.push('film ran '+(q*.033).toFixed(0)+' s')}
if(mode=='end'){const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent);o.push('end buttons '+b.map(b=>b.textContent).join('|'));const c=b.find(b=>/Ituloy/.test(b.textContent));c&&c.click();W(10)}
S('after the end');mode='play';const x0=gabo.x,z0=gabo.z;placeAll(0,60,0);yaw=0;keys.w=1;W(60);keys.w=0;o.push('walks on '+hyp(gabo.x,gabo.z-60).toFixed(1)+' m, creatures '+foesB.filter(e=>e.hp>0).length);
go(SITE.puwang.x+3,SITE.puwang.z-5);const l=act();W(60);S('great gate '+l)}catch(e){o.push('ERR '+e.stack)}return o.join('\n')})()

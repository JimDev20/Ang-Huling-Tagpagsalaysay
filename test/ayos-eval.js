(()=>{const o=[];let er=0;const S=()=>{try{step(.05)}catch(e){er++;window.er=e.message}};
const night=n=>{for(let k=0;k<48&&!!isNight()!=n;k++){rp.clk=(rp.clk||0)+DAYL/24;S()}};
st.stage=9;night(true);arena=null;climb=null;
const S1=foes.find(e=>e.k=='sigbin'&&!e.elite),S2=GUARD[0].e;
const fight=(e,lv,wp,n)=>{arena=null;atk=null;rp.eq.sandata=wp;st.lv=lv;st.mx=st.hp=9999;e.hp=e.mx;e.s='idle';e.on=0;safe=0;gabo.x=gabo.ox=e.x+1.4;gabo.z=gabo.oz=e.z;let i=0,closed=0,low=9999;for(;i<n&&e.hp>0;i++){mode='play';low=Math.min(low,st.hp);st.hp=9999;if(hyp(gabo.x-e.x,gabo.z-e.z)>2){gabo.x=e.x+1.5;gabo.z=e.z}if(i%6==0)strike();S();if(arena)closed=1}o.push([e.name,'Lv',e.lvl,'gabo',lv,wp,e.hp<=0?'DEAD':'hp '+(e.hp|0)+'/'+e.mx,'in',(i*.033).toFixed(0)+'s','attacks back',low<9999,'closed',closed,'open after',!arena].join(' '))};
const wp=Object.keys(IT).find(k=>IT[k].s=='sandata'&&k!='kamay'&&IT[k].p);
S1.mx=Math.min(S1.mx,60);S2.mx=Math.min(S2.mx,60);S2.mx=20;fight(S2,3,'kamay',300);S2.mx=60;fight(S2,1,wp,300);for(const e of foes)if((e.elite||e.boss)&&e!=S1)e.hp=0;fight(S1,6,wp,300);fight(S1,3,wp,400);rp.eq.sandata='kamay';
o.push('errors '+er+' '+(window.er||''));return o.join(' || ')})()
//SHOT
(()=>{const tr=[...(Array.isArray(trees)?trees:Object.values(trees)).flat(2)].filter(q=>q&&q.f&&q.s)[0]||[...(Array.isArray(trees)?trees:Object.values(trees)).flat(2)].filter(q=>q&&q.x!=null&&q.s)[0];arena=null;for(const e of foes)e.on=0;gabo.x=tr.x+tr.s+.4;gabo.z=tr.z;st.hp=9999;for(let i=0;i<4;i++)step(.033);const a=$('pr').className+' ['+$('pr').innerText+'] '+$('pr').getAttribute('aria-label');climb={q:tr,h:1,a:0,auto:1};for(let i=0;i<140;i++){mode='play';st.hp=9999;step(.033)}return 'ground: '+a+' | top: '+(climb?climb.h.toFixed(1):'fell')+' '+$('pr').className+' ['+$('pr').innerText+']'})()

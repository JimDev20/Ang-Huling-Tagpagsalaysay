(()=>{const o=[];window.er='';const S=()=>{try{step(.033);return 0}catch(e){window.er=e.message+' '+(e.stack||'').split('\n')[1];return 1}};
const T=[...(Array.isArray(trees)?trees:Object.values(trees)).flat(2)].filter(q=>q&&q.x!=null&&q.s);
const go=(tag,night,lv)=>{for(let k=0;k<48&&!!isNight()!=night;k++){rp.clk=(rp.clk||0)+DAYL/24;S()}arena=null;climb=null;atk=null;st.lv=lv;st.mx=st.hp=300;
for(const e of foes.filter(e=>e.k=='sigbin').slice(0,3)){e.hp=e.mx;e.s='idle';safe=0;hurtT=0;gabo.x=gabo.ox=e.x+1.4;gabo.z=gabo.oz=e.z;st.hp=st.mx=300;let er=0;for(let i=0;i<120;i++)er+=S();const lost=300-st.hp;st.mx=st.hp=9999;let h=0;for(let i=0;i<200&&e.hp>0;i++){st.hp=9999;gabo.x=e.x+1.5;gabo.z=e.z;if(i%8==0)strike();er+=S()}
o.push([tag,'lv',lv,e.name,'Lv',e.lvl,'min',e.min,'visible',e.g.visible,'errors',er,'hurt Gabo',lost.toFixed(0),'hp',e.mx+'->'+(e.hp|0),'dist',hyp(e.x-gabo.x,e.z-gabo.z).toFixed(1)].join(' '));e.hp=e.mx}};
st.stage=4;go('DAY',false,5);go('NIGHT',true,5);go('NIGHT',true,12);
arena=null;const tr=T.sort((a,b)=>hyp(a.x-gabo.x,a.z-gabo.z)-hyp(b.x-gabo.x,b.z-gabo.z))[0];if(tr){atk=null;gabo.x=tr.x+1;gabo.z=tr.z;climb={q:tr,h:1,a:0,auto:0};let er=0;for(let i=0;i<20;i++){st.hp=9999;er+=S()}o.push('TREE errors '+er+' gap '+(climb?hyp(gabo.x-tr.x,gabo.z-tr.z).toFixed(2):'none')+' height '+(climb?climb.h.toFixed(1):'-')+' size '+tr.s);climb=null}
const k=tagE;tagE=undefined;go('OLD FILE MIX',true,12);tagE=k;return o.join(' || ')+' LAST ERR '+window.er})()

// ---- Settings: a tab of its own in the Bag, with one part each for sound, picture, controls, saves and the guide ----
const AYOS={v:100,m:0,t:100};try{Object.assign(AYOS,JSON.parse(localStorage.getItem('tagapagsalaysay-ayos')||'{}'))}catch(e){}
mute=!!AYOS.m;
function ayosSave(){try{localStorage.setItem('tagapagsalaysay-ayos',JSON.stringify(AYOS))}catch(e){}if(mg)mg.gain.value=mute?0:.5*AYOS.v/100;$('mu').textContent='Tunog: '+(mute?'sarado':'bukas')}
{const a0=audio;audio=function(){const had=ac;a0();if(ac&&!had)ayosSave()}}
let ayosT='tunog',gabN='';
ACT.snd=()=>{mute=!mute;AYOS.m=mute?1:0;audio();ayosSave();sfx.pick()};
ACT.vol=i=>{AYOS.v=cl(AYOS.v+ +i,10,100);if(mute){mute=false;AYOS.m=0}audio();ayosSave();sfx.ok()};
ACT.tin=i=>{AYOS.t=cl(AYOS.t+ +i,40,200);ayosSave()};
ACT.gfx=i=>setGFX(i);
ACT.ayos=i=>{ayosT=i;$('bagl').scrollTop=0};
ACT.gab=i=>{gabN=gabN==i?'':i};
const GABAY=[
 ['Paggalaw',touch=>touch?['Hilahin ang bilog sa kaliwa para tumakbo.','Hilahin ang kanang bahagi ng screen para tumingin sa paligid.','Pindutin ang talon. Kapag nakaharap sa pader o puno na naaakyat, aakyat si Gabo.']:['W A S D para tumakbo. Hilahin ang mouse para tumingin.','Space para tumalon. Sa pader o puno na naaakyat, aakyat si Gabo.']],
 ['Pakikipaglaban',()=>['Pindutin ang halimaw, kahit malayo, para makita ang pangalan at level nito.','Sa kanya na pupunta ang atake, pana at mga skill mo. Pindutin ulit para alisin.','Umiwas kapag may pulang bilog sa lupa.','Mas mahirap ang halimaw na mas mataas ang level kaysa sa iyo.']],
 ['Mga misyon',()=>['Ang kuwento ay nasa itaas ng screen. Sundan ang lugar na nakasulat doon.','Sa Quest Board sa plasa kinukuha ang ibang misyon. Tatlo lang ang puwedeng sabay.','Bumalik sa Quest Board para sa gantimpala.']],
 ['Teleport Stone',()=>['Lapitan ang batong nakatayo para mabuksan ito. Kusa itong nase-save.','Tumabi sa isang bukas na bato, pindutin ang Gamitin ang Teleport Stone, at piliin sa mapa ang pupuntahan.','May mga batong gising lang sa tamang oras. Laging gising ang nasa Bayan.']],
 ['Bag at gamit',()=>['Sa Gamit isinusuot ang damit at sandata.','Sa Gumawa ginagawa ang gamit mula sa mga nakuha sa halimaw.','Sa Skills ginagamit ang puntos sa bawat level.']],
 ['Kapag natalo',()=>['Babangon si Gabo. Level at EXP lang ang puwedeng mabawas.','Hindi nawawala ang mga gamit at ang kuwento.']],
 ['Pag-save',()=>['Kusang nagse-save ang laro habang naglalaro.','May tatlong magkahiwalay na laro. Nasa Settings, Laro.','Nasa phone na ito ang save. Mawawala ito kapag binura ang data ng browser o app.']]];
function ayosTab(){const B=(a,i,n,on)=>`<button class="a${on?' yon':''}" data-a="${a}" data-i="${i}"${on?' aria-pressed="true"':''}>${n}</button>`,R1=(t,s,b)=>`<div class="it"><div><b>${t}</b><small>${s}</small></div><div class="ybs">${b}</div></div>`;
 let h=`<div class="ynav">${[['tunog','Tunog'],['larawan','Graphics'],['kontrol','Kontrol'],['laro','Laro'],['gabay','Gabay']].map(([k,n])=>B('ayos',k,n,ayosT==k)).join('')}</div>`;
 if(ayosT=='tunog')h+=R1('Tunog',mute?'Sarado':'Bukas',B('snd','',mute?'Buksan':'Isara'))+R1('Lakas ng tunog',`<span class="ybar"><i style="width:${mute?0:AYOS.v}%"></i></span>${mute?0:AYOS.v}%`,B('vol',-10,'Hinaan')+B('vol',10,'Lakasan'));
 if(ayosT=='larawan')h+=[['auto','Awto','Kusang gumagaan kapag bumabagal ang phone.'],['gaan','Magaan','Para sa phone na mababa ang memory. Mas matipid sa baterya.'],['hd','Maganda (HD)','Para sa malakas na phone o computer.']].map(([k,n,s])=>R1(n,s,B('gfx',k,GFX==k?'Gamit na':'Piliin',GFX==k))).join('');
 if(ayosT=='kontrol')h+=R1('Bilis ng pagtingin',`<span class="ybar"><i style="width:${AYOS.t/2}%"></i></span>${AYOS.t}%`,B('tin',-20,'Bagalan')+B('tin',20,'Bilisan'));
 if(ayosT=='laro')h+=R1(`Laro ${SLOT+1}`,'May tatlong laro na puwedeng i-save.',B('slots','','Mga laro'));
 if(ayosT=='gabay')h+=GABAY.map(([n,f])=>`<div class="gab"><button class="a gb" data-a="gab" data-i="${n}" aria-expanded="${gabN==n}">${n}</button>${gabN==n?`<ul>${f(touch).map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>`).join('');
 return h}
{const d0=drawBag;drawBag=function(){d0();if(tab!='ayos')return;$('bagd').innerHTML='';show('bagd',false);$('bags').innerHTML='';$('bagl').innerHTML=ayosTab()}}
PIC.t_ayos=`<g fill="none" stroke="#c9d3d6" stroke-width="9">${[0,45,90,135].map(a=>`<path d="M32 7V57" transform="rotate(${a} 32 32)"/>`).join('')}</g><circle cx="32" cy="32" r="18" fill="#c9d3d6"/><circle cx="32" cy="32" r="8" fill="#123c40"/>`;
document.head.insertAdjacentHTML('beforeend',`<style>.ynav{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.ynav .a{flex:1 1 auto;min-height:44px}#bagp .a.yon{background:#fff6e3;color:#123c40;border-color:#fff6e3}.ybs{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.ybs .a{min-height:44px;min-width:78px}.ybar{display:inline-block;vertical-align:middle;width:110px;height:10px;border-radius:5px;background:#0d2c30;margin-right:8px;overflow:hidden}.ybar i{display:block;height:100%;background:#f2c43a}.gab{margin-bottom:6px}#bagp .gb{width:100%;min-height:46px;text-align:left;font-size:17px;padding:8px 14px}.gab ul{margin:4px 0 8px;padding:10px 14px 10px 30px;background:#fbf1dc;color:#2b2a26;border-radius:10px;font-size:17px;line-height:1.35}.gab li+li{margin-top:5px}</style>`);

// Picture bag: every item is a drawn tile with a small name, plus loot that creatures drop.
Object.assign(MAT,{pangil:'Pangil',pakpak:'Balahibo',kaliskis:'Kaliskis',balat:'Balat',buto:'Buto',hiyas:'Hiyas'});
const PRICE={pangil:4,pakpak:3,kaliskis:6,balat:3,buto:1,hiyas:35,banig:45,lubid:10,dahon:1,damo:1,mangga:3,santol:3,bayabas:3,kaimito:3,langka:5,itlog:4};

// ---- drawings, 64 by 64 ----
const I_=(d,f,s='#2b2a26',w=2.5)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`,ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,ci=(x,y,r,f,s='#2b2a26')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="2.5"/>`;
const leafI=(x,y,a,c='#5f9a3a')=>`<g transform="translate(${x} ${y}) rotate(${a})">${I_('M0 0C6-10 18-10 24 0 18 9 6 9 0 0Z',c)}${ln('M3 0H19','#2f5a24',1.8)}</g>`;
const bladeI=(c,h,w=9)=>ln('M14 52 22 44',h,8)+ln('M17 38 28 49','#c9a24a',5)+I_(`M22 42 ${46-w/2} 10 56 8 54 18 26 46Z`,c)+ln('M27 41 51 13','#ffffff90',2);
const fruit=(c,x='')=>leafI(33,15,-22)+ln('M32 18 34 10','#6b4a2c',4)+ci(31,38,20,c)+ln('M20 32C22 26 26 24 29 23','#ffffff90',3)+x;
const dressI=c=>I_('M20 10 8 20 14 32 20 28 18 56H46L44 28 50 32 56 20 44 10 38 14H26Z',c.shirt)+I_('M23 12 22 42H30L31 16ZM41 12 42 42H34L33 16Z',c.vest)+I_('M19 42H45V48H19Z',c.sash)+ln('M19 55H45',c.trim,3);
const PIC={
kamay:ci(32,34,16,'#a9714a')+ln('M22 28V22M29 25V18M36 25V18M43 28V22','#a9714a',8)+ln('M22 34H42','#6e452a',2),
tungkod:ln('M14 56 48 12','#6b4a2c',7)+ci(48,13,7,'#c8432c')+ln('M26 44 31 46M31 37 36 40','#c8432c',4),
bolo:ln('M12 54 22 43','#6b4a2c',8)+I_('M20 40 38 14C48 6 58 14 52 24L28 48Z','#c9d3d6')+ln('M28 40 46 18','#ffffff90',2),
sibat:ln('M10 56 42 20','#8a5f3b',5)+I_('M38 16 56 6 48 26 41 24Z','#c9d3d6')+ln('M36 22 43 29','#c8432c',4),
kampilan:bladeI('#c9d3d6','#5a3320'),kkristal:bladeI('#9fd8ff','#35549a'),
putong:I_('M8 38C12 18 52 18 56 38L54 46H10Z','#c8432c')+ln('M10 40H54','#f3c65a',4)+I_('M46 26 60 18 56 34Z','#c8432c'),
salakot:I_('M6 44 32 12 58 44C46 52 18 52 6 44Z','#d9b56a')+ln('M32 14 20 46M32 14 32 49M32 14 44 46M15 36H49','#8a6a34',2),
gsalakot:I_('M6 44 32 12 58 44C46 52 18 52 6 44Z','#f2c43a')+ln('M12 42C24 48 40 48 52 42','#c8432c',4)+ci(32,13,5,'#fff1b8'),
bulaklak:ln('M12 42C16 54 48 54 52 42','#5f9a3a',6)+[[12,38,'#e8604a'],[22,46,'#fff6e3'],[33,48,'#f2b83a'],[43,46,'#8a6ad0'],[52,38,'#e8604a']].map(([x,y,c])=>ci(x,y,7,c)+ci(x,y,2,'#f3c65a')).join(''),
ngipin:ln('M10 14C16 34 48 34 54 14','#6b4a2c',3)+I_('M24 28C28 26 36 26 40 28L32 56Z','#fff6e3'),
hilom:ln('M12 10C18 28 46 28 52 10','#6b4a2c',3)+I_('M32 24 48 36 42 54H22L16 36Z','#4cae7a')+ln('M32 32V48M24 40H40','#fff6e3',4),
hangin:ln('M12 10C18 26 46 26 52 10','#6b4a2c',3)+ci(32,40,17,'#6fc3d8')+ln('M22 36H38C44 36 42 29 37 31M22 44H42C48 44 46 52 40 49','#fff6e3',3),
balahibo:I_('M12 56C10 30 26 10 54 6 56 30 40 46 18 48Z','#f2b83a')+ln('M10 58 46 16','#c8432c',3)+ci(42,20,5,'#35a0a8'),
talaan:I_('M14 8H44L52 16V56H14Z','#fbf1dc')+ln('M22 22H42M22 30H44M22 38H40M22 46H34','#8a6a4a',3),
pot:I_('M26 8H38V22L50 42C54 52 46 58 32 58 18 58 10 52 14 42L26 22Z','#dff0f2')+I_('M18 38H46L49 45C51 52 44 55 32 55 20 55 13 52 15 45Z','#d8412f')+I_('M24 6H40V13H24Z','#8a5f3b'),
herb:leafI(32,40,-150,'#6fae4a')+leafI(32,40,-90,'#5f9a3a')+leafI(32,40,-30,'#6fae4a')+ln('M32 58V38','#2f5a24',4)+ln('M24 50H40','#c8432c',4),
mangga:leafI(34,14,-15)+I_('M34 14C52 14 58 34 46 48 34 60 12 54 12 38 12 26 22 14 34 14Z','#f2b52a')+ln('M20 34C22 26 27 22 32 21','#fff6e3b0',3),santol:fruit('#e0a040'),bayabas:fruit('#a8cf4a',I_('M27 56 31 51 35 56Z','#6b8a2a')),kaimito:fruit('#7a3a8a'),
langka:ln('M32 14V6','#6b4a2c',5)+I_('M32 12C50 12 54 30 50 44 46 58 18 58 14 44 10 30 14 12 32 12Z','#c8b03a')+[[24,24],[34,22],[43,27],[20,34],[30,33],[40,37],[24,44],[34,45],[43,46]].map(([x,y])=>ci(x,y,2,'#8a7a24')).join(''),
itlog:I_('M32 8C46 8 52 30 50 40 48 52 40 57 32 57 24 57 16 52 14 40 12 30 18 8 32 8Z','#fff1dc')+ln('M23 26C24 20 27 17 30 16','#fff',4),
dahon:leafI(12,46,-42,'#4f8f34')+leafI(26,54,-60,'#6fae4a'),damo:ln('M20 56C20 40 14 26 8 18M28 56C28 34 26 20 22 8M36 56C36 34 40 20 44 10M44 56C44 42 50 30 57 22','#8fb23a',5)+ln('M16 48H48','#c9a24a',5),
lubid:[30,23,16].map(r=>`<circle cx="32" cy="32" r="${r-4}" fill="none" stroke="${r%2?'#a8823f':'#d0aa62'}" stroke-width="7"/>`).join('')+ln('M52 44 60 56','#d0aa62',6),
banig:I_('M8 12H56V52H8Z','#e2c27a')+ln('M8 22H56M8 32H56M8 42H56M20 12V52M32 12V52M44 12V52','#c8432c',2.5),
pangil:I_('M18 10C34 6 48 14 48 26 48 42 40 52 26 58 32 44 30 32 18 28Z','#fff6e3'),pakpak:I_('M10 56C10 32 24 12 54 8 52 32 38 46 18 48Z','#5a4a58')+ln('M10 58 44 18','#fff6e3',3),kaliskis:[[22,22],[42,22],[32,36],[22,48],[42,48]].map(([x,y])=>I_(`M${x-11} ${y-9}H${x+11}C${x+11} ${y+6} ${x+4} ${y+10} ${x} ${y+12} ${x-4} ${y+10} ${x-11} ${y+6} ${x-11} ${y-9}Z`,'#6f8f4a')).join(''),
balat:I_('M14 10 24 14H40L50 10 54 22 48 32 54 50 42 54 32 48 22 54 10 50 16 32 10 22Z','#9a6a42')+ln('M24 24H40M24 34H40','#6b4526',3),buto:ln('M20 44 44 20','#2b2a26',13)+[[14,42],[22,50],[42,14],[50,22]].map(([x,y])=>ci(x,y,7,'#fff1dc')).join('')+ln('M20 44 44 20','#fff1dc',8),
hiyas:I_('M18 14H46L58 28 32 56 6 28Z','#48b8c8')+ln('M6 28H58M18 14 24 28 32 56 40 28 46 14','#e8fbff',2.5),
lakas:I_('M26 8H38V20L48 44C50 54 44 58 32 58 20 58 14 54 16 44L26 20Z','#f2a03a')+I_('M24 6H40V13H24Z','#8a5f3b')+I_('M35 26 24 43H32L29 54 41 37H33Z','#fff6e3'),
wala:ln('M20 20 44 44M44 20 20 44','#7fa8a6',5),x:ln('M18 18 46 46M46 18 18 46','#fff6e3',7),
t_gamit:I_('M12 24H52L56 56H8Z','#b5733c')+ln('M22 26V18C22 8 42 8 42 18V26','#fff6e3',5)+I_('M26 34H38V44H26Z','#f2c43a'),t_gawa:ln('M16 54 40 26','#b5733c',8)+I_('M28 14 42 8 58 24 50 36Z','#c9d3d6'),t_tindahan:ci(32,32,23,'#f2c43a')+ci(32,32,15,'#ffe08a')+ln('M32 24V40','#a8761a',5),
t_misyon:I_('M12 8H52V56H12Z','#fbf1dc')+ln('M32 18V36','#c8432c',7)+ci(32,46,3,'#c8432c','#c8432c'),t_kakayahan:I_('M32 6 40 24 59 26 45 39 49 58 32 48 15 58 19 39 5 26 24 24Z','#6f9af0'),t_kalaban:I_('M10 30C10 4 54 4 54 30 54 40 48 42 46 46V56H18V46C16 42 10 40 10 30Z','#fff1dc')+ci(23,30,6,'#2b2a26')+ci(41,30,6,'#2b2a26')+ln('M27 50V55M37 50V55','#2b2a26',3),t_libro:I_('M10 10H28C32 10 32 14 32 14 32 14 32 10 36 10H54V52H36C32 52 32 56 32 56 32 56 32 52 28 52H10Z','#a8322a')+ln('M32 14V54','#f2c43a',3)};
for(const k in IT)if(IT[k].s=='damit')PIC[k]=dressI(IT[k].c);PIC.walasuot=PIC.walaanting=PIC.wala;
const SHOT={},pic=(k,n=46)=>SHOT[k]?`<img class="ph" src="${SHOT[k]}" width="${n}" height="${n}" alt="">`:`<svg viewBox="0 0 64 64" width="${n}" height="${n}" aria-hidden="true">${PIC[k]||PIC.wala}</svg>`;

// ---- one list for every kind of item ----
const nameOf=k=>IT[k]?IT[k].n:k=='pot'?'Gamot':k=='herb'?'Halamang Gamot':nm(k),short={kuwadra:'Kuwadra',baro:'Baro',kanggan:'Kanggan',maharlika:'Maharlika',karabaw:'Baluti',kristal:'Kristal',putong:'Putong',bulaklak:'Bulaklak',gsalakot:'Ginto',tungkod:'Tungkod',talaan:'Pahina',kkristal:'Kristal',ngipin:'Ngipin',hilom:'Hilom',hangin:'Hangin',balahibo:'Adarna',herb:'Halaman'},tiny=k=>short[k]||nameOf(k);
const cnt=k=>k=='pot'?rp.pot:k=='herb'?rp.herb:has(k),NONE=['walasuot','kamay','walaanting'];
const tile=(k,o={})=>`<button class="ti${sel==k?' sel':''}${o.on?' on':''}${o.dim?' dim':''}" data-a="sel" data-i="${k}" aria-label="${nameOf(k)}">${pic(k)}${o.n?`<em>${o.n}</em>`:''}<span>${o.t||tiny(k)}</span></button>`;
let sel='';ACT.sel=k=>{sel=k};{const t0=ACT.tab;ACT.tab=i=>{sel='';t0(i)}}
ACT.drink=()=>{if(rp.pot>0&&st.hp<st.mx){rp.pot--;st.hp=Math.min(st.mx,st.hp+st.mx*.45);sfx.pick()}};ACT.sellm=k=>{if(shopOn&&has(k)&&PRICE[k]){const g=PRICE[k];put(k,-1);rp.gold+=g;sfx.pick()}};ACT.off=s=>{const k={ulo:'walasuot',sandata:'kamay',anting:'walaanting'}[s];if(k){rp.eq[s]=k;dress();sfx.pick()}};

// ---- making gear from loot ----
const KEYM=['pot','lubid','banig','salakot','lakas'];[['ngipin',{pangil:8,lubid:1}],['sibat',{buto:8,lubid:2,pangil:4}],['karabaw',{balat:14,buto:6,lubid:3}],['hangin',{pakpak:14,hiyas:1}],['gsalakot',{kaliskis:12,hiyas:2}],['kkristal',{hiyas:6,kaliskis:20,pangil:15}]].forEach(([k,c])=>{MAKE.push([IT[k].n,c,stat(IT[k]),()=>give(k)]);KEYM.push(k)});
{const m0=ACT.make;ACT.make=i=>{const k=KEYM[i];if(IT[k]&&rp.own.includes(k))return;m0(i)}}

// ---- the bag ----
const btn=(a,i,n,dis,c='')=>`<button class="a ${c}" data-a="${a}" data-i="${i}" ${dis?'disabled':''}>${n}</button>`;
function detail(){const k=sel;if(!k)return'<p>Pumili ng gamit.</p>';let s='',b='';const shop=tab=='tindahan';if(tab=='gawa'){const i=KEYM.indexOf(k),[,c,d]=MAKE[i],own=IT[k]&&rp.own.includes(k);s=d+`<span class="cost">${Object.keys(c).map(m=>`<span class="${has(m)<c[m]?'no':''}">${pic(m,26)} ${has(m)}/${c[m]} ${nm(m)}</span>`).join('')}</span>`;b=btn('make',i,own?'Mayroon na':'Gawin',own||Object.keys(c).some(m=>has(m)<c[m]))}
 else if(IT[k]){const o=IT[k],on=rp.eq[o.s]==k,own=rp.own.includes(k);s=stat(o,on?null:IT[rp.eq[o.s]]);if(shop)b=own?btn('sell',k,on?'Suot':'Ibenta '+Math.round(o.p*.4),on||!o.p||o.q):btn('buy',k,'Bilhin '+o.p,rp.gold<o.p);else b=(o.s=='damit'?btn('look',k,(rp.look||rp.eq.damit)==k?'Itsura ✓':'Itsura lang',0,'l'):'')+(on&&o.s!='damit'&&!NONE.includes(k)?btn('off',o.s,'Hubarin'):btn('eq',k,on?'Suot':'Isuot',on))}
 else if(k=='pot'){s='Ibinabalik ang halos kalahati ng buhay.';b=shop?btn('pot','','Bilhin 30',rp.gold<30):btn('drink','','Inumin',!rp.pot||st.hp>=st.mx)}else if(k=='herb'){s='Tatlong halaman para sa isang gamot.';b=btn('brew','','Pakuluan',rp.herb<3)}
 else{const f=FOOD[k];s=f?`+${f[1]} buhay at +15 asul na bar.`:({hiyas:'Bihirang bato. Para sa pinakamalakas na gamit.'})[k]||'Gamit sa paggawa.';b=(f&&!shop?btn('eat',k,'Kainin',!has(k)):'')+(shop?btn('sellm',k,'Ibenta '+PRICE[k],!has(k)):'')}
 return`<div class="big">${pic(k,58)}</div><div class="tx"><b>${tab=='gawa'&&k=='lakas'?'Pampalakas':nameOf(k)}</b><small>${s}</small></div><div class="bs">${b}</div>`}
$('bagp').insertAdjacentHTML('beforeend','<div id="bagd"></div>');
{const d0=drawBag;drawBag=function(){d0();const own=rp.own.filter(k=>!NONE.includes(k)),stuff=['pot','herb',...Object.keys(FOOD),...Object.keys(MAT)].filter(k=>cnt(k)>0),grid=a=>`<div class="gr">${a.join('')}</div>`;let h=null;
 $('bagn').querySelectorAll('button').forEach(b=>{const k=b.dataset.i;b.innerHTML=pic(k=='x'?'x':'t_'+k,30)+`<span>${b.textContent}</span>`});
 $('bags').innerHTML=[['t_tindahan',rp.gold,'Ginto'],['bolo',gs('atk'),'Atake'],['karabaw',gs('def'),'Depensa'],['t_kakayahan',gs('voz'),'Boses']].map(([i,v,n])=>`<span>${pic(i,22)} <b>${v}</b> ${n}</span>`).join('');
 if(tab=='gamit'){h='<h3>Suot ngayon</h3>'+grid(Object.keys(SL).map(s=>tile(rp.eq[s],{on:1,t:s=='anting'?'Anting':s=='ulo'?'Ulo':SL[s]})));h+=`<h3>Mga gamit</h3>`+grid([...own.filter(k=>rp.eq[IT[k].s]!=k).map(k=>tile(k)),...stuff.map(k=>tile(k,{n:cnt(k)}))]);if(!own.some(k=>rp.eq[IT[k].s]!=k)&&!stuff.length)h+='<p>Wala pang ibang gamit. Talunin ang mga kalaban para sa loot.</p>'}
 if(tab=='gawa'){h='<h3>Gumawa</h3>'+grid(MAKE.map((m,i)=>tile(KEYM[i],{t:KEYM[i]=='lakas'?'Lakas':0,dim:Object.keys(m[1]).some(k=>has(k)<m[1][k])})))+`<h3>Panahon: ${SEA[sea]}</h3><p>Hinog ngayon:</p>`+`<p class="cost">${TREE.filter(t=>t.f&&t.s.includes(sea)).map(t=>`<span>${pic(t.f,26)} ${t.n}</span>`).join('')}</p>`}
 if(tab=='tindahan'&&shopOn){h='<h3>Bilhin</h3>'+grid([tile('pot',{t:'30'}),...Object.keys(IT).filter(k=>IT[k].p&&!IT[k].q&&!rp.own.includes(k)).map(k=>tile(k,{t:IT[k].p,dim:rp.gold<IT[k].p}))])+'<p>Presyo sa ginto ang numero sa ilalim.</p><h3>Ibenta</h3>'+(grid([...own.filter(k=>IT[k].p&&rp.eq[IT[k].s]!=k).map(k=>tile(k,{t:'+'+Math.round(IT[k].p*.4)})),...stuff.filter(k=>PRICE[k]).map(k=>tile(k,{n:cnt(k),t:'+'+PRICE[k]}))]))}
 const g=h!=null;show('bagd',g);if(g){$('bagl').innerHTML=h;$('bagd').innerHTML=detail()}}}

// ---- loot on the ground ----
const DROP={aso:['pangil','buto'],sigbin:['pangil','balat'],wakwak:['pakpak'],aswang:['buto','pangil'],tiyanak:['buto'],angon:['balat','buto'],mampak:['pakpak'],berbe:['kaliskis'],buwaya:['kaliskis','pangil'],bayawak:['kaliskis','balat'],lawin:['pakpak'],toro:['balat','buto'],nono:['damo','buto'],laho:['hiyas','buto'],olimaw:['kaliskis','pakpak'],arima:['pangil','balat']};
into=sc;const BAGS=Array.from({length:10},()=>{const g=new THREE.Group();sc.add(g);add(g,ball(.2),K('wood','#b5733c'),0,.2,0,0,0,0,1,.9,1);add(g,ball(.1),K('P','#c8432c'),0,.4,0);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:T.glow,color:0xffe0a0,transparent:true,opacity:.6,depthWrite:false}));s.position.y=.35;s.scale.set(1.5,1.5,1);g.add(s);g.visible=false;return{g,t:0,x:0,z:0,it:null}});
const dropAt=(e,it)=>{const b=BAGS.reduce((a,b)=>b.t<a.t?b:a);const a=R()*6.28;Object.assign(b,{t:240,x:e.x+cos(a)*.7,z:e.z+sin(a)*.7,it,w:cw,lv:e.lvl||1,take:0});b.g.position.set(b.x,floor(b.x,b.z),b.z);lootLook(b)};
// what a creature leaves behind: often nothing, and cheap things from low levels
function rollLoot(e){const it={},L=DROP[e.k]||DROP.aso,big=e.boss?8:e.elite?5:1,lv=e.lvl||1,S=[...L].filter(k=>k!='hiyas').sort((a,b)=>PRICE[a]-PRICE[b]),pick=()=>S[R()<Math.min(.8,.08+lv*.05)?S.length-1:0];if(big>1||R()<.5)it[pick()]=big+(R()<.2?1:0);if(big>1&&R()<.5||R()<.12){const k=pick();it[k]=(it[k]||0)+1}if(e.boss||R()<(e.elite?.6:L.includes('hiyas')?.05:0))it.hiyas=(it.hiyas||0)+(e.boss?3:1);if(e.elite&&R()<.3){const c=Object.keys(IT).filter(k=>IT[k].p&&!IT[k].q&&IT[k].p<120+st.lv*35&&!mine(k));if(c.length)it['@']=c[R()*c.length|0]}return it}
{const l0=loot;loot=function(e){l0(e);const it=rollLoot(e);if(Object.keys(it).length)dropAt(e,it)}}
const LOG=document.createElement('div');LOG.id='lg';$('hud').append(LOG);const got=(k,n)=>{const d=document.createElement('div');d.innerHTML=pic(k,30)+`<span>+${n} ${tiny(k)}</span>`;LOG.append(d);setTimeout(()=>d.remove(),2600);while(LOG.children.length>4)LOG.firstChild.remove()};
{const w0=wildStep;wildStep=function(dt,t){w0(dt,t);for(const b of BAGS){if(b.t<=0){if(b.g.visible)b.g.visible=false;continue}if(mode=='play')b.t-=dt;b.g.visible=b.w===cw;b.g.rotation.y=t;b.g.children[2].material.opacity=.45+sin(t*4)*.15;if(b.take&&b.g.visible&&mode=='play'){b.take=0;let took=0;for(const k in b.it){if(k!='@'&&tooFull(k))continue;took=1;if(k=='@'){pattern(b.it[k]);got(b.it[k],1);msg(patText(b.it[k]),4)}else{lootVal(k,b.it[k],b.lv);put(k,b.it[k]);got(k,b.it[k])}delete b.it[k]}if(took)sfx.pick();if(!Object.keys(b.it).length)b.t=0}}}}
{const s0=start;start=function(s){for(const b of BAGS)b.t=0;return s0(s)}}
document.head.insertAdjacentHTML('beforeend',`<style>
#bagp #bagn{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}body:has(#bagp:not([hidden])) :is(#m,#lg,.n){visibility:hidden}#bagn button{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;padding:6px 1px!important;font-size:13px!important}
.gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px}.ti{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;height:82px;padding:4px 2px;background:#184a4f;border:2px solid #2f6b70;border-radius:10px;color:#fff6e3;font:700 13px/1 "Baloo 2",sans-serif;pointer-events:auto}.ti span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ti.on{border-color:#f3e7cd}.ti.sel{background:#2f7f86;border-color:#ffb48a}.ti.dim svg{opacity:.45}.ti em{position:absolute;right:4px;top:4px;font-style:normal;background:#fff6e3;color:#123c40;border-radius:6px;padding:2px 5px}
#bagd{display:flex;align-items:center;gap:12px;background:#fbf1dc;color:#2b2a26;border-radius:12px;padding:10px 12px;min-height:84px}#bagd p{margin:0}#bagd .big{flex:none;background:#184a4f;border-radius:10px;padding:4px;line-height:0}#bagd .tx{flex:1;min-width:0}#bagd b{display:block;font-size:18px;line-height:1.15}#bagd small{display:block;font-size:15px;line-height:1.25}#bagd i{font-style:normal;color:#2f7a34}#bagd u{text-decoration:none;color:#b23a22}#bagd .bs{display:flex;flex-direction:column;gap:6px}#bagd .a{min-height:44px;min-width:92px}
.cost{display:flex;flex-wrap:wrap;gap:4px 12px;margin:4px 0 0}.cost span{display:inline-flex;align-items:center;gap:4px}.cost .no{color:#b23a22}#bags span{display:inline-flex;align-items:center;gap:5px}
#lg{position:absolute;left:18px;bottom:210px;display:flex;flex-direction:column;gap:6px}#lg div{display:flex;align-items:center;gap:8px;background:#123c40d8;border-radius:10px;padding:4px 12px 4px 6px;font-weight:700}
@media(max-width:820px),(max-height:480px){#bagp #bagn{grid-template-columns:repeat(4,minmax(0,1fr))}#bagn button{padding:4px 1px!important}#lg{left:14px;bottom:150px;font-size:15px}.ti{height:74px}.gr{grid-template-columns:repeat(auto-fill,minmax(68px,1fr));gap:6px}#bagd{padding:8px;gap:8px}}
@media(max-height:480px){h1{font-size:40px!important;max-width:none!important}#help{display:none!important}#ti p{margin-bottom:10px!important}#bagp{padding:8px 10px!important;gap:6px!important}#bagp{width:min(560px,64vw)!important;top:0!important}#bagp #bagn{grid-template-columns:repeat(7,minmax(0,1fr)) 40px}#bagn button{min-height:44px;justify-content:center}#bagn button:not(:last-child) svg,#bagn button:last-child span{display:none}#bagd{min-height:60px}#bagd .big{display:none}}#m:empty{display:none}</style>`);

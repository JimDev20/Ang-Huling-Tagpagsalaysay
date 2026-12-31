// ---- phone: joystick under the thumb ----
document.head.insertAdjacentHTML('beforeend','<style>#j,#j i{pointer-events:none}#j{touch-action:none;transition:opacity .15s;opacity:.75}#j.on{opacity:1;border-color:#fff6e3}</style>');
{const J=$('j'),free=()=>{joy.id=null;joy.x=joy.y=0;J.style.left=J.style.top=J.style.bottom='';J.classList.remove('on');J.firstChild.style.transform=''};
 // the ring moves to where the thumb lands, so it works anywhere on the left side
 cv.addEventListener('pointerdown',e=>{if(e.pointerId!==joy.id)return;const r=J.offsetWidth/2||58;J.style.left=cl(e.clientX-r,4,innerWidth-2*r)+'px';J.style.top=cl(e.clientY-r,4,innerHeight-2*r-4)+'px';J.style.bottom='auto';J.classList.add('on')});
 for(const v of['pointerup','pointercancel'])cv.addEventListener(v,()=>{if(joy.id==null)free()});
 // a finger the browser lost track of must not leave Gabo running or the stick dead
 for(const v of['touchend','touchcancel'])addEventListener(v,e=>{if(!e.touches.length&&joy.id!=null)free()},{passive:true});
 addEventListener('blur',free);document.addEventListener('visibilitychange',()=>{if(document.hidden)free()})}

// ---- sound: phones keep it paused until a finger is lifted ----
{const wake=()=>{audio();if(ac&&ac.state!='running'&&ac.resume)ac.resume().catch(()=>{})};for(const v of['pointerup','touchend','click','keydown'])addEventListener(v,wake,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend().catch(()=>{});else ac.resume().catch(()=>{})})}

// ---- music for the opening scene ----
let introG=null;
function introNote(f,t,d,ty,v,at=.02,to){if(!ac||!introG)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(to)o.frequency.linearRampToValueAtTime(to,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+at);g.gain.setValueAtTime(v,n+Math.max(at,d*.45));g.gain.linearRampToValueAtTime(0,n+d);o.connect(g);g.connect(introG);o.start(n);o.stop(n+d+.05)}
const kul=(f,t,v=.16)=>{introNote(f,t,1.6,'sine',v,.008);introNote(f*2.76,t,.45,'sine',v*.3,.006)},pad3=(L,d,v=.06)=>{for(const f of L){introNote(f,0,d,'triangle',v,d*.3);introNote(f*1.004,0,d,'sine',v,d*.35)}},flute3=(f,t,d,v=.13)=>{introNote(f,t,d,'sine',v,.12);introNote(f*2,t,d,'sine',v*.18,.16)};
function windy(d,v){if(!ac||!introG)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(R()*2-1)*Math.sin(i/n*PI);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=520;f.Q.value=.7;g.gain.value=v;s.connect(f);f.connect(g);g.connect(introG);s.start()}
const SCORE=[
 d=>{pad3([196,293.7,392],d+.6);[392,440,523.3,587.3,784,659.3,587.3,523.3].forEach((f,i)=>kul(f,.3+i*.55));flute3(587.3,1.6,1.4);flute3(784,3,1.8)},
 d=>{pad3([220,329.6,440],d+.6);[440,523.3,659.3,784,880,784].forEach((f,i)=>kul(f,.2+i*.7,.14));flute3(880,.8,1.5);flute3(784,2.3,1);flute3(659.3,3.3,1.6)},
 d=>{pad3([146.8,220,233.1],d+.6,.08);windy(d,.5);introNote(98,.4,3.6,'sawtooth',.05,1.2,82);flute3(349.2,1,1.6,.1);flute3(293.7,2.7,2.2,.1);kul(293.7,.1,.2);kul(220,2.4,.2)},
 d=>{windy(d,.18);pad3([174.6,261.6],d+.6,.05);[523.3,659.3,587.3,523.3,440,523.3].forEach((f,i)=>kul(f,.4+i*.8,.12))},
 d=>{pad3([196,293.7,392,493.9],d+.8,.07);[392,493.9,587.3,784].forEach((f,i)=>kul(f,.2+i*.35,.15));flute3(784,1.7,1);flute3(987.8,2.5,2,.15);[196,392,587.3,784].forEach(f=>kul(f,2.45,.2))}];
{const p0=playIntro,s0=introShot,e0=endIntro;
 playIntro=function(){audio();if(ac){introG=ac.createGain();introG.gain.value=1.15;introG.connect(mg)}p0()};
 introShot=function(){const s=SHOTS[intro.i],c=sfx.cast;sfx.cast=()=>{};try{s0()}finally{sfx.cast=c}amb=s.d+1;if(introG&&SCORE[intro.i])SCORE[intro.i](s.d)};
 endIntro=function(){const g=introG;introG=null;if(g&&ac){g.gain.setValueAtTime(g.gain.value,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+1.4);setTimeout(()=>g.disconnect(),1700)}e0()}}

// the small map always sits below the mission box
{const f=()=>{const q=$('q'),m=$('mm');m.style.top='';if(!q.offsetHeight)return;const b=q.offsetTop+q.offsetHeight+8;if(m.offsetTop<b)m.style.top=b+'px'};new ResizeObserver(f).observe($('q'));addEventListener('resize',f)}

// ---- few words on screen: the mission folds into a star and a distance, notes are small and off the centre ----
document.head.insertAdjacentHTML('beforeend',`<style>#q{pointer-events:auto!important;cursor:pointer}#q3{display:none;align-items:center;gap:7px;font:700 17px "Baloo 2"}#q3 svg{width:22px;height:22px}#q.sm #q1,#q.sm #q2,#q.sm br{display:none!important}#q.sm #q3{display:flex}#q.sm{padding:5px 12px!important;border-radius:20px}
#m{left:14px!important;top:134px!important;transform:none!important;width:auto!important;max-width:min(250px,46vw)!important;font:600 15px/1.25 "Baloo 2",sans-serif!important;text-align:left!important;padding:5px 11px!important;border-radius:10px!important;background:#123c40b8!important}</style>`);
$('q').insertAdjacentHTML('beforeend','<span id="q3"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 4l8.600 18.400 20 2.600-14.700 13.900 3.700 20L32 49.200 14.400 58.900l3.700-20L3.400 25l20-2.600z" fill="#f2c43a" stroke="#123c40" stroke-width="3"/></svg><span></span></span>');
$('q').setAttribute('role','button');$('q').setAttribute('aria-label','Buksan ang misyon');
{const q=$('q'),t=q.querySelector('#q3 span');let base='',tm=0;const fold=()=>{clearTimeout(tm);tm=setTimeout(()=>mode=='play'?q.classList.add('sm'):fold(),5000)},open=()=>{q.classList.remove('sm');fold()};
 new MutationObserver(()=>{const s=$('q2').textContent,b=$('q1').textContent+s.replace(/\(?\d+ m\)?/,''),d=/\d+ m\b/.exec(s)||/\d+ \/ \d+/.exec(s);t.textContent=/^Kailangan/.test(s)?$('q1').textContent:s.replace(/\s*\(?\d+ m\)?\s*$/,'').split('. ')[0];if(b!=base){base=b;q.classList.add('sm','new');$('q4').textContent=''}}).observe($('q2'),{childList:true,characterData:true,subtree:true});
 q.classList.add('sm')}

// ---- no pop-up words: a small picture with a number; the full note waits behind the star ----
document.head.insertAdjacentHTML('beforeend',`<style>#m{display:flex;align-items:center;gap:7px;border-radius:22px!important;font-size:18px!important;padding:4px 12px 4px 6px!important}#m:empty{display:none}#m svg{width:32px;height:32px;filter:none}#m .no{position:relative;display:flex}#m .no::after{content:"";position:absolute;left:-1px;right:-1px;top:14px;height:4px;border-radius:2px;background:#e8412c;transform:rotate(-45deg);box-shadow:0 0 0 1.5px #fff6e3}
#q4{display:none;margin-top:5px;padding-top:5px;border-top:1px solid #fff6e355;font:600 14px/1.25 "Baloo 2"}#q:not(.sm) #q4:not(:empty){display:block}#q.new{animation:qn .5s 6 alternate}@keyframes qn{to{box-shadow:0 0 0 5px #f2c43a}}@media(prefers-reduced-motion:reduce){#q.new{animation:none;box-shadow:0 0 0 4px #f2c43a}}</style>`);
$('q').insertAdjacentHTML('beforeend','<span id="q4"></span>');
const NPIC={ginto:'<circle cx="32" cy="32" r="25" fill="#f2c43a" stroke="#8a6412" stroke-width="4"/><circle cx="32" cy="32" r="16" fill="none" stroke="#b8892a" stroke-width="4"/>',puso:'<path d="M32 57C12 42 5 32 5 21 5 5 25 3 32 17 39 3 59 5 59 21c0 11-7 21-27 36z" fill="#e8412c" stroke="#fff6e3" stroke-width="3"/>',bag:'<path d="M12 26h40l5 32H7z" fill="#b5763f" stroke="#fff6e3" stroke-width="3" stroke-linejoin="round"/><path d="M21 30V18a11 11 0 0 1 22 0v12" fill="none" stroke="#fff6e3" stroke-width="5"/>',level:'<path d="M32 4l24 24H43v12H21V28H8z" fill="#5fbf6a" stroke="#fff6e3" stroke-width="3" stroke-linejoin="round"/><path d="M21 47h22v11H21z" fill="#5fbf6a" stroke="#fff6e3" stroke-width="3"/>'};
// [pattern, picture, crossed out]
const NWORD=[[/Kulang ang ginto/,'ginto',1],[/Puno na ang Bag|^Hanggang/,'bag',1],[/asul na bar\.$/,'tubig',1,/Kulang/],[/sandata/,'martilyo',1,/Wala|Matalim/],[/2 prutas/,'kain',1],[/gamot/i,'gamot',1,/^Wala/],[/ang kalaban|bubukas sa|binabantayan|Magpa-Level/,'level',1],[/Level \d/,'level'],[/ang misyon/,'quest'],[/kumagat/,'isda'],[/Wala nang laman/,'baul',1],[/\d ginto/,'ginto'],[/isda/i,'isda',0,/Nakahuli|kumagat/],[/buhay|Nakapagpahinga|Nakatulog|basbas/,'puso'],[/^Busog pa|^Hindi pa pagod/,'puso'],[/asul na bar/,'tubig'],[/Kristal/,'apoy'],[/gong/i,'gong'],[/Gamot|Halamang|protektado/,'gamot'],[/^\+\d|Nakuha|piraso|pahina/i,'kamay'],[/^(Hindi|Wala|Kulang|Pagod|Ubos|Masyado|Nakawala|May trabaho|Lumabas muna|Mahina)/,'tigil'],[/\d+ \/ \d+/,'quest']];
function notePic(s){const q=$('q');q.querySelector('#q4').textContent=s;const h=NWORD.find(h=>h[0].test(s)&&(!h[3]||h[3].test(s)));if(!h){if(q.classList.contains('sm')){q.classList.remove('new');void q.offsetWidth;q.classList.add('new')}return''}
 const n=/\d+ \/ \d+/.exec(s)||(h[1]=='level'?/\d+/.exec(s):h[2]?null:/\+?\d+/.exec(s)),p=NPIC[h[1]]||AIC[h[1]];return`<span class="${h[2]?'no':''}">${p?`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`:HAND}</span>${n?`<b>${n[0]}</b>`:''}`}
$('q').addEventListener('click',()=>$('q').classList.remove('new'));

// ---- a creature's name: small, no box, right above its head ----
document.head.insertAdjacentHTML('beforeend',`<style>#hud #e,#e{left:0!important;top:0!important;width:auto!important;min-width:0;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;pointer-events:none;text-align:center;white-space:nowrap;font:700 13px/1.15 "Baloo 2",sans-serif}#e1{text-shadow:0 0 3px #000,0 1px 2px #000,0 0 6px #000}#e.hi #e1{color:#ff9a86}#e .bar{width:58px!important;height:4px!important;margin:2px auto 0!important;border:0!important;background:#0009}#e3{display:none!important}</style>`);
const tagV=new THREE.Vector3(),tagB=new THREE.Box3();
function tagE(e){const o=e.g;if(!o)return;if(e.hh==null){o.updateWorldMatrix(true,true);tagB.setFromObject(o);e.hh=cl(tagB.max.y-o.position.y,.6,e.boss?6:e.fy!=null?1.3:3.4)}
 tagV.set(e.x,o.position.y+e.hh+.22,e.z).project(cam);const d=$('e'),on=tagV.z<1&&Math.abs(tagV.x)<1.05&&tagV.y>-1;d.style.opacity=on?1:0;d.classList.toggle('hi',!!over(e));
 const w=d.offsetWidth/2,x=cl((tagV.x*.5+.5)*innerWidth,w+4,innerWidth-w-4),y=Math.max(34,(-tagV.y*.5+.5)*innerHeight);d.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`}

// choose how many to sell
document.head.insertAdjacentHTML('beforeend',`<style>#bagd:has(.qty){flex-wrap:wrap}#bagd:has(.qty) .tx{flex:1 1 55%}#bagd:has(.qty) .bs{flex:1 1 100%;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px;width:auto;max-width:none}.qty{display:flex;flex:none;align-items:center;gap:6px}.qty b{min-width:34px;text-align:center;font-size:20px}#bagd .qty button{flex:none;width:46px!important;min-width:0!important;height:44px;padding:0!important;font-size:21px!important}#bagd .qty button:last-child{width:58px!important;font-size:16px!important}#bagd .qty+button{flex:1 1 110px;min-width:0!important;height:44px}</style>`);

// the mission: a star and its name, nothing else
document.head.insertAdjacentHTML('beforeend',`<style>#hud #q,#hud #q.sm{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;padding:2px 4px!important;pointer-events:none;max-width:min(230px,48vw)}#q #q3{display:flex!important;font-size:15px;line-height:1.15;text-align:left;text-shadow:0 0 3px #000,0 1px 2px #000,0 0 6px #000}#q #q3 svg{flex:none}#q #q1,#q #q2,#q #q4,#q br{display:none!important}</style>`);

// ---- the Bag list: a golden bar on the left that a thumb can drag ----
document.head.insertAdjacentHTML('beforeend',`<style>#bagl,#bagl *{touch-action:pan-y!important}#bagl{scrollbar-width:none;padding-left:24px!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}#bagl::-webkit-scrollbar{display:none}#bagl.up{-webkit-mask-image:linear-gradient(#0000,#000 22px);mask-image:linear-gradient(#0000,#000 22px)}#bagl.dn{-webkit-mask-image:linear-gradient(#000 calc(100% - 22px),#0000);mask-image:linear-gradient(#000 calc(100% - 22px),#0000)}#bagl.up.dn{-webkit-mask-image:linear-gradient(#0000,#000 22px,#000 calc(100% - 22px),#0000);mask-image:linear-gradient(#0000,#000 22px,#000 calc(100% - 22px),#0000)}#bagsb{position:absolute;left:4px;width:30px;touch-action:none;cursor:pointer;z-index:2}#bagsb::before{content:"";position:absolute;left:10px;top:0;bottom:0;width:8px;border-radius:4px;background:#0a2528}#bagsb i{position:absolute;left:9px;width:10px;border-radius:5px;background:#f2c43a}</style>`);
{const L=$('bagl'),b=document.createElement('div'),i=document.createElement('i');b.id='bagsb';b.append(i);$('bagp').append(b);let on=null;
 const fit=()=>{const h=L.clientHeight,s=L.scrollHeight,m=s-h;b.hidden=m<4;L.classList.toggle('up',L.scrollTop>3);L.classList.toggle('dn',m-L.scrollTop>3);if(m<4)return;const p=$('bagp').getBoundingClientRect(),r=L.getBoundingClientRect(),t=Math.max(34,h*h/s);b.style.top=r.top-p.top-$('bagp').clientTop+'px';b.style.height=h+'px';i.style.height=t+'px';i.style.top=(h-t)*L.scrollTop/m+'px'};
 const to=e=>{const h=L.clientHeight,t=i.offsetHeight,y=e.clientY-b.getBoundingClientRect().top-t/2;L.scrollTop=(L.scrollHeight-h)*cl(y/Math.max(1,h-t),0,1)};
 b.addEventListener('pointerdown',e=>{on=e.pointerId;b.setPointerCapture(on);to(e);e.preventDefault()});b.addEventListener('pointermove',e=>{if(e.pointerId===on)to(e)});for(const k of['pointerup','pointercancel'])b.addEventListener(k,()=>on=null);
 L.addEventListener('scroll',fit);addEventListener('resize',fit);let last='';const d0=drawBag;drawBag=function(){const y=L.scrollTop,same=last==tab;d0();last=tab;L.scrollTop=same?y:0;const s=L.querySelector('.ti.sel');if(s&&same){const r=s.getBoundingClientRect(),q=L.getBoundingClientRect();if(r.bottom>q.bottom)L.scrollTop+=r.bottom-q.bottom+6;else if(r.top<q.top)L.scrollTop-=q.top-r.top+6}fit()}}

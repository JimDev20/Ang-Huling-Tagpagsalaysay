// ---- real recorded sounds (RPG Sound Pack, CC0); the data is in boses.js. If one is not ready, the old sound plays ----
const TT={};let ttGo=0;
function ttLoad(){if(ttGo||!ac)return;ttGo=1;for(const k in BOSES){const s=atob(BOSES[k]),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);ac.decodeAudioData(a.buffer,b=>TT[k]=b,()=>{})}}
// play one of the names: loudness, speed (lower is bigger and deeper), echo
function tt(ks,v=.5,r=1,wet=0,at=0){if(!ac||!sndKit())return false;ttLoad();ks=ks.split(' ');const b=TT[ks[Math.random()*ks.length|0]];if(!b)return false;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r*(.94+Math.random()*.12);g.gain.value=v;s.connect(g);outOf(g,wet);s.start(ac.currentTime+at);return true}
const TINIG=[[/Kawal|Konde|Haring S(?!igbin)|Adolfo|Osmalik|Miramolin|Kampon|Tulisan|Sumarang|Burican|Guro|Salamangk/,'armor-light chainmail1 chainmail2',.4,1],[/Higante|Kapre|Rabot|Bungisngis|Bato|Tikbalang|Puno|Buwaya|Berkakan|Minokawa|Ahas|Laho|Olimaw|Toro|Berberoka/,'giant1 giant2 giant3 giant4 giant5',.6,.85],[/Sigbin|Aso|Lobo|Leon|Tigre|Arimaonga/,'wolfman mnstr1 mnstr2',.55,1],[/Multo|Anino|Engkant|Aswang|Mananang|Santelmo|Kaluluwa|Diwata|Amalanhig|Tahimik/,'shade1 shade2 shade4',.5,1],[/Buwitre|Uwak|Paniki|Ibon|Tiktik|Wakwak|Lawin/,'bite-small bite-small2 mnstr3',.45,1.45],[/Putik|Lason|Palaka|Isda|Syokoy|Igat|Bayawak/,'slime1 slime6 slime8',.5,.85],[/N[ou]no|Duwende|Tiyanak/,'ogre1 ogre5',.5,1.35],[/./,'mnstr4 mnstr5 mnstr6 mnstr7 mnstr8 mnstr9 mnstr10 mnstr13 ogre2 ogre3 ogre4',.5,1]];
function tinig(e,x=1,r=1){const n=e.name||e.n||'',t=TINIG.find(t=>t[0].test(n))||TINIG[TINIG.length-1],d=hyp(e.x-gabo.x,e.z-gabo.z),v=t[2]*x*cl(1.15-d/34,0,1);return v>.02&&tt(t[1],v,t[3]*r*(e.boss?.78:1),e.boss?.35:.1)}
{const o={...sfx};Object.assign(sfx,{
 sw(){const w=kindArm();if(!tt(w=='blade'?'swing swing2 swing3':'swing swing2',w=='fist'?.22:.5,w=='blade'?1:w=='stick'?.72:.85))o.sw()},
 hit(){const w=kindArm(),k=vary(.12);if(w=='blade'?tt('metal-small1 metal-small2 metal-small3',.4,1.1,.12):w=='stick'?tt('wood-small',.7,.9,.08):tt('cloth-heavy',.6,.9)){thud(0,150*k,.17,.5);air(0,.035,3000*k,1400,.8,.35,{at:.05})}else o.hit()},
 hurt(){if(tt(rp.eq&&rp.eq.damit&&!/^(baro|wala)/.test(rp.eq.damit)?'armor-light chainmail1':'cloth-heavy',.5)){thud(0,120*vary(.08),.2,.55)}else o.hurt()},
 pick(){if(!tt('cloth beads',.45,1.05))o.pick()},
 cast(){if(!tt('magic1',.5,1,.4))o.cast();else tt('spell',.22,1.1,.3)},
 roar(){if(tt('giant2 giant5 ogre3',.8,.68,.5)){tt('shade6 shade10',.3,.7,.4,.1);thud(0,52,.9,.4)}else o.roar()},
 splash(){tt('bubble bubble2 bubble3',.35,.9);o.splash()},
 door(){if(!tt('door',.6))o.door()}})}
// creatures cry when struck, when they fall, and now and then while they chase
{const h0=hurt,k0=onKill,s0=step;let last=0,cry=2;
 hurt=function(e,d,stun){const hp=e.hp;const r=h0(e,d,stun);if(e.hp<hp&&e.hp>0&&T0-last>.45){last=T0;tinig(e,.8,1.1)}return r};
 onKill=function(e){tinig(e,1.1,.8);return k0(e)};
 step=function(dt){s0(dt);if(mode=='play'&&(cry-=dt)<0){cry=2.5+Math.random()*3;const n=(cw?cw.foes:foes)||[],q=n.filter(e=>e.on&&e.hp>0&&hyp(e.x-gabo.x,e.z-gabo.z)<18);if(q.length)tinig(q[Math.random()*q.length|0],.7)}}}
// gear, coins and the Bag
{const d0=dress;let was='';dress=function(){const r=d0(),e=rp.eq,k=[e.sandata,e.damit,e.kalasag].join();if(mode=='bag'&&was&&k!=was){const w=was.split(',');if(w[0]!=e.sandata)tt(kindArm()=='blade'?'sword-unsheathe sword-unsheathe2 sword-unsheathe4':'wood-small',.5);else if(w[2]!=e.kalasag)tt('metal-ringing',.4,.8);else tt('cloth-heavy armor-light',.5)}was=k;return r};
 const b0=openBag;openBag=function(...a){const m=mode,r=b0(...a);if(mode!=m)tt('cloth',.35);return r};
 let g=null,md='';setInterval(()=>{const n=rp.gold;if(g!=null&&n!=g&&/play|bag/.test(mode)&&md==mode)tt(n>g?'coin coin3':'coin2',.4);g=n;md=mode},120)}

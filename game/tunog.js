// ---- natural sound effects: each one is a sharp start, a body and a tail, and no two are quite the same ----
let nzB=null,revN=null;
function sndKit(){if(!ac)return false;if(nzB)return true;const L=ac.sampleRate*2;nzB=ac.createBuffer(1,L,ac.sampleRate);const a=nzB.getChannelData(0);for(let i=0;i<L;i++)a[i]=R()*2-1;
 // a small open-air echo shared by everything
 const n=ac.sampleRate*.9|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=0;i<n;i++){y+=((R()*2-1)-y)*.35;d[i]=y*Math.pow(1-i/n,3.2)}}
 revN=ac.createConvolver();revN.buffer=b;const g=ac.createGain();g.gain.value=.5;revN.connect(g);g.connect(mg);const c=ac.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;mg.disconnect();mg.connect(c);c.connect(ac.destination);return true}
const vary=(p=.08)=>1+(R()*2-1)*p;
function outOf(g,wet){g.connect(mg);if(wet){const w=ac.createGain();w.gain.value=wet;g.connect(w);w.connect(revN)}}
// moving air, cloth, grass, dust: noise shaped by a sliding filter
function air(t,d,f0,f1,q,v,{ty='bandpass',at=.3,wet=0}={}){if(!sndKit())return;v*=2.8;const n=ac.currentTime+t,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nzB;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(f0,n);f.frequency.exponentialRampToValueAtTime(f1,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+Math.max(.002,d*at));g.gain.exponentialRampToValueAtTime(.0006,n+d);s.connect(f);f.connect(g);outOf(g,wet);s.start(n,R()*1.5);s.stop(n+d+.03)}
// a struck body: wood, bone, metal or skin, from a few uneven partials
function struck(t,f,parts,d,v,{wet=0,drop=1}={}){if(!sndKit())return;v*=1.5;const n=ac.currentTime+t;parts.forEach(([m,a,k])=>{const o=ac.createOscillator(),g=ac.createGain(),e=d*k;o.frequency.setValueAtTime(f*m,n);if(drop!=1)o.frequency.exponentialRampToValueAtTime(f*m*drop,n+e);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v*a,n+.002);g.gain.exponentialRampToValueAtTime(.0005,n+e);o.connect(g);outOf(g,wet);o.start(n);o.stop(n+e+.03)})}
const thud=(t,f,d,v)=>struck(t,f,[[1,1,1],[1.6,.35,.5]],d,v*.62,{drop:.45});
const WOODP=[[1,1,1],[2.57,.5,.55],[4.95,.25,.3]],METALP=[[1,1,1],[1.51,.7,.85],[2.32,.6,.7],[3.41,.4,.5],[4.8,.3,.35]],CHIME=[[1,1,1],[2.76,.3,.45],[5.4,.12,.2]];
// a creature's voice: a rough throat through two mouth shapes
function growl(t,f,d,v,a=500,b=1100){if(!sndKit())return;const n=ac.currentTime+t,o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*.8,n);o.frequency.linearRampToValueAtTime(f*1.15,n+d*.25);o.frequency.exponentialRampToValueAtTime(f*.55,n+d);l.frequency.value=23+R()*9;lg.gain.value=f*.28;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+d*.18);g.gain.exponentialRampToValueAtTime(.0006,n+d);for(const[c,q]of[[a,5],[b,7]]){const k=ac.createBiquadFilter();k.type='bandpass';k.Q.value=q;k.frequency.setValueAtTime(c*.8,n);k.frequency.linearRampToValueAtTime(c*1.2,n+d*.3);k.frequency.linearRampToValueAtTime(c*.6,n+d);o.connect(k);k.connect(g)}outOf(g,.35);o.start(n);l.start(n);o.stop(n+d+.03);l.stop(n+d+.03);air(t,d*.9,a*1.6,a*.7,1.2,v*.35,{at:.25,wet:.2})}
const kindArm=()=>{const s=rp.eq&&rp.eq.sandata;return!armed()?'fist':/tungkod|sibat/.test(s)?'stick':'blade'};
Object.assign(sfx,{
 // swing: a stick is a low whoosh, a blade a higher one with a faint ring, a fist only cloth
 sw(){const k=vary(.14),w=kindArm();if(w=='blade'){air(0,.2,900*k,3200*k,1.6,.3,{at:.45,wet:.1});struck(.05,2100*k,METALP,.22,.012)}else if(w=='stick'){air(0,.24,380*k,1250*k,1.8,.42,{at:.5});air(.02,.18,1100*k,2200*k,1,.1,{at:.5})}else air(0,.15,500*k,1100*k,1,.24,{at:.5})},
 // a landed blow: crack, then weight, then the scrape after it
 hit(){const k=vary(.12),w=kindArm();air(0,.035,3400*k,1500,.8,.5,{at:.05});thud(0,150*k,.17,.5);if(w=='stick')struck(0,420*k,WOODP,.13,.22,{wet:.12});else if(w=='blade'){struck(0,1250*k,METALP,.3,.055,{wet:.2});air(.01,.14,2600*k,700,1,.2,{at:.1})}else thud(0,95*k,.13,.35);air(.03,.16,700*k,260,.8,.16,{at:.1})},
 // Gabo is struck: a dull blow and a short breath
 hurt(){const k=vary(.08);thud(0,120*k,.2,.55);air(0,.06,1500,600,.8,.32,{at:.05});growl(.04,205*k,.2,.1,680,1250)},
 // picking up: a rustle of grass and cloth, a soft pat, one quiet bright note
 pick(){const k=vary(.06);air(0,.1,2600*k,4200*k,1.1,.16,{at:.4});air(.09,.09,900*k,500,1,.2,{at:.15});thud(.1,240*k,.07,.16);struck(.13,1046*k,CHIME,.5,.055,{wet:.4})},
 // a spell: breath rising into scattered chimes
 cast(){const k=vary(.04);air(0,.75,300*k,2600*k,1.4,.24,{at:.6,wet:.5});struck(0,196*k,[[1,1,1],[1.5,.6,1]],.9,.09,{wet:.4});for(let i=0;i<6;i++)struck(.12+i*.07+R()*.03,PT[4+(R()*6|0)]*2,CHIME,.7,.035,{wet:.7})},
 // done well: three warm wooden bars and a gong under them
 ok(){[4,6,8].forEach((i,n)=>{struck(n*.1,PT[i],[[1,1,1],[3.9,.22,.25]],.7,.15,{wet:.35})});struck(.2,PT[4]/2,CHIME,1.3,.08,{wet:.5})},
 // something failed: two low drum strokes going down
 bad(){thud(0,165,.3,.36);thud(.2,118,.45,.4);air(0,.3,420,160,.8,.1,{at:.1})},
 roar(){const k=vary(.1);growl(0,72*k,1.25,.75,420,900);growl(.05,104*k,1,.4,620,1500);thud(0,52,.9,.4)},
 splash(){const k=vary(.1);air(0,.12,2200*k,900,.7,.34,{at:.1});air(.05,.5,1300*k,380,.8,.24,{at:.12,wet:.2});for(let i=0;i<4;i++)struck(.12+i*.07+R()*.04,(520+R()*500)*k,[[1,1,1]],.09,.05,{drop:1.7})},
 door(){const k=vary(.06);struck(0,310*k,WOODP,.07,.2);air(.02,.42,520*k,880*k,9,.3,{at:.4});air(.06,.36,760*k,610*k,12,.16,{at:.5});thud(.4,130*k,.16,.24)},
 step(o){const k=vary(.18);if(o=='bato'){air(0,.05,1900*k,900,1,.075,{at:.08});thud(0,190*k,.05,.07)}else if(o=='kahoy'){struck(0,185*k,WOODP,.09,.085);air(0,.04,900*k,500,1,.04,{at:.1})}else if(o=='tubig')air(0,.16,900*k,1700*k,1.1,.09,{at:.3});else{air(0,.085,1500*k,650,.7,.085,{at:.3});thud(0,95*k,.06,.05)}}});
// feet: a sound each time a foot lands, by what is underfoot
{const s0=step;let far=0,air0=0,cr=2;step=function(dt){const x=gabo.x,z=gabo.z;s0(dt);if(!ac||ac.state!='running'||mode!='play')return;const m=hyp(gabo.x-x,gabo.z-z);if(jy>.15)air0=1;else if(air0){air0=0;sfx.step(cw&&cw.room?'kahoy':'');thud(0,85,.1,.16)}
 if(m<1.5&&jy<=.05&&!climb&&!wallC){far+=m;const g=mounted?1.9:strideL(gabo.v)/2;if(far>g){far=0;const rd=cw?.0:roadB(gabo.x,gabo.z);if(!swim)sfx.step(cw&&cw.room?(cw.cave?'bato':'kahoy'):upR?'kahoy':rd>.5?'bato':'');else sfx.step('tubig')}}
 // birds by day and crickets by night, far away
 if(!cw&&(cr-=dt)<0){const n=isNight();cr=n?1.1+R()*2.2:2.5+R()*5;if(n){const f=4100*vary(.06);for(let i=0;i<4;i++)struck(i*.055,f,[[1,1,1]],.035,.012,{wet:.3})}else{const f=2300+R()*1500;for(let i=0;i<2+R()*3;i++)struck(i*.13,f*vary(.12),[[1,1,1]],.1,.016,{drop:R()<.5?1.35:.75,wet:.6})}}}}

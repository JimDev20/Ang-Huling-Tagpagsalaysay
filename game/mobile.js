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

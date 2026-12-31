(async()=>{GAME.auto=false;const Z=ms=>new Promise(r=>setTimeout(r,ms));window.WF=async(n,t)=>{while(wakas&&(wakas.i<n||wakas.i==n&&wakas.t<t)){step(.033);if(!(WF.n=(WF.n||0)+1&15))ren.render(sc,cam)}if(wakas)for(const k of['p','.dk'])0;ren.render(sc,cam);await Z(200);return wakas?'scene '+wakas.i+' '+wakas.t.toFixed(1)+' '+wakas.o.querySelector('p').textContent+' light '+hourOf().toFixed(1)+' mode '+mode:'over mode '+mode};
if(mode=='bag')closeBag();mode='play';start({stage:13,day:[0,1,2,3,4,5,6],fish:0,mx:300,time:900});st.sub=1;st.lv=16;step(.03);window.oras0=hourOf();end();return await WF(0,4.5)})()
//SHOT
WF(1,4)
//SHOT
WF(2,4)
//SHOT
WF(3,4)
//SHOT
WF(4,4.5)
//SHOT
(async()=>{const r=await WF(9,0);const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent);const o=[r,'clock '+oras0.toFixed(2)+' -> '+hourOf().toFixed(2),'buttons '+b.map(b=>b.textContent.trim()).filter(Boolean).slice(0,6).join('|'),'stage '+st.stage];const c=b.find(b=>/Ituloy/.test(b.textContent));if(c)c.click();for(let i=0;i<30;i++)step(.033);const x=gabo.x,z=gabo.z;keys.w=1;for(let i=0;i<60;i++)step(.033);keys.w=0;o.push('mode '+mode+' walked '+hyp(gabo.x-x,gabo.z-z).toFixed(1)+' juan '+juan.q.g.visible+' foes '+foesB.filter(e=>e.hp>0).length);
end();step(.03);document.querySelector('#intro button').click();o.push('skip -> '+mode+' film gone '+!document.querySelector('#intro')+' results '+!$('en').hidden);return o.join(' | ')})()

(()=>{const o=[];GAME.auto=false;st.stage=11;st.lv=20;rp.joined=1;rp.learn=['ugat','buhawi','kidlat','alaala'];rp.own.push('bolo','sibat','kkristal');rp.eq.sandata='bolo';rp.foeBook=1;rp.mis={};rp.done=[];rp.gold=500;dress();staging();const s=n=>{for(let i=0;i<n;i++){if(mode=='talk')next();mode=mode=='talk'?mode:'play';st.hp=st.mx=9999;step(.033)}};s(5);
// board: offers many, takes three only
openBag('misyon',1);const off=document.querySelectorAll('#bagl [data-a=take]').length;for(let i=0;i<5;i++){const b=document.querySelector('#bagl [data-a=take]:not([disabled])');if(b)b.click()}o.push('board offers '+off+' taken '+misOn()+' disabled '+document.querySelectorAll('#bagl [data-a=take][disabled]').length+' drop '+document.querySelectorAll('#bagl [data-a=drop]').length);closeBag();
mode='play';openBag('misyon');o.push('bag tabs '+[...document.querySelectorAll('#bagn button')].map(b=>b.textContent).join('/')+' | rows '+document.querySelectorAll('#bagl [data-a=take]').length+' offers | '+$('bagl').innerText.replace(/\n+/g,' / ').slice(0,420));closeBag();
// guard
mode='play';const G=KAWAL[1];const talk=()=>{const L=[];mode='play';G.act.fn();for(let i=0;i<9&&mode=='talk';i++){L.push($('d').innerText.replace(/\n/g,' '));next()}return L.join(' > ')};o.push('guard full: '+talk());rp.mis={};o.push('guard offer: '+talk()+' => '+rp.mis.k1);rp.mis.k1=8;const g0=rp.gold;o.push('guard pays: '+talk()+' +'+(rp.gold-g0)+' done '+rp.done.includes('k1'));
// hint
mode='play';readHint();o.push('hint: '+mode+' '+$('d').innerText.replace(/\n/g,' '));while(mode=='talk')next();mode='play';openBag('lihim');o.push('lihim: '+$('bagl').innerText.replace(/\n+/g,' / ').slice(0,260));return o.join('\n')})()
//SHOT
(async()=>{closeBag();mode='play';openBag('gamit');const b=document.querySelector('#bagl [data-i=halimaw]');const has=!!b;b&&b.click();for(let i=0;i<120&&picT;i++)await new Promise(r=>setTimeout(r,40));const e=[...document.querySelectorAll('[data-fp]')];return 'item '+has+' tiles '+e.length+' without picture: '+e.filter(x=>!x.querySelector('img')).map(x=>x.dataset.fp).join(',')+' | '+$('bagl').innerText.replace(/\n+/g,' / ').slice(0,330)})()
//SHOT
(()=>{document.querySelectorAll('#bagl .gr')[0].scrollIntoView();return 'grid'})()
//SHOT
(()=>{closeBag();document.querySelector('#bagp').classList;mode='play';ACT.foe('Ang Tahimik');openBag('gamit');document.querySelector('#bagl [data-i=halimaw]').click();return $('bagl').innerText.slice(0,200).replace(/\n+/g,' / ')})()

//SHOT
(()=>{closeBag();mode='play';return 'CLOSE_ '+mode})()

(()=>{GAME.auto=false;st.stage=99;mode="play";for(const f of foesB)f.on=0;return 0})()
//SHOT
(()=>{mode='play';openBag('ayos');return 'settings '+$('bagl').textContent.slice(0,90)})()
//SHOT
(()=>{const o=[];ACT.vol(-10);ACT.vol(-10);o.push('vol '+AYOS.v+' gain '+(mg?mg.gain.value:'-'));ACT.snd();o.push('mute '+mute+' gain '+(mg?mg.gain.value:'-'));ACT.snd();ACT.tin(20);o.push('look '+AYOS.t);for(const k of['larawan','kontrol','laro']){ACT.ayos(k);drawBag();o.push(k+': '+$('bagl').querySelectorAll('.it').length)}ACT.ayos('gabay');ACT.gab('Teleport Stone');drawBag();o.push('gabay '+$('bagl').querySelectorAll('.gab').length+' wide '+($('bagl').scrollWidth-$('bagl').clientWidth));tab='libro';drawBag();o.push('libro has settings '+/Graphics|Tunog/.test($('bagl').textContent));tab='ayos';drawBag();return o.join(' | ')})()
//SHOT

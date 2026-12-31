(()=>{GAME.auto=false;const o=[],R=()=>{mode='bag';tab='libro';drawBag();const t=$('bagl').textContent,i=t.indexOf('Graphics');return i<0?'NO ROW':t.slice(i,i+120)},S=()=>`${GFX} lite ${lite} scale ${scale} shadow ${sun.castShadow} saved ${localStorage.getItem('tagapagsalaysay-gfx')}`;const g0=GFX;
o.push(S()+' | '+R());for(let i=0;i<3;i++){ACT.hd();step(.033);ren.render(sc,cam);o.push(S()+' | '+R())}closeBag();
// slow phone: the light look comes by itself and is remembered
setGFX('auto');lite=false;tooSlow();step(.033);o.push('slow -> '+S()+' remembered '+localStorage.getItem('tagapagsalaysay-bagal'));
let hid=0;setLite(true);for(let i=0;i<60;i++)step(.033);root.traverse(m=>{if(m.isMesh&&!m.layers.test(cam.layers))hid++});let hid2=0;setLite(false);root.traverse(m=>{if(m.isMesh&&!m.layers.test(cam.layers))hid2++});o.push('hidden in mist '+hid+', after HD '+hid2);localStorage.removeItem('tagapagsalaysay-bagal');setLite(LITE);return o.join('\n')})()

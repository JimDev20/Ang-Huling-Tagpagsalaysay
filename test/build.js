// packs every game file into game/laro.js, so a phone can never mix old and new files.
// each part still runs as its own script, in order, exactly as separate files would.
const fs=require('fs'),p=require('path'),g=p.join(__dirname,'..','game');
const L=fs.readFileSync(p.join(g,'files.txt'),'utf8').trim().split(/\s+/);
// stop here if any part has a mistake, or if two parts use the same name
const src=f=>fs.readFileSync(p.join(g,f),'utf8'),vm=require('vm');for(const f of L)new vm.Script(src(f),{filename:f});new vm.Script(L.map(src).join('\n'),{filename:'all parts together'});
fs.writeFileSync(p.join(g,'laro.js'),'['+L.map(f=>JSON.stringify(fs.readFileSync(p.join(g,f),'utf8')+'\n//# sourceURL='+f)).join(',\n')+'].forEach(s=>{const e=document.createElement("script");e.textContent=s;document.head.appendChild(e)});\n');console.log('packed',L.length);

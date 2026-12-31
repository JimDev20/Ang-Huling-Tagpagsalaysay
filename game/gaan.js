// ---- "Magaan": lighter graphics for phones with little memory or a weak graphics chip ----
// GFX is what the player chose: 'auto', 'gaan' or 'hd'. LITE is fixed when the game opens (textures, materials).
// lite can change while playing (shadows, view distance, grass, trees).
let GFX='auto';try{GFX=localStorage.getItem('tagapagsalaysay-gfx')||(localStorage.getItem('tagapagsalaysay-hd')=='1'?'hd':'auto')}catch(e){}
let wasSlow=false;try{wasSlow=localStorage.getItem('tagapagsalaysay-bagal')=='1'}catch(e){}
const weakPhone=()=>matchMedia('(pointer:coarse)').matches&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4);
const LITE=GFX=='gaan'||GFX=='auto'&&(wasSlow||weakPhone());let lite=LITE;
const LITEDROP=['roughness','metalness','roughnessMap','metalnessMap','normalMap','normalScale','bumpMap','bumpScale','envMapIntensity','flatShading','clearcoat'];
const liteMat=o=>{const q={...o};for(const k of LITEDROP)delete q[k];return new THREE.MeshLambertMaterial(q)};
// round things get fewer sides
const seg=n=>LITE&&n>6?Math.max(6,Math.ceil(n*.58)):n;
// a picture half as wide needs a quarter of the memory
const halve=(c,s)=>{if(!LITE||s<256)return c;const d=document.createElement('canvas');d.width=d.height=s/2;d.getContext('2d').drawImage(c,0,0,s/2,s/2);return d};
// ---- end of the part that runs before the art ----

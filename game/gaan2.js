// The part of "Magaan" that changes while playing.
const liteScale=()=>Math.min(dprN(),1.25);
function setLite(v){lite=v;sun.castShadow=!v;scale=v?liteScale():Math.min(dprN(),2);quality=0;cam.far=420;size();grassKey='';trees.redo&&trees.redo();if(!v)farShow()}
function setGFX(v){GFX=v;try{localStorage.setItem('tagapagsalaysay-gfx',v);localStorage.setItem('tagapagsalaysay-hd',v=='hd'?'1':'0');if(v!='auto')localStorage.removeItem('tagapagsalaysay-bagal')}catch(e){}hdOn=v=='hd';setLite(v=='gaan'||v=='auto'&&(LITE||wasSlow));if((v=='gaan')!=LITE&&v!='auto'||v=='auto'&&LITE)msg('Isara at buksan ulit ang laro para makumpleto ang ayos.',4)}
ACT.hd=()=>setGFX(GFX=='auto'?'gaan':GFX=='gaan'?'hd':'auto');
const gfxWord=()=>GFX=='hd'?['Maganda (HD)','Para sa malakas na phone o computer.','Awto']:GFX=='gaan'?['Magaan','Para sa phone na mababa ang memory. Mas mabilis at mas matipid sa baterya.','HD']:['Awto'+(lite?' (Magaan ngayon)':''),'Kusang gumagaan kapag bumabagal ang phone.','Magaan'];
// things hidden by the mist are not drawn. Layers are used, so the game's own "visible" switches stay as they are.
let farI=0,farL=[],farT=0,fogF=0;const FARC=new THREE.Vector3(),FARS=new THREE.Sphere();
function farShow(){sc.traverse(o=>o.layers.enable(0))}
{const s0=step;step=function(dt){s0(dt);if(!lite)return;if(sc.fog.far!==fogF){sc.fog.near*=.6;fogF=sc.fog.far*=.62}farT-=dt;
 // after a jump to another place everything is shown first, because old positions may still be remembered
 if(FARC.distanceToSquared(cam.position)>64){farShow();farI=farL.length;farT=.5}FARC.copy(cam.position);
 if(farT<0&&farI>=farL.length){farT=.35;farI=0;farL.length=0;const base=cw?cw.g:root;if(base)base.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.renderOrder>=0)farL.push(o)})}
 const n=Math.min(farL.length,farI+1500),R1=sc.fog.far+4,p=cam.position;for(;farI<n;farI++){const o=farL[farI],g=o.geometry;if(!g)continue;if(!g.boundingSphere)g.computeBoundingSphere();FARS.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);const d=FARS.center.distanceTo(p)-FARS.radius;if(d<R1)o.layers.enable(0);else o.layers.disable(0)}}}
// auto: when even the lowest sharpness is slow, become light and remember it for next time
function tooSlow(){if(lite||GFX!='auto')return;wasSlow=true;try{localStorage.setItem('tagapagsalaysay-bagal','1')}catch(e){}setLite(true);msg('Pinagaan ang graphics para bumilis ang laro.',3)}
if(lite)setLite(true);

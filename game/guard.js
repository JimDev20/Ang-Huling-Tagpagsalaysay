// Guards of the important places. The more a place matters, the stronger its guards.
// Each place has one leader, who stays beaten, and followers, who come back after a while.
// site, leader's name, leader's kind, follower's kind, leader's level, earliest chapter, side of the place (radians), why it matters
const GUARD=[
['palayan','Matandang Sigbin ng Palayan','sigbin','sigbin',3,2,1.2,'Pinagkukunan ng pagkain'],
['nayon','Pinunong Nono ng Silangan','nono','nono',4,2,2.6,'Nayon at tindahan'],
['cristales','Berberoka ng Lawa','berbe','buwaya',9,9,-.6,'Daan papunta sa Cristales'],
['balon','Dambuhalang Buwaya','buwaya','buwaya',10,3,-1.3,'Balon ng dalawang prinsesa'],
['takot','Pinunong Aswang','aswang','wakwak',12,3,2.4,'Pahina ng binurang pangalan'],
['ibalon','Ang Angongolood ng Latian','angon','angon',14,3,1.4,'Pahina ng kapalit'],
['langit','Dambuhalang Olimaw','olimaw','olimaw',16,3,-2.4,'Huling pahina ni Gabo'],
['puwang','Ang Arimaonga ng Tarangkahan','arima','arima',19,3,2.8,'Daan sa lahat ng ibang kuwento']].map(([id,name,k,f,l,min,a,why])=>({id,name,k,f,l,min,a,why,n:SITE[id].n}));
{const keep=into;into=root;for(const g of GUARD){const s=SITE[g.id],put=(k,a,r,o)=>{const p=freeSpot(s.x+sin(a)*r,s.z+cos(a)*r);return spawn(foesB,k,p.x,p.z,{min:g.min,...o})};
 const b=g.e=put(g.k,g.a,13,{lvl:g.l,elite:1,name:g.name,see:14});b.mx=Math.round(70*g.l*(1+g.l*.06));b.hp=b.mx;b.dmg=Math.round(8+g.l*1.7);b.g.scale.multiplyScalar(1.75);b.r*=1.6;
 for(const d of[-.6,.6])put(g.f,g.a+d,15,{lvl:Math.max(1,g.l-2)})}into=keep}
// one big hunt for all of them
MIS.push({id:'bantay',t:'Mga Bantay ng Berbanya',b:'Talunin ang mga pinunong bantay ng walong mahahalagang lugar. Magsimula sa pinakamahina.',by:'Kapitan Ambo',k:'elite',w:GUARD.map(g=>g.name),n:8,g:900,x:600,s:2,i:'kkristal'});
{const t0=ACT.take;ACT.take=i=>{t0(i);const q=MIS.find(q=>q.id==i);if(q.k=='elite')rp.mis[i]=Math.min(q.n,q.w.filter(n=>st.bd.includes(n)).length)}}
const guardList=row=>'<h3>Mga bantay, ayon sa halaga ng lugar</h3>'+GUARD.map(g=>{const f=st.bd.includes(g.name);return row(f,g.n+' · Level '+g.l,`${g.why}. ${g.name}.${f?' <i>Natalo na</i>':st.lv<g.l-3?' <u>Napakadelikado pa</u>':''}`,'')}).join('');
let warnG=null;function guardStep(){if(cw||mode!='play'||trial)return;const g=GUARD.find(g=>g.e.hp>0&&g.min<=st.stage&&hyp(g.e.x-gabo.x,g.e.z-gabo.z)<30);if(g&&g!==warnG&&warnT<=0){msg(`${g.n}: binabantayan. Level ${g.l}.`+(st.lv<g.l-3?' Masyado pa itong malakas!':''),3.5);warnT=1.5;sfx.roar();warnG=g}if(!g&&warnG&&hyp(warnG.e.x-gabo.x,warnG.e.z-gabo.z)>45)warnG=null}

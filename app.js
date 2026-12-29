const D=await(await fetch('data/coupe.json')).json();
const CROCS=['sons/croc1.mp3','sons/croc2.mp3','sons/croc3.mp3'];
/* boite a musique fabriquee dans le navigateur ; les crocs sont des enregistrements CC0 */
const Son=(()=>{
 const env=(c,out,pts)=>{const g=c.createGain();g.gain.setValueAtTime(0.0001,Math.max(0,pts[0][0]-.002));pts.forEach(([t,v])=>g.gain.linearRampToValueAtTime(Math.max(.0001,v),t));g.connect(out);return g};
 /* boite a musique, motif original en la mineur */
 function conte(c,out,t){
  const N=m=>440*2**((m-69)/12),bell=(m,a,v,d=1.8)=>[[1,1],[2.99,.28],[5.4,.13]].forEach(([r,g])=>{const o=c.createOscillator(),e=env(c,out,[[t+a,0],[t+a+.004,v*g],[t+a+d*.22/Math.sqrt(r),v*g*.35],[t+a+d/Math.sqrt(r),0]]);o.frequency.value=N(m)*r;o.connect(e);o.start(t+a);o.stop(t+a+d+.05)});
  const q=.27;[[0,81],[1,84],[2,88],[3,86],[5,83],[6,84],[7,81],[8,76],[9,77],[10,81],[11,80],[12,81]].forEach(([b,m])=>bell(m,b*q,.34));
  [[0,57],[1,64],[2,69],[3,59],[4,62],[5,68],[6,57],[7,60],[8,64],[9,53],[10,57],[11,52],[12,45],[12,57],[12,64]].forEach(([b,m])=>bell(m,b*q,.2,2.2))}
 const bus=c=>{const m=c.createGain(),k=c.createDynamicsCompressor(),w=c.createConvolver(),wg=c.createGain(),b=c.createBuffer(2,c.sampleRate*.9,c.sampleRate);for(let h=0;h<2;h++){const a=b.getChannelData(h);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**3}w.buffer=b;wg.gain.value=.16;m.gain.value=.55;k.threshold.value=-14;k.ratio.value=8;m.connect(k);m.connect(w).connect(wg).connect(k);k.connect(c.destination);return m};
 return{conte,bus}})();
const $=i=>document.getElementById(i),M=D.M,PL=D.places,fmt=n=>n.toLocaleString('fr-FR');
const T={64:'tour avant les 32es',32:'32es de finale',16:'16es de finale',8:'8es de finale',4:'quart de finale',2:'demi-finale'};
const gk=m=>m.b=='SC Bastia'?'Bastia':m.b,calm=matchMedia('(prefers-reduced-motion: reduce)');
const sc=m=>m.sc.replace(/-/g,'\u2011'),note=m=>m.no?', '+m.no.replace('t.a.b.','aux tirs au but').replace('a.p.','après prolongation'):'';
const cnt=(f,l=M)=>{const o={};l.forEach(m=>{const k=f(m);o[k]=(o[k]||0)+1});return o},srt=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'fr'));
/* morsures */
const BP=[[88,14],[97,42],[66,3],[5,30],[95,68],[38,0],[2,56],[80,90],[12,82],[50,99],[18,10]];
const bite=([a,b],r=11.5)=>{const t=Math.atan2(52-b,50-a);return`<circle cx="${a}" cy="${b}" r="${r}"/>`+[-.95,-.32,.32,.95].map(d=>`<circle cx="${a+r*.92*Math.cos(t+d)}" cy="${b+r*.92*Math.sin(t+d)}" r="${r*.36}"/>`).join('')};
const mask=(id,c)=>`<mask id="${id}" maskUnits="userSpaceOnUse" x="-10" y="-20" width="125" height="130"><rect x="-10" y="-20" width="125" height="130" fill="#fff"/><g fill="#000">${c}</g></mask>`;
$('mk').innerHTML=BP.map((_,i)=>mask('bk'+(i+1),BP.slice(0,i+1).map(b=>bite(b)).join(''))).join('')+mask('bkL',bite([88,8],24)+[3,4,6,8].map(i=>bite(BP[i])).join(''));
const og=n=>`<g${n?` mask="url(#bk${Math.min(11,n)})"`:''}>${n<6?'<use href="#hair"/>':''}<use href="#og"/></g>`;
const ogS=(n,w)=>`<svg width="${w}" height="${Math.round(w*1.1)}" viewBox="-4 -12 108 119" aria-hidden="true">${og(n)}</svg>`,ppS=w=>`<svg width="${w}" height="${Math.round(w*1.3)}" viewBox="-34 -112 68 114" aria-hidden="true"><use href="#pp"/></svg>`;
/* deux cartes */
const W=D.W,H=D.H+10;PL['*Alger'].xy=[400,H-26];
const GF=cnt(m=>m.cb),PF=cnt(m=>m.ca),so=v=>24+v*6.2,sp=v=>25+(v-1)*8;
function relax(o,sz,f){const a=Object.keys(o).map(k=>({k,v:o[k],x:PL[k].xy[0],y:PL[k].xy[1],s:sz(o[k])}));
 for(let t=0;t<260;t++){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j],dx=q.x-p.x||.1,dy=(q.y-p.y||.1)*f,d=Math.hypot(dx,dy),m=(p.s+q.s)/2*.92;if(d<m){const g=(m-d)/2/d;p.x-=dx*g;p.y-=dy*g/f;q.x+=dx*g;q.y+=dy*g/f}}
  a.forEach(p=>{const c=PL[p.k].xy;p.x+=(c[0]-p.x)*.05;p.y+=(c[1]-p.y)*.05;p.x=Math.min(W-p.s/2,Math.max(p.s/2,p.x));p.y=Math.min(H-p.s/2-6,Math.max(p.s/2+8,p.y))})}
 return Object.fromEntries(a.map(p=>[p.k,p]))}
const GO=relax(GF,so,1),PO=relax(PF,sp,.86);
const land=`<path d="${D.path}" style="fill:var(--la);stroke:var(--la)" stroke-width="1.5"/>`;
for(const [id,N,c] of [['mo',GO,'o'],['mp',PO,'p']]){$(id).setAttribute('viewBox',`0 0 ${W} ${H}`);
 $(id).innerHTML=land+Object.values(N).sort((a,b)=>a.v-b.v).map(p=>`<g class="n" id="${c}_${p.k.replace(/\W/g,'_')}" transform="${c=='o'?`translate(${p.x-p.s/2} ${p.y-p.s/2}) scale(${p.s/100})`:`translate(${p.x} ${p.y+p.s/2})`}"><g></g></g>`).join('')+`<g id="${c}lab"></g>`}
const nO=k=>$('o_'+k.replace(/\W/g,'_')),nP=k=>$('p_'+k.replace(/\W/g,'_'));
let cur={};
const setO=(k,n)=>{if(cur['o'+k]!==n){cur['o'+k]=n;nO(k).firstChild.innerHTML=og(n)}},setP=(k,n)=>{if(cur['p'+k]!==n){cur['p'+k]=n;nP(k).firstChild.innerHTML=n?`<use href="#pp" transform="scale(${sp(n)/112})"/>`:'<circle r="4" cy="-10" style="fill:var(--t2)"/>'}};
const NM=k=>({'*Alger':'El Biar (Alger)','*Monaco':'Monaco','Montbéliard':'Sochaux'})[k]||PL[k].n;
function labels(id,N,ks,off){const q=W/($(id).clientWidth||W),fs=Math.min(27,Math.max(15,13.5*q)),box=[];$(id+'').style.fontSize=fs+'px';
 $(id=='mo'?'olab':'plab').innerHTML=ks.map(k=>{const p=N[k],n=id=='mo'?NM(k):k=='*Alger'?NM(k):PL[k].n,w=n.length*fs*.52,x=Math.min(W-w/2-2,Math.max(w/2+2,p.x));let y;for(const c of [p.y+p.s/2+fs*.8,p.y-p.s/2-fs*.35,p.y+p.s/2+fs*1.7]){y=c;if(!box.some(b=>Math.abs(b[0]-x)<(b[2]+w)/2&&Math.abs(b[1]-c)<fs*.9))break}y=Math.min(H-3,y);box.push([x,y,w]);return`<text x="${x}" y="${y}" text-anchor="middle">${n}</text>`}).join('')}
let last=null;
function paint(g,p,o={}){last=[g,p,o];for(const k in GF){setO(k,g[k]||0);nO(k).style.opacity=!o.hi||o.hi.has('o'+k)?1:.16}for(const k in PF){setP(k,p[k]||0);nP(k).style.opacity=!o.hi||o.hi.has('p'+k)?1:.16}lab()}
function lab(){const o=last[2];labels('mo',GO,o.hi?[...o.hi].filter(k=>k[0]=='o').map(k=>k.slice(1)):o.zero?[]:['Toulouse','Rennes','Bordeaux','Strasbourg','Lille','Marseille']);labels('mp',PO,o.hi?[...o.hi].filter(k=>k[0]=='p').map(k=>k.slice(1)):o.zero?[]:['Le Petit-Quevilly','Nîmes','Calais','Ajaccio','*Alger'])}
/* son : coupe par defaut, la page ne fait de bruit qu'a la demande */
let ac=null,bus=null,son=false,crocs=[];
const reveil=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return false;if(!ac){ac=new A();bus=Son.bus(ac);
 CROCS.forEach(async u=>{try{const b=u.startsWith('data:')?Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0)).buffer:await(await fetch(u)).arrayBuffer();ac.decodeAudioData(b,x=>crocs.push(x),()=>{})}catch(e){}})}
 if(ac.state!='running')ac.resume();return true};
const etat=on=>{son=on;$('son').textContent=on?'Couper le son':'Mettre le son';$('son').setAttribute('aria-pressed',on);if(bus)bus.gain.setTargetAtTime(on?.55:0,ac.currentTime,.03)};
/* un croc au hasard, plus grave quand l'ogre est gros */
const bruit=m=>{if(!son||!crocs.length)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=crocs[Math.floor(Math.random()*crocs.length)];s.playbackRate.value=1.08-.22*Math.min(1,(GF[m.cb]-1)/10)+Math.random()*.06;g.gain.value=1.5;s.connect(g).connect(bus);s.start()};
$('son').onclick=()=>{if(son)return etat(false);if(!reveil())return;etat(true);Son.conte(ac,bus,ac.currentTime+.12)};
/* la course : le poucet file, croque, revient */
let tok=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));
const at=(svg,p)=>{const a=$('maps').getBoundingClientRect(),b=$(svg).getBoundingClientRect(),q=b.width/W;return[b.left-a.left+p.x*q,b.top-a.top+p.y*q,p.s*q]};
async function run(m,me,after,v=1){
 const go=()=>after();if(calm.matches||!$('fly').animate){go();bruit(m);await wait(700/v);return}
 const f=$('fly'),A=at('mp',PO[m.ca]),B=at('mo',GO[m.cb]),h=Math.max(34,A[2]*1.05),w=h*80/116,home=nP(m.ca).firstChild;
 f.style.width=w+'px';f.style.height=h+'px';f.style.display='block';home.style.visibility='hidden';
 const n=5,P=(a,b,t)=>{const x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t-Math.abs(Math.sin(t*Math.PI*n))*24;return`translate(${x-w/2}px,${y-h*.6}px) rotate(${Math.sin(t*Math.PI*n*2)*13}deg)`};
 const K=(a,b)=>Array.from({length:31},(_,i)=>({transform:P(a,b,i/30)})),E=[B[0]+B[2]*.42,B[1]-B[2]*.3];
 const end=()=>{f.style.display='none';home.style.visibility=''};
 try{await f.animate(K(A,E),{duration:480/v,easing:'cubic-bezier(.4,0,.7,1)',fill:'forwards'}).finished;if(me!=tok){end();return}
  go();bruit(m);const g=nO(m.cb).firstChild;g.classList.remove('croc');void g.getBoundingClientRect();g.classList.add('croc');await wait(210/v);if(me!=tok){end();return}
  await f.animate(K(E,A),{duration:400/v,easing:'cubic-bezier(.3,0,.5,1)',fill:'forwards'}).finished}catch(e){}
 end()}
const line=m=>`<li>${m.s} : <strong>${m.a}</strong> ${sc(m)} ${m.b}<br><span class="s">${T[m.t]}, niveau ${m.l}${note(m)}</span></li>`;
const stop=()=>{tok++;$('play').textContent='Rejouer depuis 1946';$('play').dataset.on=''};
function all(){stop();$('club').value=$('geant').value='';paint(GF,PF);$('bl').innerHTML='';$('board').innerHTML='<div class="sc"><i>104 poucets</i>, 43 ogres, 172 morsures</div><p class="s" style="margin:0">Une morsure par élimination ; plus un poucet a mordu, plus il est grand. Touchez\u2011en un, il court se servir.</p>'}
async function show(ms,html){stop();const me=tok,g={...GF},p={...PF},hi=new Set(ms.flatMap(m=>['o'+m.cb,'p'+m.ca]));ms.forEach(m=>{g[m.cb]--;});$('board').innerHTML=html;$('bl').innerHTML=ul(ms);paint(g,p,{hi});
 const r=$('maps').getBoundingClientRect();if(r.top<0||r.bottom>innerHeight+20)$('cartes').scrollIntoView({behavior:calm.matches?'auto':'smooth'});
 await wait(250);const v=ms.length>5?1.5:1;for(const m of ms){if(me!=tok)return;await run(m,me,()=>{g[m.cb]++;setO(m.cb,g[m.cb])},v)}}
const H1=(t,s)=>`<div class="yr">${s}</div><div class="sc"><i>${t}</i></div>`,ul=ms=>`<ul>${ms.map(line).join('')}</ul>`,pl=(n,a,b)=>`${n} ${n>1?b:a}`;
const bilan=(ms,f,q)=>{const n=new Set(ms.map(f)).size;return pl(ms.length,'morsure','morsures')+(q=='ogre'?' sur ':' par ')+pl(n,q,q+'s')};
const byClub=a=>{const ms=M.filter(m=>m.a==a);$('geant').value='';show(ms,H1(a,bilan(ms,gk,'ogre')))};
const byGeant=b=>{const ms=M.filter(m=>gk(m)==b);$('club').value='';show(ms,H1(b,bilan(ms,m=>m.a,'poucet')))};
const az=f=>srt(cnt(f)).sort((a,b)=>a[0].localeCompare(b[0],'fr')).map(([k,n])=>`<option value="${k}">${k} (${n})</option>`).join('');
$('club').innerHTML='<option value="">Un petit poucet</option>'+az(m=>m.a);$('geant').innerHTML='<option value="">Un ogre</option>'+az(gk);
$('club').onchange=e=>e.target.value?byClub(e.target.value):all();$('geant').onchange=e=>e.target.value?byGeant(e.target.value):all();$('tous').onclick=all;
for(const [id,N,f] of [['mo',GO,'cb'],['mp',PO,'ca']])$(id).onclick=e=>{const r=$(id).getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*W/r.width;let b=null,bd=Math.max(16,20*W/r.width);
 for(const k in N){const d=Math.hypot(N[k].x-x,N[k].y-y)-N[k].s*.3;if(d<bd){bd=d;b=k}}if(!b)return all();
 quitte();const ms=M.filter(m=>m[f]==b);$('club').value=$('geant').value='';show(ms,H1(id=='mo'?NM(b):[...new Set(ms.map(m=>m.a))].join(', '),bilan(ms,...(f=='cb'?[m=>m.a,'poucet']:[gk,'ogre']))+(PL[b].p?', '+fmt(PL[b].p)+' habitants':'')))};
$('play').onclick=async()=>{if($('play').dataset.on){all();return}stop();const me=tok,g={},p={};$('play').textContent='Arrêter';$('play').dataset.on=1;$('club').value=$('geant').value='';$('bl').innerHTML='';paint(g,p,{zero:1});$('cartes').scrollIntoView({behavior:calm.matches?'auto':'smooth'});await wait(500);
 for(let i=0;i<M.length;i++){if(me!=tok)return;const m=M[i];p[m.ca]=(p[m.ca]||0)+1;setP(m.ca,p[m.ca]);$('board').innerHTML=`<div class="yr">${m.s}, ${T[m.t]}</div><div class="sc"><i>${m.a}</i> ${sc(m)} ${m.b}</div><div class="s">niveau ${m.l}${note(m)} · morsure ${i+1} sur 172</div>`;
  labels('mo',GO,[m.cb]);labels('mp',PO,[m.ca]);await run(m,me,()=>{g[m.cb]=(g[m.cb]||0)+1;setO(m.cb,g[m.cb])},1.6);if(me!=tok)return;await wait(110)}all()};
/* survol : fiche, et l'autre carte montre qui a mordu qui */
const bul=$('bul');let hk='';
const vise=(id,N,e)=>{const r=$(id).getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*W/r.width;let b=null,bd=Math.max(8,10*W/r.width);for(const k in N){const d=Math.hypot(N[k].x-x,N[k].y-y)-N[k].s*.42;if(d<bd){bd=d;b=k}}return b};
const quitte=()=>{bul.hidden=true;if(!hk)return;hk='';document.querySelectorAll('.n.vu').forEach(n=>n.classList.remove('vu'));if(last&&!last[2].hi&&!last[2].zero){[...Object.keys(GF).map(nO),...Object.keys(PF).map(nP)].forEach(n=>n.style.opacity=1);lab()}};
for(const [id,N,f,g] of [['mo',GO,'cb','ca'],['mp',PO,'ca','cb']]){const el=$(id),nd=id=='mo'?nO:nP;
 el.addEventListener('pointerleave',quitte);
 el.addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;const k=vise(id,N,e);if(!k){quitte();el.style.cursor='default';return}el.style.cursor='pointer';
  if(hk!=id+k){quitte();hk=id+k;const ms=M.filter(m=>m[f]==k),noms=[...new Set(ms.map(id=='mo'?gk:m=>m.a))];nd(k).classList.add('vu');
   if(!last[2].hi&&!last[2].zero){const ho=new Set(ms.map(m=>m.cb)),hp=new Set(ms.map(m=>m.ca));if(id=='mo')for(const a in GF)nO(a).style.opacity=a==k?1:.3;else for(const a in PF)nP(a).style.opacity=a==k?1:.3;
    if(id=='mo'){for(const a in PF)nP(a).style.opacity=hp.has(a)?1:.12;labels('mp',PO,[...hp])}else{for(const a in GF)nO(a).style.opacity=ho.has(a)?1:.12;labels('mo',GO,[...ho])}}
   bul.innerHTML=`<b>${noms.join(', ')}</b><span>${bilan(ms,...(id=='mo'?[m=>m.a,'poucet']:[gk,'ogre']))}</span>`+[...ms].reverse().slice(0,6).map(m=>`<div>${m.s} ${id=='mo'?`<strong>${m.a}</strong>`:`<strong>${m.b}</strong>`} ${sc(m)}</div>`).join('')+(ms.length>6?`<span>et ${ms.length-6} de plus, cliquez</span>`:'');bul.hidden=false}
  const w=bul.offsetWidth,h=bul.offsetHeight;bul.style.left=Math.max(8,e.clientX+18+w>innerWidth-8?e.clientX-w-18:e.clientX+18)+'px';bul.style.top=Math.min(innerHeight-h-8,Math.max(8,e.clientY-h/2))+'px'})}
/* frise */
const rep=(n,w)=>Array.from({length:n},(_,i)=>ogS(i?0:3,w)).join('');$('r13').innerHTML=rep(13,40);$('r5').innerHTML=rep(5,104);
const YS=Object.keys(D.cov).map(Number);
function frise(y0){const w=$('fr').clientWidth,n=YS.length,cw=w/n,ch=17,b=134;let s='';
 YS.forEach((y,i)=>{const ms=M.filter(m=>m.s==y);if(y==y0)s+=`<rect x="${i*cw-1}" y="0" width="${cw+2}" height="${b}" style="fill:var(--t)" opacity=".18"/>`;ms.forEach((m,j)=>s+=`<rect x="${i*cw+.5}" y="${b-(j+1)*ch}" width="${Math.max(2,cw-1)}" height="${ch-2}" rx="1" style="fill:var(--${y==y0?'p':'o'})"/>`);if(y%10==0&&y>1946)s+=`<text x="${i*cw+cw/2}" y="${b+24}" text-anchor="middle">${y}</text>`});
 const x=YS.indexOf(1991)*cw;$('fr').innerHTML=s+`<rect y="${b+3}" width="${w}" height="1.5" style="fill:var(--l)"/><path d="M${x} 0V${b+3}" style="stroke:var(--t)" stroke-width="2" stroke-dasharray="4 4"/><text x="${x-8}" y="14" text-anchor="end" style="fill:var(--t)">1991 : fin du terrain neutre</text>`}
let fy=1996;const pick=y=>{fy=y;frise(y);const ms=M.filter(m=>m.s==y);$('frt').innerHTML=`<div class="sc">Édition ${y}</div>`+(ms.length?ms.map(m=>`<div><b>${m.a}</b> ${sc(m)} ${m.b} <span class="s">${T[m.t]}</span></div>`).join(''):'<div class="s">Aucun ogre croqué cette année-là.</div>')};
const fe=e=>{const r=$('fr').getBoundingClientRect(),y=YS[Math.min(YS.length-1,Math.max(0,Math.floor((e.clientX-r.left)/r.width*YS.length)))];if(y!=fy)pick(y)};
$('fr').onclick=fe;$('fr').onpointermove=e=>{if(e.pointerType=='mouse')fe(e)};
/* palmares */
{const Q=D.R,no=k=>`<div class="noms">${Q[k].map(([y,n])=>`<span>${n}<i>${y}</i></span>`).join('')}</div>`;
$('esc').innerHTML=`<div class="mar"><h3><b>0</b>vainqueur</h3><div class="s">Aucun, en 81 éditions depuis 1946</div></div>`+[[1,'finalistes'],[2,'demi-finalistes'],[4,'quarts de finalistes']].map(([k,t])=>`<div class="mar m${k}"><h3><b>${Q[k].length}</b>${t}</h3>${no(k)}</div>`).join('')+`<div class="mar"><h3><b>${Q[8].length}</b>arrêtés en 8es</h3><details class="m8"><summary>Voir les noms</summary>${no(8)}</details></div>`}
/* devenir */
function dev(){const w=$('dev').clientWidth,n=D.E.length,big=w>700,lx=big?210:0,rh=big?34:48,h=n*rh+30,x=y=>lx+(y-1946)/81.6*(w-lx-6),cw=(w-lx-6)/81.6;let s='';
 for(let y=1950;y<2027;y+=big?10:20)s+=`<path d="M${x(y)} 4V${h-24}" style="stroke:var(--l)" stroke-width="1"/><text x="${x(y)}" y="${h-6}" text-anchor="middle" font-size="13" style="fill:var(--t2)">${y}</text>`;
 D.E.forEach(([k,ex,el,f],i)=>{const y=i*rh+(big?rh/2:33);s+=`<text x="0" y="${big?y+6:y-12}" font-size="17">${k}<tspan font-weight="400" dx="7" font-size="14.5" style="fill:var(--t2)">${big?'':'en '}${f-ex[0]} an${f-ex[0]>1?'s':''}</tspan></text><rect x="${lx}" y="${y-.75}" width="${w-lx-6}" height="1.5" style="fill:var(--l)"/>`;
  el.forEach(a=>s+=`<rect x="${x(a)}" y="${y-6}" width="${cw+.4}" height="12" style="fill:var(--o)" opacity="${a<ex[0]?.42:1}"/>`);ex.forEach(a=>s+=`<circle cx="${x(a)+cw/2}" cy="${y}" r="5.5" style="fill:var(--p);stroke:var(--bg2)" stroke-width="1.5"/>`)});
 $('dev').setAttribute('viewBox',`0 0 ${w} ${h}`);$('dev').innerHTML=s}
$('avant').innerHTML=D.B.map(([k,e,l])=>`<span>${k}<i>${l}</i></span>`).join('');
/* ecarts, victimes, tombeurs */
const hab=m=>m.a=='Jura Sud'?7701:PL[m.ca].p;
const gx=v=>(Math.log10(v)-3.2)/(Math.log10(2.2e6)-3.2)*100;
$('gaps').innerHTML=M.filter(m=>PL[m.ca].p&&m.cb!='Paris').map(m=>[PL[m.cb].p/hab(m),m]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(([r,m])=>{const a=hab(m),b=PL[m.cb].p;return`<div class="gap"><span><span class="n">${m.a}</span> ${sc(m)} ${m.b}, ${m.s}<br><span class="s">${m.a=='Jura Sud'?'Quatre communes':PL[m.ca].n}, ${fmt(a)} hab. contre ${fmt(b)}</span></span><span class="x">× ${Math.round(r)}</span><div class="ax"><u style="left:calc(${gx(a)}% + 16px);width:calc(${gx(b)-gx(a)}% - 34px)"></u><span style="position:absolute;left:${gx(a)}%">${ppS(24)}</span><span style="position:absolute;left:${gx(b)}%">${ogS(1,30)}</span></div></div>`}).join('');
$('vic').innerHTML=srt(cnt(gk)).slice(0,10).map(([k,n])=>`<div>${ogS(n,80)}<b>${k}</b><span class="s">${n} fois</span></div>`).join('');
$('tom').innerHTML=srt(cnt(m=>m.a)).slice(0,7).map(([k,n])=>`<div class="bar"><span>${k}</span><div role="img" aria-label="${n}">${ogS(3,32).repeat(n)}</div></div>`).join('');
/* liste */
let full=false;const nz=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const list=()=>{const q=nz($('q').value.trim()),ms=[...M].reverse().filter(m=>!q||nz([m.s,m.a,m.b,PL[m.ca].n,PL[m.cb].n].join(' ')).includes(q)),v=full||q?ms:ms.slice(0,12);$('nb').textContent=q?pl(ms.length,'match','matchs'):'';$('more').hidden=full||!!q;
 $('list').innerHTML=v.map(m=>`<div class="row"><span>${m.s}</span><strong>${m.a}</strong><span>${sc(m)} ${m.b}</span><em>${T[m.t]}, niveau ${m.l}${note(m)}</em></div>`).join('')};
$('q').oninput=list;$('more').onclick=()=>{full=true;list()};
list();all();pick(1996);new ResizeObserver(()=>{frise(fy);dev();if(last)lab()}).observe($('maps'));

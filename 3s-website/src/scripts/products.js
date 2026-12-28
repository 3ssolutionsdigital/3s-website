/* Product showcase data and behaviour (homepage). Edit the C array to add real models and specs. */
import { panelBrands } from '../data/panel-models.js';
import { inverterImage } from '../data/inverter-images.js';
const I=(h,k,v,l)=>({h,k,v:v||[],l}),J=(h,k,v)=>I(h,k,[h,...(v||[])]);
const GI=(h,series,kw,type,phase,seg)=>{const o=I(h,'Growatt',[series,'Growatt',type,kw,phase]);o.s=seg;return o};
const C=[
{n:'Solar Panels',ic:0,pm:1,f:[],it:panelBrands.map(b=>({h:b.name,sh:b.short,k:'Company',v:[],m:b.models}))},
{n:'Inverters',f:['Series','Brand','Type','Capacity','Phase','Availability'],t:3,ic:1,
sg:[{n:'Individual',r:'1 kW – 10 kW'},{n:'Commercial',r:'5 kW – 50 kW'},{n:'Industrial',r:'50 kW – 150 kW'},{n:'Utility',r:'185 kW – 350 kW'}],
it:[
GI('MIC 1000TL-X2 (Pro)','MIC TL-X2 (Pro)','1 kW','On-grid','Single phase',0),GI('MIC 1500TL-X2 (Pro)','MIC TL-X2 (Pro)','1.5 kW','On-grid','Single phase',0),
GI('MIC 2000TL-X2 (Pro)','MIC TL-X2 (Pro)','2 kW','On-grid','Single phase',0),GI('MIC 2500TL-X2 (Pro)','MIC TL-X2 (Pro)','2.5 kW','On-grid','Single phase',0),
GI('MIC 3000TL-X2 (Pro)','MIC TL-X2 (Pro)','3 kW','On-grid','Single phase',0),GI('MIC 3300TL-X2 (Pro)','MIC TL-X2 (Pro)','3.3 kW','On-grid','Single phase',0),
GI('MIN 3000TL-X2 (Pro)','MIN TL-X2 (Pro)','3 kW','On-grid','Single phase',0),GI('MIN 3600TL-X2 (Pro)','MIN TL-X2 (Pro)','3.6 kW','On-grid','Single phase',0),
GI('MIN 4200TL-X2 (Pro)','MIN TL-X2 (Pro)','4.2 kW','On-grid','Single phase',0),GI('MIN 5000TL-X2 (Pro)','MIN TL-X2 (Pro)','5 kW','On-grid','Single phase',0),
GI('MIN 6000TL-X2 (Pro)','MIN TL-X2 (Pro)','6 kW','On-grid','Single phase',0),GI('MIN 7000TL-X','MIN TL-X','7 kW','On-grid','Single phase',0),
GI('MIN 10000TL-X2','MIN TL-X2','10 kW','On-grid','Single phase',0),
GI('MIN 5000TL-XH2','MIN TL-XH2','5 kW','Hybrid (battery-ready)','Single phase',0),GI('MIN 6000TL-XH2','MIN TL-XH2','6 kW','Hybrid (battery-ready)','Single phase',0),
GI('SPF 5000 ES','SPF ES','5 kW','Off-grid','Single phase',0),
GI('MOD 5000TL3-X2 (Pro)','MOD TL3-X2 (Pro)','5 kW','On-grid','Three phase',1),GI('MOD 8000TL3-X2 (Pro)','MOD TL3-X2 (Pro)','8 kW','On-grid','Three phase',1),
GI('MOD 10000TL3-X2 (Pro)','MOD TL3-X2 (Pro)','10 kW','On-grid','Three phase',1),GI('MOD 15000TL3-X2 (Pro)','MOD TL3-X2 (Pro)','15 kW','On-grid','Three phase',1),
GI('MOD 20000TL3-X3','MOD TL3-X3','20 kW','On-grid','Three phase',1),GI('MOD 25000TL3-X3','MOD TL3-X3','25 kW','On-grid','Three phase',1),
GI('MOD 30000TL3-X3','MOD TL3-X3','30 kW','On-grid','Three phase',1),
GI('MID 20000TL3-X2','MID TL3-X2','20 kW','On-grid','Three phase',1),GI('MID 25000TL3-X2','MID TL3-X2','25 kW','On-grid','Three phase',1),
GI('MID 30000TL3-X2','MID TL3-X2','30 kW','On-grid','Three phase',1),GI('MID 33000TL3-X2','MID TL3-X2','33 kW','On-grid','Three phase',1),
GI('MID 40000TL3-X2','MID TL3-X2','40 kW','On-grid','Three phase',1),GI('MID 50000TL3-X2','MID TL3-X2','50 kW','On-grid','Three phase',1),
GI('MID 30000TL3-XH','MID TL3-XH','30 kW','Hybrid (battery-ready)','Three phase',1),
GI('MAC 50000TL3-X LV','MAC TL3-X LV','50 kW','On-grid','Three phase',2),GI('MAC 60000TL3-X LV','MAC TL3-X LV','60 kW','On-grid','Three phase',2),
GI('MAC 70000TL3-X LV','MAC TL3-X LV','70 kW','On-grid','Three phase',2),
GI('MAX 100KTL3-X LV','MAX TL3-X LV','100 kW','On-grid','Three phase',2),GI('MAX 110KTL3-X LV','MAX TL3-X LV','110 kW','On-grid','Three phase',2),
GI('MAX 125KTL3-X LV','MAX TL3-X LV','125 kW','On-grid','Three phase',2),GI('MAX 150KTL3-X LV','MAX TL3-X LV','150 kW','On-grid','Three phase',2),
GI('MAX 185KTL3-X HV','MAX TL3-X HV','185 kW','On-grid','Three phase',3),GI('MAX 216KTL3-X HV','MAX TL3-X HV','216 kW','On-grid','Three phase',3),
GI('MAX 250KTL3-X HV','MAX TL3-X HV','250 kW','On-grid','Three phase',3),GI('MAX 253KTL3-X HV','MAX TL3-X HV','253 kW','On-grid','Three phase',3),
GI('MAX 320K X','MAX K X','320 kW','On-grid','Three phase',3),GI('MAX 350K X','MAX K X','350 kW','On-grid','Three phase',3)]},
{n:'Solar Kits',f:['Capacity','Panels','Inverter','Structure','Items','Availability'],t:4,ic:2,it:[
I('Mini Solar Kit','Solar kit',['','','','','']),
I('Total Solar Kit','Solar kit',['3 kW','6 \u00d7 550 W','Growatt MIC 3000TL-X2 (Pro)','Galvanized','28 items'],[
['MIC 3000TL-X2 (Pro) inverter',1,'inv'],['Cable ties',1,'tie'],['Cable tray, 45 \u00d7 45 mm',1,'tray'],['Clamps, 1\" PVac',1,'clamp'],
['Earthing chamber',3,'earth'],['Earthing chemical, 25 kg',1,'chem'],['Earthing electrode, CB 17.2 mm dia, 3 ft',3,'rod'],
['Flexible pipe, 1\"',4,'pipe'],['Insulation tape',2,'tape'],['Lightning arrester, CB set, globe type pin type',1,'arrester'],
['Lugs, pin, 4 sq mm',10,'lug'],['Lugs, ring, 4 sq mm',6,'lug'],['MC4 connector',2,'mc4'],['PVC elbow, 1\"',10,'pipe'],
['PVC L-bend, 1\"',10,'pipe'],['PVC pipe, 25 mm \u00d7 10 ft',20,'pipe'],['PVC T-bend, 1\"',8,'pipe'],['Wood gatties',1,'wood'],
['ACDB & DCDB, 1 kW\u20136 kWp (1 phase, 1-in 1-out DCDB)',1,'box'],['Polycab 4 sq mm black DC solar cable',20,'cable'],
['Polycab 4 sq mm red DC solar cable',20,'cable'],['Polycab 4.00 sq mm \u00d7 1 core, green',90,'cable'],
['Polycab 4.00 sq mm \u00d7 2 core CU flexible AC cable',33,'cable'],['Anchor bolts, wedge, M12 \u00d7 100',18,'bolt'],
['SS bolt set, M12 \u00d7 30',18,'bolt'],['SS bolt set, M8 \u00d7 25',26,'bolt'],['Structures, galvanized',140,'struct'],
['Vikram Solar panel, 550 W, M10 bifacial G2G HC DCR',6,'panel']
])]},
{n:'Aluminium Mounting',f:['Product','Material','Size','Finish','Compatible with','Availability'],t:1,ic:3,it:['Mini rail','Aluminium rail','Mid clamp','End clamp','L clamp','Rail nut & EPDM washer'].map(x=>J(x,'Aluminium mounting',['Aluminium']))},
{n:'Steel Structures',f:['Structure','Material','Coating','Roof type','Capacity','Availability'],t:1,ic:4,it:[J('Custom structure, JSW steel','Manufactured by 3S',['JSW steel']),J('Custom structure, Vizag Steel','Manufactured by 3S',['Vizag Steel'])]},
{n:'Solar Accessories',f:['Product','Specification','Size','Brand','Used for','Availability'],t:2,ic:5,it:[J('MC4 connectors','Accessories'),J('Solar cables','Accessories',['','','','Havells · Polycab']),J('Allen bolts','Fasteners',['','','20 mm / 25 mm']),J('Tapping screws & pop rivets','Fasteners'),J('PVC pipes & conduits','Accessories')]}];
const SV=i=>{let c='';const a='fill="#04323f" stroke="#e1f3f8" stroke-width="4"';
if(i==0){for(let r=0;r<10;r++)for(let k=0;k<6;k++)c+=`<rect x="${12+k*29}" y="${12+r*28}" width="27" height="26" fill="#0a86a8"/>`;c=`<rect width="198" height="304" rx="4" ${a}/>`+c}
else if(i==1)c=`<rect x="24" y="40" width="150" height="224" rx="12" ${a}/><rect x="48" y="68" width="102" height="48" fill="var(--lime)" opacity=".85"/><path d="M52 160h94M52 184h94M52 208h94" stroke="#e1f3f8" stroke-width="4"/>`;
else if(i==2)c=`<rect x="22" y="40" width="154" height="224" rx="6" ${a}/><rect x="40" y="58" width="118" height="188" fill="#0a86a8"/><circle cx="142" cy="152" r="8" fill="var(--lime)"/>`;
else if(i==3)c=`<path d="M62 20h74v264H62z" ${a}/><path d="M86 20v264M112 20v264" stroke="#e1f3f8" stroke-width="3"/>`;
else if(i==4)c=`<path d="M20 270L99 40l79 230zM46 196h106M70 122h58M20 270h158" fill="none" stroke="#e1f3f8" stroke-width="5"/>`;
else c=`<path d="M99 70l56 32v64l-56 32-56-32v-64z" ${a}/><circle cx="99" cy="134" r="22" fill="#0a86a8" stroke="var(--lime)" stroke-width="4"/>`;
return `<svg viewBox="0 0 198 304" aria-hidden="true">${c}</svg>`};
const K={
inv:'<rect x="9" y="11" width="30" height="26" rx="3"/><path d="M14 30c3-9 6-9 9 0s6 9 9 0" stroke="var(--lime)"/><circle cx="14" cy="17" r="1.6" fill="var(--lime)" stroke="none"/>',
panel:'<rect x="7" y="9" width="34" height="23" rx="1.5"/><path d="M20 9v23M31 9v23M7 20.5h34"/><path d="M24 32v7M16 39h16"/>',
struct:'<path d="M8 39L19 12h10l11 27"/><path d="M12 30h24M16 21h16M8 39h32"/>',
cable:'<circle cx="24" cy="24" r="13"/><circle cx="24" cy="24" r="4"/><path d="M37 20c4 4 4 8 0 12"/>',
pipe:'<path d="M14 8v16a8 8 0 008 8h14" stroke-width="5"/>',
box:'<rect x="7" y="13" width="34" height="22" rx="2"/><path d="M13 20h10M13 26h6"/><circle cx="33" cy="24" r="2.4" fill="var(--lime)" stroke="none"/>',
earth:'<path d="M24 6v24"/><path d="M11 30h26M15 36h18M20 41h8"/><path d="M24 12l-6 6M24 20l6 6" stroke="var(--lime)"/>',
chem:'<path d="M11 15h26l-3 25H14z"/><path d="M16 15v-4h16v4"/><circle cx="20" cy="26" r="1.6" fill="var(--lime)" stroke="none"/><circle cx="28" cy="32" r="1.6" fill="var(--lime)" stroke="none"/>',
rod:'<path d="M24 4v30"/><path d="M13 38l11 6 11-6"/><path d="M24 12l-5 5M24 20l5 5" stroke="var(--lime)"/>',
tape:'<circle cx="21" cy="22" r="11"/><circle cx="21" cy="22" r="4"/><path d="M31 26l9 12"/>',
arrester:'<circle cx="24" cy="12" r="4.5"/><path d="M24 17v17M13 34h22M17 40h14"/><path d="M24 4v3M30 6l2-2M18 6l-2-2" stroke="var(--lime)"/>',
lug:'<circle cx="16" cy="24" r="7"/><path d="M23 21h15v6H23"/>',
mc4:'<path d="M8 18h9v12H8zM17 21h5v6h-5M40 18h-9v12h9zM31 21h-5v6h5"/>',
tie:'<path d="M13 14h10a6 6 0 010 12H13z"/><path d="M17 20h12l12-6"/><path d="M41 14l-2 5-4-2"/>',
tray:'<path d="M6 16v16h36V16"/><path d="M6 24h36M12 16v16M36 16v16" opacity=".45"/>',
clamp:'<path d="M34 8H20a10 10 0 000 20h14"/><path d="M34 8v6H22a4 4 0 000 8h12v6"/>',
bolt:'<path d="M17 10h14l4 9H13z"/><path d="M24 19v22M20 25h8M20 31h8M20 37h8"/>',
wood:'<rect x="6" y="14" width="36" height="20" rx="2"/><path d="M12 20h24M12 26h18"/>'};
const KV=k=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${K[k]||K.box}</svg>`;
const T=x=>x?x:'<span class="tbc">To be confirmed</span>',ct=document.getElementById('ct'),rl=document.getElementById('rl'),pd=document.getElementById('pd'),pv=document.getElementById('pv'),pn=document.querySelector('.pn');let ci=0,si=0,mi=0;
ct.innerHTML=C.map((c,i)=>`<button role="tab" aria-selected="false" data-c="${i}">${c.n}</button>`).join('');
const items=()=>{const c=C[ci];return c.it.map((p,i)=>i).filter(i=>!c.sg||c.it[i].s===si)};
const firstIdx=()=>{const c=C[ci];return c.sg?(items()[0]??0):0};
const segName=j=>C[ci].sg[j].n;
const segHtml=()=>{const c=C[ci];return `<div class="segs"><div class="seghd"><p class="k">Growatt range</p><span>${c.it.length} models</span></div>`+c.sg.map((g,j)=>`<button data-s="${j}" aria-selected="${j===si}"><span class="num">${String(j+1).padStart(2,'0')}</span><b>${g.n}</b><span class="rng">${g.r}</span><em>${c.it.filter(p=>p.s===j).length}</em></button>`).join('')+`<p class="segft">Choose a segment to filter the model list.</p></div>`};
const shot=(p,big)=>{const f=inverterImage(p.h,p.v[0]);return `<i class="shot${big?' big':''}${f?'':' none'}">${f?`<img src="${f}" alt="${big?'Growatt '+p.h+' inverter':''}" loading="lazy">`:SV(1)}</i>`};
/* panels: picture on the left, every model of the brand on the right */
const panels=p=>{const m=p.m[mi],spec=m?[['Panel type',m.type],['Size',m.size],['Rated power',m.power],['Efficiency',m.eff&&'Up to '+m.eff],['Availability','On enquiry']].filter(x=>x[1]):[];
pd.innerHTML=`<p class="k">${p.m.length?'Panel models':'Company'}</p><h3 style="margin-top:10px">${p.h}</h3>`+(m?`<div class="mods" role="group" aria-label="${p.h} models">${p.m.map((x,j)=>`<button type="button" data-m="${j}" aria-pressed="${j===mi}"><b>${x.name}</b>${x.power?`<small>${x.power}</small>`:''}</button>`).join('')}</div><div class="spec">${spec.map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}</div>`:`<p class="ask">Ask us which ${p.h==='Other manufacturers'?'other':p.h} models are available now. We will send the datasheet with your quote.</p>`)+`<a class="btn p" href="#contact" id="pe">Enquire about ${m?'this panel':'panels'}</a>`;
pv.className='pv';pv.innerHTML=m&&m.image?`<img class="pimg" src="/products/panels/${m.image}" alt="${p.h} ${m.name} solar panel" loading="lazy">`:SV(0);
document.getElementById('pe').onclick=()=>{document.querySelector('#f [name=m]').value='Enquiry: Solar Panels, '+p.h+(m?' '+m.name:'')+'. Quantity / site: '};pd.classList.remove('sw')};
const railHtml=()=>{const c=C[ci],ix=items();return (c.sg?`<div class="railh"><p class="k">Models</p><span>${ix.length}</span></div>`:'')+ix.map(i=>{const p=c.it[i];return c.sg
?`<button role="tab" aria-selected="false" data-i="${i}">${shot(p)}<span>${p.h}</span><small>${p.v[3]}</small></button>`
:`<button role="tab" aria-selected="false" data-i="${i}">${p.m?.[0]?.image?`<img src="/products/panels/${p.m[0].image}" alt="" loading="lazy">`:SV(C[ci].ic)}${p.sh||p.h.split(' ')[0]}</button>`}).join('')};
function sc(c){ci=c;si=0;[...ct.children].forEach((b,j)=>b.setAttribute('aria-selected',j==c));pn.classList.toggle('inv',!!C[c].sg);pn.classList.toggle('pan',!!C[c].pm);mi=0;rl.className=C[c].sg?'rail seg':'rail';rl.innerHTML=railHtml();sh(firstIdx())}
function sh(i,first){const c=C[ci],p=c.it[i];if(!p)return;[...rl.children].forEach(b=>{if(b.dataset.i===undefined)return;b.setAttribute('aria-selected',+b.dataset.i===i)});
const go=()=>{if(c.pm){panels(p);return}const rows=p.l?p.l.map((x,i)=>`<li><span class="ka">${x[3]?`<img src="${x[3]}" alt="" loading="lazy">`:KV(x[2])}</span><b>${x[0]}</b><small>${x[1]==1?'1 no':x[1]+' nos'}</small></li>`).join(''):'';
pd.innerHTML=`${c.sg?shot(p,1):''}<p class="k">${c.sg?segName(p.s):p.k}</p><h3 style="margin-top:10px">${p.h}</h3><div class="spec">${c.f.map((l,j)=>{let v=p.v[j];if(j==5&&!v)v='On enquiry';return `<div><small>${l}</small><b>${T(v)}</b></div>`}).join('')}</div><a class="btn p" href="#contact" id="pe">Enquire about this product</a>`;
pv.className=c.sg?'pv segp':(p.l?'pv kitp':'pv');
pv.innerHTML=c.sg?segHtml():SV(c.ic)+(p.l?`<div class="kitloop"><div class="kitloop-t"><ul>${rows}</ul><ul aria-hidden="true">${rows}</ul></div></div>`:`<div class="tag"><small>${c.f[c.t].split(' (')[0]}</small>${p.v[c.t]||'\u2014'}</div>`);
document.getElementById('pe').onclick=()=>{document.querySelector('#f [name=m]').value='Enquiry: '+c.n+', '+p.h+'. Quantity / site: '};pd.classList.remove('sw')};
if(first)go();else{pd.classList.add('sw');setTimeout(go,300)}}
ct.onclick=e=>{const b=e.target.closest('button');if(b)sc(+b.dataset.c)};
rl.onclick=e=>{const b=e.target.closest('button[data-i]');if(b){mi=0;sh(+b.dataset.i)}};
pd.onclick=e=>{const b=e.target.closest('.mods button');if(!b)return;mi=+b.dataset.m;panels(C[ci].it[+rl.querySelector('[aria-selected=true]').dataset.i]);pd.querySelector(`[data-m="${mi}"]`).focus()};
pv.onclick=e=>{const b=e.target.closest('.segs button');if(!b||+b.dataset.s===si)return;si=+b.dataset.s;rl.innerHTML=railHtml();sh(firstIdx());rl.scrollTop=0};
document.querySelectorAll('.prod a').forEach(a=>a.addEventListener('click',()=>sc(+a.dataset.c)));
sc(0);

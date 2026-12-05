(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T=[
 {id:'t1',n:'Modern Professional',d:'Bold header band with a clean two-column body.',b:'Best for: mid-career professionals'},
 {id:'t2',n:'ATS-Friendly Resume',d:'Single column, plain text structure that applicant-tracking systems read reliably.',b:'Best for: online applications'},
 {id:'t3',n:'Executive / Corporate',d:'Classic serif layout with formal, centered headings.',b:'Best for: senior and corporate roles'},
 {id:'t4',n:'Creative & Modern',d:'Teal sidebar for contact, skills and languages.',b:'Best for: designers, marketers, graduates'},
 {id:'t5',n:'Minimalist Elegant',d:'Light typography, generous white space, labelled rows.',b:'Best for: consultants, writers, specialists'}];
const SAMPLE={name:'Sample Name',title:'Professional Title',email:'name@example.com',loc:'City, Country',
 summary:'Sample text showing how your summary will look. Your own details replace this as you type.',
 edu:[{degree:'Bachelor of Science',inst:'Sample University',dates:'2019 – 2023'}],
 exp:[{title:'Job Title',co:'Company Name',dates:'2023 – Present',desc:'Describe a key responsibility\nDescribe a measurable result'}],
 proj:[{name:'Project Name',desc:'Short description of the project.',tech:'Tools used'}],
 cert:[{name:'Certification Name',org:'Issuing Organization'}],
 lang:[{name:'English',lvl:'Fluent'},{name:'Urdu',lvl:'Native'}],skills:'Skill One, Skill Two, Skill Three',sample:1};
const SCH={edu:['Education',[['degree','Degree'],['inst','Institute'],['dates','Start – End dates']]],
 exp:['Experience',[['title','Job title'],['co','Company'],['dates','Employment dates'],['desc','Responsibilities (one per line)',1]]],
 proj:['Projects',[['name','Project name'],['desc','Description'],['tech','Technologies used']]],
 cert:['Certifications',[['name','Certification name'],['org','Issuing organization']]],
 lang:['Languages',[['name','Language'],['lvl','Proficiency']]]};
const d={name:'',title:'',email:'',loc:'',summary:'',skills:'',edu:[{}],exp:[{}],proj:[{}],cert:[{}],lang:[{}]};
let tpl='t1';
const sec=(l,h)=>h?`<section><h3>${l}</h3>${h}</section>`:'';
function B(x){
 const ct=[x.email,x.loc].filter(Boolean).map(esc).join(' · ');
 const R=k=>(x[k]||[]).filter(r=>Object.values(r).some(v=>v&&String(v).trim()));
 return{ct,
  sum:sec('Summary',x.summary?`<p>${esc(x.summary)}</p>`:''),
  exp:sec('Experience',R('exp').map(r=>`<div class="it"><b>${esc(r.title)}</b><span class="m">${[r.co,r.dates].filter(Boolean).map(esc).join(' · ')}</span>${r.desc?'<ul>'+r.desc.split('\n').filter(l=>l.trim()).map(l=>`<li>${esc(l)}</li>`).join('')+'</ul>':''}</div>`).join('')),
  edu:sec('Education',R('edu').map(r=>`<div class="it"><b>${esc(r.degree)}</b><span class="m">${[r.inst,r.dates].filter(Boolean).map(esc).join(' · ')}</span></div>`).join('')),
  proj:sec('Projects',R('proj').map(r=>`<div class="it"><b>${esc(r.name)}</b>${r.desc?'<div>'+esc(r.desc)+'</div>':''}${r.tech?'<span class="m">'+esc(r.tech)+'</span>':''}</div>`).join('')),
  cert:sec('Certifications',R('cert').map(r=>`<div class="it"><b>${esc(r.name)}</b><span class="m">${esc(r.org)}</span></div>`).join('')),
  lang:sec('Languages',R('lang').map(r=>`<div>${esc(r.name)}${r.lvl?' — '+esc(r.lvl):''}</div>`).join('')),
  sk:sec('Skills',(x.skills||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>`<span class="chip">${esc(s)}</span>`).join(''))};
}
function cv(x,t){
 const b=B(x),n=esc(x.name),ti=esc(x.title),sm=x.sample?'<span class="smp">SAMPLE</span>':'';
 const L={
 t1:`<header><h1>${n}</h1><div>${ti}</div><div class="ct">${b.ct}</div></header><div class="cols"><div>${b.sum}${b.exp}${b.proj}</div><aside>${b.sk}${b.edu}${b.cert}${b.lang}</aside></div>`,
 t2:`<h1>${n}</h1><div class="ttl">${ti}</div><div class="ct">${b.ct}</div>${b.sum}${b.exp}${b.edu}${b.sk}${b.proj}${b.cert}${b.lang}`,
 t3:`<header><h1>${n}</h1><div>${ti}</div><div class="ct">${b.ct}</div></header>${b.sum}${b.exp}${b.edu}${b.proj}${b.sk}${b.cert}${b.lang}`,
 t4:`<aside><h1>${n}</h1><div class="ct">${b.ct}</div>${b.sk}${b.lang}${b.cert}</aside><main><div class="ttl">${ti}</div>${b.sum}${b.exp}${b.proj}${b.edu}</main>`,
 t5:`<h1>${n}</h1><div class="ttl">${ti}</div><div class="ct">${b.ct}</div>${b.sum}${b.exp}${b.edu}${b.proj}${b.sk}${b.cert}${b.lang}`};
 return`<div class="cv ${t}">${sm}${L[t]}</div>`;
}
const blank=x=>!(x.name||x.title||x.email||x.loc||x.summary||x.skills||['edu','exp','proj','cert','lang'].some(k=>x[k].some(r=>Object.values(r).some(v=>v&&v.trim()))));
const data=()=>blank(d)?SAMPLE:d;
function fit(box){const c=box.firstElementChild;if(!c)return;const s=box.clientWidth/794;c.style.transform=`scale(${s})`;box.style.height=(1123*s)+'px';}
function draw(box,x,t){box.innerHTML=cv(x,t);fit(box);}
const live=()=>draw($('#live'),data(),tpl);
// gallery + hero
T.forEach(t=>{const e=document.createElement('div');e.className='tcard';
 e.innerHTML=`<div class="cvbox" data-t="${t.id}"></div><h3>${t.n}</h3><p>${t.d}</p><span class="best">${t.b}</span><div class="row"><button class="btn pri" data-sel="${t.id}">Select Template</button><button class="btn ghost" data-pv="${t.id}">Preview</button></div>`;
 $('#tgrid').append(e);});
const paintStatic=()=>$$('[data-t]').forEach(b=>draw(b,SAMPLE,b.dataset.t));
// tabs + order select
T.forEach(t=>{const b=document.createElement('button');b.textContent=t.n;b.dataset.id=t.id;b.setAttribute('role','tab');$('#ttabs').append(b);
 const o=document.createElement('option');o.value=t.n;o.textContent=t.n;$('#oTpl').append(o);});
function setTpl(id){tpl=id;$$('#ttabs button').forEach(b=>{const on=b.dataset.id===id;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 $('#oTpl').value=T.find(t=>t.id===id).n;live();}
$('#ttabs').onclick=e=>e.target.dataset.id&&setTpl(e.target.dataset.id);
document.addEventListener('click',e=>{const s=e.target.dataset.sel,p=e.target.dataset.pv;
 if(s){setTpl(s);$('#modal').hidden=true;location.hash='#builder';}
 if(p){draw($('#mcv'),SAMPLE,p);$('#msel').dataset.sel=p;$('#modal').hidden=false;fit($('#mcv'));}
 const a=e.target.closest('[data-svc]');if(a)$('#oSvc').selectedIndex=+a.dataset.svc;});
$('#mx').onclick=()=>$('#modal').hidden=true;
// form
$$('[data-p]').forEach(i=>i.oninput=()=>{d[i.dataset.p]=i.value;live();});
function reps(){const root=$('#reps');root.innerHTML='';
 Object.keys(SCH).forEach(k=>{const[f,fields]=SCH[k];const fs=document.createElement('fieldset');fs.innerHTML=`<legend>${f}</legend>`;
  d[k].forEach((r,i)=>{const w=document.createElement('div');w.className='rep';
   w.innerHTML=fields.map(([key,l,ta])=>`<label>${l}${ta?`<textarea rows="3" data-k="${k}" data-i="${i}" data-f="${key}" maxlength="600">${esc(r[key])}</textarea>`:`<input data-k="${k}" data-i="${i}" data-f="${key}" maxlength="120" value="${esc(r[key])}">`}</label>`).join('')+(d[k].length>1?`<button type="button" class="mini x" data-rm="${k}:${i}">Remove</button>`:'');
   fs.append(w);});
  const add=document.createElement('button');add.type='button';add.className='mini';add.textContent='+ Add another';add.dataset.add=k;fs.append(add);root.append(fs);});}
$('#reps').addEventListener('input',e=>{const t=e.target;if(t.dataset.k){d[t.dataset.k][+t.dataset.i][t.dataset.f]=t.value;live();}});
$('#reps').addEventListener('click',e=>{const t=e.target;
 if(t.dataset.add){d[t.dataset.add].push({});reps();}
 if(t.dataset.rm){const[k,i]=t.dataset.rm.split(':');d[k].splice(+i,1);reps();live();}});
// PDF via print dialog
$('#dl').onclick=()=>{$('#printRoot').innerHTML=cv(data(),tpl);window.print();};
window.onafterprint=()=>$('#printRoot').innerHTML='';
// order (real channels only: WhatsApp / email; nothing is stored server-side)
$('#oform').onsubmit=e=>{e.preventDefault();
 const n=$('#oName').value.trim(),m=$('#oMail').value.trim(),err=$('#oErr');
 if(n.length<2){err.textContent='Please enter your name.';return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){err.textContent='Please enter a valid email address.';return}
 err.textContent='';
 const ref='ANM-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
 const msg=`Order ${ref}\nName: ${n}\nEmail: ${m}\nTemplate: ${$('#oTpl').value}\nService: ${$('#oSvc').value}\nNotes: ${$('#oNote').value.trim()||'—'}\n(I will send my CV details/PDF in this chat.)`;
 $('#ref').textContent=ref;
 $('#waLink').href='https://wa.me/923166687805?text='+encodeURIComponent(msg);
 $('#mailLink').href='mailto:anamaitech5@gmail.com?subject='+encodeURIComponent('CV Order '+ref)+'&body='+encodeURIComponent(msg);
 if(typeof gtag==='function')gtag('event','order_prepared',{template:$('#oTpl').value});
 $('#oform').hidden=true;const c=$('#conf');c.hidden=false;c.focus();};
// slider
const tr=$('#track'),n=tr.children.length;let si=0;
$('#dots').innerHTML='<i></i>'.repeat(n);
const go=i=>{si=(i+n)%n;tr.style.transform=`translateX(-${si*100}%)`;$$('#dots i').forEach((d,j)=>d.classList.toggle('on',j===si))};
$('#prev').onclick=()=>go(si-1);$('#next').onclick=()=>go(si+1);go(0);
// nav, reveal, counters
const h=$('#hdr');addEventListener('scroll',()=>h.classList.toggle('s',scrollY>40),{passive:true});
$('#burger').onclick=()=>{const o=$('#nav').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,t=+el.dataset.n,s=performance.now();
 const f=now=>{const p=Math.min((now-s)/1400,1);el.textContent=Math.floor((1-Math.pow(1-p,3))*t);p<1?requestAnimationFrame(f):el.textContent=t};requestAnimationFrame(f);co.unobserve(el)}),{threshold:.6});
$$('.cnt').forEach(e=>co.observe(e));
// init
reps();setTpl('t1');paintStatic();
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{paintStatic();live()},120)});
})();

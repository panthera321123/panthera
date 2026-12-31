// Shared by every demo: the Panthera bar, the feature list, the EN/BM switch, opening hours and the "what the shop gets" message.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang='en';const onLang=[];
const T=(en,bm)=>lang=='bm'?bm:en;
function setLang(l){lang=l;document.documentElement.lang=l=='bm'?'ms':'en';
 $$('[data-bm]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=l=='bm'?e.dataset.bm:e.dataset.en});
 $$('[data-bmph]').forEach(e=>{e.dataset.enph??=e.placeholder;e.placeholder=l=='bm'?e.dataset.bmph:e.dataset.enph});
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang==l));onLang.forEach(f=>f())}
// Everything runs on Penang time, wherever the visitor is
const now=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,+x.value]));return new Date(p.year,p.month-1,p.day,p.hour,p.minute)};
const DAY={en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],bm:['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu']};
const MON={en:['January','February','March','April','May','June','July','August','September','October','November','December'],bm:['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember']};
const clock=h=>{const m=Math.round(h*60)%1440,H=Math.floor(m/60),M=m%60;return `${H%12||12}${M?':'+String(M).padStart(2,'0'):''}\u00a0${lang=='bm'?(H<12?'pagi':H<14?'tengah hari':H<19?'petang':'malam'):(H<12?'am':'pm')}`};
const date=d=>`${DAY[lang][d.getDay()]}, ${d.getDate()} ${MON[lang][d.getMonth()]}`;
// hours: seven [open,close] pairs from Sunday, or null when closed
function openNow(H){const n=now(),h=n.getHours()+n.getMinutes()/60,t=H[n.getDay()];
 if(t&&h>=t[0]&&h<t[1])return T(`Open now, until ${clock(t[1])}`,`Dibuka hingga ${clock(t[1])}`);
 if(t&&h<t[0])return T(`Opens today at ${clock(t[0])}`,`Dibuka hari ini, ${clock(t[0])}`);
 for(let i=1;i<8;i++){const d=(n.getDay()+i)%7;if(H[d])return T(`Closed now, opens ${i==1?'tomorrow':DAY.en[d]} at ${clock(H[d][0])}`,`Tutup sekarang, dibuka ${i==1?'esok':DAY.bm[d]}, ${clock(H[d][0])}`)}}
const nextDays=(H,n=6)=>{const o=[],s=now();for(let i=0;o.length<n&&i<20;i++){const d=new Date(s.getFullYear(),s.getMonth(),s.getDate()+i),h=H[d.getDay()];if(h&&(i||s.getHours()<h[1]-2))o.push(d)}return o};
const press=(box,b)=>[...box.children].forEach(x=>x.setAttribute('aria-pressed',x==b));

const K=document.createElement('div');K.className='pk';K.innerHTML='<div class="pk-bar"></div><div class="pk-sheet" role="dialog" aria-modal="true" hidden><div class="pk-in"></div></div>';
let back=null;
const shut=()=>{$('.pk-sheet',K).hidden=true;document.documentElement.classList.remove('pk-lock');back?.focus({preventScroll:true})};
const sheet=(label,h)=>{back=document.activeElement;const s=$('.pk-sheet',K);s.setAttribute('aria-label',label);$('.pk-in',s).innerHTML=`<button class="pk-x" aria-label="Close">Close</button>${h}`;s.hidden=false;document.documentElement.classList.add('pk-lock');$('.pk-x',s).focus({preventScroll:true})};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// The moment that sells it: show the visitor the message the owner would receive
function owner(lines,note){sheet('What the shop owner gets',`<h2>This is what the owner gets.</h2><p>${note||'On a real site, this opens WhatsApp with the message ready to send.'}</p><div class="pk-msg">${lines.filter(Boolean).map(l=>`<div>${esc(l)}</div>`).join('')}</div><a class="pk-b" href="${waLink(`Hi Panthera! I tried the ${DEMO.n} demo and I want this on my website. My business is `)}">I want this on my website</a>`)}
const spot=id=>{const e=document.getElementById(id);if(!e)return;e.scrollIntoView({behavior:calm?'auto':'smooth',block:e.offsetHeight>innerHeight*.8?'start':'center'});e.classList.remove('pk-spot');void e.offsetWidth;e.classList.add('pk-spot');setTimeout(()=>e.classList.remove('pk-spot'),2600)};
let DEMO;
function kit(id,where){DEMO=DEMOS.find(d=>d.id==id);document.body.append(K);
 const pack=DEMO.b?BUILDS.find(b=>b.id==DEMO.b):PACKS[DEMO.p];
 $('.pk-bar',K).innerHTML=`<a href="../" aria-label="All Panthera demos"><b>PANTHERA</b><span>All demos</span></a><button id="pk-f">What's on this site</button><a class="pk-get" href="${waLink(`Hi Panthera! I like the ${DEMO.n} demo (${DEMO.t}). My business is `)}">Get one like this</a>`;
 $('#pk-f').onclick=()=>{const rows=DEMO.b?where.map(w=>({n:w[1],d:w[2],to:w[0],p:pack.n})):DEMO.f.map(f=>{const x=feat(f);return{n:x[1],d:x[2],to:where[f],p:PACKS[x[3]].n}});
  sheet("What's on this site",`<h2>${DEMO.n} is a demo.</h2><p>It isn't a real business, so the names and prices are samples. All of this together is ${DEMO.b?`the ${pack.n} build, quoted for you.`:`${pack.n}, ${pack.p}.`}</p><ul class="pk-l">${rows.map(r=>`<li><button data-to="${r.to}"><b>${r.n}</b><span>${r.d}</span><i>${DEMO.b?'Show me':r.p}</i></button></li>`).join('')}</ul><a class="pk-b" href="../#packages">See everything in each package</a>`)};
 K.onclick=e=>{const b=e.target.closest('[data-to]');if(b){shut();back=null;spot(b.dataset.to)}else if(e.target.closest('.pk-x')||e.target.classList.contains('pk-sheet'))shut()};
 addEventListener('keydown',e=>{if($('.pk-sheet',K).hidden)return;if(e.key=='Escape')shut();if(e.key=='Tab'){const f=$$('a,button',$('.pk-in',K)),a=f[0],z=f.at(-1);if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
 $$('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));setLang('en');
 const h=location.hash.slice(1);if(h&&h!='top')setTimeout(()=>spot(h),500)}

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let fa=false; const tr=(en,f)=>fa?f:en;
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};

/* particle logo */
const dc=$('#dots'),dx=dc.getContext('2d');let dots=[],W,H,mouse={x:-999,y:-999};
const shapes=[
 ['M244 168A84 83 0 1 0 155 274ZM207.5 193a43.5 43.5 0 1 0-87 0a43.5 43.5 0 1 0 87 0',0],
 ['M221 297A87 84 0 1 0 274 231ZM354 301a42 42 0 1 0-84 0a42 42 0 1 0 84 0',0],
 ['M82 380H142L354 114H298Z',0],['M336 161H385L421 114H372Z',1]].map(([d,a])=>[new Path2D(d),a]);
function build(){
  const r=dc.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);W=r.width;H=r.height;
  dc.width=W*d;dc.height=H*d;dx.setTransform(d,0,0,d,0,0);
  const k=W/380,probe=document.createElement('canvas').getContext('2d');dots=[];
  const step=W<420?6:7;
  for(let y=110;y<386;y+=step/k)for(let x=78;x<423;x+=step/k)for(const[p,a]of shapes)
    if(probe.isPointInPath(p,x,y,'evenodd')){const tx=(x-60)*k,ty=(y-82)*k;
      dots.push({tx,ty,x:calm?tx:Math.random()*W,y:calm?ty:Math.random()*H,vx:0,vy:0,a,s:step*.62});break}
  paint();
}
function paint(){
  const s=getComputedStyle(document.documentElement),ink=s.getPropertyValue('--ink'),acc=s.getPropertyValue('--acc');
  dx.clearRect(0,0,W,H);
  for(const p of dots){
    const mx=p.x-mouse.x,my=p.y-mouse.y,m=Math.hypot(mx,my);
    if(m<70&&m>0){p.vx+=mx/m*(70-m)*.06;p.vy+=my/m*(70-m)*.06}
    p.vx=(p.vx+(p.tx-p.x)*.03)*.85;p.vy=(p.vy+(p.ty-p.y)*.03)*.85;p.x+=p.vx;p.y+=p.vy;
    dx.fillStyle=p.a?acc:ink;dx.fillRect(p.x,p.y,p.s,p.s);
  }
}
let seen=true;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(dc);
(function loop(){if(seen)paint();requestAnimationFrame(loop)})();
dc.onpointermove=e=>{const r=dc.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}};
dc.onpointerleave=dc.onpointerup=()=>mouse={x:-999,y:-999};
dc.onpointerdown=e=>{dc.onpointermove(e);if(!calm)for(const p of dots){p.vx+=(Math.random()-.5)*34;p.vy+=(Math.random()-.5)*34}};
let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lastW){lastW=innerWidth;build()}});build();

/* scroll band */
$('#band').textContent='Percent %  صبر  Astraea %  Aqua %  '.repeat(6);
const band=()=>$('#band').style.transform=`translateX(${-(scrollY*.5)%900}px)`;
addEventListener('scroll',()=>{if(!calm)band()},{passive:true});

/* butterflies */
const fx=$('#fx'),fc=fx.getContext('2d');let flies=[],flying=false;
const art=['11...11','111.111','1111111','.11111.','.11.11.'];
function release(n,x=innerWidth/2,y=innerHeight*.8){
  if(calm)return;
  fx.width=innerWidth;fx.height=innerHeight;
  for(let i=0;i<n;i++)flies.push({x,y,vx:(Math.random()-.5)*6,vy:-2-Math.random()*4,t:Math.random()*9,l:240});
  if(!flying){flying=true;fly()}
}
function fly(){
  fc.clearRect(0,0,fx.width,fx.height);fc.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--acc');
  flies=flies.filter(f=>--f.l>0);
  for(const f of flies){f.t+=.3;f.x+=f.vx+Math.sin(f.t*.4)*2;f.y+=f.vy;f.vy*=.99;
    const flap=.35+Math.abs(Math.sin(f.t))*.65;fc.globalAlpha=Math.min(1,f.l/60);
    art.forEach((row,j)=>[...row].forEach((c,i)=>c==='1'&&fc.fillRect(f.x+(i-3)*4*flap,f.y+j*4,4*flap+.5,4)))}
  flies.length?requestAnimationFrame(fly):(flying=false,fc.clearRect(0,0,fx.width,fx.height));
}

/* desktop simulation */
const appList={Terminal:()=>'percent@astraea ~\n$ cat /etc/percent-release\nAstraea 0.1\n$ echo "patience is a virtue"\npatience is a virtue',
 Maia:()=>'Home\n  Documents/\n  Pictures/\n  Projects/percent-linux/',
 btop:()=>Array.from({length:6},(_,i)=>{const v=Math.random()*70+8|0;return`cpu${i} ${'▮'.repeat(v/6|0).padEnd(13,'▯')} ${v}%`}).join('\n'),
 Zen:()=>'percent linux\n\nYour system, down to the last percent.',
 Aqua:()=>'Installed apps\n  editor   pin\n  browser  latest\n  tool     track:stable'};
let cur=0,wins=[['Terminal','btop','Maia'],['Zen'],['Aqua'],[]],focus=0;
const desk=$('#desk');
function draw(){
  $('#ws').replaceChildren(...wins.map((_,i)=>{const b=el('button',i===cur?'on':'');b.setAttribute('aria-label','Workspace '+(i+1));b.onclick=()=>{cur=i;focus=0;draw()};return b}));
  desk.replaceChildren(...wins[cur].map((n,i)=>{
    const w=el('article','win'+(i===focus?' on':'')),h=el('header'),x=el('button',null,'✕'),body=el('div',null,appList[n]());
    w.dataset.app=n;h.append(el('span',null,n),x);x.setAttribute('aria-label','Close '+n);x.onclick=()=>{wins[cur].splice(i,1);focus=0;draw()};w.append(h,body);
    w.style.left=20+i*46+'px';w.style.top=20+i*56+'px';
    w.onpointerdown=()=>{focus=i;$$('.win').forEach(o=>o.classList.toggle('on',o===w))};
    h.onpointerdown=e=>{if(e.target===x||!desk.classList.contains('floating'))return;
      const ox=e.clientX-w.offsetLeft,oy=e.clientY-w.offsetTop;h.setPointerCapture(e.pointerId);
      h.onpointermove=m=>{w.style.left=Math.max(0,Math.min(desk.clientWidth-w.offsetWidth,m.clientX-ox))+'px';w.style.top=Math.max(0,Math.min(desk.clientHeight-w.offsetHeight,m.clientY-oy))+'px'};
      h.onpointerup=h.onpointercancel=()=>h.onpointermove=null};
    return w}));
}
function open(n){if(wins[cur].length<4){wins[cur].push(n);focus=wins[cur].length-1;draw()}$('#launcher').hidden=true}
function apps(q=''){$('#apps').replaceChildren(...Object.keys(appList).filter(n=>n.toLowerCase().includes(q.toLowerCase())).map(n=>{const b=el('button',null,n);b.onclick=()=>open(n);return b}))}
$('#launch').onclick=()=>{$('#cc').hidden=true;$('#launcher').hidden^=1;apps();$('#lq').value=''};
$('#lq').oninput=e=>apps(e.target.value);
$('#lq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#apps button')?.click()}};
$('#ccBtn').onclick=()=>{$('#launcher').hidden=true;$('#cc').hidden^=1};
const root=document.documentElement.style;
$('#gap').oninput=e=>root.setProperty('--gap',e.target.value+'px');
$('#round').oninput=e=>root.setProperty('--round',e.target.value+'px');
$('#op').oninput=e=>root.setProperty('--op',e.target.value/100);
const setFloat=v=>{$('#float').checked=v;desk.classList.toggle('floating',v)};
$('#float').onchange=e=>setFloat(e.target.checked);
setInterval(()=>{$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  $$('.win[data-app=btop] div').forEach(d=>d.textContent=appList.btop())},1500);
$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
let over=false;$('#screen').onpointerenter=()=>over=true;$('#screen').onpointerleave=()=>over=false;

const looks={soil:'Soil',rose:'Rose',aqua:'Aqua',paper:'Paper'};
function setLook(k){document.documentElement.dataset.look=k;store.set('look',k);
  $$('#looks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))}
for(const k in looks){const b=el('button',null,looks[k]);b.dataset.k=k;b.onclick=e=>{setLook(k);release(5,e.clientX,e.clientY)};$('#looks').append(b)}
setLook(looks[store.get('look')]?store.get('look'):'soil');draw();

/* aqua */
const pol={browser:'latest',editor:'pin:1.4',tool:'track:stable'};
const explain={latest:['offers the newest version and asks first','تازه‌ترین نسخه را پیشنهاد می‌دهد و اول می‌پرسد'],'track:stable':['follows the stable channel','کانال stable را دنبال می‌کند'],'pin:1.4':['stays on 1.4 until you change it','روی 1.4 می‌ماند تا خودت عوضش کنی']};
const out=$('#out');
function say(t){out.append(t+'\n');out.scrollTop=out.scrollHeight}
function policies(){$('#policies').replaceChildren(...Object.keys(pol).map(a=>{const r=el('div','policy');r.append(el('b',null,a));
  for(const p in explain){const b=el('button',null,p);b.dir='ltr';b.setAttribute('aria-pressed',pol[a]===p);b.onclick=()=>{pol[a]=p;policies();say(`# ${a}: ${tr(...explain[p])}`)};r.append(b)}return r}))}
policies();
const cmds={help:()=>'help  list  release  motto  butterfly  clear\n(web demo, not the real Aqua CLI)',
 list:()=>Object.entries(pol).map(([a,p])=>a.padEnd(10)+p).join('\n'),release:()=>'Percent Linux, Astraea 0.1\nbase: Debian 13 Trixie (amd64)',
 motto:()=>'Patience is a virtue.',butterfly:()=>{release(18);return'🦋'}};
$('#cmd').onsubmit=e=>{e.preventDefault();const v=$('#in').value.trim();$('#in').value='';if(!v)return;
  if(v==='clear'){out.textContent='';return}say('$ '+v);say(Object.hasOwn(cmds,v)?cmds[v]():tr('Unknown command. Type help.','دستور ناشناخته. help را بنویس.'))};
say('Type help to start.');

/* generations */
let gens=[{n:1},{n:2},{n:3}],at=2,msg=['Generation 3 is running.','نسل ۳ در حال اجراست.'];
function time(){$('#gens').replaceChildren(...gens.map((g,i)=>{const b=el('button','gen'+(i===at?' on':'')+(g.bad?' bad':''));
  b.append(el('b',null,g.n),el('span',null,g.bad?'broken':i===at?'active':'known good'));
  b.onclick=()=>{at=i;msg=g.bad?[`Generation ${g.n} is broken. Roll back.`,`نسل ${g.n} خراب است. برگرد.`]:[`Booted generation ${g.n}.`,`با نسل ${g.n} بوت شد.`];time()};return b}));
  $('#gmsg').textContent=tr(...msg);$('#gens .on')?.parentNode.scrollTo({left:$('#gens .on').offsetLeft-60,behavior:'smooth'})}
$('#upd').onclick=()=>{if(gens[at].bad){msg=['Roll back before updating.','قبل از به‌روزرسانی برگرد.']}else{const n=gens.at(-1).n+1;gens.push({n});if(gens.length>6)gens.shift();at=gens.length-1;msg=[`Updated. Generation ${n} is running.`,`به‌روز شد. نسل ${n} در حال اجراست.`]}time()};
$('#brk').onclick=()=>{gens[at].bad=true;msg=[`Generation ${gens[at].n} is broken. Your files are untouched.`,`نسل ${gens[at].n} خراب شد. فایل‌هایت دست‌نخورده‌اند.`];time()};
$('#back').onclick=()=>{let i=gens.findLastIndex((g,j)=>!g.bad&&j<at);if(i<0){msg=['No older healthy generation here.','نسل سالم قدیمی‌تری نیست.']}else{at=i;msg=[`Rolled back to generation ${gens[i].n}.`,`به نسل ${gens[i].n} برگشتی.`]}time()};
time();

/* baseline tasks, from docs/IMPLEMENTATION-ROADMAP.md */
const tasks=[['Debian 13 rootfs bootstrap script',1],['Separate Debian and Percent package manifests',1],['Release metadata for Astraea 0.1',1],['Shell syntax and manifest validation',1],['Release identity cross-check',1],['Locale and resolver setup',1],['Kernel script rejects missing config options',1],['Kernel checksums and provenance',1],['Rootfs validation script',1],['Kernel build script and CI workflow',1],['Architecture documents',1],['Reproducible rootfs build on CI',0],['Verified kernel package build',0],['Boot tests on VMs and hardware',0]];
tasks.forEach(([t,d])=>{const b=el('button',d?'done':'',d?'✓':'…');b.setAttribute('aria-label',t);b.onclick=()=>$('#task').textContent=t+' — '+(d?tr('done','انجام شده'):tr('not yet','هنوز نه'));$('#cells').append(b)});
const goal=Math.round(tasks.filter(t=>t[1]).length/tasks.length*100);
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();let v=calm?goal:0;(function up(){$('#pct').textContent=v+'%';if(v++<goal)setTimeout(up,18)})()},{threshold:.5}).observe($('#pct'));

/* copy, language, palette, keys */
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText($('#snip').textContent);b.textContent=tr('Copied','کپی شد')}catch{getSelection().selectAllChildren($('#snip'));b.textContent=tr('Selected, copy it','انتخاب شد، کپی کن')}setTimeout(()=>b.textContent=tr('Copy','کپی'),2000)};
const texts=$$('[data-fa]').map(e=>[e,e.textContent]);
function setLang(v){fa=v;const h=document.documentElement;h.lang=v?'fa':'en';h.dir=v?'rtl':'ltr';
  texts.forEach(([e,en])=>e.textContent=v?e.dataset.fa:en);$('#lang').textContent=v?'English':'فارسی';$('#copy').textContent=tr('Copy','کپی');$('#task').textContent='';time();store.set('fa',v?'1':'')}
$('#lang').onclick=()=>setLang(!fa);if(store.get('fa'))setLang(true);
const jumps=[['Showroom','#showroom'],['Aqua','#aqua'],['Rollback','#time'],['Build from source','#install'],['Back to top','#top']];
const actions=[...jumps.map(([n,h])=>[n,()=>$(h).scrollIntoView()]),...Object.entries(looks).map(([k,n])=>['Look: '+n,()=>setLook(k)]),['Release butterflies',()=>release(24)]];
function list(q=''){$('#pl').replaceChildren(...actions.filter(a=>a[0].toLowerCase().includes(q.toLowerCase())).map(([n,f])=>{const li=el('li'),b=el('button',null,n);b.onclick=()=>{$('#pal').close();f()};li.append(b);return li}))}
const palette=()=>{if($('#pal').open)return;list();$('#pq').value='';$('#pal').showModal()};
$('#palBtn').onclick=palette;$('#pq').oninput=e=>list(e.target.value);
$('#pq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('#pl button')?.click()}};
$('#pal').onclick=e=>{if(e.target===$('#pal'))$('#pal').close()};
addEventListener('keydown',e=>{
  if(e.target.matches('input,textarea')||$('#pal').open||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='/'){e.preventDefault();palette()}
  else if(e.key==='%')release(24);
  else if(over){
    if(e.key==='Enter'&&!e.target.matches('button,a')){open('Terminal')}
    else if(e.key==='q'){wins[cur].splice(focus,1);focus=0;draw()}
    else if(e.key==='f')setFloat(!$('#float').checked);
    else if('1234'.includes(e.key)){cur=e.key-1;focus=0;draw()}
  }
});

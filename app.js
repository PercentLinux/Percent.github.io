const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
let fa=store.get('lang')==='fa';const tr=(en,f)=>fa?f:en;
const redraw=[];
const texts=$$('[data-fa]:not(#floatsrc [data-fa])').map(e=>[e,e.innerHTML]);
function setLang(v){fa=v;const h=document.documentElement;h.lang=v?'fa':'en';h.dir=v?'rtl':'ltr';store.set('lang',v?'fa':'en');
  texts.forEach(([e,en])=>{if(v)e.textContent=e.dataset.fa;else e.innerHTML=en});
  $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.lang==='fa')===v));redraw.forEach(f=>f())}
$('#globe').onclick=()=>setLang(!fa);
$$('[data-lang]').forEach(b=>b.onclick=()=>setLang(b.dataset.lang==='fa'));

/* home: crosshairs, copy, generations */
if($('#glyphs')){
  const g=$('#glyphs');for(let i=0;i<14;i++){const s=el('span',null,['+','=','−','+'][i%4]);
    s.style.left=28+Math.random()*44+'%';s.style.top=12+Math.random()*52+'%';g.append(s)}
  if(!calm){setInterval(()=>{const s=g.children[Math.random()*g.children.length|0];s.style.left=20+Math.random()*60+'%';s.style.top=8+Math.random()*62+'%'},350);
    $('.hero').onpointermove=e=>{const r=e.currentTarget.getBoundingClientRect();$('#target').style.translate=`${(e.clientX-r.left-r.width/2)*.05}px ${(e.clientY-r.top-r.height/2)*.05}px`}}
}
if($('#copy'))$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText($('#snip').textContent);b.textContent=tr('Copied','کپی شد')}catch{getSelection().selectAllChildren($('#snip'));b.textContent=tr('Selected','انتخاب شد')}setTimeout(()=>b.textContent=tr('Copy','کپی'),2000)};
if($('#copy'))redraw.push(()=>$('#copy').textContent=tr('Copy','کپی'));
if($('#gens')){
  let gens=[{n:1},{n:2},{n:3}],at=2,msg=['Generation 3 is running.','نسل ۳ در حال اجراست.'];
  const show=()=>{$('#gens').replaceChildren(...gens.map((g,i)=>{const b=el('button','gen'+(i===at?' on':'')+(g.bad?' bad':''));
    b.append(el('b',null,g.n),el('span',null,g.bad?'broken':i===at?'active':'known good'));
    b.onclick=()=>{at=i;msg=g.bad?[`Generation ${g.n} is broken. Roll back.`,`نسل ${g.n} خراب است. برگرد.`]:[`Booted generation ${g.n}.`,`با نسل ${g.n} بوت شد.`];show()};return b}));$('#gmsg').textContent=tr(...msg)};
  $('#upd').onclick=()=>{if(gens[at].bad)msg=['Roll back before updating.','اول برگرد، بعد به‌روزرسانی کن.'];else{const n=gens.at(-1).n+1;gens.push({n});if(gens.length>4)gens.shift();at=gens.length-1;msg=[`Generation ${n} is running.`,`نسل ${n} در حال اجراست.`]}show()};
  $('#brk').onclick=()=>{gens[at].bad=true;msg=[`Generation ${gens[at].n} is broken. Your files are untouched.`,`نسل ${gens[at].n} خراب شد. فایل‌هایت دست‌نخورده‌اند.`];show()};
  $('#back').onclick=()=>{const i=gens.findLastIndex((g,j)=>!g.bad&&j<at);if(i<0)msg=['No older healthy generation.','نسل سالم قدیمی‌تری نیست.'];else{at=i;msg=[`Rolled back to generation ${gens[i].n}.`,`به نسل ${gens[i].n} برگشتی.`]}show()};
  redraw.push(show);show();
}

/* baseline tasks from docs/IMPLEMENTATION-ROADMAP.md */
const tasks=[['Debian 13 rootfs bootstrap script',1],['Separate Debian and Percent package manifests',1],['Release metadata for Astraea 0.1',1],['Shell syntax and manifest validation',1],['Release identity cross-check',1],['Locale and resolver setup',1],['Kernel script rejects missing config options',1],['Kernel checksums and provenance',1],['Rootfs validation script',1],['Kernel build script and CI workflow',1],['Architecture documents',1],['Reproducible rootfs build on CI',0],['Verified kernel package build',0],['Boot tests on VMs and hardware',0]];
const goal=Math.round(tasks.filter(x=>x[1]).length/tasks.length*100);
if($('#pct'))new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();let v=calm?goal:0;(function up(){$('#pct').textContent=v+'%';if(v++<goal)setTimeout(up,16)})()}).observe($('#pct'));
if($('#cells'))tasks.forEach(([n,d])=>{const b=el('button',d?'done':'',d?'✓':'·');b.setAttribute('aria-label',n);b.onclick=()=>$('#task').textContent=n+': '+(d?tr('done','انجام شده'):tr('not yet','هنوز نه'));$('#cells').append(b)});

/* versions: release letters */
if($('#chan')){
  const C={U:['Unstable','early, less tested','ناپایدار، کمتر آزموده'],T:['Testing','a candidate being validated','نامزد در حال بررسی'],S:['Stable','validated','تأییدشده']};
  const T={N:['New','substantial changes','تغییرهای اساسی'],L:['LTS','long maintenance','پشتیبانی بلندمدت'],M:['Mini','a small set of changes','تغییرهای محدود'],B:['Best','a curated set of features','گلچین قابلیت‌ها'],P:['Popular','commonly requested choices','انتخاب‌های پرطرفدار']};
  let c='U',k='N';
  const show=()=>{for(const [id,map,cur,set] of [['#chan',C,c,v=>c=v],['#type',T,k,v=>k=v]])
      $(id).replaceChildren(...Object.keys(map).map(x=>{const b=el('button',null,`${x} ${map[x][0]}`);b.setAttribute('aria-pressed',x===cur);b.onclick=()=>{set(x);show()};return b}));
    $('#label').textContent=`1.0.0 ${c} ${k}`;$('#meaning').textContent=`${C[c][0]}: ${C[c][fa?2:1]}. ${T[k][0]}: ${T[k][fa?2:1]}.`};
  redraw.push(show);show();
}

/* apps: Aqua */
if($('#policies')){
  const pol={browser:'latest',editor:'pin:1.4',tool:'track:stable'},opts=['latest','track:stable','pin:1.4'],out=$('#out');
  const say=s=>{out.append(s+'\n');out.scrollTop=out.scrollHeight};
  const show=()=>$('#policies').replaceChildren(...Object.keys(pol).map(a=>{const r=el('div','policy');r.dir='ltr';r.append(el('b',null,a));
    for(const p of opts){const b=el('button',null,p);b.setAttribute('aria-pressed',pol[a]===p);b.onclick=()=>{pol[a]=p;show();say(`# ${a} -> ${p}`)};r.append(b)}return r}));
  const cmds={help:()=>'help  list  release  motto  clear\n(web demo, not the real Aqua CLI)',list:()=>Object.entries(pol).map(([a,p])=>a.padEnd(10)+p).join('\n'),release:()=>'Percent Linux 0.1 Astraea\nbase: Debian 13 Trixie (amd64)',motto:()=>'Patience is a virtue.'};
  $('#term').onsubmit=e=>{e.preventDefault();const v=$('#in').value.trim();$('#in').value='';if(!v)return;if(v==='clear'){out.textContent='';return}say('$ '+v);say(Object.hasOwn(cmds,v)?cmds[v]():'unknown command, type help')};
  say('Type help to start.');show();
}

/* showroom: floating frame, lightbox, desktop simulation */
if($('#float')){
  const src=$$('#floatsrc>div');let i=0;
  const next=()=>{const s=src[i%src.length],shot=s.firstElementChild.cloneNode(true);
    $('#fshot').replaceChildren(shot);engrave($('#fshot'));$('#fname').textContent=s.dataset.name;
    $('#fcap').textContent=(fa?s.dataset.fa:s.dataset.en)+' = =:+=:=- ++ -+';$('#fframe').href='#d-'+s.dataset.name.slice(0,-4)};
  next();redraw.push(next);if(!calm)setInterval(()=>{if(scrollY<innerHeight){i++;next()}},4200);
  $$('.zoom').forEach(b=>b.onclick=()=>{const s=b.firstElementChild.cloneNode(true);$('#lightbox').replaceChildren(s);$('#light').showModal();engrave($('#lightbox'))});

  const apps={Terminal:'percent@astraea ~\n$ cat /etc/percent-release\nAstraea 0.1\n$ echo "patience is a virtue"\npatience is a virtue',Maia:'Home\n  Documents/\n  Pictures/\n  Projects/percent-linux/',btop:'cpu0 ▮▮▮▯▯▯▯▯ 31%\ncpu1 ▮▮▯▯▯▯▯▯ 22%\ncpu2 ▮▮▮▮▮▯▯▯ 60%\ncpu3 ▮▯▯▯▯▯▯▯  9%',Zen:'percent linux\n\nPatience is a virtue.'};
  let cur=0,focus=0,ws=[['Terminal','btop','Maia'],['Zen'],[],[]];const desk=$('#desk');
  const draw=()=>{
    $('#ws').replaceChildren(...ws.map((_,n)=>{const b=el('button',n===cur?'on':'');b.setAttribute('aria-label','Workspace '+(n+1));b.onclick=()=>{cur=n;focus=0;draw()};return b}));
    desk.replaceChildren(...ws[cur].map((n,j)=>{const w=el('article','win'+(j===focus?' on':'')),h=el('header'),x=el('button',null,'✕');x.setAttribute('aria-label','Close '+n);
      x.onclick=()=>{ws[cur].splice(j,1);focus=0;draw()};h.append(el('span',null,n),x);w.append(h,el('div',null,apps[n]));
      w.style.left=20+j*40+'px';w.style.top=20+j*60+'px';w.onpointerdown=()=>{focus=j;$$('.win').forEach(o=>o.classList.toggle('on',o===w))};
      h.onpointerdown=e=>{if(e.target===x||!desk.classList.contains('floating'))return;const ox=e.clientX-w.offsetLeft,oy=e.clientY-w.offsetTop;h.setPointerCapture(e.pointerId);
        h.onpointermove=m=>{w.style.left=Math.max(0,Math.min(desk.clientWidth-w.offsetWidth,m.clientX-ox))+'px';w.style.top=Math.max(0,Math.min(desk.clientHeight-w.offsetHeight,m.clientY-oy))+'px'};
        h.onpointerup=h.onpointercancel=()=>h.onpointermove=null};
      return w}))};
  $('#apps').replaceChildren(...Object.keys(apps).map(n=>{const b=el('button',null,n);b.onclick=()=>{if(ws[cur].length<4){ws[cur].push(n);focus=ws[cur].length-1;draw()}$('#apps').hidden=true};return b}));
  $('#launch').onclick=()=>$('#apps').hidden^=1;$('#flt').onclick=()=>desk.classList.toggle('floating');
  const clock=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});clock();setInterval(clock,5000);draw();
}
setLang(fa);

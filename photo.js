/* Mosaic dithering. Photos are dithered in tiles; hover or focus shows the real picture. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DARK=[7,6,6],LIGHT=[232,220,200];
const B=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
const cache={};
const load=s=>cache[s]||(cache[s]=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s}));
function cover(x,img,W,H){const k=Math.max(W/img.width,H/img.height),w=img.width*k,h=img.height*k;x.drawImage(img,(W-w)/2,(H-h)/2,w,h)}
function make(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;return c}
function palette(img,W,H){const c=make(W,H),q=c.getContext('2d');cover(q,img,W,H);const d=q.getImageData(0,0,W,H),p=d.data;for(let i=0;i<p.length;i+=4){const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255;for(let k=0;k<3;k++)p[i+k]=Math.round(DARK[k]*(1-l)+LIGHT[k]*l)}q.putImageData(d,0,0);return c}
/* one dithered copy: tiles with different dot sizes */
function dithered(img,W,H){
  const out=make(W,H),o=out.getContext('2d');cover(o,img,W,H);
  const d=o.getImageData(0,0,W,H),p=d.data,tw=Math.ceil(W/3),th=Math.ceil(H/3),sizes=[2,1,2,1,1,2,2,1,2];
  for(let ty=0;ty<3;ty++)for(let tx=0;tx<3;tx++){
    const s=sizes[ty*3+tx];
    for(let y=ty*th;y<Math.min(H,(ty+1)*th);y+=s)for(let x=tx*tw;x<Math.min(W,(tx+1)*tw);x+=s){
      const i=(y*W+x)*4,l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255;
      const c=Math.pow(l,.9)*1.15>(B[((y/s|0)%8)*8+(x/s|0)%8]+.5)/64?LIGHT:DARK;
      for(let j=y;j<Math.min(H,y+s);j++)for(let k=x;k<Math.min(W,x+s);k++){const n=(j*W+k)*4;p[n]=c[0];p[n+1]=c[1];p[n+2]=c[2]}
    }
  }
  o.putImageData(d,0,0);return out;
}
async function photo(c){
  const src=c.dataset.src,img=await load(src);if(c.dataset.src!==src||!c.clientWidth)return;
  const W=Math.min(1200,Math.round(c.clientWidth)),H=Math.round(c.clientHeight);c.width=W;c.height=H;
  const x=c.getContext('2d'),dots=dithered(img,W,H),real=palette(img,W,H);let p=0,goal=0,run=false;
  /* reveal tile by tile */
  const order=[4,1,7,3,5,0,8,2,6];
  const paint=()=>{x.drawImage(dots,0,0);const tw=Math.ceil(W/3),th=Math.ceil(H/3);
    order.forEach((t,n)=>{if(p*9<=n)return;x.save();x.beginPath();x.rect(t%3*tw,(t/3|0)*th,tw,th);x.clip();cover(x,real,W,H);x.restore()})};
  const step=()=>{p=calm?goal:Math.max(0,Math.min(1,p+(goal>p?.07:-.07)));paint();run=p!==goal;if(run)requestAnimationFrame(step)};
  const to=g=>{goal=g;if(!run){run=true;step()}};
  c.onpointerenter=e=>{if(e.pointerType==='mouse')to(1)};c.onpointerleave=e=>{if(e.pointerType==='mouse')to(0)};c.onfocus=()=>{if(c.matches(':focus-visible'))to(1)};c.onblur=()=>to(0);c.onclick=()=>to(goal?0:1);
  paint();
  /* the showroom viewer resolves to the real screenshot and stays */
  if(c.hasAttribute('data-clear')){c.onpointerenter=c.onpointerleave=c.onfocus=c.onblur=c.onclick=null;to(1)}
}
window.dither=photo;
const see=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){see.unobserve(e.target);photo(e.target)}}),{rootMargin:'200px'});
document.querySelectorAll('canvas.photo:not(#view)').forEach(c=>see.observe(c));

/* section dividers */
function strips(){document.querySelectorAll('canvas.dither').forEach(c=>{const s=4,W=c.width=Math.ceil(c.clientWidth/s),H=c.height=Math.ceil(c.clientHeight/s),x=c.getContext('2d');x.fillStyle=`rgb(${LIGHT})`;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(Math.pow(j/H,2)*.8>(B[(j%8)*8+i%8]+.5)/64)x.fillRect(i,j,1,1);c.style.imageRendering='pixelated'})}
strips();

/* hero: the abbey is already dithered; its tiles can be touched and shuffled */
const m=document.getElementById('mosaic');
if(m)load(m.dataset.src).then(img=>{
  const x=m.getContext('2d'),xs=[0,245,491,736],ys=[0,184,368,552,736,920],real=palette(img,736,920);m.width=736;m.height=920;
  const tiles=[];for(let j=0;j<5;j++)for(let i=0;i<3;i++)tiles.push({x:xs[i],y:ys[j],w:xs[i+1]-xs[i],h:ys[j+1]-ys[j],from:j*3+i,k:calm?0:1+Math.random()});
  const tiny=make(64,64),tx=tiny.getContext('2d');let run=false,hover=null;
  function paint(){
    let moving=false;
    for(const t of tiles){
      const src=tiles[t.from],size=1+Math.round(Math.min(1,t.k)*22);
      if(size>1){const w=Math.max(1,Math.round(t.w/size)),h=Math.max(1,Math.round(t.h/size));tiny.width=w;tiny.height=h;
        tx.drawImage(real,src.x,src.y,src.w,src.h,0,0,w,h);x.imageSmoothingEnabled=false;x.drawImage(tiny,0,0,w,h,t.x,t.y,t.w,t.h)}
      else x.drawImage(real,src.x,src.y,src.w,src.h,t.x,t.y,t.w,t.h);
      const goal=t===hover?.35:0;if(Math.abs(t.k-goal)>.02){t.k+=Math.sign(goal-t.k)*.05;moving=true}else t.k=goal;
    }
    run=moving;if(run)requestAnimationFrame(paint);
  }
  const go=()=>{if(!run){run=true;requestAnimationFrame(paint)}};
  m.onpointermove=e=>{const r=m.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*736,py=(e.clientY-r.top)/r.height*920;
    const t=tiles.find(t=>px>=t.x&&px<t.x+t.w&&py>=t.y&&py<t.y+t.h);if(t!==hover){hover=t;go()}};
  m.onpointerleave=m.onpointerup=()=>{hover=null;go()};
  let back;
  m.onclick=()=>{clearTimeout(back);const o=tiles.map(t=>t.from).sort(()=>Math.random()-.5);tiles.forEach((t,i)=>{t.from=o[i];t.k=calm?0:.8});go();
    back=setTimeout(()=>{tiles.forEach((t,i)=>{t.from=i;t.k=calm?0:.8});go()},1600)};
  paint();go();
});
let w=innerWidth;addEventListener('resize',()=>{if(w===innerWidth)return;w=innerWidth;strips();document.querySelectorAll('canvas.photo').forEach(photo)});
})();

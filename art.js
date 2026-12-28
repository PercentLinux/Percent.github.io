/* Line engraving: one hidden WebGL canvas paints every .engrave canvas. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl=document.createElement('canvas').getContext('webgl',{premultipliedAlpha:false,preserveDrawingBuffer:true});
const imgs={},tex={};
const load=n=>imgs[n]||(imgs[n]=new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=`assets/art/${n}.png`}));
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let prog,U={};
if(gl){
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
  prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x+1.,1.-p.y)*.5;gl_Position=vec4(p,0,1);}'));
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 v;
  uniform sampler2D a,b;uniform vec2 res,sa,oa,sb,ob,mouse;uniform float time,fig,period;uniform vec3 ink,accent;uniform float tinted;
  float inside(vec2 u){return step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);}
  void main(){
    vec2 px=v*res;float d=distance(px,mouse);
    float lens=smoothstep(110.,0.,d);
    px.y+=sin(d*.13-time*5.)*lens*4.;
    vec2 q=px/res;
    vec2 ua=q*sa+oa;vec4 s=texture2D(a,ua);float l=s.r,al=s.a*inside(ua);
    if(fig>.5){vec2 ub=q*sb+ob;vec4 f=texture2D(b,ub);float m=f.a*inside(ub);l=mix(l,f.r,m);al=max(al,m);}
    float y=px.y+sin(px.x*.035+time*.7)*1.6-l*period*1.3;
    float w=abs(fract(y/period)-.5)*2.;
    float t=clamp(l*1.08+lens*.12,0.,1.);
    float on=(1.-smoothstep(t-.2,t+.2,w))*step(.035,l)*al;
    vec3 c=mix(ink,accent,tinted*smoothstep(.45,.9,v.x)*smoothstep(.75,0.,v.y));
    gl_FragColor=vec4(c,on);
  }`));
  gl.linkProgram(prog);gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const p=gl.getAttribLocation(prog,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
  for(const n of ['a','b','res','sa','oa','sb','ob','mouse','time','fig','period','ink','accent','tinted'])U[n]=gl.getUniformLocation(prog,n);
  gl.uniform1i(U.a,0);gl.uniform1i(U.b,1);
}
function bind(unit,name,img){
  gl.activeTexture(gl.TEXTURE0+unit);
  if(!tex[name]){tex[name]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex[name]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);}
  else gl.bindTexture(gl.TEXTURE_2D,tex[name]);
}
/* uv transform that fits an image into a box; ax/ay place it */
function fit(W,H,i,mode,zoom=1,ax=.5,ay=.5){
  const k=(mode==='cover'?Math.max:Math.min)(W/i.width,H/i.height)*zoom,w=i.width*k,h=i.height*k;
  return [[W/w,H/h],[-(W-w)*ax/w,-(H-h)*ay/h]];
}
const items=new Map();
async function mount(c){
  if(items.has(c))return;
  const it={c,mouse:[-999,-999],seen:false,dirty:true};items.set(c,it);
  it.img=await load(c.dataset.art);if(c.dataset.figure)it.figure=await load(c.dataset.figure);
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();it.mouse=[e.clientX-r.left,e.clientY-r.top];it.dirty=true});
  c.addEventListener('pointerleave',()=>{it.mouse=[-999,-999];it.dirty=true});
  see.observe(c);
}
const see=new IntersectionObserver(es=>es.forEach(e=>{const it=items.get(e.target);it.seen=e.isIntersecting;it.dirty=true}),{rootMargin:'100px'});
function draw(it,time){
  const c=it.c,W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;
  const d=Math.min(devicePixelRatio,2),w=Math.round(W*d),h=Math.round(H*d);
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  const x=c.getContext('2d');x.clearRect(0,0,w,h);
  if(!gl){const i=it.figure||it.img,[s,o]=fit(w,h,i,c.dataset.fit);x.globalAlpha=.6;x.drawImage(i,-o[0]/s[0]*w,-o[1]/s[1]*h,w/s[0],h/s[1]);return}
  const g=gl.canvas;if(g.width<w)g.width=w;if(g.height<h)g.height=h;
  gl.viewport(0,g.height-h,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  bind(0,c.dataset.art,it.img);let [s,o]=fit(W,H,it.img,c.dataset.fit,1,.5,c.dataset.art==='sky'?1:.5);
  gl.uniform2fv(U.sa,s);gl.uniform2fv(U.oa,o);
  gl.uniform1f(U.fig,it.figure?1:0);
  if(it.figure){bind(1,c.dataset.figure,it.figure);[s,o]=fit(W,H,it.figure,'contain',W<700?.9:1,W<700?1:.72,.86);gl.uniform2fv(U.sb,s);gl.uniform2fv(U.ob,o)}
  gl.uniform2f(U.res,W,H);gl.uniform2fv(U.mouse,it.mouse);gl.uniform1f(U.time,time);
  gl.uniform1f(U.period,c.hasAttribute('data-still')?Math.max(2.2,Math.min(4,W/90)):4.2);
  gl.uniform3fv(U.ink,hex(c.dataset.color||'#cdc5b9'));gl.uniform3fv(U.accent,hex(c.dataset.accent||'#cdc5b9'));
  gl.uniform1f(U.tinted,c.dataset.accent?1:0);
  gl.drawArrays(gl.TRIANGLES,0,3);
  x.drawImage(g,0,0,w,h,0,0,w,h);
}
let last=0;
function loop(ms){
  requestAnimationFrame(loop);
  if(ms-last<40)return;last=ms;
  for(const it of items.values()){
    if(!it.img||!it.seen)continue;
    const live=!calm&&!it.c.hasAttribute('data-still');
    if(live||it.dirty){draw(it,calm?0:ms/1000);it.dirty=false}
  }
}
requestAnimationFrame(loop);
addEventListener('resize',()=>items.forEach(i=>i.dirty=true));
window.engrave=root=>(root||document).querySelectorAll('canvas.engrave').forEach(c=>{if(!c.closest('#floatsrc'))mount(c)});
engrave();
})();

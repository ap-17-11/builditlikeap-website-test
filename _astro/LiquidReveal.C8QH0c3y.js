import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{t as n}from"./jsx-runtime.DeJmsdMv.js";var r=e(t(),1),i=n(),a=`#FFB35C`,o=210,s=.012,c=.72,l=1,u=.13,d=.44,f=(e,t,n)=>`rgb(${e.map((e,r)=>Math.round(e+(t[r]-e)*n)).join(`, `)})`,p=[255,179,92];function m(){let e=(0,r.useRef)(null),t=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let n=e.current,r=t.current;if(!n||!r)return;let i=document.createElement(`canvas`),m=document.createElement(`canvas`),h=r.getContext(`2d`),g=i.getContext(`2d`),_=m.getContext(`2d`);if(!h||!g||!_)return;let v=Math.min(window.devicePixelRatio||1,1.75),y=f(p,[0,0,0],.3),b=f(p,[255,255,255],.15),x={x:0,y:0,sx:0,sy:0,psx:0,psy:0,active:!1},S=0,C=0,w=1,T=0,E=0,D=()=>{let e=n.getBoundingClientRect();S=Math.max(1,Math.floor(e.width)),C=Math.max(1,Math.floor(e.height));let t=Math.min(v,2400/S),a=Math.min(v,1600/C);w=d+.56*Math.max(0,Math.min(1,(S-380)/520));for(let e of[r,i,m])e.width=Math.max(1,Math.floor(S*t)),e.height=Math.max(1,Math.floor(C*a));for(let e of[h,g,_])e.setTransform(t,0,0,a,0,0)};D();let O=new ResizeObserver(D);O.observe(n);let k=e=>{let t=n.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top;x.active||Object.assign(x,{sx:r,sy:i,psx:r,psy:i}),x.x=r,x.y=i,x.active=!0},A=()=>{x.active=!1};window.addEventListener(`pointermove`,k,{passive:!0}),window.addEventListener(`pointerdown`,k,{passive:!0}),n.addEventListener(`pointerleave`,A);let j=()=>{if(!x.active)return;x.sx+=(x.x-x.sx)*u,x.sy+=(x.y-x.sy)*u;let e=x.sx-x.psx,t=x.sy-x.psy,n=Math.max(1,Math.ceil(Math.hypot(e,t)/4));g.globalCompositeOperation=`source-over`;for(let r=0;r<=n;r++){let i=r/n,a=x.psx+e*i+Math.sin(T*.004+r*.6)*4*l*w,s=x.psy+t*i+Math.cos(T*.004+r*.6)*4*l*w,u=o*w*(.72+.28*Math.sin(T*.008+r*.5)),d=g.createRadialGradient(a,s,0,a,s,u);d.addColorStop(0,`rgba(255,255,255,0.85)`),d.addColorStop(c,`rgba(255,255,255,0.3)`),d.addColorStop(1,`rgba(255,255,255,0)`),g.fillStyle=d,g.beginPath(),g.arc(a,s,u,0,Math.PI*2),g.fill()}x.psx=x.sx,x.psy=x.sy},M=e=>{let t=T*4e-4*l,n=S*(.5+.26*Math.sin(t)),r=C*(.5+.26*Math.cos(t*1.3)),i=e.createRadialGradient(n,r,0,S*.5,C*.5,Math.hypot(S,C)*.72);i.addColorStop(0,b),i.addColorStop(.5,a),i.addColorStop(1,y),e.fillStyle=i,e.fillRect(0,0,S,C);let o=e.createRadialGradient(S/2,C/2,Math.min(S,C)*.2,S/2,C/2,Math.hypot(S,C)*.7);o.addColorStop(0,`rgba(0,0,0,0)`),o.addColorStop(1,`rgba(0,0,0,0.20)`),e.fillStyle=o,e.fillRect(0,0,S,C)},N=()=>{T+=16,g.globalCompositeOperation=`destination-out`,g.fillStyle=`rgba(0,0,0,${s})`,g.fillRect(0,0,S,C),j(),_.globalCompositeOperation=`source-over`,_.clearRect(0,0,S,C),M(_),_.globalCompositeOperation=`destination-in`,_.drawImage(i,0,0,S,C),h.clearRect(0,0,S,C),h.drawImage(m,0,0,S,C),E=I?requestAnimationFrame(N):0},P=!0,F=!1,I=!0,L=()=>{I=P&&!F,I&&!E&&(E=requestAnimationFrame(N))},R=new IntersectionObserver(([e])=>{P=e.isIntersecting,L()});R.observe(n);let z=n.closest(`.fsec`),B=e=>{F=e.detail,L()};return z?.addEventListener(`flowcover`,B),E=requestAnimationFrame(N),()=>{O.disconnect(),window.removeEventListener(`pointermove`,k),window.removeEventListener(`pointerdown`,k),n.removeEventListener(`pointerleave`,A),R.disconnect(),z?.removeEventListener(`flowcover`,B),cancelAnimationFrame(E)}},[]),(0,i.jsx)(`div`,{ref:e,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`},children:(0,i.jsx)(`canvas`,{ref:t,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`}})})}var h=`
const float T = 0.38;
vec3 field(vec2 p) {
  float f = 0.0; vec2 g = vec2(0.0);
  for (int i = 0; i < 64; i++) {
    if (i >= uN) break;
    vec4 c = uP[i];
    vec2 d = p - c.xy;
    float q = dot(d, d) / (c.z * c.z);
    if (q < 1.0) { float u = 1.0 - q; f += c.w * u * u * u; g -= 6.0 * c.w * u * u * d / (c.z * c.z); }
  }
  return vec3(f, g);
}`,g=e=>e*e*(3-2*e);function _(e){let t=[],n={x:0,y:0},r={x:0,y:0},i=new Float32Array(256),a={x0:0,y0:0,x1:0,y1:0},o=0,s=0,c=-1e9,l=0,u=null,d=null,f=null,p=e.margin??40,m=e.reduce?Math.min(e.life,600):e.life,h=(i,a,o)=>{o-c>1500&&(r.x=i,r.y=a,t.length=0),n.x=i,n.y=a,c=o,e.wake()},_=t=>{if(e.mouseOnly&&t.pointerType!==`mouse`)return;let n=e.host.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;r<-p||i<-p||r>n.width+p||i>n.height+p||(d?f=[r,i]:(u=null,h(r,i,performance.now())))};return addEventListener(`pointermove`,_,{passive:!0}),addEventListener(`pointerdown`,_,{passive:!0}),{P:i,box:a,startSweep(t,n){c>-1e8||(u={start:performance.now(),ms:t,path:n},e.wake())},setAuto(t){d=t,t?e.wake():f&&h(f[0],f[1],performance.now())},step(f){let{w:p,h:_,scale:v}=e.size(),y=Math.min(.05,l?(f-l)/1e3:.016);if(l=f,d){let[e,t]=d(f,p,_);h(e,t,f)}else if(u){let e=(f-u.start)/u.ms;if(e>=1)u=null;else{let[t,n]=u.path(g(e),p,_);h(t,n,f)}}let b=1-Math.exp(-y*20),x=r.x,S=r.y;r.x+=(n.x-r.x)*b,r.y+=(n.y-r.y)*b,s+=(Math.hypot(r.x-x,r.y-S)/Math.max(y,.001)-s)*.2;let C=f-c<650;if(o=C?Math.min(1,o+y*6):Math.max(0,o-y*1.5),!C&&t.length){let e=1-Math.exp(-y*2.6);for(let n of t)n.x+=(r.x-n.x)*e,n.y+=(r.y-n.y)*e}let w=e.radius*v,T=Math.min(26,Math.max(9,s*m/1e3/51.2)),E=t[t.length-1];if(C&&o>.05){let e=E?Math.hypot(r.x-E.x,r.y-E.y):1e9;if(e>=T){if(E&&e>T*1.6){let n=t[t.length-2]??E,i=E,a={x:r.x,y:r.y},o={x:r.x+(r.x-E.x)*.5,y:r.y+(r.y-E.y)*.5},s=Math.min(24,Math.ceil(e/T)),c=(e,t,n,r,i)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i),l=E.x,u=E.y;for(let e=1;e<s;e++){let r=e/s,d=c(n.x,i.x,a.x,o.x,r),p=c(n.y,i.y,a.y,o.y,r);t.push({x:d,y:p,t:E.t+(f-E.t)*r,len:Math.hypot(d-l,p-u)}),l=d,u=p}t.push({x:r.x,y:r.y,t:f,len:Math.hypot(r.x-l,r.y-u)})}else t.push({x:r.x,y:r.y,t:f,len:e>1e8?T:e});for(;t.length>63;)t.shift()}}for(;t.length&&f-t[0].t>=m;)t.shift();let D=g(o),O=0,k=1e9,A=1e9,j=-1e9,M=-1e9,N=(e,t,n,r)=>{r<.01||(i[O*4]=e,i[O*4+1]=t,i[O*4+2]=n,i[O*4+3]=r,O++,k=Math.min(k,e-n),A=Math.min(A,t-n),j=Math.max(j,e+n),M=Math.max(M,t+n))},P=2.1*w,F=0,I=-1,L=Array(t.length);for(let e=t.length-1,n=r.x,i=r.y;e>=0;e--)F+=Math.hypot(n-t[e].x,i-t[e].y),n=t[e].x,i=t[e].y,L[e]=F,F>P&&I<0&&(I=e);I>=0&&(t.splice(0,I+1),L.splice(0,I+1));for(let e=0;e<t.length&&O<63;e++){let n=t[e],r=Math.max(0,1-(f-n.t)/m),i=1-g(Math.min(1,Math.max(0,(L[e]-P*.5)/(P*.5)))),a=1+.16*Math.sin(L[e]*.045+f*.004);N(n.x,n.y,w,Math.min(2.2,n.len/(.914*w))*1.05*(.6+.4*r)*i*a*D)}return N(r.x,r.y,w,.95*D),O===0?(l=0,0):(a.x0=Math.max(0,k-36),a.y0=Math.max(0,A-36),a.x1=Math.min(p,j+36),a.y1=Math.min(_,M+36),O)},destroy(){removeEventListener(`pointermove`,_),removeEventListener(`pointerdown`,_)}}}var v=`#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,y=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uCss;
uniform float uDpr;
uniform float uTime;
uniform int uN;
uniform vec4 uP[64];
uniform sampler2D uText;
out vec4 o;

${h}
float ink(vec2 p) { return texture(uText, p / uCss).a; }

// slow ink in water: warm smoke that drifts, a little hotter in some places than others
vec3 smoke(vec2 p) {
  vec2 q = p * 0.0105;
  float t = uTime;
  float a = sin(q.x * 3.1 + t * 0.55 + sin(q.y * 2.3 - t * 0.4) * 1.7);
  float b = sin(q.y * 2.7 - t * 0.45 + sin(q.x * 2.1 + t * 0.35) * 1.5);
  float c = sin((q.x + q.y) * 2.2 + t * 0.3 + a * 1.3);
  float m = 0.5 + 0.5 * (a * 0.4 + b * 0.35 + c * 0.25);
  vec3 deep = vec3(0.86, 0.1, 0.04), mid = vec3(1.0, 0.4, 0.04), hot = vec3(1.0, 0.8, 0.36);
  vec3 col = mix(deep, mid, smoothstep(0.1, 0.5, m));
  col = mix(col, hot, smoothstep(0.55, 0.95, m) * 0.9);
  col = mix(col, vec3(0.96, 0.14, 0.36), smoothstep(0.5, 0.95, 0.5 + 0.5 * b) * 0.5 * (1.0 - smoothstep(0.5, 0.9, m)));
  return col;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  // the edge is never quite still: a slow, small swell
  vec2 pw = p + 5.0 * vec2(sin(p.y * 0.031 + uTime * 1.3), sin(p.x * 0.027 - uTime * 1.1));
  vec3 F = field(pw);
  float f = F.x;
  float aa = max(fwidth(f), 1e-4);
  float cov = smoothstep(T - aa, T + aa, f);

  // outside: a faint warm glow that leans in toward the liquid
  float halo = smoothstep(T * 0.2, T, f) * 0.22;
  if (cov <= 0.0) { o = vec4(vec3(1.0, 0.34, 0.0) * halo, halo); return; }

  // the glass: a soft dome, steepest at the rim
  vec3 N = normalize(vec3(-F.yz * 26.0, 1.0));
  float t = f - T;

  // the smoke and the headline are seen through it, bent a little at the rim
  vec2 bend = -N.xy * 16.0;
  vec3 body = smoke(p + bend);
  vec3 L = normalize(vec3(-0.45, -0.65, 0.62));
  float diff = dot(N, L);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(N, H), 0.0), 60.0);
  float fres = pow(1.0 - N.z, 2.0);
  vec3 lit = body * (0.9 + 0.2 * diff) + vec3(1.0, 0.95, 0.88) * (spec * 0.9 + fres * 0.5);
  lit *= 1.0 - 0.18 * (1.0 - N.z) * (0.5 + 0.5 * N.y);

  vec3 t3 = vec3(ink(p + bend * 0.5 * 0.94), ink(p + bend * 0.5), ink(p + bend * 0.5 * 1.06));
  lit = mix(lit, vec3(0.07, 0.045, 0.03), t3 * 0.96);

  // a thin bright line along the rim
  lit += (1.0 - smoothstep(0.0, 0.07, t)) * 0.2;

  o = vec4(lit * cov + vec3(1.0, 0.34, 0.0) * halo * (1.0 - cov), cov + halo * (1.0 - cov));
}`;function b({onFail:e}){let t=(0,r.useRef)(null),n=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let r=t.current,i=n.current;if(!r||!i)return;let a=i.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!a){e();return}let o=r.closest(`.fsec`),s=r.closest(`.hero`),c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=matchMedia(`(pointer: coarse)`).matches||!matchMedia(`(hover: hover)`).matches,u=(e,t)=>{let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)||console.warn(`liquid shader:`,a.getShaderInfoLog(n)),n},d=a.createProgram();if(a.attachShader(d,u(a.VERTEX_SHADER,v)),a.attachShader(d,u(a.FRAGMENT_SHADER,y)),a.linkProgram(d),!a.getProgramParameter(d,a.LINK_STATUS)){e();return}a.useProgram(d);let f=e=>a.getUniformLocation(d,e),p=f(`uRes`),m=f(`uCss`),h=f(`uDpr`),g=f(`uTime`),b=f(`uN`),x=f(`uP`);a.uniform1i(f(`uText`),0);let S=a.createTexture();a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,S),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);let C=document.createElement(`canvas`),w=C.getContext(`2d`),T=1,E=1,D=1,O=1,k={cx:0,cy:0,rw:0,rh:0},A=()=>{let e=r.getBoundingClientRect(),t=s?.querySelector(`.hero__title h1`);if(t){let n=t.getBoundingClientRect();k={cx:n.left-e.left+n.width/2,cy:n.top-e.top+n.height/2,rw:n.width,rh:n.height}}w.setTransform(D,0,0,D,0,0),w.clearRect(0,0,T,E),w.fillStyle=`#fff`,w.textBaseline=`alphabetic`,document.documentElement.classList.contains(`intro`)||s?.querySelectorAll(`.hero__title h1`).forEach(t=>{let n=getComputedStyle(t),r=n.textTransform===`uppercase`;w.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,`letterSpacing`in w&&(w.letterSpacing=n.letterSpacing===`normal`?`0px`:n.letterSpacing);let i=w.measureText(`Hg`).fontBoundingBoxAscent??parseFloat(n.fontSize)*.8,a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let t=a.nextNode();t;t=a.nextNode()){let n=/\S+/g,a;for(;a=n.exec(t.data);){let n=document.createRange();n.setStart(t,a.index),n.setEnd(t,a.index+a[0].length);let o=n.getBoundingClientRect();w.fillText(r?a[0].toUpperCase():a[0],o.left-e.left,o.top-e.top+i)}}}),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,S),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,C)},j=()=>{let e=r.getBoundingClientRect();T=Math.max(1,Math.floor(e.width)),E=Math.max(1,Math.floor(e.height)),D=Math.min(devicePixelRatio||1,1.25,Math.sqrt(2e6/(T*E))),i.width=Math.max(1,Math.floor(T*D)),i.height=Math.max(1,Math.floor(E*D)),C.width=i.width,C.height=i.height,O=l?1.12:.72+.28*Math.max(0,Math.min(1,(T-380)/520)),a.viewport(0,0,i.width,i.height),a.uniform2f(p,i.width,i.height),a.uniform2f(m,T,E),a.uniform1f(h,D),A(),P()},M=0,N=_({host:r,size:()=>({w:T,h:E,scale:O}),radius:100,life:800,reduce:c,mouseOnly:l,wake:()=>P()}),P=()=>{!M&&R&&(M=requestAnimationFrame(F))};function F(e){M=0;let t=N.step(e);if(a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),t>0){let n=N.box;a.enable(a.SCISSOR_TEST),a.scissor(Math.floor(n.x0*D),Math.floor(i.height-n.y1*D),Math.ceil((n.x1-n.x0)*D),Math.ceil((n.y1-n.y0)*D)),a.uniform1i(b,t),a.uniform4fv(x,N.P.subarray(0,t*4)),a.uniform1f(g,e/1e3),a.drawArrays(a.TRIANGLES,0,3),R&&!M&&(M=requestAnimationFrame(F))}}let I=!0,L=!1,R=!0,z=()=>{R=I&&!L,R&&P()},B=new IntersectionObserver(([e])=>{I=e.isIntersecting,z()});B.observe(r);let V=e=>{L=e.detail,z()};o?.addEventListener(`flowcover`,V),s?.classList.add(`has-liquid`),j();let H=new ResizeObserver(j);H.observe(r),document.fonts?.ready.then(A);let U=window.setTimeout(A,1e3),W=document.documentElement.classList.contains(`intro`);W&&N.setAuto((e,t,n)=>{let r=e/1e3;return[t*.5+Math.min(t*.4,620)*Math.sin(r*1.5),n*.5+n*.29*Math.cos(r*1.5)]});let G=()=>N.setAuto((e,t,n)=>{let r=e/1e3,i=r+.35*Math.sin(r*.7);return[t*(.5+.46*Math.sin(i*1.35)),k.cy+Math.min(n*.3,k.rh*.9)*Math.sin(i*2.05+.6)+.05*n*Math.sin(i*.6)]}),K=()=>{A(),l?G():N.setAuto(null)};addEventListener(`introdone`,K);let q=c||l||W?0:window.setTimeout(()=>N.startSweep(2600,(e,t,n)=>[t*(.14+.72*e),n*(.5-.05*Math.sin(e*Math.PI*2))]),1e3),J=c||!l||W?0:window.setTimeout(G,900);return()=>{removeEventListener(`introdone`,K),clearTimeout(q),clearTimeout(J),N.setAuto(null),clearTimeout(U),cancelAnimationFrame(M),N.destroy(),B.disconnect(),H.disconnect(),o?.removeEventListener(`flowcover`,V),s?.classList.remove(`has-liquid`),a.getExtension(`WEBGL_lose_context`)?.loseContext()}},[e]),(0,i.jsx)(`div`,{ref:t,style:{position:`absolute`,inset:0,pointerEvents:`none`},children:(0,i.jsx)(`canvas`,{ref:n,style:{display:`block`,width:`100%`,height:`100%`}})})}function x(){let[e,t]=(0,r.useState)(!1),n=(0,r.useCallback)(()=>t(!0),[]);return e?(0,i.jsx)(m,{}):(0,i.jsx)(b,{onFail:n})}export{x as default};
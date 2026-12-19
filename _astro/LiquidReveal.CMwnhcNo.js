import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{t as n}from"./jsx-runtime.DeJmsdMv.js";var r=e(t(),1),i=n(),a=`#FFB35C`,o=210,s=.012,c=.72,l=1,u=.13,d=.44,f=(e,t,n)=>`rgb(${e.map((e,r)=>Math.round(e+(t[r]-e)*n)).join(`, `)})`,p=[255,179,92];function m(){let e=(0,r.useRef)(null),t=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let n=e.current,r=t.current;if(!n||!r)return;let i=document.createElement(`canvas`),m=document.createElement(`canvas`),h=r.getContext(`2d`),g=i.getContext(`2d`),_=m.getContext(`2d`);if(!h||!g||!_)return;let v=Math.min(window.devicePixelRatio||1,1.75),y=f(p,[0,0,0],.3),b=f(p,[255,255,255],.15),x={x:0,y:0,sx:0,sy:0,psx:0,psy:0,active:!1},S=0,C=0,w=1,T=0,E=0,D=()=>{let e=n.getBoundingClientRect();S=Math.max(1,Math.floor(e.width)),C=Math.max(1,Math.floor(e.height));let t=Math.min(v,2400/S),a=Math.min(v,1600/C);w=d+.56*Math.max(0,Math.min(1,(S-380)/520));for(let e of[r,i,m])e.width=Math.max(1,Math.floor(S*t)),e.height=Math.max(1,Math.floor(C*a));for(let e of[h,g,_])e.setTransform(t,0,0,a,0,0)};D();let O=new ResizeObserver(D);O.observe(n);let k=e=>{let t=n.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top;x.active||Object.assign(x,{sx:r,sy:i,psx:r,psy:i}),x.x=r,x.y=i,x.active=!0},A=()=>{x.active=!1};window.addEventListener(`pointermove`,k,{passive:!0}),window.addEventListener(`pointerdown`,k,{passive:!0}),n.addEventListener(`pointerleave`,A);let j=()=>{if(!x.active)return;x.sx+=(x.x-x.sx)*u,x.sy+=(x.y-x.sy)*u;let e=x.sx-x.psx,t=x.sy-x.psy,n=Math.max(1,Math.ceil(Math.hypot(e,t)/4));g.globalCompositeOperation=`source-over`;for(let r=0;r<=n;r++){let i=r/n,a=x.psx+e*i+Math.sin(T*.004+r*.6)*4*l*w,s=x.psy+t*i+Math.cos(T*.004+r*.6)*4*l*w,u=o*w*(.72+.28*Math.sin(T*.008+r*.5)),d=g.createRadialGradient(a,s,0,a,s,u);d.addColorStop(0,`rgba(255,255,255,0.85)`),d.addColorStop(c,`rgba(255,255,255,0.3)`),d.addColorStop(1,`rgba(255,255,255,0)`),g.fillStyle=d,g.beginPath(),g.arc(a,s,u,0,Math.PI*2),g.fill()}x.psx=x.sx,x.psy=x.sy},M=e=>{let t=T*4e-4*l,n=S*(.5+.26*Math.sin(t)),r=C*(.5+.26*Math.cos(t*1.3)),i=e.createRadialGradient(n,r,0,S*.5,C*.5,Math.hypot(S,C)*.72);i.addColorStop(0,b),i.addColorStop(.5,a),i.addColorStop(1,y),e.fillStyle=i,e.fillRect(0,0,S,C);let o=e.createRadialGradient(S/2,C/2,Math.min(S,C)*.2,S/2,C/2,Math.hypot(S,C)*.7);o.addColorStop(0,`rgba(0,0,0,0)`),o.addColorStop(1,`rgba(0,0,0,0.20)`),e.fillStyle=o,e.fillRect(0,0,S,C)},N=()=>{T+=16,g.globalCompositeOperation=`destination-out`,g.fillStyle=`rgba(0,0,0,${s})`,g.fillRect(0,0,S,C),j(),_.globalCompositeOperation=`source-over`,_.clearRect(0,0,S,C),M(_),_.globalCompositeOperation=`destination-in`,_.drawImage(i,0,0,S,C),h.clearRect(0,0,S,C),h.drawImage(m,0,0,S,C),E=I?requestAnimationFrame(N):0},P=!0,F=!1,I=!0,L=()=>{I=P&&!F,I&&!E&&(E=requestAnimationFrame(N))},R=new IntersectionObserver(([e])=>{P=e.isIntersecting,L()});R.observe(n);let z=n.closest(`.fsec`),B=e=>{F=e.detail,L()};return z?.addEventListener(`flowcover`,B),E=requestAnimationFrame(N),()=>{O.disconnect(),window.removeEventListener(`pointermove`,k),window.removeEventListener(`pointerdown`,k),n.removeEventListener(`pointerleave`,A),R.disconnect(),z?.removeEventListener(`flowcover`,B),cancelAnimationFrame(E)}},[]),(0,i.jsx)(`div`,{ref:e,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`},children:(0,i.jsx)(`canvas`,{ref:t,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`}})})}var h=`
vec4 field(vec2 p) {
  float d = 1e5; vec2 dir = vec2(0.0); float rr = 1.0;
  for (int i = 0; i < 64; i++) {
    if (i >= uN) break;
    vec2 a = uS[i].xy, ab = uE[i].xy - a;
    float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
    vec2 v = p - (a + ab * t);
    float l = length(v), r = mix(uS[i].z, uE[i].z, t), di = l - r;
    if (di < d) { d = di; dir = l > 1e-4 ? v / l : vec2(0.0); rr = r; }
  }
  return vec4(d, dir, rr);
}`,g=e=>e*e*(3-2*e);function _(e){let t=[],n={x:0,y:0},r={x:0,y:0},i=new Float32Array(192),a=new Float32Array(192),o={x0:0,y0:0,x1:0,y1:0},s=0,c=0,l=-1e9,u=0,d=null,f=e.margin??40,p=e.reduce?Math.min(e.life,600):e.life,m=(i,a,o)=>{o-l>1500&&(r.x=i,r.y=a,t.length=0),n.x=i,n.y=a,l=o,e.wake()},h=t=>{let n=e.host.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;r<-f||i<-f||r>n.width+f||i>n.height+f||(d=null,m(r,i,performance.now()))};return addEventListener(`pointermove`,h,{passive:!0}),addEventListener(`pointerdown`,h,{passive:!0}),{S:i,E:a,box:o,startSweep(t,n){l>-1e8||(d={start:performance.now(),ms:t,path:n},e.wake())},step(f){let{w:h,h:_,scale:v}=e.size(),y=Math.min(.05,u?(f-u)/1e3:.016);if(u=f,d){let e=(f-d.start)/d.ms;if(e>=1)d=null;else{let[t,n]=d.path(g(e),h,_);m(t,n,f)}}let b=1-Math.exp(-y*30),x=r.x,S=r.y;r.x+=(n.x-r.x)*b,r.y+=(n.y-r.y)*b,c+=(Math.hypot(r.x-x,r.y-S)/Math.max(y,.001)-c)*.2,s=f-l<700?Math.min(1,s+y*8):Math.max(0,s-y*3);let C=Math.min(30,Math.max(6,c*p/1e3/51.2)),w=t[t.length-1];if(s>.05){let e=w?Math.hypot(r.x-w.x,r.y-w.y):1e9;if(e>=C){if(w&&e>C*1.6){let n=t[t.length-2]??w,i=w,a={x:r.x,y:r.y},o={x:r.x+(r.x-w.x)*.5,y:r.y+(r.y-w.y)*.5},s=Math.min(24,Math.ceil(e/C)),c=(e,t,n,r,i)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i);for(let e=1;e<s;e++){let r=e/s;t.push({x:c(n.x,i.x,a.x,o.x,r),y:c(n.y,i.y,a.y,o.y,r),t:w.t+(f-w.t)*r})}}for(t.push({x:r.x,y:r.y,t:f});t.length>63;)t.shift()}}for(;t.length&&f-t[0].t>=p;)t.shift();let T=e.radius*v,E=g(s),D=T*E,O=e=>{let t=Math.max(0,1-(f-e)/p);return T*E*(.5+.5*t)*g(Math.min(1,t/.16))},k=0,A=1e9,j=1e9,M=-1e9,N=-1e9,P=0,F=(e,t,n,r,o,s)=>{i[k*3]=e,i[k*3+1]=t,i[k*3+2]=n,a[k*3]=r,a[k*3+1]=o,a[k*3+2]=s,k++,A=Math.min(A,e,r),j=Math.min(j,t,o),M=Math.max(M,e,r),N=Math.max(N,t,o),P=Math.max(P,n,s)};for(let e=0;e+1<t.length&&k<63;e++){let n=t[e],r=t[e+1],i=O(n.t),a=O(r.t);i<.5&&a<.5||F(n.x,n.y,i,r.x,r.y,a)}let I=t[t.length-1];if(D>.5&&(I?F(I.x,I.y,Math.min(O(I.t),D),r.x,r.y,D):F(r.x,r.y,D,r.x,r.y,D)),k===0)return u=0,0;let L=P+44;return o.x0=Math.max(0,A-L),o.y0=Math.max(0,j-L),o.x1=Math.min(h,M+L),o.y1=Math.min(_,N+L),k},destroy(){removeEventListener(`pointermove`,h),removeEventListener(`pointerdown`,h)}}}var v=`#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,y=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uCss;
uniform float uDpr;
uniform float uTime;
uniform int uN;
uniform vec3 uS[64];
uniform vec3 uE[64];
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
  vec4 F = field(p);
  float d = F.x;
  float px = 1.0 / uDpr;
  float cov = clamp(0.5 - d / px, 0.0, 1.0);

  // outside: a faint warm halo that falls away quickly
  float halo = exp(-max(d, 0.0) / 16.0) * 0.2;
  if (cov <= 0.0) { o = vec4(vec3(1.0, 0.34, 0.0) * halo, halo); return; }

  // the glass: flat across the middle, rolling over at the rim (the rim is never wider than the liquid is thick)
  float depth = -d;
  float rim = min(24.0, F.w * 0.8);
  float slope = pow(1.0 - clamp(depth / rim, 0.0, 1.0), 2.0);
  vec3 N = normalize(vec3(F.yz * slope * 1.15, 1.0));

  // the smoke and the headline are seen through it, bent a little at the rim
  vec2 bend = -N.xy * 14.0;
  vec3 body = smoke(p + bend);
  vec3 L = normalize(vec3(-0.45, -0.65, 0.62));
  float diff = dot(N, L);
  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(N, H), 0.0), 60.0);
  float fres = pow(1.0 - N.z, 2.0);
  vec3 lit = body * (0.9 + 0.2 * diff) + vec3(1.0, 0.95, 0.88) * (spec * 0.9 + fres * 0.5);
  lit *= 1.0 - 0.18 * smoothstep(0.0, 1.0, slope) * (0.5 + 0.5 * N.y);

  vec3 t3 = vec3(ink(p + bend * 0.5 * 0.94), ink(p + bend * 0.5), ink(p + bend * 0.5 * 1.06));
  lit = mix(lit, vec3(0.07, 0.045, 0.03), t3 * 0.96);

  // a thin bright line along the rim
  float line = (1.0 - smoothstep(0.0, 1.6 * px + 0.5, depth)) * 0.22;
  lit += line;

  o = vec4(lit * cov + vec3(1.0, 0.34, 0.0) * halo * (1.0 - cov), cov + halo * (1.0 - cov));
}`;function b({onFail:e}){let t=(0,r.useRef)(null),n=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let r=t.current,i=n.current;if(!r||!i)return;let a=i.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!a){e();return}let o=r.closest(`.fsec`),s=r.closest(`.hero`),c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=(e,t)=>{let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n},u=a.createProgram();if(a.attachShader(u,l(a.VERTEX_SHADER,v)),a.attachShader(u,l(a.FRAGMENT_SHADER,y)),a.linkProgram(u),!a.getProgramParameter(u,a.LINK_STATUS)){e();return}a.useProgram(u);let d=e=>a.getUniformLocation(u,e),f=d(`uRes`),p=d(`uCss`),m=d(`uDpr`),h=d(`uTime`),g=d(`uN`),b=d(`uS`),x=d(`uE`);a.uniform1i(d(`uText`),0);let S=a.createTexture();a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,S),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);let C=document.createElement(`canvas`),w=C.getContext(`2d`),T=1,E=1,D=1,O=1,k=()=>{let e=r.getBoundingClientRect();w.setTransform(D,0,0,D,0,0),w.clearRect(0,0,T,E),w.fillStyle=`#fff`,w.textBaseline=`alphabetic`,s?.querySelectorAll(`.hero__title h1`).forEach(t=>{let n=getComputedStyle(t),r=n.textTransform===`uppercase`;w.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,`letterSpacing`in w&&(w.letterSpacing=n.letterSpacing===`normal`?`0px`:n.letterSpacing);let i=w.measureText(`Hg`).fontBoundingBoxAscent??parseFloat(n.fontSize)*.8,a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let t=a.nextNode();t;t=a.nextNode()){let n=/\S+/g,a;for(;a=n.exec(t.data);){let n=document.createRange();n.setStart(t,a.index),n.setEnd(t,a.index+a[0].length);let o=n.getBoundingClientRect();w.fillText(r?a[0].toUpperCase():a[0],o.left-e.left,o.top-e.top+i)}}}),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,S),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,C)},A=()=>{let e=r.getBoundingClientRect();T=Math.max(1,Math.floor(e.width)),E=Math.max(1,Math.floor(e.height)),D=Math.min(devicePixelRatio||1,1.25,Math.sqrt(2e6/(T*E))),i.width=Math.max(1,Math.floor(T*D)),i.height=Math.max(1,Math.floor(E*D)),C.width=i.width,C.height=i.height,O=.55+.45*Math.max(0,Math.min(1,(T-380)/520)),a.viewport(0,0,i.width,i.height),a.uniform2f(f,i.width,i.height),a.uniform2f(p,T,E),a.uniform1f(m,D),k(),N()},j=0,M=_({host:r,size:()=>({w:T,h:E,scale:O}),radius:60,life:1e3,reduce:c,wake:()=>N()}),N=()=>{!j&&L&&(j=requestAnimationFrame(P))};function P(e){j=0;let t=M.step(e);if(a.disable(a.SCISSOR_TEST),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),t>0){let n=M.box;a.enable(a.SCISSOR_TEST),a.scissor(Math.floor(n.x0*D),Math.floor(i.height-n.y1*D),Math.ceil((n.x1-n.x0)*D),Math.ceil((n.y1-n.y0)*D)),a.uniform1i(g,t),a.uniform3fv(b,M.S.subarray(0,t*3)),a.uniform3fv(x,M.E.subarray(0,t*3)),a.uniform1f(h,e/1e3),a.drawArrays(a.TRIANGLES,0,3),L&&!j&&(j=requestAnimationFrame(P))}}let F=!0,I=!1,L=!0,R=()=>{L=F&&!I,L&&N()},z=new IntersectionObserver(([e])=>{F=e.isIntersecting,R()});z.observe(r);let B=e=>{I=e.detail,R()};o?.addEventListener(`flowcover`,B),s?.classList.add(`has-liquid`),A();let V=new ResizeObserver(A);V.observe(r),document.fonts?.ready.then(k);let H=window.setTimeout(k,1e3),U=c?0:window.setTimeout(()=>M.startSweep(2600,(e,t,n)=>[t*(.14+.72*e),n*(.5-.05*Math.sin(e*Math.PI*2))]),1e3);return()=>{clearTimeout(U),clearTimeout(H),cancelAnimationFrame(j),M.destroy(),z.disconnect(),V.disconnect(),o?.removeEventListener(`flowcover`,B),s?.classList.remove(`has-liquid`),a.getExtension(`WEBGL_lose_context`)?.loseContext()}},[e]),(0,i.jsx)(`div`,{ref:t,style:{position:`absolute`,inset:0,pointerEvents:`none`},children:(0,i.jsx)(`canvas`,{ref:n,style:{display:`block`,width:`100%`,height:`100%`}})})}function x(){let[e,t]=(0,r.useState)(!1),n=(0,r.useCallback)(()=>t(!0),[]);return e?(0,i.jsx)(m,{}):(0,i.jsx)(b,{onFail:n})}export{x as default};
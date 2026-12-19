import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{t as n}from"./jsx-runtime.DeJmsdMv.js";import{n as r,t as i}from"./liquidDrop.D0dmmcUa.js";var a=e(t(),1),o=n(),s=`#FFB35C`,c=210,l=.012,u=.72,d=1,f=.13,p=.44,m=(e,t,n)=>`rgb(${e.map((e,r)=>Math.round(e+(t[r]-e)*n)).join(`, `)})`,h=[255,179,92];function g(){let e=(0,a.useRef)(null),t=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let n=e.current,r=t.current;if(!n||!r)return;let i=document.createElement(`canvas`),a=document.createElement(`canvas`),o=r.getContext(`2d`),g=i.getContext(`2d`),_=a.getContext(`2d`);if(!o||!g||!_)return;let v=Math.min(window.devicePixelRatio||1,1.75),y=m(h,[0,0,0],.3),b=m(h,[255,255,255],.15),x={x:0,y:0,sx:0,sy:0,psx:0,psy:0,active:!1},S=0,C=0,w=1,T=0,E=0,D=()=>{let e=n.getBoundingClientRect();S=Math.max(1,Math.floor(e.width)),C=Math.max(1,Math.floor(e.height));let t=Math.min(v,2400/S),s=Math.min(v,1600/C);w=p+.56*Math.max(0,Math.min(1,(S-380)/520));for(let e of[r,i,a])e.width=Math.max(1,Math.floor(S*t)),e.height=Math.max(1,Math.floor(C*s));for(let e of[o,g,_])e.setTransform(t,0,0,s,0,0)};D();let O=new ResizeObserver(D);O.observe(n);let k=e=>{let t=n.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top;x.active||Object.assign(x,{sx:r,sy:i,psx:r,psy:i}),x.x=r,x.y=i,x.active=!0},A=()=>{x.active=!1};window.addEventListener(`pointermove`,k,{passive:!0}),window.addEventListener(`pointerdown`,k,{passive:!0}),n.addEventListener(`pointerleave`,A);let j=()=>{if(!x.active)return;x.sx+=(x.x-x.sx)*f,x.sy+=(x.y-x.sy)*f;let e=x.sx-x.psx,t=x.sy-x.psy,n=Math.max(1,Math.ceil(Math.hypot(e,t)/4));g.globalCompositeOperation=`source-over`;for(let r=0;r<=n;r++){let i=r/n,a=x.psx+e*i+Math.sin(T*.004+r*.6)*4*d*w,o=x.psy+t*i+Math.cos(T*.004+r*.6)*4*d*w,s=c*w*(.72+.28*Math.sin(T*.008+r*.5)),l=g.createRadialGradient(a,o,0,a,o,s);l.addColorStop(0,`rgba(255,255,255,0.85)`),l.addColorStop(u,`rgba(255,255,255,0.3)`),l.addColorStop(1,`rgba(255,255,255,0)`),g.fillStyle=l,g.beginPath(),g.arc(a,o,s,0,Math.PI*2),g.fill()}x.psx=x.sx,x.psy=x.sy},M=e=>{let t=T*4e-4*d,n=S*(.5+.26*Math.sin(t)),r=C*(.5+.26*Math.cos(t*1.3)),i=e.createRadialGradient(n,r,0,S*.5,C*.5,Math.hypot(S,C)*.72);i.addColorStop(0,b),i.addColorStop(.5,s),i.addColorStop(1,y),e.fillStyle=i,e.fillRect(0,0,S,C);let a=e.createRadialGradient(S/2,C/2,Math.min(S,C)*.2,S/2,C/2,Math.hypot(S,C)*.7);a.addColorStop(0,`rgba(0,0,0,0)`),a.addColorStop(1,`rgba(0,0,0,0.20)`),e.fillStyle=a,e.fillRect(0,0,S,C)},N=()=>{T+=16,g.globalCompositeOperation=`destination-out`,g.fillStyle=`rgba(0,0,0,${l})`,g.fillRect(0,0,S,C),j(),_.globalCompositeOperation=`source-over`,_.clearRect(0,0,S,C),M(_),_.globalCompositeOperation=`destination-in`,_.drawImage(i,0,0,S,C),o.clearRect(0,0,S,C),o.drawImage(a,0,0,S,C),E=I?requestAnimationFrame(N):0},P=!0,F=!1,I=!0,L=()=>{I=P&&!F,I&&!E&&(E=requestAnimationFrame(N))},R=new IntersectionObserver(([e])=>{P=e.isIntersecting,L()});R.observe(n);let z=n.closest(`.fsec`),B=e=>{F=e.detail,L()};return z?.addEventListener(`flowcover`,B),E=requestAnimationFrame(N),()=>{O.disconnect(),window.removeEventListener(`pointermove`,k),window.removeEventListener(`pointerdown`,k),n.removeEventListener(`pointerleave`,A),R.disconnect(),z?.removeEventListener(`flowcover`,B),cancelAnimationFrame(E)}},[]),(0,o.jsx)(`div`,{ref:e,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`},children:(0,o.jsx)(`canvas`,{ref:t,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`}})})}var _=`#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,v=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uCss;
uniform float uDpr;
uniform float uTime;
uniform int uN;
uniform vec3 uS[96];
uniform vec3 uE[96];
uniform sampler2D uText;
uniform vec3 uA;
uniform vec3 uB;
uniform vec3 uInk;
uniform vec3 uGlow;
uniform float uGlowA;
out vec4 o;

${i}
float ink(vec2 p) { return texture(uText, p / uCss).a; }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec3 F = field(p);
  // a slow ripple on the edge keeps the liquid alive
  float f = F.x + 0.012 * sin(p.x * 0.05 + uTime * 1.6 + p.y * 0.02) * sin(p.y * 0.045 - uTime * 1.25);
  float aa = max(fwidth(f), 1e-4);
  float inside = smoothstep(T - aa, T + aa, f);

  // outside the drop: a soft shadow on a light page, a faint glow on a dark one
  if (inside <= 0.0) {
    float fs = field(p - vec2(0.0, uGlowA < 0.0 ? 12.0 : 0.0)).x;
    // ink-like haze: the soft edge of the liquid frays into slow wisps instead of a clean halo
    float wisp = 0.62 + 0.38 * sin(p.x * 0.021 + uTime * 0.7 + 2.2 * sin(p.y * 0.017 - uTime * 0.5)) * sin(p.y * 0.026 - uTime * 0.6 + 1.7 * sin(p.x * 0.013 + uTime * 0.4));
    float sh = smoothstep(T * 0.06, T, fs * (0.8 + 0.2 * wisp)) * abs(uGlowA) * (uGlowA < 0.0 ? 1.0 : 0.6 + 0.8 * wisp);
    o = vec4(uGlow * sh, sh);
    return;
  }
  float sh = 0.0;
  vec3 shadow = uGlow;

  // the glass: flat in the middle, curving over at the edge
  vec3 N = normalize(vec3(-F.yz * 40.0, 1.0));
  float edge = 1.0 - smoothstep(0.0, 0.55, f - T);
  // the letters puff up inside the liquid, as if the glass were a swollen lens: magnified toward the middle of
  // the drop, then pinched back by a thin refraction at the very rim
  vec2 bend = -N.xy * 30.0 + N.xy * 64.0 * smoothstep(0.55, 1.0, edge) * 1.4;
  vec3 col;
  col.r = ink(p + bend * 0.92); col.g = ink(p + bend); col.b = ink(p + bend * 1.08);
  vec3 inkCol = uInk;

  vec3 cA = uA, cB = uB;
  float k = clamp(0.5 + N.x * 0.7 - N.y * 0.5 + 0.12 * sin(uTime * 0.8 + p.x * 0.01), 0.0, 1.0);
  vec3 body = mix(cB, cA, k);
  vec3 Lh = normalize(vec3(-0.45, -0.65, 0.62));
  float diff = dot(N, Lh);
  vec3 H = normalize(Lh + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(N, H), 0.0), 64.0);
  vec3 H2 = normalize(normalize(vec3(0.5, 0.7, 0.5)) + vec3(0.0, 0.0, 1.0));
  float spec2 = pow(max(dot(N, H2), 0.0), 36.0) * 0.4;
  float fres = pow(1.0 - N.z, 2.0);
  vec3 lit = body * (0.9 + 0.22 * diff) + vec3(1.0, 0.97, 0.92) * (spec * 0.95 + spec2 + fres * 0.6);
  lit *= 1.0 - 0.1 * edge * (0.5 + 0.5 * N.y);
  lit = mix(lit, inkCol, col * 0.96);

  // a thin bright line along the edge
  float line = smoothstep(T - aa * 2.0, T + aa * 0.5, f) * (1.0 - smoothstep(T + aa * 0.5, T + aa * 5.0, f));
  lit += line * 0.22;

  float a = inside + sh * (1.0 - inside);
  o = vec4(lit * inside + shadow * sh * (1.0 - inside), a);
}`;function y({onFail:e}){let t=(0,a.useRef)(null),n=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let i=t.current,a=n.current;if(!i||!a)return;let o=a.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!o){e();return}let s=i.closest(`.fsec`),c=i.closest(`.hero`),l=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n},d=o.createProgram();if(o.attachShader(d,u(o.VERTEX_SHADER,_)),o.attachShader(d,u(o.FRAGMENT_SHADER,v)),o.linkProgram(d),!o.getProgramParameter(d,o.LINK_STATUS)){e();return}o.useProgram(d);let f=e=>o.getUniformLocation(d,e),p=f(`uRes`),m=f(`uCss`),h=f(`uDpr`),g=f(`uTime`),y=f(`uN`),b=f(`uS`),x=f(`uE`);o.uniform1i(f(`uText`),0),s?.getAttribute(`data-theme`)===`dark`?(o.uniform3f(f(`uA`),1,.56,.2),o.uniform3f(f(`uB`),1,.33,0),o.uniform3f(f(`uInk`),.06,.04,.03),o.uniform3f(f(`uGlow`),1,.34,0),o.uniform1f(f(`uGlowA`),.3)):(o.uniform3f(f(`uA`),1,.9,.76),o.uniform3f(f(`uB`),1,.72,.42),o.uniform3f(f(`uInk`),.086,.067,.051),o.uniform3f(f(`uGlow`),.27,.08,0),o.uniform1f(f(`uGlowA`),-.2));let S=o.createTexture();o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,S),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let C=document.createElement(`canvas`),w=C.getContext(`2d`),T=1,E=1,D=1,O=1,k=()=>{let e=i.getBoundingClientRect();w.setTransform(D,0,0,D,0,0),w.clearRect(0,0,T,E),w.fillStyle=`#fff`,w.textBaseline=`alphabetic`,c?.querySelectorAll(`.hero__title h1`).forEach(t=>{let n=getComputedStyle(t),r=n.textTransform===`uppercase`;w.font=`${n.fontWeight} ${n.fontSize} ${n.fontFamily}`,`letterSpacing`in w&&(w.letterSpacing=n.letterSpacing===`normal`?`0px`:n.letterSpacing);let i=w.measureText(`Hg`).fontBoundingBoxAscent??parseFloat(n.fontSize)*.8,a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT);for(let t=a.nextNode();t;t=a.nextNode()){let n=/\S+/g,a;for(;a=n.exec(t.data);){let n=document.createRange();n.setStart(t,a.index),n.setEnd(t,a.index+a[0].length);let o=n.getBoundingClientRect();w.fillText(r?a[0].toUpperCase():a[0],o.left-e.left,o.top-e.top+i)}}}),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,S),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,C)},A=()=>{let e=i.getBoundingClientRect();T=Math.max(1,Math.floor(e.width)),E=Math.max(1,Math.floor(e.height)),D=Math.min(devicePixelRatio||1,1.5,Math.sqrt(26e5/(T*E))),a.width=Math.max(1,Math.floor(T*D)),a.height=Math.max(1,Math.floor(E*D)),C.width=a.width,C.height=a.height,O=.55+.45*Math.max(0,Math.min(1,(T-380)/520)),o.viewport(0,0,a.width,a.height),o.uniform2f(p,a.width,a.height),o.uniform2f(m,T,E),o.uniform1f(h,D),k(),N()},j=0,M=r({host:i,size:()=>({w:T,h:E,scale:O}),radius:84,life:1500,reduce:l,wake:()=>N()}),N=()=>{!j&&L&&(j=requestAnimationFrame(P))};function P(e){j=0;let t=M.step(e);if(o.disable(o.SCISSOR_TEST),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),t>0){let n=M.box;o.enable(o.SCISSOR_TEST),o.scissor(Math.floor(n.x0*D),Math.floor(a.height-n.y1*D),Math.ceil((n.x1-n.x0)*D),Math.ceil((n.y1-n.y0)*D)),o.uniform1i(y,t),o.uniform3fv(b,M.S),o.uniform3fv(x,M.E),o.uniform1f(g,e/1e3),o.drawArrays(o.TRIANGLES,0,3),L&&(j=requestAnimationFrame(P))}}let F=!0,I=!1,L=!0,R=()=>{L=F&&!I,L&&N()},z=new IntersectionObserver(([e])=>{F=e.isIntersecting,R()});z.observe(i);let B=e=>{I=e.detail,R()};s?.addEventListener(`flowcover`,B),c?.classList.add(`has-liquid`),A();let V=new ResizeObserver(A);V.observe(i),document.fonts?.ready.then(k);let H=window.setTimeout(k,1e3),U=l?0:window.setTimeout(()=>M.startSweep(2600,(e,t,n)=>[t*(.14+.72*e),n*(.5-.05*Math.sin(e*Math.PI*2))]),1e3);return()=>{clearTimeout(U),clearTimeout(H),cancelAnimationFrame(j),M.destroy(),z.disconnect(),V.disconnect(),s?.removeEventListener(`flowcover`,B),c?.classList.remove(`has-liquid`),o.getExtension(`WEBGL_lose_context`)?.loseContext()}},[e]),(0,o.jsx)(`div`,{ref:t,style:{position:`absolute`,inset:0,pointerEvents:`none`},children:(0,o.jsx)(`canvas`,{ref:n,style:{display:`block`,width:`100%`,height:`100%`}})})}function b(){let[e,t]=(0,a.useState)(!1),n=(0,a.useCallback)(()=>t(!0),[]);return e?(0,o.jsx)(g,{}):(0,o.jsx)(y,{onFail:n})}export{b as default};
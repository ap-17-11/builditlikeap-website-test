import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{n,t as r}from"./liquidDrop.D0dmmcUa.js";import{t as i}from"./jsx-runtime.DeJmsdMv.js";var a=e(t(),1),o=i(),s=`#version 300 es
void main() { vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,c=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uCss;
uniform float uDpr;
uniform float uTime;
uniform float uAspect;
uniform int uN;
uniform vec3 uS[96];
uniform vec3 uE[96];
uniform sampler2D uImg;
out vec4 o;
${r}

// the photo, fitted to the frame like object-fit: cover
vec3 photo(vec2 p) {
  vec2 uv = p / uCss;
  float fa = uCss.x / uCss.y;
  uv = uAspect > fa ? vec2((uv.x - 0.5) * (fa / uAspect) + 0.5, uv.y) : vec2(uv.x, (uv.y - 0.5) * (uAspect / fa) + 0.5);
  return texture(uImg, clamp(uv, 0.0, 1.0)).rgb;
}
vec3 print(vec3 c) {
  float g = dot(c, vec3(0.299, 0.587, 0.114));
  return mix(vec3(0.075, 0.05, 0.035), vec3(1.0, 0.8, 0.58), pow(g, 0.85));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec3 F = field(p);
  float f = F.x + 0.012 * sin(p.x * 0.18 + uTime * 1.6 + p.y * 0.07) * sin(p.y * 0.16 - uTime * 1.25);
  float aa = max(fwidth(f), 1e-4);
  float inside = smoothstep(T - aa, T + aa, f);

  vec3 base = print(photo(p));
  // the print dims a little around the drop, so the drop sits on it
  float halo = smoothstep(T * 0.15, T, field(p).x) * (1.0 - inside);
  base *= 1.0 - 0.22 * halo;

  vec3 N = normalize(vec3(-F.yz * 22.0, 1.0));
  vec2 bend = N.xy * 14.0;
  vec3 col = vec3(photo(p + bend * 0.94).r, photo(p + bend).g, photo(p + bend * 1.06).b);
  vec3 Lh = normalize(vec3(-0.45, -0.65, 0.62));
  float diff = dot(N, Lh);
  vec3 H = normalize(Lh + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(N, H), 0.0), 64.0);
  vec3 H2 = normalize(normalize(vec3(0.5, 0.7, 0.5)) + vec3(0.0, 0.0, 1.0));
  float spec2 = pow(max(dot(N, H2), 0.0), 36.0) * 0.4;
  float fres = pow(1.0 - N.z, 2.0);
  vec3 lit = col * (0.96 + 0.16 * diff) + vec3(1.0, 0.97, 0.92) * (spec * 0.9 + spec2 + fres * 0.5);
  float line = smoothstep(T - aa * 2.0, T + aa * 0.5, f) * (1.0 - smoothstep(T + aa * 0.5, T + aa * 5.0, f));
  lit += line * 0.2;
  o = vec4(mix(base, lit, inside), 1.0);
}`;function l({src:e,alt:t}){let r=(0,a.useRef)(null),i=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let t=r.current,a=i.current;if(!t||!a)return;let o=a.getContext(`webgl2`,{alpha:!1,antialias:!1});if(!o)return;let l=t.closest(`.fsec`),u=matchMedia(`(prefers-reduced-motion: reduce)`).matches,d=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n},f=o.createProgram();if(o.attachShader(f,d(o.VERTEX_SHADER,s)),o.attachShader(f,d(o.FRAGMENT_SHADER,c)),o.linkProgram(f),!o.getProgramParameter(f,o.LINK_STATUS))return;o.useProgram(f);let p=e=>o.getUniformLocation(f,e),m=p(`uRes`),h=p(`uCss`),g=p(`uDpr`),_=p(`uTime`),v=p(`uN`),y=p(`uS`),b=p(`uE`),x=p(`uAspect`);o.uniform1i(p(`uImg`),0);let S=o.createTexture();o.bindTexture(o.TEXTURE_2D,S),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);let C=1,w=1,T=1,E=1,D=0,O=!1,k=!1,A=!1,j=!1,M=()=>{let e=t.getBoundingClientRect();C=Math.max(1,Math.floor(e.width)),w=Math.max(1,Math.floor(e.height)),T=Math.min(devicePixelRatio||1,2),a.width=Math.floor(C*T),a.height=Math.floor(w*T),E=Math.max(.6,C/200),o.viewport(0,0,a.width,a.height),o.uniform2f(m,a.width,a.height),o.uniform2f(h,C,w),o.uniform1f(g,T),O&&P(performance.now())},N=n({host:t,size:()=>({w:C,h:w,scale:E}),radius:36,life:1300,reduce:u,margin:28,wake:()=>I()}),P=e=>{let t=N.step(e);return o.uniform1i(v,t),o.uniform3fv(y,N.S),o.uniform3fv(b,N.E),o.uniform1f(_,e/1e3),o.drawArrays(o.TRIANGLES,0,3),t},F=e=>{D=0,P(e)>0&&j&&(D=requestAnimationFrame(F))},I=()=>{O&&j&&!D&&(D=requestAnimationFrame(F))},L=new Image;L.onload=()=>{o.bindTexture(o.TEXTURE_2D,S),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGB,o.RGB,o.UNSIGNED_BYTE,L),o.uniform1f(x,L.naturalWidth/L.naturalHeight),O=!0,M(),a.style.opacity=`1`,u||window.setTimeout(()=>{j&&N.startSweep(1800,(e,t,n)=>[t*(.18+.64*e),n*(.7-.4*e)])},500)},L.src=e;let R=()=>{j=k&&!A,j&&I()},z=new IntersectionObserver(([e])=>{k=e.isIntersecting,R()},{threshold:.4});z.observe(t);let B=e=>{A=e.detail,R()};l?.addEventListener(`flowcover`,B);let V=new ResizeObserver(M);return V.observe(t),M(),()=>{cancelAnimationFrame(D),N.destroy(),z.disconnect(),V.disconnect(),l?.removeEventListener(`flowcover`,B),o.getExtension(`WEBGL_lose_context`)?.loseContext()}},[e]),(0,o.jsxs)(`div`,{ref:r,style:{position:`relative`,width:`100%`,height:`100%`},children:[(0,o.jsx)(`img`,{src:e,alt:t,style:{width:`100%`,height:`100%`,objectFit:`cover`,display:`block`}}),(0,o.jsx)(`canvas`,{ref:i,"aria-hidden":`true`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,opacity:0,transition:`opacity 0.4s cubic-bezier(0.23, 1, 0.32, 1)`}})]})}export{l as default};
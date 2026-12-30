import{t as e}from"./react.CV8pkG9t.js";import{t}from"./jsx-runtime.DeJmsdMv.js";var n=e(),r=t(),i={orange:{color1:`#ffb52e`,color2:`#ee3a00`,color3:`#ff7a10`,speed:1.8},dark:{color1:`#4a2008`,color2:`#0d0a09`,color3:`#7a3712`,speed:1.6},black:{color1:`#2a1206`,color2:`#080605`,color3:`#451c08`,speed:1.6}},a=`attribute vec2 p; varying vec2 v; void main() { v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`,o=`precision highp float;
varying vec2 v; uniform float t; uniform vec3 c1, c2, c3;
void main() {
  vec2 q = v + 0.09 * vec2(sin(v.y * 4.0 + t * 0.9) + sin(v.y * 2.3 - t * 0.6), cos(v.x * 3.6 - t * 0.8) + cos(v.x * 2.1 + t * 0.5));
  vec3 sum = vec3(0.0); float total = 0.0;
  for (int i = 0; i < 6; i++) {
    float f = float(i);
    vec2 home = vec2(mod(f, 2.0) * 0.56 + 0.22, floor(f / 2.0) * 0.32 + 0.18);
    vec2 at = home + 0.38 * vec2(sin(t * (0.53 + 0.07 * f) + f * 2.4), cos(t * (0.41 + 0.09 * f) + f * 1.7));
    vec2 d = q - at;
    float w = exp(-dot(d, d) * 8.0) + 0.0005;
    vec3 c = (i == 0 || i == 3) ? c1 : (i == 1 || i == 4) ? c2 : c3;
    sum += c * w; total += w;
  }
  // a grain of dither, so the dark shades don't step
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  gl_FragColor = vec4(sum / total + n / 255.0, 1.0);
}`,s=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255);function c({p:e,fixed:t,run:i=!0,onShown:c}){let l=(0,n.useRef)(null),u=(0,n.useRef)(null),[d,f]=(0,n.useState)(!1);return(0,n.useEffect)(()=>{let t=l.current,n=t.getContext(`webgl`,{antialias:!1,powerPreference:`low-power`});if(!n)return;let r=n.createProgram();for(let[e,t]of[[n.VERTEX_SHADER,a],[n.FRAGMENT_SHADER,o]]){let i=n.createShader(e);n.shaderSource(i,t),n.compileShader(i),n.attachShader(r,i)}if(n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))return;n.useProgram(r),n.bindBuffer(n.ARRAY_BUFFER,n.createBuffer()),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0),n.uniform3fv(n.getUniformLocation(r,`c1`),s(e.color1)),n.uniform3fv(n.getUniformLocation(r,`c2`),s(e.color2)),n.uniform3fv(n.getUniformLocation(r,`c3`),s(e.color3));let i=n.getUniformLocation(r,`t`);u.current=()=>{let r=Math.ceil(t.clientWidth/2),a=Math.ceil(t.clientHeight/2);(t.width!==r||t.height!==a)&&(t.width=r,t.height=a,n.viewport(0,0,r,a)),n.uniform1f(i,performance.now()/1e3*e.speed),n.drawArrays(n.TRIANGLES,0,3)},u.current(),f(!0),c?.();let d=new ResizeObserver(()=>u.current?.());return d.observe(t),()=>{d.disconnect(),u.current=null}},[e]),(0,n.useEffect)(()=>{if(!i||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=window.setInterval(()=>u.current?.(),1e3/30);return()=>window.clearInterval(e)},[i]),(0,r.jsx)(`canvas`,{ref:l,"aria-hidden":`true`,style:{position:t?`fixed`:`absolute`,inset:0,width:`100%`,height:`100%`,zIndex:t?-1:0,pointerEvents:`none`,opacity:+!!d,transition:`opacity 0.9s ease`}})}function l({theme:e}){return(0,n.useEffect)(()=>()=>{document.documentElement.classList.remove(`has-shader`)},[e]),e===`light`?null:(0,r.jsx)(c,{p:i[e],fixed:!0,onShown:()=>window.setTimeout(()=>document.documentElement.classList.add(`has-shader`),950)})}export{c as Layer,l as default,i as palettes};
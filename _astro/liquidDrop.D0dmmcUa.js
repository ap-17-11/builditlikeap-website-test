var e=`
const float T = 0.38;
// each segment is a capsule with a radius at both ends; the surface is the union of their soft bumps.
// Returns (height, gradient): liquid where the height passes T, curving over where it is steep.
vec3 field(vec2 p) {
  float best = 0.0; vec2 grad = vec2(0.0);
  for (int i = 0; i < 96; i++) {
    if (i >= uN) break;
    vec2 a = uS[i].xy, ab = uE[i].xy - a;
    float l2 = dot(ab, ab);
    float t = l2 > 1e-4 ? clamp(dot(p - a, ab) / l2, 0.0, 1.0) : 0.0;
    vec2 d = p - (a + ab * t);
    float R = mix(uS[i].z, uE[i].z, t) * 1.9;
    float q = dot(d, d) / (R * R);
    if (q < 1.0) {
      float u = 1.0 - q, k = u * u * u;
      if (k > best) { best = k; grad = -6.0 * u * u * d / (R * R); }
    }
  }
  return vec3(best, grad);
}`,t=e=>e*e*(3-2*e);function n(e){let n=[],r={x:0,y:0},i={x:0,y:0},a=new Float32Array(288),o=new Float32Array(288),s={x0:0,y0:0,x1:0,y1:0},c=0,l=0,u=-1e9,d=0,f=null,p=e.margin??40,m=e.reduce?Math.min(e.life,700):e.life,h=(t,a,o)=>{o-u>1500&&(i.x=t,i.y=a,n.length=0),r.x=t,r.y=a,u=o,e.wake()},g=t=>{let n=e.host.getBoundingClientRect(),r=t.clientX-n.left,i=t.clientY-n.top;r<-p||i<-p||r>n.width+p||i>n.height+p||(f=null,h(r,i,performance.now()))};return addEventListener(`pointermove`,g,{passive:!0}),addEventListener(`pointerdown`,g,{passive:!0}),{S:a,E:o,box:s,startSweep(t,n){u>-1e8||(f={start:performance.now(),ms:t,path:n},e.wake())},step(p){let{w:g,h:_,scale:v}=e.size(),y=Math.min(.05,d?(p-d)/1e3:.016);if(d=p,f){let e=(p-f.start)/f.ms;if(e>=1)f=null;else{let[n,r]=f.path(t(e),g,_);h(n,r,p)}}let b=1-Math.exp(-y*24),x=i.x,S=i.y;i.x+=(r.x-i.x)*b,i.y+=(r.y-i.y)*b,l+=(Math.hypot(i.x-x,i.y-S)/Math.max(y,.001)-l)*.25,c=p-u<900?Math.min(1,c+y*9):Math.max(0,c-y*2.4);let C=n[n.length-1];if(c>.05&&(!C||Math.hypot(i.x-C.x,i.y-C.y)>=2.2)){let e=C?Math.hypot(i.x-C.x,i.y-C.y):0;if(C&&e>10){let t=n[n.length-2]??C,r=C,a={x:i.x,y:i.y},o={x:i.x+(i.x-C.x),y:i.y+(i.y-C.y)},s=Math.min(24,Math.ceil(e/9));for(let e=1;e<s;e++){let i=e/s,c=i*i,l=c*i,u=(e,t,n,r)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*c+(-e+3*t-3*n+r)*l);n.push({x:u(t.x,r.x,a.x,o.x),y:u(t.y,r.y,a.y,o.y),t:C.t+(p-C.t)*i})}}for(n.push({x:i.x,y:i.y,t:p});n.length>96;)n.shift()}for(;n.length&&p-n[0].t>=m;)n.shift();let w=e.radius*v,T=w*(1.08-.3*Math.min(l/1600,1))*t(c),E=e=>w*Math.max(0,1-(p-e)/m)**.85,D=0,O=1e9,k=1e9,A=-1e9,j=-1e9,M=0,N=(e,t,n,r,i,s)=>{a[D*3]=e,a[D*3+1]=t,a[D*3+2]=n,o[D*3]=r,o[D*3+1]=i,o[D*3+2]=s,D++,O=Math.min(O,e,r),k=Math.min(k,t,i),A=Math.max(A,e,r),j=Math.max(j,t,i),M=Math.max(M,n,s)};for(let e=0;e+1<n.length;e++){let t=n[e],r=n[e+1],i=E(t.t),a=E(r.t);i<.5&&a<.5||N(t.x,t.y,i,r.x,r.y,a)}let P=n[n.length-1];if(T>.5&&(P?N(P.x,P.y,Math.min(E(P.t),T),i.x,i.y,T):N(i.x,i.y,T,i.x,i.y,T)),D===0)return d=0,0;let F=M*1.9+16;return s.x0=Math.max(0,O-F),s.y0=Math.max(0,k-F),s.x1=Math.min(g,A+F),s.y1=Math.min(_,j+F),D},destroy(){removeEventListener(`pointermove`,g),removeEventListener(`pointerdown`,g)}}}export{n,e as t};
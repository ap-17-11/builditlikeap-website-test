import{r as e,t}from"./rolldown-runtime.BLXQ4ufn.js";import{t as n}from"./react.CV8pkG9t.js";import{$n as r,Ar as i,At as a,G as o,Gt as s,H as c,It as l,K as u,M as d,Mr as f,Or as p,Q as m,Rn as h,St as g,Ut as _,Wt as v,Zn as y,Zt as ee,a as te,b as ne,dt as re,er as b,f as x,h as ie,i as ae,ir as oe,j as se,kr as S,kt as ce,l as le,m as ue,mt as de,rn as fe,t as pe,v as me,vr as he,vt as ge,y as _e,yr as ve}from"./three.module.DHDSoXFC.js";import{t as ye}from"./jsx-runtime.DeJmsdMv.js";import{t as be}from"./scheduler.DakwZBgb.js";var C=ye(),xe=192;function Se({type:e}){return(0,C.jsxs)(C.Fragment,{children:[e===`plane`&&(0,C.jsx)(`planeGeometry`,{args:[10,10,1,xe]}),e===`sphere`&&(0,C.jsx)(`icosahedronGeometry`,{args:[1,xe/3]}),e===`waterPlane`&&(0,C.jsx)(`planeGeometry`,{args:[10,10,xe,xe]})]})}function Ce(e){let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}:null}function we(e){let t=e.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);return t?{r:parseInt(t[1]),g:parseInt(t[2]),b:parseInt(t[3])}:null}function Te(e){if(e.startsWith(`#`))return Ce(e);if(e.startsWith(`rgb`))return we(e);throw Error(`Invalid color format`)}function Ee(e=0){return e/255}var De=Object.create,Oe=Object.defineProperty,ke=Object.defineProperties,Ae=Object.getOwnPropertyDescriptor,je=Object.getOwnPropertyDescriptors,Me=Object.getOwnPropertyNames,Ne=Object.getOwnPropertySymbols,Pe=Object.getPrototypeOf,Fe=Object.prototype.hasOwnProperty,Ie=Object.prototype.propertyIsEnumerable,Le=(e,t,n)=>t in e?Oe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,w=(e,t)=>{for(var n in t||={})Fe.call(t,n)&&Le(e,n,t[n]);if(Ne)for(var n of Ne(t))Ie.call(t,n)&&Le(e,n,t[n]);return e},Re=(e,t)=>ke(e,je(t)),ze=(e,t)=>{var n={};for(var r in e)Fe.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Ne)for(var r of Ne(e))t.indexOf(r)<0&&Ie.call(e,r)&&(n[r]=e[r]);return n},Be=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Ve=(e,t)=>{for(var n in t)Oe(e,n,{get:t[n],enumerable:!0})},He=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of Me(t))!Fe.call(e,i)&&i!==n&&Oe(e,i,{get:()=>t[i],enumerable:!(r=Ae(t,i))||r.enumerable});return e},Ue=(e,t,n)=>(n=e==null?{}:De(Pe(e)),He(t||!e||!e.__esModule?Oe(n,`default`,{value:e,enumerable:!0}):n,e)),We=t((e=>{var t=n();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=t.useState,o=t.useEffect,s=t.useLayoutEffect,c=t.useDebugValue;function l(e,t){var n=t(),r=a({inst:{value:n,getSnapshot:t}}),i=r[0].inst,l=r[1];return s(function(){i.value=n,i.getSnapshot=t,u(i)&&l({inst:i})},[e,n,t]),o(function(){return u(i)&&l({inst:i}),e(function(){u(i)&&l({inst:i})})},[e]),c(n),n}function u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!i(e,n)}catch{return!0}}function d(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?d:l;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),Ge=t(((e,t)=>{t.exports=We()})),Ke=t((e=>{var t=n(),r=Ge();function i(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var a=typeof Object.is==`function`?Object.is:i,o=r.useSyncExternalStore,s=t.useRef,c=t.useEffect,l=t.useMemo,u=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,i){var d=s(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=l(function(){function e(e){if(!o){if(o=!0,s=e,e=r(e),i!==void 0&&f.hasValue){var t=f.value;if(i(t,e))return c=t}return c=e}if(t=c,a(s,e))return t;var n=r(e);return i!==void 0&&i(t,n)?(s=e,t):(s=e,c=n)}var o=!1,s,c,l=n===void 0?null:n;return[function(){return e(t())},l===null?void 0:function(){return e(l())}]},[t,n,r,i]);var p=o(e,d[0],d[1]);return c(function(){f.hasValue=!0,f.value=p},[p]),u(p),p}})),qe=t(((e,t)=>{t.exports=Ke()})),T=e(n(),1),Je=e(qe(),1),Ye=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},Xe=(e=>e?Ye(e):Ye),{useSyncExternalStoreWithSelector:Ze}=Je.default,Qe=e=>e;function $e(e,t=Qe,n){let r=Ze(e.subscribe,e.getState,e.getInitialState,t,n);return T.useDebugValue(r),r}var et=(e,t)=>{let n=Xe(e),r=(e,r=t)=>$e(n,e,r);return Object.assign(r,n),r},tt=((e,t)=>e?et(e,t):et),nt=e=>typeof e==`object`&&typeof e.then==`function`,rt=[];function it(e,t,n=(e,t)=>e===t){if(e===t)return!0;if(!e||!t)return!1;let r=e.length;if(t.length!==r)return!1;for(let i=0;i<r;i++)if(!n(e[i],t[i]))return!1;return!0}function at(e,t=null,n=!1,r={}){t===null&&(t=[e]);for(let e of rt)if(it(t,e.keys,e.equal)){if(n)return;if(Object.prototype.hasOwnProperty.call(e,`error`))throw e.error;if(Object.prototype.hasOwnProperty.call(e,`response`))return r.lifespan&&r.lifespan>0&&(e.timeout&&clearTimeout(e.timeout),e.timeout=setTimeout(e.remove,r.lifespan)),e.response;if(!n)throw e.promise}let i={keys:t,equal:r.equal,remove:()=>{let e=rt.indexOf(i);e!==-1&&rt.splice(e,1)},promise:(nt(e)?e:e(...t)).then(e=>{i.response=e,r.lifespan&&r.lifespan>0&&(i.timeout=setTimeout(i.remove,r.lifespan))}).catch(e=>i.error=e)};if(rt.push(i),!n)throw i.promise}var ot=(e,t,n)=>at(e,t,!1,n),st=(e,t,n)=>void at(e,t,!0,n),ct=e=>{if(e===void 0||e.length===0)rt.splice(0,rt.length);else{let t=rt.find(t=>it(e,t.keys,t.equal));t&&t.remove()}};typeof window<`u`&&(window.document?.createElement||window.navigator?.product===`ReactNative`)?T.useLayoutEffect:T.useEffect;function lt(e,t,n){if(!e)return;if(n(e)===!0)return e;let r=t?e.return:e.child;for(;r;){let e=lt(r,t,n);if(e)return e;r=t?null:r.sibling}}function ut(e){try{return Object.defineProperties(e,{_currentRenderer:{get(){return null},set(){}},_currentRenderer2:{get(){return null},set(){}}})}catch{return e}}var dt=ut(T.createContext(null)),ft=class extends T.Component{render(){return T.createElement(dt.Provider,{value:this._reactInternals},this.props.children)}};function pt(){let e=T.useContext(dt);if(e===null)throw Error(`its-fine: useFiber must be called within a <FiberProvider />!`);let t=T.useId();return T.useMemo(()=>{for(let n of[e,e?.alternate]){if(!n)continue;let e=lt(n,!1,e=>{let n=e.memoizedState;for(;n;){if(n.memoizedState===t)return!0;n=n.next}});if(e)return e}},[e,t])}var mt=Symbol.for(`react.context`),ht=e=>typeof e==`object`&&!!e&&`$$typeof`in e&&e.$$typeof===mt;function gt(){let e=pt(),[t]=T.useState(()=>new Map);t.clear();let n=e;for(;n;){let e=n.type;ht(e)&&e!==dt&&!t.has(e)&&t.set(e,T.use(ut(e))),n=n.return}return t}function _t(){let e=gt();return T.useMemo(()=>Array.from(e.keys()).reduce((t,n)=>r=>T.createElement(t,null,T.createElement(n.Provider,{...r,value:e.get(n)})),e=>T.createElement(ft,{...e})),[e])}function vt(e){if(typeof requestAnimationFrame==`function`){let t=requestAnimationFrame(e);return()=>cancelAnimationFrame(t)}let t=setTimeout(e,16);return()=>clearTimeout(t)}function yt(){if(!T.Activity)throw Error(`its-fine: useActivityBridge requires React 19.2 or later!`);let e=pt(),[t]=T.useState(()=>{let t=[],n=!1;lt(e,!0,e=>{if(e.elementType===T.Activity){let n=e.child?.tag===22?e.child.stateNode:null;if(typeof n?._visibility!=`number`)throw Error(`its-fine: unsupported React Activity internals!`);t.push(n)}else e.tag===22&&e.return?.elementType!==T.Activity&&(n=!0)});let r=`hidden`,i=new Set,a,o={mounted:!1,connected:!1,subscribe(e){return i.add(e),()=>{i.delete(e)}},sync(e){o.mounted&&!o.connected&&n&&t.length>0?a||=vt(()=>{a=void 0,o.sync(!0)}):(a?.(),a=void 0);let s=r;if(o.mounted?o.connected?s=`visible`:e&&(s=t.every(e=>!!(e._visibility&1))?`visible`:`hidden`):s=`hidden`,r!==s){r=s;for(let e of i)e()}},Bridge({children:e}){return T.createElement(T.Activity,{mode:T.useSyncExternalStore(o.subscribe,()=>r,()=>`hidden`)},e)}};return o});return T.useInsertionEffect(()=>(t.mounted=!0,queueMicrotask(()=>t.sync(!1)),()=>{t.mounted=!1,queueMicrotask(()=>t.sync(!1))}),[t]),T.useLayoutEffect(()=>(t.connected=!0,t.sync(!1),()=>{t.connected=!1,t.sync(!0)}),[t]),t.Bridge}var bt=e(be()),xt=((e,t)=>typeof window<`u`&&((e=window.document)?.createElement||(t=window.navigator)?.product===`ReactNative`))()?T.useLayoutEffect:T.useEffect;function St(e){let t=T.useRef(e);return xt(()=>void(t.current=e),[e]),t}function Ct({promise:e,onSettled:t}){return T.use(e),xt(t,[t]),null}function wt(){let[e,t]=T.useState(null),n=T.useCallback(()=>t(null),[]),r=T.useCallback(e=>t(t=>t??Promise.resolve(e).then(()=>{},()=>{})),[]);return[e?(0,C.jsx)(T.Suspense,{fallback:null,children:(0,C.jsx)(Ct,{promise:e,onSettled:n})}):null,r]}var Tt=T.Activity?yt:()=>T.Fragment;function Et(){let e=pt(),t=_t(),n=Tt();return T.useMemo(()=>({children:r})=>{let i=lt(e,!0,e=>e.type===T.StrictMode)?T.StrictMode:T.Fragment;return(0,C.jsx)(i,{children:(0,C.jsx)(n,{children:(0,C.jsx)(t,{children:r})})})},[e,t,n])}function Dt({set:e}){return xt(()=>(e(new Promise(()=>null)),()=>e(!1)),[e]),null}var Ot=(e=>(e=class extends T.Component{constructor(...e){super(...e),this.state={error:!1}}componentDidCatch(e){this.props.set(e)}render(){return this.state.error?null:this.props.children}},e.getDerivedStateFromError=()=>({error:!0}),e))();function kt(e){let t=e.root;for(;t.getState().previousRoot;)t=t.getState().previousRoot;return t}var At=e=>e&&e.isOrthographicCamera,jt=e=>e&&e.hasOwnProperty(`current`),Mt=e=>e!=null&&(typeof e==`string`||typeof e==`number`||e.isColor),Nt=()=>{};function Pt(e){let t=typeof window<`u`?window.devicePixelRatio??2:1;return Array.isArray(e)?Math.min(Math.max(e[0],t),e[1]):e}function Ft(e){if(typeof window>`u`||typeof window.matchMedia!=`function`||!window.devicePixelRatio)return()=>{};let t,n=()=>{try{var e;t=window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`),typeof t?.addEventListener==`function`?t.addEventListener(`change`,i):(e=t)==null||e.addListener==null||e.addListener(i)}catch{t=void 0}},r=()=>{var e;typeof t?.removeEventListener==`function`?t.removeEventListener(`change`,i):(e=t)==null||e.removeListener==null||e.removeListener(i),t=void 0},i=()=>{r(),n(),e()};return n(),r}function It(e){return e.__r3f?.root.getState()}var E={obj:e=>e===Object(e)&&!E.arr(e)&&typeof e!=`function`,fun:e=>typeof e==`function`,str:e=>typeof e==`string`,num:e=>typeof e==`number`,boo:e=>typeof e==`boolean`,und:e=>e===void 0,nul:e=>e===null,arr:e=>Array.isArray(e),equ(e,t,{arrays:n=`shallow`,objects:r=`reference`,strict:i=!0}={}){if(typeof e!=typeof t||!!e!=!!t)return!1;if(E.str(e)||E.num(e)||E.boo(e))return e===t;let a=E.obj(e);if(a&&r===`reference`)return e===t;let o=E.arr(e);if(o&&n===`reference`)return e===t;if((o||a)&&e===t)return!0;let s;for(s in e)if(!(s in t))return!1;if(a&&n===`shallow`&&r===`shallow`){for(s in i?t:e)if(!E.equ(e[s],t[s],{strict:i,objects:`reference`}))return!1}else for(s in i?t:e)if(e[s]!==t[s])return!1;if(E.und(s)){if(o&&e.length===0&&t.length===0||a&&Object.keys(e).length===0&&Object.keys(t).length===0)return!0;if(e!==t)return!1}return!0}};function Lt(e){let t={nodes:{},materials:{},meshes:{}};return e&&e.traverse(e=>{e.name&&(t.nodes[e.name]=e),e.material&&!t.materials[e.material.name]&&(t.materials[e.material.name]=e.material),e.isMesh&&!t.meshes[e.name]&&(t.meshes[e.name]=e)}),t}function Rt(e){e.type!==`Scene`&&(e.dispose==null||e.dispose());for(let t in e){let n=e[t];n?.type!==`Scene`&&(n==null||n.dispose==null||n.dispose())}}var zt=[`children`,`key`,`ref`];function Bt(e){let t={};for(let n in e)zt.includes(n)||(t[n]=e[n]);return t}function Vt(e,t,n,r){let i=e,a=i?.__r3f;return a||(a={root:t,type:n,parent:null,children:[],props:Bt(r),object:i,eventCount:0,handlers:{},previousVisible:void 0,isHidden:!1},i&&(i.__r3f=a)),a}function Ht(e,t){if(!t.includes(`-`)||t in e)return{root:e,key:t,target:e[t]};let n=e,r=t.split(`-`);for(let i of r){if(typeof n!=`object`||!n){if(n!==void 0){let e=r.slice(r.indexOf(i)).join(`-`);return{root:n,key:e,target:void 0}}return{root:e,key:t,target:void 0}}t=i,e=n,n=n[t]}return{root:e,key:t,target:n}}var D=/-\d+$/;function Ut(e,t){if(E.str(t.props.attach)){if(D.test(t.props.attach)){let n=t.props.attach.replace(D,``),{root:r,key:i}=Ht(e.object,n);Array.isArray(r[i])||(r[i]=[])}let{root:n,key:r}=Ht(e.object,t.props.attach);t.previousAttach=n[r],n[r]=t.object}else E.fun(t.props.attach)&&(t.previousAttach=t.props.attach(e.object,t.object))}function Wt(e,t){if(E.str(t.props.attach)){let{root:n,key:r}=Ht(e.object,t.props.attach),i=t.previousAttach;i===void 0?delete n[r]:n[r]=i}else t.previousAttach==null||t.previousAttach(e.object,t.object);delete t.previousAttach}var Gt=[...zt,`args`,`dispose`,`attach`,`object`,`onUpdate`,`dispose`],Kt=new Map;function qt(e){let t=Kt.get(e.constructor);try{t||(t=new e.constructor,Kt.set(e.constructor,t))}catch{}return t}function Jt(e,t){let n={};for(let r in t)if(!Gt.includes(r)&&!E.equ(t[r],e.props[r])){n[r]=t[r];for(let e in t)e.startsWith(`${r}-`)&&(n[e]=t[e])}for(let r in e.props){if(Gt.includes(r)||t.hasOwnProperty(r))continue;let{root:i,key:a}=Ht(e.object,r);if(i.constructor&&i.constructor.length===0){let e=qt(i);E.und(e)||(n[r]=e[a])}else n[r]=0}return n}var Yt=[`map`,`emissiveMap`,`sheenColorMap`,`specularColorMap`,`envMap`],Xt=/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;function O(e,t){var n;let r=e.__r3f,i=r&&kt(r).getState(),a=r?.eventCount;for(let n in t){let a=t[n];if(Gt.includes(n))continue;if(r&&Xt.test(n)){typeof a==`function`?r.handlers[n]=a:delete r.handlers[n],r.eventCount=Object.keys(r.handlers).length;continue}if(a===void 0)continue;if(n===`visible`&&r!=null&&r.isHidden&&r.previousVisible!==void 0){r.previousVisible=a;continue}let{root:s,key:c,target:l}=Ht(e,n);if(l===void 0&&(typeof s!=`object`||!s))throw Error(`R3F: Cannot set "${n}". Ensure it is an object before setting "${c}".`);if(l instanceof re&&a instanceof re)l.mask=a.mask;else if(l instanceof _e&&Mt(a))l.set(a);else if(typeof l==`object`&&l&&typeof l.set==`function`&&typeof l.copy==`function`&&a!=null&&a.constructor&&l.constructor===a.constructor)l.copy(a);else if(typeof l==`object`&&l&&typeof l.set==`function`&&Array.isArray(a))typeof l.fromArray==`function`?l.fromArray(a):l.set(...a);else if(typeof l==`object`&&l&&typeof l.set==`function`&&typeof a==`number`)typeof l.setScalar==`function`?l.setScalar(a):l.set(a);else if(s instanceof b&&c===`uniforms`&&E.obj(a)){E.obj(s.uniforms)||(s.uniforms={});let e=s.uniforms,t=a;for(let n in t){let r=t[n],i=e[n];i?Object.assign(i,r):e[n]={...r}}}else{var o;s[c]=a,i&&!i.linear&&Yt.includes(c)&&(o=s[c])!=null&&o.isTexture&&s[c].format===1023&&s[c].type===1009&&(s[c].colorSpace=y)}}if(r!=null&&r.parent&&i!=null&&i.internal&&(n=r.object)!=null&&n.isObject3D&&a!==r.eventCount){let e=r.object,t=i.internal.interaction.indexOf(e);t>-1&&i.internal.interaction.splice(t,1),r.eventCount&&e.raycast!==null&&i.internal.interaction.push(e)}return r&&r.props.attach===void 0&&(r.object.isBufferGeometry?r.props.attach=`geometry`:r.object.isMaterial&&(r.props.attach=`material`)),r&&k(r),e}function k(e){var t;if(!e.parent)return;e.props.onUpdate==null||e.props.onUpdate(e.object);let n=(t=e.root)==null||t.getState==null?void 0:t.getState();n&&n.internal.frames===0&&n.invalidate()}function Zt(e,t){e.manual||(At(e)?(e.left=t.width/-2,e.right=t.width/2,e.top=t.height/2,e.bottom=t.height/-2):e.aspect=t.width/t.height,e.updateProjectionMatrix())}var Qt=e=>e?.isObject3D;function $t(e){return(e.eventObject||e.object).uuid+`/`+e.index+e.instanceId}function en(e,t,n,r){let i=n.get(t);i&&(n.delete(t),n.size===0&&(e.delete(r),i.target.releasePointerCapture(r)))}function tn(e,t,n){let{internal:r}=e.getState();for(let e=0;e<r.interaction.length;e++)r.interaction[e]===t&&(r.interaction[e]=n);for(let e=0;e<r.initialHits.length;e++)r.initialHits[e]===t&&(r.initialHits[e]=n);r.hovered.forEach((e,i)=>{if(e.eventObject===t||e.object===t){r.hovered.delete(i);let a={...e,eventObject:e.eventObject===t?n:e.eventObject,object:e.object===t?n:e.object};r.hovered.set($t(a),a)}}),r.capturedMap.forEach(e=>{for(let[r,i]of Array.from(e)){let{intersection:a}=i;(r===t||a.object===t||a.eventObject===t)&&(r===t&&e.delete(r),e.set(r===t?n:r,{...i,intersection:{...a,object:a.object===t?n:a.object,eventObject:a.eventObject===t?n:a.eventObject}}))}})}function nn(e,t){let{internal:n}=e.getState();n.interaction=n.interaction.filter(e=>e!==t),n.initialHits=n.initialHits.filter(e=>e!==t),n.hovered.forEach((e,r)=>{(e.eventObject===t||e.object===t)&&n.hovered.delete(r)}),n.capturedMap.forEach((e,r)=>{en(n.capturedMap,t,e,r)})}function rn(e){function t(t){let{internal:n}=e.getState(),r=t.offsetX-n.initialClick[0],i=t.offsetY-n.initialClick[1];return Math.round(Math.sqrt(r*r+i*i))}function n(e){return e.filter(e=>[`Move`,`Over`,`Enter`,`Out`,`Leave`].some(t=>e.__r3f?.handlers[`onPointer`+t]))}function r(t,n){let r=e.getState(),i=new Set,a=[],o=n?n(r.internal.interaction):r.internal.interaction;for(let e=0;e<o.length;e++){let t=It(o[e]);t&&(t.raycaster.camera=void 0)}r.previousRoot||r.events.compute==null||r.events.compute(t,r);function s(e){let n=It(e);return!n||!n.events.enabled||n.raycaster.camera===null?[]:(n.raycaster.camera===void 0&&(n.events.compute==null||n.events.compute(t,n,n.previousRoot?.getState()),n.raycaster.camera===void 0&&(n.raycaster.camera=null)),n.raycaster.camera?n.raycaster.intersectObject(e,!0):[])}let c=o.flatMap(s).sort((e,t)=>{let n=It(e.object),r=It(t.object);return!n||!r?e.distance-t.distance:r.events.priority-n.events.priority||e.distance-t.distance}).filter(e=>{let t=$t(e);return!i.has(t)&&(i.add(t),!0)});r.events.filter&&(c=r.events.filter(c,r));for(let e of c){let t=e.object;for(;t;){var l;(l=t.__r3f)!=null&&l.eventCount&&a.push({...e,eventObject:t}),t=t.parent}}if(`pointerId`in t&&r.internal.capturedMap.has(t.pointerId))for(let e of r.internal.capturedMap.get(t.pointerId).values())i.has($t(e.intersection))||a.push(e.intersection);return a}function i(e,t,n,r){if(e.length){let i={stopped:!1};for(let o of e){let s=It(o.object);if(s||o.object.traverseAncestors(e=>{let t=It(e);if(t)return s=t,!1}),s){let{raycaster:c,pointer:l,camera:u,internal:d}=s,f=new S(l.x,l.y,0).unproject(u),p=e=>d.capturedMap.get(e)?.has(o.eventObject)??!1,m=e=>{let n={intersection:o,target:t.target};d.capturedMap.has(e)?d.capturedMap.get(e).set(o.eventObject,n):d.capturedMap.set(e,new Map([[o.eventObject,n]])),t.target.setPointerCapture(e)},h=e=>{let t=d.capturedMap.get(e);t&&en(d.capturedMap,o.eventObject,t,e)},g={};for(let e in t){let n=t[e];typeof n!=`function`&&(g[e]=n)}let _={...o,...g,pointer:l,intersections:e,stopped:i.stopped,delta:n,unprojectedPoint:f,ray:c.ray,camera:u,stopPropagation(){let n=`pointerId`in t&&d.capturedMap.get(t.pointerId);(!n||n.has(o.eventObject))&&(_.stopped=i.stopped=!0,d.hovered.size&&Array.from(d.hovered.values()).find(e=>e.eventObject===o.eventObject)&&a([...e.slice(0,e.indexOf(o)),o]))},target:{hasPointerCapture:p,setPointerCapture:m,releasePointerCapture:h},currentTarget:{hasPointerCapture:p,setPointerCapture:m,releasePointerCapture:h},nativeEvent:t};if(r(_),i.stopped===!0)break}}}return e}function a(t){let{internal:n}=e.getState();for(let e of n.hovered.values())if(!t.length||!t.find(t=>t.object===e.object&&t.index===e.index&&t.instanceId===e.instanceId)){let r=e.eventObject.__r3f;if(n.hovered.delete($t(e)),r!=null&&r.eventCount){let n=r.handlers,i={...e,intersections:t};n.onPointerOut==null||n.onPointerOut(i),n.onPointerLeave==null||n.onPointerLeave(i)}}}function o(e,t){for(let n=0;n<t.length;n++){let r=t[n].__r3f;r==null||r.handlers.onPointerMissed==null||r.handlers.onPointerMissed(e)}}function s(s){switch(s){case`onPointerLeave`:case`onPointerCancel`:return()=>a([]);case`onLostPointerCapture`:return t=>{let{internal:n}=e.getState();`pointerId`in t&&n.capturedMap.has(t.pointerId)&&requestAnimationFrame(()=>{n.capturedMap.has(t.pointerId)&&(n.capturedMap.delete(t.pointerId),a([]))})}}return function(c){let{onPointerMissed:l,internal:u}=e.getState();u.lastEvent.current=c;let d=s===`onPointerMove`,f=s===`onClick`||s===`onContextMenu`||s===`onDoubleClick`,p=r(c,d?n:void 0),m=f?t(c):0;s===`onPointerDown`&&(u.initialClick=[c.offsetX,c.offsetY],u.initialHits=p.map(e=>e.eventObject)),f&&!p.length&&m<=2&&(o(c,u.interaction),l&&l(c)),d&&a(p);function h(e){let t=e.eventObject,n=t.__r3f;if(!(n!=null&&n.eventCount))return;let r=n.handlers;if(d){if(r.onPointerOver||r.onPointerEnter||r.onPointerOut||r.onPointerLeave){let t=$t(e),n=u.hovered.get(t);n?n.stopped&&e.stopPropagation():(u.hovered.set(t,e),r.onPointerOver==null||r.onPointerOver(e),r.onPointerEnter==null||r.onPointerEnter(e))}r.onPointerMove==null||r.onPointerMove(e)}else{let n=r[s];n?(!f||u.initialHits.includes(t))&&(o(c,u.interaction.filter(e=>!u.initialHits.includes(e))),n(e)):f&&u.initialHits.includes(t)&&o(c,u.interaction.filter(e=>!u.initialHits.includes(e)))}}i(p,c,m,h)}}return{handlePointer:s}}var an=e=>typeof e?.then==`function`,on=e=>Object.assign(Promise.resolve(e),{status:`fulfilled`,value:e}),sn=e=>{let t=Promise.reject(e);return t.catch(()=>{}),Object.assign(t,{status:`rejected`,reason:e})},cn=()=>{let e,t,n=new Promise((r,i)=>{e=e=>{Object.assign(n,{status:`fulfilled`,value:e}),r(e)},t=e=>{Object.assign(n,{status:`rejected`,reason:e}),i(e)}});return n.status=`pending`,n.catch(()=>{}),{promise:n,resolve:e,reject:t}},ln=e=>!!(e!=null&&e.render);function un(e,t){let n={canvas:e,powerPreference:`high-performance`,antialias:!0,alpha:!0};return typeof t==`function`?t(n):ln(t)?t:new ae({...n,...t})}function dn(e){if((e.hasInitialized==null?void 0:e.hasInitialized())===!1)return;let t=pn(()=>{var t;return e.dispose?e.dispose():(t=e.renderLists)==null||t.dispose==null?void 0:t.dispose()});if(an(t))return Promise.resolve(t).catch(e=>console.warn(`[R3F] Error disposing renderer`,e)).then(()=>pn(()=>e.forceContextLoss==null?void 0:e.forceContextLoss()));pn(()=>e.forceContextLoss==null?void 0:e.forceContextLoss())}function fn(e,t){if(e){if(t)return dn(e);pn(()=>{var t;return(t=e.renderLists)==null||t.dispose==null?void 0:t.dispose()}),pn(()=>e.forceContextLoss==null?void 0:e.forceContextLoss())}}function pn(e){try{return e()}catch(e){console.warn(`[R3F] Error while unmounting root; teardown may be incomplete:`,e)}}var mn=T.createContext(null),hn=(e,t)=>{let n=tt((n,r)=>{let i=new S,a=new S,o=new S;function s(e=r().camera,t=a,n=r().size){let{width:s,height:c,top:l,left:u}=n,d=s/c;t.isVector3?o.copy(t):o.set(...t);let f=e.getWorldPosition(i).distanceTo(o);if(At(e))return{width:s/e.zoom,height:c/e.zoom,top:l,left:u,factor:1,distance:f,aspect:d};{let t=e.fov*Math.PI/180,n=2*Math.tan(t/2)*f,r=s/c*n;return{width:r,height:n,top:l,left:u,factor:s/r,distance:f,aspect:d}}}let c,l=e=>n(t=>({performance:{...t.performance,current:e}})),u=new p;return{set:n,get:r,gl:null,camera:null,raycaster:null,events:{priority:1,enabled:!0,connected:!1},scene:null,xr:null,invalidate:(t=1)=>e(r(),t),advance:(e,n)=>t(e,n,r()),legacy:!1,linear:!1,flat:!1,controls:null,clock:new me,pointer:u,mouse:u,frameloop:`always`,onPointerMissed:void 0,performance:{current:1,min:.5,max:1,debounce:200,regress:()=>{let e=r();c&&clearTimeout(c),e.performance.current!==e.performance.min&&l(e.performance.min),c=setTimeout(()=>l(r().performance.max),e.performance.debounce)}},size:{width:0,height:0,top:0,left:0},viewport:{initialDpr:0,dpr:0,width:0,height:0,top:0,left:0,aspect:0,distance:0,factor:0,getCurrentViewport:s},setEvents:e=>n(t=>({...t,events:{...t.events,...e}})),setSize:(e,t,i=0,o=0)=>{let c=r().camera,l={width:e,height:t,top:i,left:o};n(e=>({size:l,viewport:{...e.viewport,...s(c,a,l)}}))},setDpr:e=>n(t=>{let n=Pt(e);return{viewport:{...t.viewport,dpr:n,initialDpr:t.viewport.initialDpr||n}}}),setFrameloop:(e=`always`)=>{let t=r().clock;t.stop(),t.elapsedTime=0,e!==`never`&&(t.start(),t.elapsedTime=0),n(()=>({frameloop:e}))},previousRoot:void 0,internal:{interaction:[],hovered:new Map,subscribers:[],initialClick:[0,0],initialHits:[],capturedMap:new Map,lastEvent:T.createRef(),active:!1,frames:0,priority:0,subscribe:(e,t,n)=>{let i=r().internal;return i.priority+=+(t>0),i.subscribers.push({ref:e,priority:t,store:n}),i.subscribers=i.subscribers.sort((e,t)=>e.priority-t.priority),()=>{let n=r().internal;n!=null&&n.subscribers&&(n.priority-=+(t>0),n.subscribers=n.subscribers.filter(t=>t.ref!==e))}}}}}),r=n.getState(),i=r.size,a=r.viewport.dpr,o=r.camera;return n.subscribe(()=>{let{camera:e,size:t,viewport:r,gl:s,set:c}=n.getState();if(t.width!==i.width||t.height!==i.height||r.dpr!==a){i=t,a=r.dpr,Zt(e,t),r.dpr>0&&s.setPixelRatio(r.dpr);let n=typeof HTMLCanvasElement<`u`&&s.domElement instanceof HTMLCanvasElement;s.setSize(t.width,t.height,n)}e!==o&&(o=e,c(t=>({viewport:{...t.viewport,...t.viewport.getCurrentViewport(e)}})))}),n.subscribe(t=>e(t)),n};function gn(){let e=T.useContext(mn);if(!e)throw Error(`R3F: Hooks can only be used within the Canvas component!`);return e}function _n(e=e=>e,t){return gn()(e,t)}function vn(e,t=0){let n=gn(),r=n.getState().internal.subscribe,i=St(e);return xt(()=>r(i,t,n),[t,r,n]),null}var yn=new WeakMap,bn=e=>typeof e==`function`&&e?.prototype?.constructor===e;function xn(e,t){return function(n,...r){let i;return bn(n)?(i=yn.get(n),i||(i=new n,yn.set(n,i))):i=n,e&&e(i),Promise.all(r.map(e=>new Promise((n,r)=>i.load(e,e=>{Qt(e?.scene)&&Object.assign(e,Lt(e.scene)),n(e)},t,t=>r(Error(`Could not load ${e}: ${t?.message}`))))))}}function Sn(e,t,n,r){let i=Array.isArray(t)?t:[t],a=ot(xn(n,r),[e,...i],{equal:E.equ});return Array.isArray(t)?a:a[0]}Sn.preload=function(e,t,n){let r=Array.isArray(t)?t:[t];return st(xn(n),[e,...r])},Sn.clear=function(e,t){return ct([e,...Array.isArray(t)?t:[t]])};var Cn=1,wn=8,Tn=32,En=2,Dn=268435456,On={objects:`shallow`};function kn(e,t){if(!t&&typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement&&e.parentElement){let{width:t,height:n,top:r,left:i}=e.parentElement.getBoundingClientRect();return{width:t,height:n,top:r,left:i}}return!t&&typeof OffscreenCanvas<`u`&&e instanceof OffscreenCanvas?{width:e.width,height:e.height,top:0,left:0}:{width:0,height:0,top:0,left:0,...t}}function An({store:e,configuration:t},n,i){let{gl:a,scene:o,camera:c,shadows:l=!1,linear:u=!1,flat:d=!1,legacy:f=!1,frameloop:p=`always`,dpr:m=[1,2],performance:_,onPointerMissed:ee}=i,te=kn(n,i.size),re={...i,shadows:l,linear:u,flat:d,legacy:f,frameloop:p,size:te},b=e.getState(),x=b.gl,ie=t.previous,ae=e=>!ie||!E.equ(re[e],ie[e],On);t.previous=void 0;let oe=b.raycaster;if(oe||b.set({raycaster:oe=new h}),ae(`raycaster`)){let{params:e,...t}=i.raycaster??{};O(oe,{...t,params:{...oe.params,...e}})}if(!b.camera||b.camera===t.camera&&ae(`camera`)){t.camera=c;let e=c?.isCamera,n=e?c:i.orthographic?new v(0,0,0,0,.1,1e3):new s(75,0,.1,1e3);e||(n.position.z=5,c&&(O(n,c),n.manual||(`aspect`in c||`left`in c||`right`in c||`bottom`in c||`top`in c)&&(n.manual=!0,n.updateProjectionMatrix())),!b.camera&&!(c!=null&&c.rotation)&&n.lookAt(0,0,0)),b.set({camera:n}),oe.camera=n}if(!b.scene){let t;o!=null&&o.isScene?(t=o,Vt(t,e,``,{})):(t=new r,Vt(t,e,``,{}),o&&O(t,o)),b.set({scene:t})}if(i.events&&!b.events.handlers&&b.set({events:i.events(e)}),ae(`size`)&&b.setSize(te.width,te.height,te.top,te.left),b.viewport.dpr!==Pt(m)&&b.setDpr(m),ae(`frameloop`)&&b.setFrameloop(p),ae(`onPointerMissed`)&&b.set({onPointerMissed:ee}),_&&ae(`performance`)&&b.set(e=>({performance:{...e.performance,..._}})),!b.xr){let t=(t,n)=>{let r=e.getState();r.frameloop!==`never`&&Ir(t,!0,r,n)},n=()=>{let n=e.getState();n.gl.xr.enabled=n.gl.xr.isPresenting,n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting?t:null),n.gl.xr.isPresenting||Fr(n)},r={connect(){let t=e.getState().gl;t.xr.addEventListener(`sessionstart`,n),t.xr.addEventListener(`sessionend`,n)},disconnect(){let t=e.getState().gl;t.xr.removeEventListener(`sessionstart`,n),t.xr.removeEventListener(`sessionend`,n)}};typeof x.xr?.addEventListener==`function`&&r.connect(),b.set({xr:r})}if(x.shadowMap&&ae(`shadows`)){let e=x.shadowMap.enabled,t=x.shadowMap.type;if(x.shadowMap.enabled=!!l,E.boo(l))x.shadowMap.type=2;else if(E.str(l)){let e={basic:0,percentage:1,soft:2,variance:3};x.shadowMap.type=e[l]??2}else E.obj(l)&&Object.assign(x.shadowMap,l);(e!==x.shadowMap.enabled||t!==x.shadowMap.type)&&(x.shadowMap.needsUpdate=!0)}let se=a&&!E.fun(a)&&!ln(a)?a:void 0;ae(`legacy`)&&(ne.enabled=!f,b.set({legacy:f})),ae(`linear`)&&(se?.outputColorSpace===void 0&&(x.outputColorSpace=u?g:y),b.set({linear:u})),ae(`flat`)&&(se?.toneMapping===void 0&&(x.toneMapping=d?0:4),b.set({flat:d})),se&&ae(`gl`)&&O(x,se),t.previous=re}function jn(e){let t=()=>e.store.getState().gl?.xr,n=()=>{var r,i,a;let o=e.store.getState();if((r=t())!=null&&r.isPresenting||(i=t())!=null&&i.getSession!=null&&i.getSession()){t().addEventListener(`sessionend`,n);return}(a=t())==null||a.removeEventListener==null||a.removeEventListener(`sessionend`,n);let s=e.configuration.previous;if(!s)return;let c=s.dpr??[1,2];o.viewport.dpr!==Pt(c)&&o.setDpr(c)},r=Ft(n);return()=>{var e;r(),(e=t())==null||e.removeEventListener==null||e.removeEventListener(`sessionend`,n)}}var Mn={name:`@react-three/fiber`,version:`9.8.2`,description:`A React renderer for Threejs`,keywords:[`react`,`renderer`,`fiber`,`three`,`threejs`],author:`Paul Henschel (https://github.com/drcmda)`,license:`MIT`,maintainers:[`Josh Ellis (https://github.com/joshuaellis)`,`Cody Bennett (https://github.com/codyjasonbennett)`,`Kris Baumgarter (https://github.com/krispya)`],bugs:{url:`https://github.com/pmndrs/react-three-fiber/issues`},homepage:`https://github.com/pmndrs/react-three-fiber#readme`,repository:{type:`git`,url:`git+https://github.com/pmndrs/react-three-fiber.git`},collective:{type:`opencollective`,url:`https://opencollective.com/react-three-fiber`},main:`dist/react-three-fiber.cjs.js`,module:`dist/react-three-fiber.esm.js`,types:`dist/react-three-fiber.cjs.d.ts`,"react-native":`native/dist/react-three-fiber-native.cjs.js`,files:[`dist`,`native`,`react-reconciler`,`CHANGELOG.md`],sideEffects:!1,preconstruct:{entrypoints:[`index.tsx`,`native.tsx`]},scripts:{prebuild:`cp ../../readme.md readme.md`},devDependencies:{"@types/react-reconciler":`^0.33.0`,"react-reconciler":`^0.34.0`},dependencies:{"@babel/runtime":`^7.17.8`,"@types/webxr":`*`,"base64-js":`^1.5.1`,buffer:`^6.0.3`,"its-fine":`^2.1.1`,"react-use-measure":`^2.1.7`,scheduler:`^0.28.0`,"suspend-react":`^0.1.3`,"use-sync-external-store":`^1.4.0`,zustand:`^5.0.3`},peerDependencies:{expo:`>=43.0`,"expo-asset":`>=8.4`,"expo-file-system":`>=11.0`,"expo-gl":`>=11.0`,react:`>=19 <19.4`,"react-dom":`>=19 <19.4`,"react-native":`>=0.78`,three:`>=0.156`},peerDependenciesMeta:{"react-dom":{optional:!0},"react-native":{optional:!0},expo:{optional:!0},"expo-asset":{optional:!0},"expo-file-system":{optional:!0},"expo-gl":{optional:!0}}};function Nn(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,`default`)?e.default:e}var Pn={exports:{}},Fn={exports:{}};Fn.exports;var In;function Ln(){return In||(In=1,function(e){e.exports=function(e){function t(e,t,n,r){return new ao(e,t,n,r)}function n(){}function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function a(e){if(i(e)!==e)throw Error(r(188))}function o(e){var t=e.alternate;if(!t){if(t=i(e),t===null)throw Error(r(188));return t===e?e:null}for(var n=e,o=t;;){var s=n.return;if(s===null)break;var c=s.alternate;if(c===null){if(o=s.return,o!==null){n=o;continue}break}if(s.child===c.child){for(c=s.child;c;){if(c===n)return a(s),e;if(c===o)return a(s),t;c=c.sibling}throw Error(r(188))}if(n.return!==o.return)n=s,o=c;else{for(var l=!1,u=s.child;u;){if(u===n){l=!0,n=s,o=c;break}if(u===o){l=!0,o=s,n=c;break}u=u.sibling}if(!l){for(u=c.child;u;){if(u===n){l=!0,n=c,o=s;break}if(u===o){l=!0,o=c,n=s;break}u=u.sibling}if(!l)throw Error(r(189))}}if(n.alternate!==o)throw Error(r(190))}if(n.tag!==3)throw Error(r(188));return n.stateNode.current===n?e:t}function s(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=s(e),t!==null)return t;e=e.sibling}return null}function c(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(e.tag!==4&&(t=c(e),t!==null))return t;e=e.sibling}return null}function l(e){return typeof e!=`object`||!e?null:(e=Uo&&e[Uo]||e[`@@iterator`],typeof e==`function`?e:null)}function u(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Go?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case Oo:return`Fragment`;case Ao:return`Profiler`;case ko:return`StrictMode`;case Po:return`Suspense`;case Fo:return`SuspenseList`;case Ro:return`Activity`;case Vo:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case Do:return`Portal`;case Mo:return e.displayName||`Context`;case jo:return(e._context.displayName||`Context`)+`.Consumer`;case No:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case Io:return t=e.displayName||null,t===null?u(e.type)||`Memo`:t;case Lo:t=e._payload,e=e._init;try{return u(e(t))}catch{}}return null}function d(e){return{current:e}}function f(e){0>kl||(e.current=Ol[kl],Ol[kl]=null,kl--)}function p(e,t){kl++,Ol[kl]=e.current,e.current=t}function m(e){return e>>>=0,e===0?32:31-(Ml(e)/Nl|0)|0}function h(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function g(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=h(n))):i=h(o):i=h(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=h(n))):i=h(o)):i=h(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function v(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-jl(n),i=1<<r;t|=e[r],n&=~i}return t}function y(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ee(){var e=Il;return Il<<=1,!(Il&62914560)&&(Il=4194304),e}function te(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ne(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function re(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-jl(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&b(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function b(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-jl(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function x(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-jl(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ie(e,t){var n=t&-t;return n=n&42?1:ae(n),(n&(e.suspendedLanes|t))===0?n:0}function ae(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function oe(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function se(e){if(typeof Kl==`function`&&ql(e),Yl&&typeof Yl.setStrictMode==`function`)try{Yl.setStrictMode(Jl,e)}catch{}}function S(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=gf.identifierPrefix;var n=Xl++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ce(e){if(e==null||typeof e==`string`)return e;var t=null,n=wf;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function le(e,t){return e=ce(e),t=ce(t),t==null?e===`auto`?null:e:t===`auto`?null:t}function ue(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}function de(e){if(eu===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);eu=t&&t[1]||``,tu=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+eu+e+tu}function fe(e,t){if(!e||nu)return``;nu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{nu=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?de(n):``}function pe(e,t){switch(e.tag){case 26:case 27:case 5:return de(e.type);case 16:return de(`Lazy`);case 13:return e.child!==t&&t!==null?de(`Suspense Fallback`):de(`Suspense`);case 19:return de(`SuspenseList`);case 0:case 15:return fe(e.type,!1);case 11:return fe(e.type.render,!1);case 1:return fe(e.type,!0);case 31:return de(`Activity`);case 30:return de(`ViewTransition`);default:return``}}function me(e){try{var t=``,n=null;do t+=pe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}function he(e,t){if(typeof e==`object`&&e){var n=ru.get(e);return n===void 0?(t={value:e,source:t,stack:me(t)},ru.set(e,t),t):n}return{value:e,source:t,stack:me(t)}}function ge(e,t){iu[au++]=su,iu[au++]=ou,ou=e,su=t}function _e(e,t,n){cu[lu++]=du,cu[lu++]=fu,cu[lu++]=uu,uu=e;var r=du;e=fu;var i=32-jl(r)-1;r&=~(1<<i),n+=1;var a=32-jl(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,du=1<<32-jl(t)+i|n<<i|r,fu=a+e}else du=1<<a|n<<i|r,fu=e}function ve(e){e.return!==null&&(ge(e,1),_e(e,1,0))}function ye(e){for(;e===ou;)ou=iu[--au],iu[au]=null,su=iu[--au],iu[au]=null;for(;e===uu;)uu=cu[--lu],cu[lu]=null,fu=cu[--lu],cu[lu]=null,du=cu[--lu],cu[lu]=null}function be(e,t){cu[lu++]=du,cu[lu++]=fu,cu[lu++]=uu,du=t.id,fu=t.overflow,uu=e}function C(e,t){p(hu,t),p(mu,e),p(pu,null),e=Zo(t),f(pu),p(pu,e)}function xe(){f(pu),f(mu),f(hu)}function Se(e){var t=e.memoizedState;t!==null&&(t=t.memoizedState,ls?Os._currentValue=t:Os._currentValue2=t,p(gu,e)),t=pu.current;var n=Qo(t,e.type);t!==n&&(p(mu,e),p(pu,n))}function Ce(e){mu.current===e&&(f(pu),f(mu)),gu.current===e&&(f(gu),ls?Os._currentValue=Ds:Os._currentValue2=Ds)}function we(e){throw Ae(he(Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),bu}function Te(e,t){if(!ds)throw Error(r(175));Uc(e.stateNode,e.type,e.memoizedProps,t,e)||we(e,!0)}function Ee(e){for(_u=e.return;_u;)switch(_u.tag){case 5:case 31:case 13:yu=!1;return;case 27:case 3:yu=!0;return;default:_u=_u.return}}function De(e){if(!ds||e!==_u)return!1;if(!G)return Ee(e),G=!0,!1;var t=e.tag;if(Sl?t!==3&&t!==27&&(t!==5||al(e.type)&&!is(e.type,e.memoizedProps))&&W&&we(e):t!==3&&(t!==5||al(e.type)&&!is(e.type,e.memoizedProps))&&W&&we(e),Ee(e),t===13){if(!ds)throw Error(r(316));if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(r(317));W=Jc(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(r(317));W=qc(e)}else W=Sl&&t===27?Nc(e.type,W):_u?Mc(e.stateNode):null;return!0}function Oe(){ds&&(W=_u=null,G=!1)}function ke(){var e=vu;return e!==null&&(cf===null?cf=e:cf.push.apply(cf,e),vu=null),e}function Ae(e){vu===null?vu=[e]:vu.push(e)}function je(e,t,n){ls?(p(xu,t._currentValue),t._currentValue=n):(p(xu,t._currentValue2),t._currentValue2=n)}function Me(e){var t=xu.current;ls?e._currentValue=t:e._currentValue2=t,f(xu)}function Ne(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Pe(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Ne(o.return,n,e),i||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(r(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ne(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Ne(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Fe(e,t,n,i){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(r(387));if(s=s.memoizedProps,s!==null){var c=a.type;Zl(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===gu.current){if(s=a.alternate,s===null)throw Error(r(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Os]:e.push(Os))}a=a.return}return e!==null&&Pe(t,e,n,i),t.flags|=262144,e!==null}function Ie(e){for(e=e.firstContext;e!==null;){var t=e.context;if(!Zl(ls?t._currentValue:t._currentValue2,e.memoizedValue))return!0;e=e.next}return!1}function Le(e){Su=e,Cu=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function w(e){return ze(Su,e)}function Re(e,t){return Su===null&&Le(e),ze(e,t)}function ze(e,t){var n=ls?t._currentValue:t._currentValue2;if(t={context:t,memoizedValue:n,next:null},Cu===null){if(e===null)throw Error(r(308));Cu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Cu=Cu.next=t;return n}function Be(){return{controller:new wu,data:new Map,refCount:0}}function Ve(e){e.refCount--,e.refCount===0&&Tu(Eu,function(){e.controller.abort()})}function He(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}function Ue(e){var t=e.transitionTypes;return e.transitionTypes=null,t}function We(){}function Ge(e){e!==Au&&e.next===null&&(Au===null?ku=Au=e:Au=Au.next=e),Mu=!0,ju||(ju=!0,Qe())}function Ke(e,t){if(!Nu&&Mu){Nu=!0;do for(var n=!1,r=ku;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-jl(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Ze(r,a))}else a=Q,a=g(r,r===X?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==cs),!(a&3)||_(r,a)||(n=!0,Ze(r,a))}r=r.next}while(n);Nu=!1}}function qe(){Je()}function Je(){Mu=ju=!1;var e=0;Pu!==0&&_s()&&(e=Pu);for(var t=Vl(),n=null,r=ku;r!==null;){var i=r.next,a=Ye(r,t);a===0?(r.next=null,n===null?ku=i:n.next=i,i===null&&(Au=n)):(n=r,(e!==0||a&3)&&(Mu=!0)),r=i}hf!==0&&hf!==5||Ke(e,!1),Pu!==0&&(Pu=0)}function Ye(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-jl(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=y(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=X,n=Q,n=g(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==cs),r=e.callbackNode,n===0||e===t&&($===2||$===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Rl(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Rl(r),oe(n)){case 2:case 8:n=Ul;break;case 32:n=Wl;break;case 268435456:n=Gl;break;default:n=Wl}return r=Xe.bind(null,e),n=Ll(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Rl(r),e.callbackPriority=2,e.callbackNode=null,2}function Xe(e,t){if(hf!==0&&hf!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Xa()&&e.callbackNode!==n)return null;var r=Q;return r=g(e,e===X?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==cs),r===0?null:(wa(e,r,t),Ye(e,Vl()),e.callbackNode!=null&&e.callbackNode===n?Xe.bind(null,e):null)}function Ze(e,t){if(Xa())return null;wa(e,t,!0)}function Qe(){As?js(function(){Y&6?Ll(Hl,qe):Je()}):Ll(Hl,qe)}function $e(){if(Pu===0){var e=Lu;e===0&&(e=Pl,Pl<<=1,!(Pl&261888)&&(Pl=256)),Pu=e}return Pu}function et(e,t){if(Fu===null){var n=Fu=[];Iu=0,Lu=$e(),Ru={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Iu++,t.then(tt,tt),t}function tt(){if(--Iu===0&&(Ou=null,Fu!==null)){Ru!==null&&(Ru.status=`fulfilled`);var e=Fu;Fu=null,Lu=0,Ru=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function nt(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}function rt(){var e=Bu.current;return e===null?X.pooledCache:e}function it(e,t){t===null?p(Bu,Bu.current):p(Bu,t.pool)}function at(){var e=rt();return e===null?null:{parent:ls?Du._currentValue:Du._currentValue2,pool:e}}function ot(e,t){if(Zl(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!$l.call(t,i)||!Zl(e[i],t[i]))return!1}return!0}function st(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ct(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(We,We),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,dt(e),e===void 0&&!(`reason`in t)?Error(r(600)):e;default:if(typeof t.status==`string`)t.then(We,We);else{if(e=X,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,dt(e),e}throw Gu=t,Vu}}function lt(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Gu=e,Vu):e}}function ut(){if(Gu===null)throw Error(r(459));var e=Gu;return Gu=null,e}function dt(e){if(e===Vu||e===Uu)throw Error(r(483))}function ft(e){var t=qu;return qu+=1,Ku===null&&(Ku=[]),ct(Ku,e,t)}function pt(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function mt(e,t){throw t.$$typeof===To?Error(r(525)):(e=Object.prototype.toString.call(t),Error(r(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function ht(e){function n(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function i(t,r){if(!e)return null;for(;r!==null;)n(t,r),r=r.sibling;return null}function a(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function o(e,t){return e=so(e,t),e.index=0,e.sibling=null,e}function s(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function c(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function u(e,t,n,r){return t===null||t.tag!==6?(t=fo(n,e.mode,r),t.return=e,t):(t=o(t,n),t.return=e,t)}function d(e,t,n,r){var i=n.type;return i===Oo?(e=p(e,t,n.props.children,r,n.key),pt(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===Lo&&lt(i)===t.type)?(t=o(t,n.props),pt(t,n),t.return=e,t):(t=lo(n.type,n.key,n.props,null,e.mode,r),pt(t,n),t.return=e,t)}function f(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=mo(n,e.mode,r),t.return=e,t):(t=o(t,n.children||[]),t.return=e,t)}function p(e,t,n,r,i){return t===null||t.tag!==7?(t=uo(n,e.mode,r,i),t.return=e,t):(t=o(t,n),t.return=e,t)}function m(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=fo(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case Eo:return n=lo(t.type,t.key,t.props,null,e.mode,n),pt(n,t),n.return=e,n;case Do:return t=mo(t,e.mode,n),t.return=e,t;case Lo:return t=lt(t),m(e,t,n)}if(Ko(t)||l(t))return t=uo(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return m(e,ft(t),n);if(t.$$typeof===Mo)return m(e,Re(e,t),n);mt(e,t)}return null}function h(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?u(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case Eo:return n.key===i?d(e,t,n,r):null;case Do:return n.key===i?f(e,t,n,r):null;case Lo:return n=lt(n),h(e,t,n,r)}if(Ko(n)||l(n))return i===null?p(e,t,n,r,null):null;if(typeof n.then==`function`)return h(e,t,ft(n),r);if(n.$$typeof===Mo)return h(e,t,Re(e,n),r);mt(e,n)}return null}function g(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,u(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case Eo:return e=e.get(r.key===null?n:r.key)||null,d(t,e,r,i);case Do:return e=e.get(r.key===null?n:r.key)||null,f(t,e,r,i);case Lo:return r=lt(r),g(e,t,n,r,i)}if(Ko(r)||l(r))return e=e.get(n)||null,p(t,e,r,i,null);if(typeof r.then==`function`)return g(e,t,n,ft(r),i);if(r.$$typeof===Mo)return g(e,t,n,Re(t,r),i);mt(t,r)}return null}function _(t,r,o,c){for(var l=null,u=null,d=r,f=r=0,p=null;d!==null&&f<o.length;f++){d.index>f?(p=d,d=null):p=d.sibling;var _=h(t,d,o[f],c);if(_===null){d===null&&(d=p);break}e&&d&&_.alternate===null&&n(t,d),r=s(_,r,f),u===null?l=_:u.sibling=_,u=_,d=p}if(f===o.length)return i(t,d),G&&ge(t,f),l;if(d===null){for(;f<o.length;f++)d=m(t,o[f],c),d!==null&&(r=s(d,r,f),u===null?l=d:u.sibling=d,u=d);return G&&ge(t,f),l}for(d=a(d);f<o.length;f++)p=g(d,t,f,o[f],c),p!==null&&(e&&(_=p.alternate,_!==null&&d.delete(_.key===null?f:_.key)),r=s(p,r,f),u===null?l=p:u.sibling=p,u=p);return e&&d.forEach(function(e){return n(t,e)}),G&&ge(t,f),l}function v(t,o,c,l){if(c==null)throw Error(r(151));for(var u=null,d=null,f=o,p=o=0,_=null,v=c.next();f!==null&&!v.done;p++,v=c.next()){f.index>p?(_=f,f=null):_=f.sibling;var y=h(t,f,v.value,l);if(y===null){f===null&&(f=_);break}e&&f&&y.alternate===null&&n(t,f),o=s(y,o,p),d===null?u=y:d.sibling=y,d=y,f=_}if(v.done)return i(t,f),G&&ge(t,p),u;if(f===null){for(;!v.done;p++,v=c.next())v=m(t,v.value,l),v!==null&&(o=s(v,o,p),d===null?u=v:d.sibling=v,d=v);return G&&ge(t,p),u}for(f=a(f);!v.done;p++,v=c.next())v=g(f,t,p,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&f.delete(_.key===null?p:_.key)),o=s(v,o,p),d===null?u=v:d.sibling=v,d=v);return e&&f.forEach(function(e){return n(t,e)}),G&&ge(t,p),u}function y(e,t,a,s){if(typeof a==`object`&&a&&a.type===Oo&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case Eo:e:{for(var u=a.key;t!==null;){if(t.key===u){if(u=a.type,u===Oo){if(t.tag===7){i(e,t.sibling),s=o(t,a.props.children),pt(s,a),s.return=e,e=s;break e}}else if(t.elementType===u||typeof u==`object`&&u&&u.$$typeof===Lo&&lt(u)===t.type){i(e,t.sibling),s=o(t,a.props),pt(s,a),s.return=e,e=s;break e}i(e,t);break}n(e,t),t=t.sibling}a.type===Oo?(s=uo(a.props.children,e.mode,s,a.key),pt(s,a),s.return=e,e=s):(s=lo(a.type,a.key,a.props,null,e.mode,s),pt(s,a),s.return=e,e=s)}return c(e);case Do:e:{for(u=a.key;t!==null;){if(t.key===u){if(t.tag===4&&t.stateNode.containerInfo===a.containerInfo&&t.stateNode.implementation===a.implementation){i(e,t.sibling),s=o(t,a.children||[]),s.return=e,e=s;break e}i(e,t);break}n(e,t),t=t.sibling}s=mo(a,e.mode,s),s.return=e,e=s}return c(e);case Lo:return a=lt(a),y(e,t,a,s)}if(Ko(a))return _(e,t,a,s);if(l(a)){if(u=l(a),typeof u!=`function`)throw Error(r(150));return a=u.call(a),v(e,t,a,s)}if(typeof a.then==`function`)return y(e,t,ft(a),s);if(a.$$typeof===Mo)return y(e,t,Re(e,a),s);mt(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,t!==null&&t.tag===6?(i(e,t.sibling),s=o(t,a),s.return=e,e=s):(i(e,t),s=fo(a,e.mode,s),s.return=e,e=s),c(e)):i(e,t)}return function(e,n,r,i){try{qu=0;var a=y(e,n,r,i);return Ku=null,a}catch(n){if(n===Vu||n===Uu)throw n;var o=t(29,n,null,e.mode);return o.lanes=i,o.return=e,o}}}function gt(){for(var e=Zu,t=Qu=Zu=0;t<e;){var n=Xu[t];Xu[t++]=null;var r=Xu[t];Xu[t++]=null;var i=Xu[t];Xu[t++]=null;var a=Xu[t];if(Xu[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&xt(n,i,a)}}function _t(e,t,n,r){Xu[Zu++]=e,Xu[Zu++]=t,Xu[Zu++]=n,Xu[Zu++]=r,Qu|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function vt(e,t,n,r){return _t(e,t,n,r),St(e)}function yt(e,t){return _t(e,null,null,t),St(e)}function xt(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-jl(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function St(e){if(50<Tf)throw Tf=0,Ef=null,Error(r(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}function Ct(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wt(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Tt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Et(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Y&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=St(e),xt(e,null,n),t}return _t(e,r,t,n),St(e)}function Dt(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,x(e,n)}}function Ot(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function kt(){if(ed){var e=Ru;if(e!==null)throw e}}function At(e,t,n,r){ed=!1;var i=e.updateQueue;$u=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Q&f)===f:(r&f)===f){f!==0&&f===Lu&&(ed=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=wo({},d,f);break e;case 2:$u=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),tf|=o,e.lanes=o,e.memoizedState=d}}function jt(e,t){if(typeof e!=`function`)throw Error(r(191,e));e.call(t)}function Mt(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)jt(n[e],t)}function Nt(e,t){e=$d,p(nd,e),p(td,t),$d=e|t.baseLanes}function Pt(){p(nd,$d),p(td,td.current)}function Ft(){$d=nd.current,f(td),f(nd)}function It(e){var t=e.alternate;p(ad,ad.current&1),p(rd,e),id===null&&(t===null||td.current!==null||t.memoizedState!==null)&&(id=e)}function E(e){p(ad,ad.current),p(rd,e),id===null&&(id=e)}function Lt(e){e.tag===22?(p(ad,ad.current),p(rd,e),id===null&&(id=e)):Rt()}function Rt(){p(ad,ad.current),p(rd,rd.current)}function zt(e){f(rd),id===e&&(id=null),f(ad)}function Bt(e,t){p(rd,rd.current),p(ad,t)}function Vt(e){f(ad),f(rd),id===e&&(id=null)}function Ht(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Ec(n)||Dc(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function D(){throw Error(r(321))}function Ut(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Zl(e[n],t[n]))return!1;return!0}function Wt(e,t,n,r,i,a){return od=a,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,H.H=e===null||e.memoizedState===null?gd:_d,ud=!1,a=n(r,i),ud=!1,ld&&(a=Kt(t,n,r,i)),Gt(e),a}function Gt(e){H.H=hd;var t=q!==null&&q.next!==null;if(od=0,sd=q=K=null,cd=!1,fd=0,pd=null,t)throw Error(r(300));e===null||xd||(e=e.dependencies,e!==null&&Ie(e)&&(xd=!0))}function Kt(e,t,n,i){K=e;var a=0;do{if(ld&&(pd=null),fd=0,ld=!1,25<=a)throw Error(r(301));if(a+=1,sd=q=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}H.H=vd,o=t(n,i)}while(ld);return o}function qt(){var e=H.H,t=e.useState()[0];return t=typeof t.then==`function`?Qt(t):t,e=e.useState()[0],(q===null?null:q.memoizedState)!==e&&(K.flags|=1024),t}function Jt(){var e=dd!==0;return dd=0,e}function Yt(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xt(e){if(cd){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}cd=!1}od=0,sd=q=K=null,ld=!1,fd=dd=0,pd=null}function O(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sd===null?K.memoizedState=sd=e:sd=sd.next=e,sd}function k(){if(q===null){var e=K.alternate;e=e===null?null:e.memoizedState}else e=q.next;var t=sd===null?K.memoizedState:sd.next;if(t!==null)sd=t,q=e;else{if(e===null)throw K.alternate===null?Error(r(467)):Error(r(310));q=e,e={memoizedState:q.memoizedState,baseState:q.baseState,baseQueue:q.baseQueue,queue:q.queue,next:null},sd===null?K.memoizedState=sd=e:sd=sd.next=e}return sd}function Zt(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qt(e){var t=fd;return fd+=1,pd===null&&(pd=[]),e=ct(pd,e,t),t=K,(sd===null?t.memoizedState:sd.next)===null&&(t=t.alternate,H.H=t===null||t.memoizedState===null?gd:_d),e}function $t(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Qt(e);if(e.$$typeof===Ho)return;if(e.$$typeof===Mo)return w(e)}throw Error(r(438,String(e)))}function en(e){var t=null,n=K.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=K.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Zt(),K.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=Bo;return t.index++,n}function tn(e,t){return typeof t==`function`?t(e):t}function nn(e){return rn(k(),q,e)}function rn(e,t,n){var i=e.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=n;var a=e.baseQueue,o=i.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,i.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(od&f)===f:(Q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Lu&&(d=!0);else if((od&p)===p){u=u.next,p===Lu&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,K.lanes|=p,tf|=p;f=u.action,ud&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,K.lanes|=f,tf|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Zl(o,e.memoizedState)&&(xd=!0,d&&(n=Ru,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,i.lastRenderedState=o}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function an(e){var t=k(),n=t.queue;if(n===null)throw Error(r(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Zl(o,t.memoizedState)||(xd=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,i]}function on(e,t,n){var i=K,a=k(),o=G;if(o){if(n===void 0)throw Error(r(407));n=n()}else n=t();var s=!Zl((q||a).memoizedState,n);if(s&&(a.memoizedState=n,xd=!0),a=a.queue,jn(ln.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||s||sd!==null&&!!(sd.memoizedState.tag&1),En(e?9:8,{destroy:void 0},cn.bind(null,i,a,n,t),null),e){if(i.flags|=2048,X===null)throw Error(r(349));o||od&127||sn(i,t,n)}return n}function sn(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=K.updateQueue,t===null?(t=Zt(),K.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function cn(e,t,n,r){t.value=n,t.getSnapshot=r,un(t)&&dn(e)}function ln(e,t,n){return n(function(){un(t)&&dn(e)})}function un(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Zl(e,n)}catch{return!0}}function dn(e){var t=yt(e,2);t!==null&&Ca(t,e,2)}function fn(e){var t=O();if(typeof e==`function`){var n=e;if(e=n(),ud){se(!0);try{n()}finally{se(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tn,lastRenderedState:e},t}function pn(e,t,n,r){return e.baseState=n,rn(e,q,typeof r==`function`?r:tn)}function mn(e,t,n,i,a){if($n(e))throw Error(r(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};H.T===null?o.isTransition=!1:n(!0),i(o),n=t.pending,n===null?(o.next=t.pending=o,hn(t,o)):(o.next=n.next,t.pending=n.next=o)}}function hn(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=H.T,o={};o.types=a===null?null:a.types,H.T=o;try{var s=n(i,r),c=H.S;c!==null&&c(o,s),gn(e,t,s)}catch(n){vn(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),H.T=a}}else try{a=n(i,r),gn(e,t,a)}catch(n){vn(e,t,n)}}function gn(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){_n(e,t,n)},function(n){return vn(e,t,n)}):_n(e,t,n)}function _n(e,t,n){t.status=`fulfilled`,t.value=n,yn(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,hn(e,n)))}function vn(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,yn(t),t=t.next;while(t!==r)}e.action=null}function yn(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bn(e,t){return t}function xn(e,t){if(G){var n=X.formState;if(n!==null){e:{var r=K;if(G){if(W){var i=Ac(W,yu);if(i){W=Mc(i),r=jc(i);break e}}we(r)}r=!1}r&&(t=n[0])}}n=O(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bn,lastRenderedState:t},n.queue=r,n=Xn.bind(null,K,r),r.dispatch=n,r=fn(!1);var a=Qn.bind(null,K,!1,r.queue);return r=O(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=mn.bind(null,K,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Sn(e){return Cn(k(),q,e)}function Cn(e,t,n){if(t=rn(e,t,bn)[0],e=nn(tn)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Qt(t)}catch(e){throw e===Vu?Uu:e}else r=t;t=k();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(K.flags|=2048,En(9,{destroy:void 0},wn.bind(null,i,n),null)),[r,a,e]}function wn(e,t){e.action=t}function Tn(e){var t=k(),n=q;if(n!==null)return Cn(t,n,e);k(),t=t.memoizedState,n=k();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function En(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=K.updateQueue,t===null&&(t=Zt(),K.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Dn(){return k().memoizedState}function On(e,t,n,r){var i=O();K.flags|=e,i.memoizedState=En(1|t,{destroy:void 0},n,r===void 0?null:r)}function kn(e,t,n,r){var i=k();r=r===void 0?null:r;var a=i.memoizedState.inst;q!==null&&r!==null&&Ut(r,q.memoizedState.deps)?i.memoizedState=En(t,a,n,r):(K.flags|=e,i.memoizedState=En(1|t,a,n,r))}function An(e,t){On(8390656,8,e,t)}function jn(e,t){kn(2048,8,e,t)}function Mn(e){K.flags|=4;var t=K.updateQueue;if(t===null)t=Zt(),K.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Nn(e){var t=k().memoizedState;return Mn({ref:t,nextImpl:e}),function(){if(Y&2)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Pn(e,t){return kn(4,2,e,t)}function Fn(e,t){return kn(4,4,e,t)}function In(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ln(e,t,n){n=n==null?null:n.concat([e]),kn(4,4,In.bind(null,t,e),n)}function Rn(){}function zn(e,t){var n=k();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Ut(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Bn(e,t){var n=k();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Ut(t,r[1]))return r[0];if(r=e(),ud){se(!0);try{e()}finally{se(!1)}}return n.memoizedState=[r,t],r}function Vn(e,t,n){return n===void 0||od&0x40000000&&!(Q&261930)?e.memoizedState=t:(e.memoizedState=n,e=F(),K.lanes|=e,tf|=e,n)}function Hn(e,t,n,r){return Zl(n,t)?n:td.current===null?!(od&106)||od&0x40000000&&!(Q&261930)?(xd=!0,e.memoizedState=n):(e=F(),K.lanes|=e,tf|=e,t):(e=Vn(e,n,r),Zl(e,t)||(xd=!0),e)}function Un(e,t,n,r,i){var a=hs();ms(a!==0&&8>a?a:8);var o=H.T,s={};s.types=o===null?null:o.types,H.T=s,Qn(e,!1,t,n);try{var c=i(),l=H.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Zn(e,t,nt(c,r),P(e)):Zn(e,t,r,P(e))}catch(n){Zn(e,t,{then:function(){},status:`rejected`,reason:n},P())}finally{ms(a),o!==null&&s.types!==null&&(o.types=s.types),H.T=o}}function Wn(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ds,baseState:Ds,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tn,lastRenderedState:Ds},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:tn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Gn(){return w(Os)}function Kn(){return k().memoizedState}function qn(){return k().memoizedState}function Jn(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=P();e=Tt(n);var r=Et(t,e,n);r!==null&&(Ca(r,t,n),Dt(r,t,n)),t={cache:Be()},e.payload=t;return}t=t.return}}function Yn(e,t,n){var r=P();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},$n(e)?er(t,n):(n=vt(e,t,n,r),n!==null&&(Ca(n,e,r),tr(n,t,r)))}function Xn(e,t,n){Zn(e,t,n,P())}function Zn(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if($n(e))er(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Zl(s,o))return _t(e,t,i,0),X===null&&gt(),!1}catch{}if(n=vt(e,t,i,r),n!==null)return Ca(n,e,r),tr(n,t,r),!0}return!1}function Qn(e,t,n,i){if(i={lane:2,revertLane:$e(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},$n(e)){if(t)throw Error(r(479))}else t=vt(e,n,i,2),t!==null&&Ca(t,e,2)}function $n(e){var t=e.alternate;return e===K||t!==null&&t===K}function er(e,t){ld=cd=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function tr(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,x(e,n)}}function nr(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:wo({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}function rr(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ot(n,r)||!ot(i,a):!0}function ir(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&yd.enqueueReplaceState(t,t.state,null)}function ar(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=wo({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function or(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function sr(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function cr(e,t,n){return n=Tt(n),n.tag=3,n.payload={element:null},n.callback=function(){or(e,t)},n}function lr(e){return e=Tt(e),e.tag=3,e}function ur(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){sr(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){sr(t,n,r),typeof i!=`function`&&(mf===null?mf=new Set([this]):mf.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function dr(e,t,n,i,a){if(n.flags|=32768,typeof i==`object`&&i&&typeof i.then==`function`){if(t=n.alternate,t!==null&&Fe(t,n,a,!0),n=rd.current,n!==null){switch(n.tag){case 31:case 13:case 19:return id===null?Pa():n.alternate===null&&ef===0&&(ef=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Wu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),$a(e,i,a)),!1;case 22:return n.flags|=65536,i===Wu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),$a(e,i,a)),!1}throw Error(r(435,n.tag))}return $a(e,i,a),Pa(),!1}if(G)return t=rd.current,t===null?(i!==bu&&(t=Error(r(423),{cause:i}),Ae(he(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=he(i,n),a=cr(e.stateNode,i,a),Ot(e,a),ef!==4&&(ef=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==bu&&(e=Error(r(422),{cause:i}),Ae(he(e,n)))),!1;var o=Error(r(520),{cause:i});if(o=he(o,n),sf===null?sf=[o]:sf.push(o),ef!==4&&(ef=2),t===null)return!0;i=he(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=cr(n.stateNode,i,e),Ot(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(mf===null||!mf.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=lr(a),ur(a,e,n,i),Ot(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}function fr(e,t,n,r){t.child=e===null?Yu(t,null,n,r):Ju(t,e.child,n,r)}function pr(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Le(t),r=Wt(e,t,n,o,a,i),s=Jt(),e!==null&&!xd?(Yt(e,t,i),Br(e,t,i)):(G&&s&&ve(t),t.flags|=1,fr(e,t,r,i),t.child)}function mr(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!oo(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,hr(e,t,a,r,i)):(e=lo(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Vr(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ot:n,n(o,r)&&e.ref===t.ref)return Br(e,t,i)}return t.flags|=1,e=so(a,r),e.ref=t.ref,e.return=t,t.child=e}function hr(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ot(a,r)&&e.ref===t.ref){if(xd=!1,t.pendingProps=r=a,Vr(e,i))e.flags&131072&&(xd=!0);else return t.lanes=e.lanes,Br(e,t,i)}}return Cr(e,t,n,r,i)}function gr(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return vr(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&it(t,a===null?null:a.cachePool),a===null?Pt():Nt(t,a),Lt(t);else return r=t.lanes=536870912,vr(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&it(t,null),Pt(),Rt()):(it(t,a.cachePool),Nt(t,a),Rt(),t.memoizedState=null);return fr(e,t,i,n),t.child}function _r(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function vr(e,t,n,r,i){var a=rt();return a=a===null?null:{parent:ls?Du._currentValue:Du._currentValue2,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&it(t,null),Pt(),Lt(t),e!==null&&Fe(e,t,r,!0),t.childLanes=i,null}function yr(e,t){return t=jr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function br(e,t,n){return Ju(t,e.child,null,n),e=yr(t,t.pendingProps),e.flags|=2,zt(t),t.memoizedState=null,e}function xr(e,t,n){var i=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(G){if(i.mode===`hidden`)return e=yr(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},_r(null,e);if(E(t),(e=W)?(e=Vc(e,yu),e!==null&&(t.memoizedState={dehydrated:e,treeContext:uu===null?null:{id:du,overflow:fu},retryLane:536870912,hydrationErrors:null},n=po(e),n.return=t,t.child=n,_u=t,W=null)):e=null,e===null)throw we(t);return t.lanes=536870912,null}return yr(t,i)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(E(t),a){if(t.flags&256)t.flags&=-257,t=br(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(r(558))}else if(xd||Fe(e,t,n,!1),a=(n&e.childLanes)!==0,xd||a){if(td.current===null){if(i=X,i!==null&&(s=ie(i,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,yt(e,s),Ca(i,e,s),bd;Pa()}t=br(e,t,n)}else e=o.treeContext,ds&&(W=Ic(s),_u=t,G=!0,vu=null,yu=!1,e!==null&&be(t,e)),t=yr(t,i),t.flags|=0x8001000;return t}return e=so(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Sr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(r(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Cr(e,t,n,r,i){return Le(t),n=Wt(e,t,n,r,void 0,i),r=Jt(),e!==null&&!xd?(Yt(e,t,i),Br(e,t,i)):(G&&r&&ve(t),t.flags|=1,fr(e,t,n,i),t.child)}function wr(e,t,n,r,i,a){return Le(t),t.updateQueue=null,n=Kt(t,r,n,i),Gt(e),r=Jt(),e!==null&&!xd?(Yt(e,t,a),Br(e,t,a)):(G&&r&&ve(t),t.flags|=1,fr(e,t,n,a),t.child)}function Tr(e,t,n,r,i){if(Le(t),t.stateNode===null){var a=Al,o=n.contextType;typeof o==`object`&&o&&(a=w(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=yd,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ct(t),o=n.contextType,a.context=typeof o==`object`&&o?w(o):Al,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(nr(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&yd.enqueueReplaceState(a,a.state,null),At(t,r,a,i),kt(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=ar(n,s);a.props=c;var l=a.context,u=n.contextType;o=Al,typeof u==`object`&&u&&(o=w(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&ir(t,a,r,o),$u=!1;var f=t.memoizedState;a.state=f,At(t,r,a,i),kt(),l=t.memoizedState,s||f!==l||$u?(typeof d==`function`&&(nr(t,n,d,r),l=t.memoizedState),(c=$u||rr(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,wt(e,t),o=t.memoizedProps,u=ar(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Al,typeof l==`object`&&l&&(c=w(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&ir(t,a,r,c),$u=!1,f=t.memoizedState,a.state=f,At(t,r,a,i),kt();var p=t.memoizedState;o!==d||f!==p||$u||e!==null&&e.dependencies!==null&&Ie(e.dependencies)?(typeof s==`function`&&(nr(t,n,s,r),p=t.memoizedState),(u=$u||rr(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ie(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Sr(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ju(t,e.child,null,i),t.child=Ju(t,null,n,i)):fr(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Br(e,t,i),e}function Er(e,t,n,r){return Oe(),t.flags|=256,fr(e,t,n,r),t.child}function Dr(e){return{baseLanes:e,cachePool:at()}}function Or(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=af),e}function kr(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(ad.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(G){if(i?It(t):Rt(),(e=W)?(e=Hc(e,yu),e!==null&&(t.memoizedState={dehydrated:e,treeContext:uu===null?null:{id:du,overflow:fu},retryLane:536870912,hydrationErrors:null},n=po(e),n.return=t,t.child=n,_u=t,W=null)):e=null,e===null)throw we(t);return t.lanes=Dc(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Rt(),i=t.mode,a=jr({mode:`hidden`,children:a},i),r=uo(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Dr(n),r.childLanes=Or(e,o,n),t.memoizedState=Sd,_r(null,r)):(It(t),Ar(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Nr(e,t,a,o,r,c,s,n)}return i?(Rt(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=so(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=uo(i,a,n,null),i.flags|=2):i=so(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,_r(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Dr(n):(a=i.cachePool,a===null?a=at():(s=ls?Du._currentValue:Du._currentValue2,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Or(e,o,n),t.memoizedState=Sd,_r(e.child,r)):(It(t),n=e.child,e=n.sibling,n=so(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Ar(e,t){return t=jr({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function jr(e,n){return e=t(22,e,null,n),e.lanes=0,e}function Mr(e,t,n){return Ju(t,e.child,null,n),e=Ar(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Nr(e,t,n,i,a,o,s,c){if(n)return t.flags&256?(It(t),t.flags&=-257,Mr(e,t,c)):t.memoizedState===null?(Rt(),o=a.fallback,s=t.mode,a=jr({mode:`visible`,children:a.children},s),o=uo(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,Ju(t,e.child,null,c),a=t.child,a.memoizedState=Dr(c),a.childLanes=Or(e,i,c),t.memoizedState=Sd,_r(null,a)):(Rt(),t.child=e.child,t.flags|=128,null);if(It(t),Dc(o))return i=Oc(o).digest,i!==``&&(a=Error(r(419)),a.stack=``,a.digest=i,Ae({value:a,source:null,stack:null})),Mr(e,t,c);if(xd||Fe(e,t,c,!1),i=(c&e.childLanes)!==0,xd||i){if(td.current!==null)return Mr(e,t,c);if(i=X,i!==null&&(a=ie(i,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,yt(e,a),Ca(i,e,a),bd;return Ec(o)||Pa(),Mr(e,t,c)}return Ec(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,ds&&(W=Lc(o),_u=t,G=!0,vu=null,yu=!1,e!==null&&be(t,e)),t=Ar(t,a.children),t.flags|=0x8001000,t)}function Pr(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ne(e.return,t,n)}function Fr(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ht(n)===null&&(t=e),e=e.sibling}return t}function Ir(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Lr(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Rr(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=ad.current;if(t.flags&128)return Bt(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bt(t,o),i===`backwards`&&e!==null?(Lr(e),fr(e,t,r,n),Lr(e)):fr(e,t,r,n),r=G?su:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Pr(e,n,t);else if(e.tag===19)Pr(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Fr(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Lr(t)),Ir(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ht(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ir(t,!0,n,null,a,r);break;case`together`:Ir(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Fr(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ir(t,!1,i,n,a,r)}return t.child}function zr(e,t,n){var r=t.pendingProps;return je(t,t.type,r.value),fr(e,t,r.children,n),t.child}function Br(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),tf|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Fe(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(r(153));if(t.child!==null){for(e=t.child,n=so(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=so(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Vr(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ie(e)))}function Hr(e,t,n){switch(t.tag){case 3:C(t,t.stateNode.containerInfo),je(t,Du,e.memoizedState.cache),Oe();break;case 27:case 5:Se(t);break;case 4:C(t,t.stateNode.containerInfo);break;case 10:je(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,E(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return It(t),t.flags|=128,null;r=Fe(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?kr(e,t,n):(It(t),e=Br(e,t,n),e===null?null:e.sibling)}It(t);break;case 19:if(t.flags&128)return Rr(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Fe(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Rr(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bt(t,ad.current),r)break;return null;case 22:return t.lanes=0,gr(e,t,n,t.pendingProps);case 24:je(t,Du,e.memoizedState.cache)}return Br(e,t,n)}function Ur(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)xd=!0;else{if(!Vr(e,n)&&!(t.flags&128))return xd=!1,Hr(e,t,n);xd=!!(e.flags&131072)}}else xd=!1,G&&t.flags&1048576&&_e(t,su,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=lt(t.elementType),t.type=e,typeof e==`function`)oo(e)?(i=ar(e,i),t.tag=1,t=Tr(null,t,e,i,n)):(t.tag=0,t=Cr(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===No){t.tag=11,t=pr(null,t,e,i,n);break e}if(a===Io){t.tag=14,t=mr(null,t,e,i,n);break e}if(a===Mo){t.tag=10,t.type=e,t=zr(null,t,n);break e}}throw t=u(e)||e,Error(r(306,t,``))}}return t;case 0:return Cr(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=ar(i,t.pendingProps),Tr(e,t,i,a,n);case 3:e:{if(C(t,t.stateNode.containerInfo),e===null)throw Error(r(387));var o=t.pendingProps;a=t.memoizedState,i=a.element,wt(e,t),At(t,o,null,n);var s=t.memoizedState;if(o=s.cache,je(t,Du,o),o!==a.cache&&Pe(t,[Du],n,!0),kt(),o=s.element,ds&&a.isDehydrated){if(a={element:o,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Er(e,t,o,n);break e}if(o!==i){i=he(Error(r(424)),t),Ae(i),t=Er(e,t,o,n);break e}for(ds&&(W=Fc(t.stateNode.containerInfo),_u=t,G=!0,vu=null,yu=!0),n=Yu(t,null,o,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(Oe(),o===i){t=Br(e,t,n);break e}fr(e,t,o,n)}t=t.child}return t;case 26:if(cl)return Sr(e,t),e===null?(n=dl(t.type,null,t.pendingProps,null))?t.memoizedState=n:G||(t.stateNode=_l(t.type,t.pendingProps,hu.current,t)):t.memoizedState=dl(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:if(Sl)return Se(t),e===null&&Sl&&G&&(i=t.stateNode=Cl(t.type,t.pendingProps,hu.current,pu.current,!1),_u=t,yu=!0,W=Rc(t.type,i,W)),fr(e,t,t.pendingProps.children,n),Sr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&G&&(ol(t.type,t.pendingProps,pu.current),(a=i=W)&&(i=zc(i,t.type,t.pendingProps,yu),i===null?a=!1:(t.stateNode=i,_u=t,W=Pc(i),yu=!1,a=!0)),a||we(t)),Se(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,i=o.children,is(a,o)?i=null:s!==null&&is(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Wt(e,t,qt,null,null,n),ls?Os._currentValue=a:Os._currentValue2=a),Sr(e,t),fr(e,t,i,n),t.child;case 6:return e===null&&G&&(sl(t.pendingProps,pu.current),(e=n=W)&&(n=Bc(n,t.pendingProps,yu),n===null?e=!1:(t.stateNode=n,_u=t,W=null,e=!0)),e||we(t)),null;case 13:return kr(e,t,n);case 4:return C(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ju(t,null,i,n):fr(e,t,i,n),t.child;case 11:return pr(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Sr(e,t),fr(e,t,i,n),t.child;case 8:case 12:return fr(e,t,t.pendingProps.children,n),t.child;case 10:return zr(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,Le(t),a=w(a),i=i(a),t.flags|=1,fr(e,t,i,n),t.child;case 14:return mr(e,t,t.type,t.pendingProps,n);case 15:return hr(e,t,t.type,t.pendingProps,n);case 19:return Rr(e,t,n);case 31:return xr(e,t,n);case 22:return gr(e,t,n,t.pendingProps);case 24:return Le(t),i=w(Du),e===null?(a=rt(),a===null&&(a=X,o=Be(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:i,cache:a},Ct(t),je(t,Du,a)):((e.lanes&n)!==0&&(wt(e,t),At(t,null,null,n),kt()),a=e.memoizedState,o=t.memoizedState,a.parent===i?(i=o.cache,je(t,Du,i),i!==a.cache&&Pe(t,[Du],n,!0)):(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),je(t,Du,i))),fr(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!==`auto`?t.flags|=e===null?18882560:18874368:G&&ve(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Sr(e,t),fr(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function Wr(e){e.flags|=4}function Gr(e){us&&(e.flags|=8)}function Kr(e,t){if(e!==null&&e.child===t.child)return!1;if(t.flags&16)return!0;for(e=t.child;e!==null;){if(e.flags&8218||e.subtreeFlags&8218)return!0;e=e.sibling}return!1}function qr(e,t,n,r){if(U)for(n=t.child;n!==null;){if(n.tag===5||n.tag===6)ns(e,n.stateNode);else if(!(n.tag===4||Sl&&n.tag===27)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}else if(us)for(var i=t.child;i!==null;){if(i.tag===5){var a=i.stateNode;n&&r&&(a=wc(a,i.type,i.memoizedProps)),ns(e,a)}else if(i.tag===6)a=i.stateNode,n&&r&&(a=Tc(a,i.memoizedProps)),ns(e,a);else if(i.tag!==4){if(i.tag===22&&i.memoizedState!==null)a=i.child,a!==null&&(a.return=i),qr(e,i,!0,!0);else if(i.child!==null){i.child.return=i,i=i.child;continue}}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return;i=i.return}i.sibling.return=i.return,i=i.sibling}}function Jr(e,t,n,r){var i=!1;if(us)for(var a=t.child;a!==null;){if(a.tag===5){var o=a.stateNode;n&&r&&(o=wc(o,a.type,a.memoizedProps)),xc(e,o)}else if(a.tag===6)o=a.stateNode,n&&r&&(o=Tc(o,a.memoizedProps)),xc(e,o);else if(a.tag!==4){if(a.tag===22&&a.memoizedState!==null)i=a.child,i!==null&&(i.return=a),Jr(e,a,!0,!0),i=!0;else if(a.child!==null){a.child.return=a,a=a.child;continue}}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return i;a=a.return}a.sibling.return=a.return,a=a.sibling}return i}function Yr(e,t){if(us&&Kr(e,t)){e=t.stateNode;var n=e.containerInfo,r=bc();Jr(r,t,!1,!1),e.pendingChildren=r,Wr(t),Sc(n,r)}}function Xr(e,t,n,r){if(U)e.memoizedProps!==r&&Wr(t);else if(us){var i=e.stateNode,a=e.memoizedProps;if((e=Kr(e,t))||a!==r){var o=pu.current;a=yc(i,n,a,r,!e,null),a===i?t.stateNode=i:(Gr(t),rs(a,n,r,o)&&Wr(t),t.stateNode=a,e&&qr(a,t,!1,!1))}else t.stateNode=i}}function Zr(e,t,n,r,i){if(e.mode&32&&(n===null?ys(t,r):bs(t,n,r))){if(e.flags|=16777216,(i&335544128)===i||xs(t,r)){if(Ss(e.stateNode,t,r))e.flags|=8192;else if(Ma())e.flags|=8192;else throw Gu=Wu,Hu}}else e.flags&=-16777217}function Qr(e,t){if(yl(t)){if(e.flags|=16777216,!bl(t)){if(Ma())e.flags|=8192;else throw Gu=Wu,Hu}}else e.flags&=-16777217}function $r(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ee(),e.lanes|=t,of|=t)}function ei(e,t){if(!G)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function A(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function ti(e,t,n){var i=t.pendingProps;switch(ye(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return A(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Me(Du),xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(De(t)?Wr(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ke())),Yr(e,t),A(t),null;case 26:if(cl){var a=t.type,o=t.memoizedState;return e===null?(Wr(t),o===null?(A(t),Zr(t,a,null,i,n)):(A(t),Qr(t,o))):o?o===e.memoizedState?(A(t),t.flags&=-16777217):(Wr(t),A(t),Qr(t,o)):(o=e.memoizedProps,U?o!==i&&Wr(t):Xr(e,t,a,i),A(t),Zr(t,a,o,i,n)),null}case 27:if(Sl){if(Ce(t),n=hu.current,a=t.type,e!==null&&t.stateNode!=null)U?e.memoizedProps!==i&&Wr(t):Xr(e,t,a,i);else{if(!i){if(t.stateNode===null)throw Error(r(166));return A(t),t.subtreeFlags&=-33554433,null}e=pu.current,De(t)?Te(t,e):(e=Cl(a,i,n,e,!0),t.stateNode=e,Wr(t))}return A(t),t.subtreeFlags&=-33554433,null}case 5:if(Ce(t),a=t.type,e!==null&&t.stateNode!=null)Xr(e,t,a,i);else{if(!i){if(t.stateNode===null)throw Error(r(166));return A(t),t.subtreeFlags&=-33554433,null}if(o=pu.current,De(t))Te(t,o),$c(t.stateNode,a,i,o)&&(t.flags|=64);else{var s=ts(a,i,hu.current,o,t);Gr(t),qr(s,t,!1,!1),t.stateNode=s,rs(s,a,i,o)&&Wr(t)}}return A(t),t.subtreeFlags&=-33554433,Zr(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)n=e.memoizedProps,U?n!==i&&Wr(t):us&&(n===i?t.stateNode=e.stateNode:(e=hu.current,n=pu.current,Gr(t),t.stateNode=as(i,e,n,t)));else{if(typeof i!=`string`&&t.stateNode===null)throw Error(r(166));if(e=hu.current,n=pu.current,De(t)){if(!ds)throw Error(r(176));if(e=t.stateNode,n=t.memoizedProps,i=null,a=_u,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}Wc(e,n,t,i)||we(t,!0)}else Gr(t),t.stateNode=as(i,e,n,t)}return A(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=De(t),n!==null){if(e===null){if(!i)throw Error(r(318));if(!ds)throw Error(r(556));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(r(557));Gc(e,t)}else Oe(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;A(t),e=!1}else n=ke(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(zt(t),t):(zt(t),null);if(t.flags&128)throw Error(r(558))}return A(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=De(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(r(318));if(!ds)throw Error(r(344));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(r(317));Kc(a,t)}else Oe(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;A(t),a=!1}else a=ke(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(zt(t),t):(zt(t),null)}return zt(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),o=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(o=i.memoizedState.cachePool.pool),o!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),$r(t,t.updateQueue),A(t),null);case 4:return xe(),Yr(e,t),e===null&&ps(t.stateNode.containerInfo),t.flags|=67108864,A(t),null;case 10:return Me(t.type),A(t),null;case 19:if(Vt(t),i=t.memoizedState,i===null)return A(t),null;if(a=!!(t.flags&128),o=i.rendering,o===null){if(a)ei(i,!1);else{if(ef!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ht(e),o!==null){for(t.flags|=128,ei(i,!1),e=o.updateQueue,t.updateQueue=e,$r(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)co(n,e),n=n.sibling;return Bt(t,ad.current&1|2),G&&ge(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Vl()>ff&&(t.flags|=128,a=!0,ei(i,!1),t.lanes=4194304)}}else{if(!a){if(e=Ht(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,$r(t,e),ei(i,!0),i.tail===null&&i.tailMode!==`collapsed`&&i.tailMode!==`visible`&&!o.alternate&&!G)return A(t),null}else 2*Vl()-i.renderingStartTime>ff&&n!==536870912&&(t.flags|=128,a=!0,ei(i,!1),t.lanes=4194304)}i.isBackwards?(o.sibling=t.child,t.child=o):(e=i.last,e===null?t.child=o:e.sibling=o,i.last=o)}if(i.tail!==null){e=i.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Vl(),e.sibling=null,o=ad.current,o=a?o&1|2:o&1,i.tailMode===`visible`||i.tailMode===`collapsed`||!n||G?Bt(t,o):(n=o,p(rd,t),p(ad,n),id===null&&(id=t)),G&&ge(t,i.treeForkCount),e}return A(t),null;case 22:case 23:return zt(t),Ft(),i=t.memoizedState!==null,e===null?i&&(t.flags|=8192):e.memoizedState!==null!==i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(A(t),t.subtreeFlags&6&&(t.flags|=8192)):A(t),n=t.updateQueue,n!==null&&$r(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&f(Bu),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Me(Du),A(t),null;case 25:return null;case 30:return t.flags|=33554432,A(t),null}throw Error(r(156,t.tag))}function ni(e,t){switch(ye(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Me(Du),xe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ce(t),null;case 31:if(t.memoizedState!==null){if(zt(t),t.alternate===null)throw Error(r(340));Oe()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Oe()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vt(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return xe(),null;case 10:return Me(t.type),null;case 22:case 23:return zt(t),Ft(),e!==null&&f(Bu),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Me(Du),null;default:return null}}function ri(e,t){switch(ye(t),t.tag){case 3:Me(Du),xe();break;case 26:case 27:case 5:Ce(t);break;case 4:xe();break;case 31:t.memoizedState!==null&&zt(t);break;case 13:zt(t);break;case 19:Vt(t);break;case 10:Me(t.type);break;case 22:case 23:zt(t),Ft(),e!==null&&f(Bu);break;case 24:Me(Du)}}function ii(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){B(t,t.return,e)}}function ai(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){B(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){B(t,t.return,e)}}function oi(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Mt(t,n)}catch(t){B(e,e.return,t)}}}function si(e,t,n){n.props=ar(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){B(e,t,n)}}function ci(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=Xo(e.stateNode);break;case 30:var i=e.stateNode,a=S(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=pc(a)),r=i.ref;break;case 7:e.stateNode===null&&(e.stateNode=hc(e)),r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){B(e,t,n)}}function li(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){B(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){B(e,t,n)}else n.current=null}}function ui(){var e=Cd;return Cd=!1,e}function di(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)_c(e.stateNode,t[n])}function fi(e){for(var t=e.return;t!==null&&(hi(t)&&_c(e.stateNode,t.stateNode),!mi(t));)t=t.return}function pi(e){for(var t=e.return;t!==null&&(hi(t)&&vc(e.stateNode,t.stateNode),!mi(t));)t=t.return}function mi(e){return e.tag===5||e.tag===3||(Sl?e.tag===27:!1)}function hi(e){return e&&e.tag===7&&e.stateNode!==null}function gi(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{Us(r,t,n,e)}catch(t){B(e,e.return,t)}}function _i(e,t,n){try{Ws(e.stateNode,e.type,n,t,e)}catch(t){B(e,e.return,t)}}function vi(e){return e.tag===5||e.tag===3||(cl?e.tag===26:!1)||(Sl?e.tag===27&&Dl(e.type):!1)||e.tag===4}function yi(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||vi(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(Sl&&e.tag===27&&Dl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bi(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?Ks(n,i,t):Vs(n,i),di(e,r),Cd=!0;else if(i!==4&&(Sl&&i===27&&(di(e,r),r=null,Dl(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(bi(e,t,n,r),e=e.sibling;e!==null;)bi(e,t,n,r),e=e.sibling}function xi(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?Gs(n,i,t):Bs(n,i),di(e,r),Cd=!0;else if(i!==4&&(Sl&&i===27&&(di(e,r),r=null,Dl(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(xi(e,t,n,r),e=e.sibling;e!==null;)xi(e,t,n,r),e=e.sibling}function Si(e,t){if(e.tag===5||Sl&&e.tag===27)di(e,t);else if(e.tag!==4&&(e=e.child,e!==null))for(Si(e,t),e=e.sibling;e!==null;)Si(e,t),e=e.sibling}function Ci(e,t,n){e=e.containerInfo;try{Cc(e,n)}catch(e){B(t,t.return,e)}}function wi(e){var t=e.stateNode,n=e.memoizedProps;try{wl(e.type,n,t,e)}catch(t){B(e,e.return,t)}}function Ti(e){(e.tag===30||e.subtreeFlags&33554432)&&(wd=!0)}function Ei(){var e=Ed;return Ed=null,e}function Di(e,t,n,r,i){return Dd=0,Oi(e.child,t,n,r,i)}function Oi(e,t,n,r,i){if(!U)return!1;for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ac(o);r.push(s),sc(s)&&(a=!0)}else a||sc(ac(o))&&(a=!0);wd=!0,ec(o,Dd===0?t:t+`_`+Dd,n),Dd++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Oi(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function ki(e,t){if(U)for(;e!==null;)e.tag===5?tc(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||ki(e.child,t),e=e.sibling}function Ai(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ai(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(r(544));var n=t.name;t=le(t.default,t.share),t!==`none`&&(Di(e,n,t,null,!1)||ki(e.child,!1))}e=e.sibling}}function ji(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=S(r,n),a=le(r.default,n.paired?r.share:r.enter);a===`none`?Ai(e):Di(e,i,a,null,!1)?(Ai(e),n.paired||t||I(e,r.onEnter)):ki(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ji(e,t),e=e.sibling;else Ai(e)}function Mi(e){if(Td!==null&&Td.size!==0){var t=Td;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=le(n.default,n.share);if(a!==`none`&&(Di(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,I(e,n.onShare)):ki(e.child,!1)),t.delete(r),t.size===0)break}}}Mi(e)}e=e.sibling}}}function Ni(e){if(e.tag===30){var t=e.memoizedProps,n=S(t,e.stateNode),r=Td===null?void 0:Td.get(n),i=le(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Di(e,n,i,null,!1)?r===void 0?I(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Td.delete(n),I(e,t.onShare)):ki(e.child,!1)),Td!==null&&Mi(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ni(e),e=e.sibling;else Td!==null&&Mi(e)}function Pi(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=S(t,e.stateNode);t=le(t.default,t.update),e.flags&=-5,t!==`none`&&Di(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Pi(e);e=e.sibling}}function Fi(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ki(e.child,!1))}Fi(e)}e=e.sibling}}function Ii(e){if(e.tag===30)e.stateNode.paired=null,ki(e.child,!1),Fi(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ii(e),e=e.sibling;else Fi(e)}function Li(e){for(e=e.child;e!==null;)e.tag===30?ki(e.child,!1):e.subtreeFlags&33554432&&Li(e),e=e.sibling}function Ri(e,t,n,r,i,a,o){if(!U)return!1;for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Dd<a.length){var l=a[Dd],u=ac(c);(sc(l)||sc(u))&&(s=!0),!(e.flags&4)&&cc(l,u)&&(e.flags|=4),lc(l,u)&&(e.flags|=32)}else e.flags|=32;e.flags&4&&ec(c,Dd===0?n:n+`_`+Dd,i),s&&e.flags&4||(Ed===null&&(Ed=[]),Ed.push(c,Dd===0?r:r+`_`+Dd,t.memoizedProps)),Dd++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Ri(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function zi(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=S(n,r),a=le(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(oc)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Dd=0,i=Ri(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||I(e,n.onUpdate))}else e.subtreeFlags&33554432&&zi(e,t);e=e.sibling}}function Bi(e,t,n){for($o(e.containerInfo),e=(n&335544064)===n,Md=t,t=e?9270:1024;Md!==null;){if(n=Md,e){var r=n.deletions;if(r!==null)for(var i=0;i<r.length;i++)e&&Ni(r[i])}if(n.alternate===null&&n.flags&2)e&&Ti(n),Vi(e);else{if(n.tag===22){if(r=n.alternate,n.memoizedState!==null){r!==null&&r.memoizedState===null&&e&&Ni(r),Vi(e);continue}if(r!==null&&r.memoizedState!==null){e&&Ti(n),Vi(e);continue}}r=n.child,(n.subtreeFlags&t)!==0&&r!==null?(r.return=n,Md=r):(e&&Pi(n),Vi(e))}}Td=null}function Vi(e){for(;Md!==null;){var t=Md,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var o=t.stateNode;try{var s=ar(t.type,a);n=o.getSnapshotBeforeUpdate(s,i),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){B(t,t.return,e)}}break;case 3:a&1024&&U&&mc(t.stateNode.containerInfo);break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=S(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=le(a.default,a.update),a!==`none`&&Di(i,n,a,i.memoizedState=[],!0));break;default:if(a&1024)throw Error(r(163))}if(i=t.sibling,i!==null){i.return=t.return,Md=i;break}Md=t.return}}function Hi(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:aa(e,n),r&4&&ii(5,n);break;case 1:if(aa(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){B(n,n.return,e)}else{var i=ar(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){B(n,n.return,e)}}}r&64&&oi(n),r&512&&ci(n,n.return);break;case 3:if(aa(e,n),r&64&&(r=n.updateQueue,r!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=Xo(n.child.stateNode);break;case 1:e=n.child.stateNode}try{Mt(r,e)}catch(e){B(n,n.return,e)}}break;case 27:Sl&&t===null&&r&4&&wi(n);case 26:case 5:if(aa(e,n),t===null){if(r&4)gi(n);else if(r&64){e=n.type,t=n.memoizedProps,i=n.stateNode;try{Yc(i,e,t,n)}catch(e){B(n,n.return,e)}}}r&512&&ci(n,n.return);break;case 12:aa(e,n);break;case 31:aa(e,n),r&4&&Yi(e,n);break;case 13:aa(e,n),r&4&&Xi(e,n),r&64&&(r=n.memoizedState,r!==null&&(r=r.dehydrated,r!==null&&(n=no.bind(null,n),kc(r,n))));break;case 22:if(r=n.memoizedState!==null||Od,!r){var a=t!==null&&t.memoizedState!==null||J;t=Od,i=J,Od=r,(J=a)&&!i?(r=Sl?2:0,n.subtreeFlags&8772&&(r|=1),j(e,n,r)):aa(e,n),Od=t,J=i}break;case 30:aa(e,n),r&512&&ci(n,n.return);break;case 7:r&512&&ci(n,n.return);default:aa(e,n)}}function Ui(e,t){if(U)for(e=e.child;e!==null;)Wi(e,t),e=e.sibling}function Wi(e,t){if(U)switch(e.tag){case 5:case 26:try{var n=e.stateNode;t?Xs(n):Qs(e.stateNode,e.memoizedProps)}catch(t){B(e,e.return,t)}Gi(e,t);break;case 6:try{var r=e.stateNode;t?Zs(r):$s(r,e.memoizedProps),Cd=!0}catch(t){B(e,e.return,t)}break;case 18:try{var i=e.stateNode;t?rl(i):il(e.stateNode)}catch(t){B(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&Ui(e,t);break;default:Ui(e,t)}}function Gi(e,t){if(U&&e.subtreeFlags&67108864)for(e=e.child;e!==null;){var n=e,r=t;if(U)switch(n.tag){case 4:Wi(n,r);break;case 22:n.memoizedState===null&&Gi(n,r);break;default:Gi(n,r)}e=e.sibling}}function Ki(e){var t=e.alternate;t!==null&&(e.alternate=null,Ki(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&vs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function qi(e,t,n){for(n=n.child;n!==null;)Ji(e,t,n),n=n.sibling}function Ji(e,t,n){if(Yl&&typeof Yl.onCommitFiberUnmount==`function`)try{Yl.onCommitFiberUnmount(Jl,n)}catch{}switch(n.tag){case 26:if(cl){J||li(n,t),qi(e,t,n),n.memoizedState?pl(n.memoizedState):n.stateNode&&(J||gl(n.stateNode));break}case 27:if(Sl){J||li(n,t),pi(n);var r=Ld,i=Rd;Dl(n.type)&&(Ld=n.stateNode,Rd=!1),qi(e,t,n),Tl(n.stateNode,n.type,n.memoizedProps),Ld=r,Rd=i;break}case 5:J||li(n,t),pi(n);case 6:if(n.tag===6&&pi(n),U){if(r=Ld,i=Rd,Ld=null,qi(e,t,n),Ld=r,Rd=i,Ld!==null){if(Rd)try{Js(Ld,n.stateNode),Cd=!0}catch(e){B(n,t,e)}else try{qs(Ld,n.stateNode),Cd=!0}catch(e){B(n,t,e)}}}else qi(e,t,n);break;case 18:U&&Ld!==null&&(Rd?nl(Ld,n.stateNode):tl(Ld,n.stateNode));break;case 4:U?(r=Ld,i=Rd,Ld=n.stateNode.containerInfo,Rd=!0,qi(e,t,n),Ld=r,Rd=i):(us&&Ci(n.stateNode,n,bc()),qi(e,t,n));break;case 0:case 11:case 14:case 15:ai(2,n,t),J||ai(4,n,t),qi(e,t,n);break;case 1:J||(li(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&si(n,t,r)),qi(e,t,n);break;case 21:qi(e,t,n);break;case 22:J=(r=J)||n.memoizedState!==null,qi(e,t,n),J=r;break;case 30:li(n,t),qi(e,t,n);break;case 7:J||li(n,t),qi(e,t,n);break;default:qi(e,t,n)}}function Yi(e,t){if(ds&&t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Zc(e)}catch(e){B(t,t.return,e)}}}function Xi(e,t){if(ds&&t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Qc(e)}catch(e){B(t,t.return,e)}}function Zi(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new jd),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new jd),t;default:throw Error(r(435,e.tag))}}function Qi(e,t){var n=Zi(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=ro.bind(null,e,t);t.then(r,r)}})}function $i(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var o=i[a],s=e,c=t;if(U){var l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sl){if(Dl(l.type)){Ld=l.stateNode,Rd=!1;break e}break}case 5:Ld=l.stateNode,Rd=!1;break e;case 3:case 4:Ld=l.stateNode.containerInfo,Rd=!0;break e}l=l.return}if(Ld===null)throw Error(r(160));Ji(s,c,o),Ld=null,Rd=!1}else Ji(s,c,o);s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ea(t,e,n),t=t.sibling}function ea(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i===null?null:i.events,i!==null))for(var o=0;o<i.length;o++){var s=i[o];s.ref.impl=s.nextImpl}$i(t,e,n),ta(e),a&4&&(ai(3,e,e.return),ii(3,e),ai(5,e,e.return));break;case 1:$i(t,e,n),ta(e),a&512&&(J||i===null||li(i,i.return)),a&64&&Od&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(cl){o=zd,$i(t,e,n),ta(e),a&512&&(J||i===null||li(i,i.return)),a&4&&(n=i===null?null:i.memoizedState,a=e.memoizedState,i===null?a===null?e.stateNode===null?e.stateNode=Od?_l(e.type,e.memoizedProps,t.containerInfo,e):ml(o,e.type,e.memoizedProps,e):Od||hl(o,e.type,e.stateNode):e.stateNode=fl(o,a,e.memoizedProps):n===a?a===null&&e.stateNode!==null&&_i(e,e.memoizedProps,i.memoizedProps):(n===null?(t=i.stateNode,t===null||J||gl(t)):pl(n),a===null?Od||hl(o,e.type,e.stateNode):fl(o,a,e.memoizedProps)));break}case 27:if(Sl){$i(t,e,n),ta(e),a&512&&(J||i===null||li(i,i.return)),i!==null&&a&4&&_i(e,e.memoizedProps,i.memoizedProps);break}case 5:if(o=kd,kd=!1,$i(t,e,n),kd=o,ta(e),a&512&&(J||i===null||li(i,i.return)),U){if(e.flags&32){t=e.stateNode;try{Ys(t),Cd=!0}catch(t){B(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,_i(e,t,i===null?t:i.memoizedProps)),a&1024&&(Ad=!0)}else us&&e.alternate!==null&&(e.alternate.stateNode=e.stateNode);break;case 6:if($i(t,e,n),ta(e),a&4&&U){if(e.stateNode===null)throw Error(r(162));t=e.memoizedProps,a=i===null?t:i.memoizedProps,n=e.stateNode;try{Hs(n,a,t),Cd=!0}catch(t){B(e,e.return,t)}}break;case 3:if(Cd=!1,cl?(vl(),o=zd,zd=ul(t.containerInfo),$i(t,e,n),zd=o):$i(t,e,n),ta(e),a&4){if(U&&ds&&i!==null&&i.memoizedState.isDehydrated)try{Xc(t.containerInfo)}catch(t){B(e,e.return,t)}if(us){a=t.containerInfo,t=t.pendingChildren;try{Cc(a,t),Cd=!0}catch(t){B(e,e.return,t)}}}Ad&&(Ad=!1,na(e)),Cd=!1;break;case 4:i=kd,kd=Od,o=ui(),cl?(s=zd,zd=ul(e.stateNode.containerInfo),$i(t,e,n),ta(e),zd=s):($i(t,e,n),ta(e)),Cd&&Pd&&(Fd=!0),Cd=o,kd=i,a&4&&us&&Ci(e.stateNode,e,e.stateNode.pendingChildren);break;case 12:$i(t,e,n),ta(e);break;case 31:$i(t,e,n),ta(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Qi(e,t)));break;case 13:$i(t,e,n),ta(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(uf=Vl()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Qi(e,t)));break;case 22:o=e.memoizedState!==null,s=i!==null&&i.memoizedState!==null;var c=Od,l=J,u=kd;Od=c||o,kd=u||o,J=l||s,$i(t,e,n),J=l,kd=u,Od=c,ta(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||i===null||s||Od||J||(t=Sl?2:0,n=s||J,i=Od,s=J,Od=o||Od,J=n,oa(e,t),Od=i,J=s),U&&(o||!kd)&&Ui(e,o)),a&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Qi(e,a))));break;case 19:$i(t,e,n),ta(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Qi(e,t)));break;case 30:a&512&&(J||i===null||li(i,i.return)),a=ui(),o=Pd,s=(n&335544064)===n,c=e.memoizedProps,Pd=s&&le(c.default,c.update)!==`none`,$i(t,e,n),ta(e),s&&i!==null&&Cd&&(e.flags|=4),Pd=o,Cd=a;break;case 21:break;case 7:a&512&&(J||i===null||li(i,i.return)),i&&i.stateNode!==null&&gc(e,i.stateNode);default:$i(t,e,n),ta(e)}}function ta(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(vi(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(hi(a)){var o=a.stateNode;i===null?i=[o]:i.push(o)}if(mi(a))break;a=a.return}var s=i;if(U){if(n==null)throw Error(r(160));switch(n.tag){case 27:if(Sl){var c=n.stateNode;xi(e,yi(e),c,s);break}case 5:var l=n.stateNode;n.flags&32&&(Ys(l),n.flags&=-33),xi(e,yi(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;bi(e,yi(e),u,s);break;default:throw Error(r(161))}}else Si(e,s)}catch(t){B(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function na(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;na(t),t.tag===5&&t.flags&1024&&ks(t.stateNode),e=e.sibling}}function ra(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ia(t,e),t=t.sibling;else zi(t,!1)}function ia(e,t){var n=e.alternate;if(n===null)ji(e,!1);else switch(e.tag){case 3:if(Id=Nd=!1,Ei(),ra(t,e),!Nd&&!Fd){if(e=Ed,e!==null)for(var r=0;r<e.length;r+=3)nc(e[r],e[r+1],e[r+2]);rc(t.containerInfo),Id=!0}Ed=null;break;case 5:ra(t,e);break;case 4:r=Nd,Nd=!1,ra(t,e),Nd&&(Fd=!0),Nd=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ra(t,e):ji(e,!1));break;case 30:r=Nd;var i=Ei();Nd=!1,ra(t,e),Nd&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=S(a,o),o=S(n.memoizedProps,o);var s=le(a.default,a.update);s===`none`?n=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Dd=0,n=Ri(e,n,t,o,s,a,!0),Dd!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&n?(I(e,e.memoizedProps.onUpdate),Ed=i):i!==null&&(i.push.apply(i,Ed),Ed=i),Nd=e.flags&32?!0:r;break;default:ra(t,e)}}function aa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Hi(e,t.alternate,t),t=t.sibling}function oa(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:ai(4,n,n.return),oa(n,r);break;case 1:li(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&si(n,n.return,i),oa(n,r);break;case 27:Sl&&r&2&&Tl(n.stateNode,n.type,n.memoizedProps);case 5:li(n,n.return),n.tag!==5&&n.tag!==27||pi(n),oa(n,r);break;case 6:pi(n);break;case 26:li(n,n.return),cl&&(i=n.stateNode,n.memoizedState!==null||i===null||J||gl(i)),oa(n,r);break;case 22:n.memoizedState===null&&oa(n,r);break;case 30:li(n,n.return),oa(n,r);break;case 7:li(n,n.return);default:oa(n,r)}e=e.sibling}}function j(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:j(i,a,n),ii(4,a);break;case 1:if(j(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){B(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)jt(l[i],c)}catch(e){B(r,r.return,e)}}s&&o&64&&oi(a),ci(a,a.return);break;case 27:Sl&&n&2&&wi(a);case 5:a.tag!==5&&a.tag!==27||fi(a),j(i,a,n),s&&r===null&&o&4&&gi(a),ci(a,a.return);break;case 6:fi(a);break;case 26:cl&&(c=a.stateNode,a.memoizedState!==null||c===null||Od||hl(ul(c.ownerDocument),a.type,c)),j(i,a,n),s&&r===null&&o&4&&gi(a),ci(a,a.return);break;case 12:j(i,a,n);break;case 31:j(i,a,n),s&&o&4&&Yi(i,a);break;case 13:j(i,a,n),s&&o&4&&Xi(i,a);break;case 22:a.memoizedState===null&&j(i,a,n),ci(a,a.return);break;case 30:j(i,a,n),ci(a,a.return);break;case 7:ci(a,a.return);default:j(i,a,n)}t=t.sibling}}function sa(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ve(n))}function ca(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ve(e))}function la(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ua(e,t,n,r),t=t.sibling;else i&&Li(t)}function ua(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ii(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:la(e,t,n,r),a&2048&&ii(9,t);break;case 1:la(e,t,n,r);break;case 3:la(e,t,n,r),i&&U&&Id&&ic(e.containerInfo),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ve(e)));break;case 12:if(a&2048){la(e,t,n,r),e=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){B(t,t.return,e)}}else la(e,t,n,r);break;case 31:case 13:la(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Ii(t),o._visibility&2?la(e,t,n,r):(o._visibility|=2,da(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Ii(s),o._visibility&2?la(e,t,n,r):fa(e,t)),a&2048&&sa(s,t);break;case 24:la(e,t,n,r),a&2048&&ca(t.alternate,t);break;case 30:i&&(i=t.alternate,i!==null&&(ki(i.child,!0),ki(t.child,!0))),la(e,t,n,r);break;default:la(e,t,n,r)}}function da(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:da(a,o,s,c,i),ii(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,da(a,o,s,c,i)):u._visibility&2?da(a,o,s,c,i):fa(a,o),i&&l&2048&&sa(o.alternate,o);break;case 24:da(a,o,s,c,i),i&&l&2048&&ca(o.alternate,o);break;default:da(a,o,s,c,i)}t=t.sibling}}function fa(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:fa(n,r),i&2048&&sa(r.alternate,r);break;case 24:fa(n,r),i&2048&&ca(r.alternate,r);break;default:fa(n,r)}t=t.sibling}}function pa(e,t,n){if(e.subtreeFlags&Bd)for(e=e.child;e!==null;)ma(e,t,n),e=e.sibling}function ma(e,t,n){switch(e.tag){case 26:if(pa(e,t,n),e.flags&Bd){if(e.memoizedState!==null)xl(n,zd,e.memoizedState,e.memoizedProps);else{var r=e.stateNode,i=e.type;e=e.memoizedProps,((t&335544128)===t||xs(i,e))&&ws(n,r,i,e)}}break;case 5:pa(e,t,n),e.flags&Bd&&(r=e.stateNode,i=e.type,e=e.memoizedProps,((t&335544128)===t||xs(i,e))&&ws(n,r,i,e));break;case 3:case 4:cl?(r=zd,zd=ul(e.stateNode.containerInfo),pa(e,t,n),zd=r):pa(e,t,n);break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Bd,Bd=16777216,pa(e,t,n),Bd=r):pa(e,t,n));break;case 30:(e.flags&Bd)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`&&(i=e.stateNode,i.paired=null,Td===null&&(Td=new Map),Td.set(r,i))),pa(e,t,n);break;default:pa(e,t,n)}}function ha(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function M(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];Md=r,_a(r,e)}ha(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)N(e),e=e.sibling}function N(e){switch(e.tag){case 0:case 11:case 15:M(e),e.flags&2048&&ai(9,e,e.return);break;case 3:case 12:M(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ga(e)):M(e);break;default:M(e)}}function ga(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];Md=r,_a(r,e)}ha(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ai(8,t,t.return),ga(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ga(t));break;default:ga(t)}e=e.sibling}}function _a(e,t){for(;Md!==null;){var n=Md;switch(n.tag){case 0:case 11:case 15:ai(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ve(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,Md=r;else for(n=e;Md!==null;){r=Md;var i=r.sibling,a=r.return;if(Ki(r),r===n){Md=null;break}if(i!==null){i.return=a,Md=i;break}Md=a}}}function va(e){var t=fs(e);if(t!=null){if(typeof t.memoizedProps[`data-testname`]!=`string`)throw Error(r(364));return t}if(e=Ns(e),e===null)throw Error(r(362));return e.stateNode.current}function ya(e,t){var n=e.tag;switch(t.$$typeof){case Hd:if(e.type===t.value)return!0;break;case Ud:e:{for(t=t.value,e=[e,0],n=0;n<e.length;){var i=e[n++],a=i.tag,o=e[n++],s=t[o];if(a!==5&&a!==26&&a!==27||!Is(i)){for(;s!=null&&ya(i,s);)o++,s=t[o];if(o===t.length){t=!0;break e}for(i=i.child;i!==null;)e.push(i,o),i=i.sibling}}t=!1}return t;case Wd:if((n===5||n===26||n===27)&&Ls(e.stateNode,t.value))return!0;break;case Kd:if((n===5||n===6||n===26||n===27)&&(e=Fs(e),e!==null&&0<=e.indexOf(t.value)))return!0;break;case Gd:if((n===5||n===26||n===27)&&(e=e.memoizedProps[`data-testname`],typeof e==`string`&&e.toLowerCase()===t.value.toLowerCase()))return!0;break;default:throw Error(r(365))}return!1}function ba(e){switch(e.$$typeof){case Hd:return`<`+(u(e.value)||`Unknown`)+`>`;case Ud:return`:has(`+(ba(e)||``)+`)`;case Wd:return`[role="`+e.value+`"]`;case Kd:return`"`+e.value+`"`;case Gd:return`[data-testname="`+e.value+`"]`;default:throw Error(r(365))}}function xa(e,t){var n=[];e=[e,0];for(var r=0;r<e.length;){var i=e[r++],a=i.tag,o=e[r++],s=t[o];if(a!==5&&a!==26&&a!==27||!Is(i)){for(;s!=null&&ya(i,s);)o++,s=t[o];if(o===t.length)n.push(i);else for(i=i.child;i!==null;)e.push(i,o),i=i.sibling}}return n}function Sa(e,t){if(!Ms)throw Error(r(363));e=va(e),e=xa(e,t),t=[],e=Array.from(e);for(var n=0;n<e.length;){var i=e[n++],a=i.tag;if(a===5||a===26||a===27)Is(i)||t.push(i.stateNode);else for(i=i.child;i!==null;)e.push(i),i=i.sibling}return t}function P(){return Y&2&&Q!==0?Q&-Q:H.T===null?gs():$e()}function F(){if(af===0){if(!(Q&536870912)||G){var e=Fl;Fl<<=1,!(Fl&3932160)&&(Fl=262144),af=e}else af=536870912}return e=rd.current,e!==null&&(e.flags|=32),af}function I(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=pc(S(e.memoizedProps,n))),Cf===null&&(Cf=[]),Cf.push(t.bind(null,r))}}function Ca(e,t,n){(e===X&&($===2||$===9)||e.cancelPendingCommit!==null)&&(Aa(e,0),Da(e,Q,af,!1)),ne(e,n),Y&2&&e===X||(e===X&&(!(Y&2)&&(nf|=n),ef===4&&Da(e,Q,af,!1)),Ge(e))}function wa(e,t,n){if(Y&6)throw Error(r(327));var i=!n&&!(t&127)&&(t&e.expiredLanes)===0||_(e,t),a=i?La(e,t):Fa(e,t,!0),o=i;do{if(a===0){Zd&&!i&&Da(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ea(n))a=Fa(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=sf;var l=ds&&c.current.memoizedState.isDehydrated;if(l&&(Aa(c,s).flags|=256),s=Fa(c,s,!1),s!==2&&s!==6){if(Qd&&!l){c.errorRecoveryDisabledLanes|=o,nf|=o,a=4;break e}o=cf,cf=a,o!==null&&(cf===null?cf=o:cf.push.apply(cf,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Aa(e,0),Da(e,t,0,!0);break}e:{switch(i=e,o=a,o){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Da(i,t,af,!Xd);break e;case 2:cf=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(a=uf+300-Vl(),10<a)){if(Da(i,t,af,!Xd),g(i,0,!0)!==0)break e;vf=t,i.timeoutHandle=os(Ta.bind(null,i,n,cf,pf,lf,t,af,nf,of,Xd,o,`Throttled`,-0,0),a);break e}Ta(i,n,cf,pf,lf,t,af,nf,of,Xd,o,null,-0,0)}break}}while(1);Ge(e)}function Ta(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=cs;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d=Cs(),Td=null,ma(t,a,d),h&&Ts(d,e.containerInfo),m=(a&62914560)===a?uf-Vl():(a&4194048)===a?df-Vl():0,m=Es(d,m),m!==null)?(vf=a,e.cancelPendingCommit=m(Ha.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Da(e,a,o,!l)):Ha(e,t,a,n,r,i,o,s,c,l,u,d)}function Ea(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Zl(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Da(e,t,n,r){t=v(e,t),t&=~rf,t&=~nf,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-jl(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&b(e,n,t)}function Oa(){return Y&6?!0:(Ke(0,!1),!1)}function ka(){if(Z!==null){if($===0)var e=Z.return;else e=Z,Cu=Su=null,Xt(e),Ku=null,qu=0,e=Z;for(;e!==null;)ri(e.alternate,e),e=e.return;Z=null}}function Aa(e,t){var n=e.timeoutHandle;return n!==cs&&(e.timeoutHandle=cs,ss(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),vf=0,ka(),X=e,Z=n=so(e.current,null),Q=t,$=0,Yd=null,Xd=!1,Zd=_(e,t),Qd=!1,of=af=rf=nf=tf=ef=0,cf=sf=null,lf=!1,$d=v(e,t),gt(),n}function ja(e,t){K=null,H.H=hd,t===Vu||t===Uu?(t=ut(),$=3):t===Hu?(t=ut(),$=4):$=t===bd?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Yd=t,Z===null&&(ef=1,or(e,he(t,e.current)))}function Ma(){var e=rd.current;return e===null?!0:(Q&4194048)===Q?id===null:(Q&62914560)===Q||Q&536870912?e===id:!1}function Na(){var e=H.H;return H.H=hd,e===null?hd:e}function L(){var e=H.A;return H.A=Vd,e}function Pa(){ef=4,Xd||(Q&4194048)!==Q&&rd.current!==null||(Zd=!0),!(tf&0x7ffffff)&&!(nf&0x7ffffff)||X===null||Da(X,Q,af,!1)}function Fa(e,t,n){var r=Y;Y|=2;var i=Na(),a=L();(X!==e||Q!==t)&&(pf=null,Aa(e,t)),t=!1;var o=ef;e:do try{if($!==0&&Z!==null){var s=Z,c=Yd;switch($){case 8:ka(),o=6;break e;case 3:case 2:case 9:case 6:rd.current===null&&(t=!0);var l=$;if($=0,Yd=null,za(e,s,c,l),n&&Zd){o=0;break e}break;default:l=$,$=0,Yd=null,za(e,s,c,l)}}Ia(),o=ef;break}catch(t){ja(e,t)}while(1);return t&&e.shellSuspendCounter++,Cu=Su=null,Y=r,H.H=i,H.A=a,Z===null&&(X=null,Q=0,gt()),o}function Ia(){for(;Z!==null;)z(Z)}function La(e,t){var n=Y;Y|=2;var i=Na(),a=L();X!==e||Q!==t?(pf=null,ff=Vl()+500,Aa(e,t)):Zd=_(e,t);e:do try{if($!==0&&Z!==null){t=Z;var o=Yd;t:switch($){case 1:$=0,Yd=null,za(e,t,o,1);break;case 2:case 9:if(st(o)){$=0,Yd=null,Ra(t);break}t=function(){$!==2&&$!==9||X!==e||($=7),Ge(e)},o.then(t,t);break e;case 3:$=7;break e;case 4:$=5;break e;case 7:st(o)?($=0,Yd=null,Ra(t)):($=0,Yd=null,za(e,t,o,7));break;case 5:var s=null;switch(Z.tag){case 26:s=Z.memoizedState;case 5:case 27:var c=Z,l=c.type,u=c.pendingProps;if(s?bl(s):Ss(c.stateNode,l,u)){$=0,Yd=null;var d=c.sibling;if(d!==null)Z=d;else{var f=c.return;f===null?Z=null:(Z=f,Ba(f))}break t}}$=0,Yd=null,za(e,t,o,5);break;case 6:$=0,Yd=null,za(e,t,o,6);break;case 8:ka(),ef=6;break e;default:throw Error(r(462))}}R();break}catch(t){ja(e,t)}while(1);return Cu=Su=null,H.H=i,H.A=a,Y=n,Z===null?(X=null,Q=0,gt(),ef):0}function R(){for(;Z!==null&&!zl();)z(Z)}function z(e){var t=Ur(e.alternate,e,$d);e.memoizedProps=e.pendingProps,t===null?Ba(e):Z=t}function Ra(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=wr(n,t,t.pendingProps,t.type,void 0,Q);break;case 11:t=wr(n,t,t.pendingProps,t.type.render,t.ref,Q);break;case 5:Xt(t);var r=t;ds&&r===_u&&(G?(Ee(r),r.tag===5&&r.stateNode!=null&&(W=r.stateNode)):(Ee(r),G=!0));default:ri(n,t),t=Z=co(t,$d),t=Ur(n,t,$d)}e.memoizedProps=e.pendingProps,t===null?Ba(e):Z=t}function za(e,t,n,r){Cu=Su=null,Xt(t),Ku=null,qu=0;var i=t.return;try{if(dr(e,i,t,n,Q)){ef=1,or(e,he(n,e.current)),Z=null;return}}catch(t){if(i!==null)throw Z=i,t;ef=1,or(e,he(n,e.current)),Z=null;return}t.flags&32768?(G||r===1?e=!0:Zd||Q&536870912?e=!1:(Xd=e=!0,(r===2||r===9||r===3||r===6)&&(r=rd.current,r!==null&&r.tag===13&&(r.flags|=16384))),Va(t,e)):Ba(t)}function Ba(e){var t=e;do{if(t.flags&32768){Va(t,Xd);return}e=t.return;var n=ti(t.alternate,t,$d);if(n!==null){Z=n;return}if(t=t.sibling,t!==null){Z=t;return}Z=t=e}while(t!==null);ef===0&&(ef=5)}function Va(e,t){do{var n=ni(e.alternate,e);if(n!==null){n.flags&=32767,Z=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Z=e;return}Z=e=n}while(e!==null);ef=6,Z=null}function Ha(e,t,n,i,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do Xa();while(hf!==0);if(Y&6)throw Error(r(327));if(t!==null){if(t===e.current)throw Error(r(177));e===X&&(Z=X=null,Q=0),_f=t,gf=e,vf=n,bf=a,xf=i,Ua(e,t,n,s,c,l,f)}}function Ua(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(yf=s,s|=Qu,re(e,n,s,r,i,a),Cf=null,(n&335544064)===n?(wf=Ue(e),r=10262):(wf=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,io(Wl,function(){return Za(),null})):(e.callbackNode=null,e.callbackPriority=0),wd=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=H.T,H.T=null,i=hs(),ms(2),a=Y,Y|=4;try{Bi(e,t,n)}finally{Y=a,ms(i),H.T=r}}hf=1,wd?Sf=uc(o,e.containerInfo,wf,Ka,qa,Ga,Ja,Za,Wa,null,null):(Ka(),qa(),Ja())}function Wa(e){hf!==0&&(0,gf.onRecoverableError)(e,{componentStack:null})}function Ga(){hf===3&&(hf=0,ia(_f,gf),hf=4)}function Ka(){if(hf===1){hf=0;var e=gf,t=_f,n=vf,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=H.T,H.T=null;var i=hs();ms(2);var a=Y;Y|=4;try{Pd=Fd=!1,ea(t,e,n),es(e.containerInfo)}finally{Y=a,ms(i),H.T=r}}e.current=t,hf=2}}function qa(){if(hf===2){hf=0;var e=gf,t=_f,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=H.T,H.T=null;var r=hs();ms(2);var i=Y;Y|=4;try{Hi(e,t.alternate,t)}finally{Y=i,ms(r),H.T=n}}hf=3}}function Ja(){if(hf===4||hf===3){hf=0;var e=Sf;Sf=null,Bl();var t=gf,n=_f,r=vf,i=xf,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?hf=5:(hf=0,_f=gf=null,Ya(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(mf=null),oe(r),n=n.stateNode,Yl&&typeof Yl.onCommitFiberRoot==`function`)try{Yl.onCommitFiberRoot(Jl,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=H.T,a=hs(),ms(2),H.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{H.T=n,ms(a)}}if(i=Cf,o=wf,wf=null,i!==null&&(Cf=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&fc(e,n);vf&3&&Xa(),Ge(t),a=t.pendingLanes,r&261930&&a&42?t===Ef?Tf++:(Tf=0,Ef=t):(Tf=0,Ef=null),ds&&el(),Ke(0,!1)}}function Ya(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ve(t)))}function Xa(){return Sf!==null&&(dc(Sf),Sf=null),Ka(),qa(),Ja(),Za()}function Za(){if(hf!==5)return!1;var e=gf,t=yf;yf=0;var n=oe(vf),i=32>n?32:n;n=H.T;var a=hs();try{ms(i),H.T=null,i=bf,bf=null;var o=gf,s=vf;if(hf=0,_f=gf=null,vf=0,Y&6)throw Error(r(331));var c=Y;if(Y|=4,N(o.current),ua(o,o.current,s,i),Y=c,Ke(0,!1),Yl&&typeof Yl.onPostCommitFiberRoot==`function`)try{Yl.onPostCommitFiberRoot(Jl,o)}catch{}return!0}finally{ms(a),H.T=n,Ya(e,t)}}function Qa(e,t,n){t=he(n,t),t=cr(e.stateNode,t,2),e=Et(e,t,2),e!==null&&(ne(e,2),Ge(e))}function B(e,t,n){if(e.tag===3)Qa(e,e,n);else for(;t!==null;){if(t.tag===3){Qa(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(mf===null||!mf.has(r))){e=he(n,e),n=lr(2),r=Et(t,n,2),r!==null&&(ur(n,r,t,e),ne(r,2),Ge(r));break}}t=t.return}}function $a(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Jd;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Qd=!0,i.add(n),e=eo.bind(null,e,t,n),t.then(e,e))}function eo(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,X===e&&(Q&n)===n&&((ef===4||ef===3&&(Q&62914560)===Q&&300>Vl()-uf)&&!(Y&2)?Aa(e,0):rf|=n,of===Q&&(of=0)),Ge(e)}function to(e,t){t===0&&(t=ee()),e=yt(e,t),e!==null&&(ne(e,t),Ge(e))}function no(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),to(e,n)}function ro(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(r(314))}i!==null&&i.delete(t),to(e,n)}function io(e,t){return Ll(e,t)}function ao(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function so(e,n){var r=e.alternate;return r===null?(r=t(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&0x47f00000,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function co(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function lo(e,n,i,a,o,s){var c=0;if(a=e,typeof a==`function`)oo(a)&&(c=1);else if(typeof a==`string`)c=cl&&Sl?ll(e,i,pu.current)?26:El(e)?27:5:cl?ll(e,i,pu.current)?26:5:Sl&&El(e)?27:5;else e:switch(a){case Ro:return e=t(31,i,n,o),e.elementType=Ro,e.lanes=s,e;case Oo:return uo(i.children,o,s,n);case ko:c=8,o|=24;break;case Ao:return e=t(12,i,n,o|2),e.elementType=Ao,e.lanes=s,e;case Po:return e=t(13,i,n,o),e.elementType=Po,e.lanes=s,e;case Fo:return e=t(19,i,n,o),e.elementType=Fo,e.lanes=s,e;case zo:case Vo:return e=o|32,e=t(30,i,n,e),e.elementType=Vo,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a==`object`&&a)switch(a.$$typeof){case Mo:c=10;break e;case jo:c=9;break e;case No:c=11;break e;case Io:c=14;break e;case Lo:c=16,a=null;break e}c=29,i=Error(r(130,e===null?`null`:typeof e,``)),a=null}return n=t(c,i,n,o),n.elementType=e,n.type=a,n.lanes=s,n}function uo(e,n,r,i){return e=t(7,e,i,n),e.lanes=r,e}function fo(e,n,r){return e=t(6,e,null,n),e.lanes=r,e}function po(e){var n=t(18,null,null,0);return n.stateNode=e,n}function mo(e,n,r){return n=t(4,e.children===null?[]:e.children,e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function ho(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=cs,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=te(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=te(0),this.hiddenUpdates=te(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function go(e,n,r,i,a,o,s,c,l,u,d,f){return e=new ho(e,n,r,s,l,u,d,f,c),n=1,o===!0&&(n|=24),o=t(3,null,null,n),e.current=o,o.stateNode=e,n=Be(),n.refCount++,e.pooledCache=n,n.refCount++,o.memoizedState={element:i,isDehydrated:r,cache:n},Ct(o),e}function _o(e){return e?(e=Al,e):Al}function vo(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(r(188)):(e=Object.keys(e).join(`,`),Error(r(268,e)));return e=o(t),e=e===null?null:s(e),e===null?null:Xo(e.stateNode)}function yo(e,t,n,r,i,a){i=_o(i),r.context===null?r.context=i:r.pendingContext=i,r=Tt(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Et(e,r,t),n!==null&&(Ca(n,e,t),Dt(n,e,t))}function bo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xo(e,t){bo(e,t),(e=e.alternate)&&bo(e,t)}var V={},So=T.default,Co=bt.default,wo=Object.assign,To=Symbol.for(`react.element`),Eo=Symbol.for(`react.transitional.element`),Do=Symbol.for(`react.portal`),Oo=Symbol.for(`react.fragment`),ko=Symbol.for(`react.strict_mode`),Ao=Symbol.for(`react.profiler`),jo=Symbol.for(`react.consumer`),Mo=Symbol.for(`react.context`),No=Symbol.for(`react.forward_ref`),Po=Symbol.for(`react.suspense`),Fo=Symbol.for(`react.suspense_list`),Io=Symbol.for(`react.memo`),Lo=Symbol.for(`react.lazy`),Ro=Symbol.for(`react.activity`),zo=Symbol.for(`react.legacy_hidden`),Bo=Symbol.for(`react.memo_cache_sentinel`),Vo=Symbol.for(`react.view_transition`),Ho=Symbol.for(`react.recoverable`),Uo=Symbol.iterator,Wo=Symbol.for(`react.optimistic_key`),Go=Symbol.for(`react.client.reference`),Ko=Array.isArray,H=So.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qo=e.rendererVersion,Jo=e.rendererPackageName,Yo=e.extraDevToolsConfig,Xo=e.getPublicInstance,Zo=e.getRootHostContext,Qo=e.getChildHostContext,$o=e.prepareForCommit,es=e.resetAfterCommit,ts=e.createInstance;e.cloneMutableInstance;var ns=e.appendInitialChild,rs=e.finalizeInitialChildren,is=e.shouldSetTextContent,as=e.createTextInstance;e.cloneMutableTextInstance;var os=e.scheduleTimeout,ss=e.cancelTimeout,cs=e.noTimeout,ls=e.isPrimaryRenderer;e.warnsIfNotActing;var U=e.supportsMutation,us=e.supportsPersistence,ds=e.supportsHydration,fs=e.getInstanceFromNode;e.beforeActiveInstanceBlur;var ps=e.preparePortalMount;e.prepareScopeUpdate,e.getInstanceFromScope;var ms=e.setCurrentUpdatePriority,hs=e.getCurrentUpdatePriority,gs=e.resolveUpdatePriority;e.trackSchedulerEvent,e.resolveEventType,e.resolveEventTimeStamp;var _s=e.shouldAttemptEagerTransition,vs=e.detachDeletedInstance;e.requestPostPaintCallback;var ys=e.maySuspendCommit,bs=e.maySuspendCommitOnUpdate,xs=e.maySuspendCommitInSyncRender,Ss=e.preloadInstance,Cs=e.startSuspendingCommit,ws=e.suspendInstance,Ts=e.suspendOnActiveViewTransition,Es=e.waitForCommitToBeReady;e.getSuspendedCommitReason;var Ds=e.NotPendingTransition,Os=e.HostTransitionContext,ks=e.resetFormInstance;e.bindToConsole;var As=e.supportsMicrotasks,js=e.scheduleMicrotask,Ms=e.supportsTestSelectors,Ns=e.findFiberRoot,Ps=e.getBoundingRect,Fs=e.getTextContent,Is=e.isHiddenSubtree,Ls=e.matchAccessibilityRole,Rs=e.setFocusIfFocusable,zs=e.setupIntersectionObserver,Bs=e.appendChild,Vs=e.appendChildToContainer,Hs=e.commitTextUpdate,Us=e.commitMount,Ws=e.commitUpdate,Gs=e.insertBefore,Ks=e.insertInContainerBefore,qs=e.removeChild,Js=e.removeChildFromContainer,Ys=e.resetTextContent,Xs=e.hideInstance,Zs=e.hideTextInstance,Qs=e.unhideInstance,$s=e.unhideTextInstance,ec=e.applyViewTransitionName,tc=e.restoreViewTransitionName,nc=e.cancelViewTransitionName,rc=e.cancelRootViewTransitionName,ic=e.restoreRootViewTransitionName;e.cloneRootViewTransitionContainer,e.removeRootViewTransitionClone;var ac=e.measureInstance,oc=e.measureClonedInstance,sc=e.wasInstanceInViewport,cc=e.hasInstanceChanged,lc=e.hasInstanceAffectedParent,uc=e.startViewTransition;e.startGestureTransition;var dc=e.stopViewTransition,fc=e.addViewTransitionFinishedListener;e.getCurrentGestureOffset;var pc=e.createViewTransitionInstance,mc=e.clearContainer,hc=e.createFragmentInstance,gc=e.updateFragmentInstanceFiber,_c=e.commitNewChildToFragmentInstance,vc=e.deleteChildFromFragmentInstance,yc=e.cloneInstance,bc=e.createContainerChildSet,xc=e.appendChildToContainerChildSet,Sc=e.finalizeContainerChildren,Cc=e.replaceContainerChildren,wc=e.cloneHiddenInstance,Tc=e.cloneHiddenTextInstance,Ec=e.isSuspenseInstancePending,Dc=e.isSuspenseInstanceFallback,Oc=e.getSuspenseInstanceFallbackErrorDetails,kc=e.registerSuspenseInstanceRetry,Ac=e.canHydrateFormStateMarker,jc=e.isFormStateMarkerMatching,Mc=e.getNextHydratableSibling,Nc=e.getNextHydratableSiblingAfterSingleton,Pc=e.getFirstHydratableChild,Fc=e.getFirstHydratableChildWithinContainer,Ic=e.getFirstHydratableChildWithinActivityInstance,Lc=e.getFirstHydratableChildWithinSuspenseInstance,Rc=e.getFirstHydratableChildWithinSingleton,zc=e.canHydrateInstance,Bc=e.canHydrateTextInstance,Vc=e.canHydrateActivityInstance,Hc=e.canHydrateSuspenseInstance,Uc=e.hydrateInstance,Wc=e.hydrateTextInstance,Gc=e.hydrateActivityInstance,Kc=e.hydrateSuspenseInstance,qc=e.getNextHydratableInstanceAfterActivityInstance,Jc=e.getNextHydratableInstanceAfterSuspenseInstance,Yc=e.commitHydratedInstance,Xc=e.commitHydratedContainer,Zc=e.commitHydratedActivityInstance,Qc=e.commitHydratedSuspenseInstance,$c=e.finalizeHydratedChildren,el=e.flushHydrationEvents;e.clearActivityBoundary;var tl=e.clearSuspenseBoundary;e.clearActivityBoundaryFromContainer;var nl=e.clearSuspenseBoundaryFromContainer,rl=e.hideDehydratedBoundary,il=e.unhideDehydratedBoundary,al=e.shouldDeleteUnhydratedTailInstances;e.diffHydratedPropsForDevWarnings,e.diffHydratedTextForDevWarnings,e.describeHydratableInstanceForDevWarnings;var ol=e.validateHydratableInstance,sl=e.validateHydratableTextInstance,cl=e.supportsResources,ll=e.isHostHoistableType,ul=e.getHoistableRoot,dl=e.getResource,fl=e.acquireResource,pl=e.releaseResource,ml=e.hydrateHoistable,hl=e.mountHoistable,gl=e.unmountHoistable,_l=e.createHoistableInstance,vl=e.prepareToCommitHoistables,yl=e.mayResourceSuspendCommit,bl=e.preloadResource,xl=e.suspendResource,Sl=e.supportsSingletons,Cl=e.resolveSingletonInstance,wl=e.acquireSingletonInstance,Tl=e.releaseSingletonInstance,El=e.isHostSingletonType,Dl=e.isSingletonScope,Ol=[],kl=-1,Al={},jl=Math.clz32?Math.clz32:m,Ml=Math.log,Nl=Math.LN2,Pl=256,Fl=262144,Il=4194304,Ll=Co.unstable_scheduleCallback,Rl=Co.unstable_cancelCallback,zl=Co.unstable_shouldYield,Bl=Co.unstable_requestPaint,Vl=Co.unstable_now,Hl=Co.unstable_ImmediatePriority,Ul=Co.unstable_UserBlockingPriority,Wl=Co.unstable_NormalPriority,Gl=Co.unstable_IdlePriority,Kl=Co.log,ql=Co.unstable_setDisableYieldValue,Jl=null,Yl=null,Xl=0,Zl=typeof Object.is==`function`?Object.is:ue,Ql=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},$l=Object.prototype.hasOwnProperty,eu,tu,nu=!1,ru=new WeakMap,iu=[],au=0,ou=null,su=0,cu=[],lu=0,uu=null,du=1,fu=``,pu=d(null),mu=d(null),hu=d(null),gu=d(null),_u=null,W=null,G=!1,vu=null,yu=!1,bu=Error(r(519)),xu=d(null),Su=null,Cu=null,wu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Tu=Co.unstable_scheduleCallback,Eu=Co.unstable_NormalPriority,Du={$$typeof:Mo,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0},Ou=null,ku=null,Au=null,ju=!1,Mu=!1,Nu=!1,Pu=0,Fu=null,Iu=0,Lu=0,Ru=null,zu=H.S;H.S=function(e,t){if(df=Vl(),typeof t==`object`&&t&&typeof t.then==`function`&&et(e,t),Ou!==null)for(var n=ku;n!==null;)He(n,Ou),n=n.next;if(n=e.types,n!=null){for(var r=ku;r!==null;)He(r,n),r=r.next;if(Lu!==0){r=Ou,r===null&&(r=Ou=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}zu!==null&&zu(e,t)};var Bu=d(null),Vu=Error(r(460)),Hu=Error(r(474)),Uu=Error(r(542)),Wu={then:function(){}},Gu=null,Ku=null,qu=0,Ju=ht(!0),Yu=ht(!1),Xu=[],Zu=0,Qu=0,$u=!1,ed=!1,td=d(null),nd=d(0),rd=d(null),id=null,ad=d(0),od=0,K=null,q=null,sd=null,cd=!1,ld=!1,ud=!1,dd=0,fd=0,pd=null,md=0,hd={readContext:w,use:$t,useCallback:D,useContext:D,useEffect:D,useImperativeHandle:D,useLayoutEffect:D,useInsertionEffect:D,useMemo:D,useReducer:D,useRef:D,useState:D,useDebugValue:D,useDeferredValue:D,useTransition:D,useSyncExternalStore:D,useId:D,useHostTransitionStatus:D,useFormState:D,useActionState:D,useOptimistic:D,useMemoCache:D,useCacheRefresh:D,useEffectEvent:D},gd={readContext:w,use:$t,useCallback:function(e,t){return O().memoizedState=[e,t===void 0?null:t],e},useContext:w,useEffect:An,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),On(4194308,4,In.bind(null,t,e),n)},useLayoutEffect:function(e,t){return On(4194308,4,e,t)},useInsertionEffect:function(e,t){On(4,2,e,t)},useMemo:function(e,t){var n=O();t=t===void 0?null:t;var r=e();if(ud){se(!0);try{e()}finally{se(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=O();if(n!==void 0){var i=n(t);if(ud){se(!0);try{n(t)}finally{se(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Yn.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var t=O();return e={current:e},t.memoizedState=e},useState:function(e){e=fn(e);var t=e.queue,n=Xn.bind(null,K,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Rn,useDeferredValue:function(e,t){return Vn(O(),e,t)},useTransition:function(){var e=fn(!1);return e=Un.bind(null,K,e.queue,!0,!1),O().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=K,a=O();if(G){if(n===void 0)throw Error(r(407));n=n()}else{if(n=t(),X===null)throw Error(r(349));Q&127||sn(i,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,An(ln.bind(null,i,o,e),[e]),i.flags|=2048,En(9,{destroy:void 0},cn.bind(null,i,o,n,t),null),n},useId:function(){var e=O(),t=X.identifierPrefix;if(G){var n=fu,r=du;n=(r&~(1<<32-jl(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=dd++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=md++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Gn,useFormState:xn,useActionState:xn,useOptimistic:function(e){var t=O();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Qn.bind(null,K,!0,n),n.dispatch=t,[e,t]},useMemoCache:en,useCacheRefresh:function(){return O().memoizedState=Jn.bind(null,K)},useEffectEvent:function(e){var t=O(),n={impl:e};return t.memoizedState=n,function(){if(Y&2)throw Error(r(440));return n.impl.apply(void 0,arguments)}}},_d={readContext:w,use:$t,useCallback:zn,useContext:w,useEffect:jn,useImperativeHandle:Ln,useInsertionEffect:Pn,useLayoutEffect:Fn,useMemo:Bn,useReducer:nn,useRef:Dn,useState:function(){return nn(tn)},useDebugValue:Rn,useDeferredValue:function(e,t){return Hn(k(),q.memoizedState,e,t)},useTransition:function(){var e=nn(tn)[0],t=k().memoizedState;return[typeof e==`boolean`?e:Qt(e),t]},useSyncExternalStore:on,useId:Kn,useHostTransitionStatus:Gn,useFormState:Sn,useActionState:Sn,useOptimistic:function(e,t){return pn(k(),q,e,t)},useMemoCache:en,useCacheRefresh:qn,useEffectEvent:Nn},vd={readContext:w,use:$t,useCallback:zn,useContext:w,useEffect:jn,useImperativeHandle:Ln,useInsertionEffect:Pn,useLayoutEffect:Fn,useMemo:Bn,useReducer:an,useRef:Dn,useState:function(){return an(tn)},useDebugValue:Rn,useDeferredValue:function(e,t){var n=k();return q===null?Vn(n,e,t):Hn(n,q.memoizedState,e,t)},useTransition:function(){var e=an(tn)[0],t=k().memoizedState;return[typeof e==`boolean`?e:Qt(e),t]},useSyncExternalStore:on,useId:Kn,useHostTransitionStatus:Gn,useFormState:Tn,useActionState:Tn,useOptimistic:function(e,t){var n=k();return q===null?(n.baseState=e,[e,n.queue.dispatch]):pn(n,q,e,t)},useMemoCache:en,useCacheRefresh:qn,useEffectEvent:Nn},yd={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=P(),i=Tt(r);i.payload=t,n!=null&&(i.callback=n),t=Et(e,i,r),t!==null&&(Ca(t,e,r),Dt(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=P(),i=Tt(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Et(e,i,r),t!==null&&(Ca(t,e,r),Dt(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=P(),r=Tt(n);r.tag=2,t!=null&&(r.callback=t),t=Et(e,r,n),t!==null&&(Ca(t,e,n),Dt(t,e,n))}},bd=Error(r(461)),xd=!1,Sd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null},Cd=!1,wd=!1,Td=null,Ed=null,Dd=0,Od=!1,J=!1,kd=!1,Ad=!1,jd=typeof WeakSet==`function`?WeakSet:Set,Md=null,Nd=!1,Pd=!1,Fd=!1,Id=!1,Ld=null,Rd=!1,zd=null,Bd=8192,Vd={getCacheForType:function(e){var t=w(Du),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return w(Du).controller.signal}},Hd=0,Ud=1,Wd=2,Gd=3,Kd=4;if(typeof Symbol==`function`&&Symbol.for){var qd=Symbol.for;Hd=qd(`selector.component`),Ud=qd(`selector.has_pseudo_class`),Wd=qd(`selector.role`),Gd=qd(`selector.test_id`),Kd=qd(`selector.text`)}var Jd=typeof WeakMap==`function`?WeakMap:Map,Y=0,X=null,Z=null,Q=0,$=0,Yd=null,Xd=!1,Zd=!1,Qd=!1,$d=0,ef=0,tf=0,nf=0,rf=0,af=0,of=0,sf=null,cf=null,lf=!1,uf=0,df=0,ff=1/0,pf=null,mf=null,hf=0,gf=null,_f=null,vf=0,yf=0,bf=null,xf=null,Sf=null,Cf=null,wf=null,Tf=0,Ef=null;return V.attemptContinuousHydration=function(e){if(e.tag===13||e.tag===31){var t=yt(e,67108864);t!==null&&Ca(t,e,67108864),xo(e,67108864)}},V.attemptHydrationAtCurrentPriority=function(e){if(e.tag===13||e.tag===31){var t=P();t=ae(t);var n=yt(e,t);n!==null&&Ca(n,e,t),xo(e,t)}},V.attemptSynchronousHydration=function(e){switch(e.tag){case 3:if(e=e.stateNode,e.current.memoizedState.isDehydrated){var t=h(e.pendingLanes);if(t!==0){for(e.pendingLanes|=2,e.entangledLanes|=2;t;){var n=1<<31-jl(t);e.entanglements[1]|=n,t&=~n}Ge(e),!(Y&6)&&(ff=Vl()+500,Ke(0,!1))}}break;case 31:case 13:t=yt(e,2),t!==null&&Ca(t,e,2),Oa(),xo(e,2)}},V.batchedUpdates=function(e,t){return e(t)},V.createComponentSelector=function(e){return{$$typeof:Hd,value:e}},V.createContainer=function(e,t,n,r,i,a,o,s,c,l){return go(e,t,!1,null,n,r,a,null,o,s,c,l)},V.createHasPseudoClassSelector=function(e){return{$$typeof:Ud,value:e}},V.createHydrationContainer=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){return e=go(n,r,!0,e,i,a,s,p,c,l,u,d),e.context=_o(null),n=e.current,r=P(),r=ae(r),i=Tt(r),i.callback=t??null,Et(n,i,r),t=r,e.current.lanes=t,ne(e,t),Ge(e),e},V.createPortal=function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Do,key:r==null?null:r===Wo?Wo:``+r,children:e,containerInfo:t,implementation:n}},V.createRoleSelector=function(e){return{$$typeof:Wd,value:e}},V.createTestNameSelector=function(e){return{$$typeof:Gd,value:e}},V.createTextSelector=function(e){return{$$typeof:Kd,value:e}},V.defaultOnCaughtError=function(e){console.error(e)},V.defaultOnRecoverableError=function(e){Ql(e)},V.defaultOnUncaughtError=function(e){Ql(e)},V.deferredUpdates=function(e){var t=H.T,n=hs();try{return ms(32),H.T=null,e()}finally{ms(n),H.T=t}},V.discreteUpdates=function(e,t,n,r,i){var a=H.T,o=hs();try{return ms(2),H.T=null,e(t,n,r,i)}finally{ms(o),H.T=a,Y===0&&(ff=Vl()+500)}},V.findAllNodes=Sa,V.findBoundingRects=function(e,t){if(!Ms)throw Error(r(363));t=Sa(e,t),e=[];for(var n=0;n<t.length;n++)e.push(Ps(t[n]));for(t=e.length-1;0<t;t--){n=e[t];for(var i=n.x,a=i+n.width,o=n.y,s=o+n.height,c=t-1;0<=c;c--)if(t!==c){var l=e[c],u=l.x,d=u+l.width,f=l.y,p=f+l.height;if(i>=u&&o>=f&&a<=d&&s<=p){e.splice(t,1);break}if(i!==u||n.width!==l.width||p<o||f>s){if(!(o!==f||n.height!==l.height||d<i||u>a)){u>i&&(l.width+=u-i,l.x=i),d<a&&(l.width=a-u),e.splice(t,1);break}}else{f>o&&(l.height+=f-o,l.y=o),p<s&&(l.height=s-f),e.splice(t,1);break}}}return e},V.findHostInstance=vo,V.findHostInstanceWithNoPortals=function(e){return e=o(e),e=e===null?null:c(e),e===null?null:Xo(e.stateNode)},V.findHostInstanceWithWarning=function(e){return vo(e)},V.flushPassiveEffects=Xa,V.flushSyncFromReconciler=function(e){var t=Y;Y|=1;var n=H.T,r=hs();try{if(ms(2),H.T=null,e)return e()}finally{ms(r),H.T=n,Y=t,!(Y&6)&&Ke(0,!1)}},V.flushSyncWork=Oa,V.focusWithin=function(e,t){if(!Ms)throw Error(r(363));for(e=va(e),t=xa(e,t),t=Array.from(t),e=0;e<t.length;){var n=t[e++],i=n.tag;if(!Is(n)){if((i===5||i===26||i===27)&&Rs(n.stateNode))return!0;for(n=n.child;n!==null;)t.push(n),n=n.sibling}}return!1},V.getFindAllNodesFailureDescription=function(e,t){if(!Ms)throw Error(r(363));var n=0,i=[];e=[va(e),0];for(var a=0;a<e.length;){var o=e[a++],s=o.tag,c=e[a++],l=t[c];if((s!==5&&s!==26&&s!==27||!Is(o))&&(ya(o,l)&&(i.push(ba(l)),c++,c>n&&(n=c)),c<t.length))for(o=o.child;o!==null;)e.push(o,c),o=o.sibling}if(n<t.length){for(e=[];n<t.length;n++)e.push(ba(t[n]));return`findAllNodes was able to match part of the selector:
  `+(i.join(` > `)+`

No matching component was found for:
  `)+e.join(` > `)}return null},V.getPublicRootInstance=function(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 27:case 5:return Xo(e.child.stateNode);default:return e.child.stateNode}},V.injectIntoDevTools=function(){var e={bundleType:0,version:qo,rendererPackageName:Jo,currentDispatcherRef:H,reconcilerVersion:`19.3.0`};if(Yo!==null&&(e.rendererConfig=Yo),typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`)e=!1;else{var t=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(t.isDisabled||!t.supportsFiber)e=!0;else{try{Jl=t.inject(e),Yl=t}catch{}e=!!t.checkDCE}}return e},V.isAlreadyRendering=function(){return!!(Y&6)},V.observeVisibleRects=function(e,t,n,i){if(!Ms)throw Error(r(363));e=Sa(e,t);var a=zs(e,n,i).disconnect;return{disconnect:function(){a()}}},V.shouldError=function(){return null},V.shouldSuspend=function(){return!1},V.startHostTransition=function(e,t,i,a){if(e.tag!==5)throw Error(r(476));Un(e,Wn(e).queue,t,Ds,i===null?n:function(){var t=Wn(e);return t.next===null&&(t=e.alternate.memoizedState),Zn(e,t.next.queue,{},P()),i(a)})},V.updateContainer=function(e,t,n,r){var i=t.current,a=P();return yo(i,a,e,t,n,r),a},V.updateContainerSync=function(e,t,n,r){return yo(t.current,2,e,t,n,r),2},V},e.exports.default=e.exports,Object.defineProperty(e.exports,"__esModule",{value:!0})}(Fn)),Fn.exports}({exports:{}}).exports;var Rn;function zn(){return Rn||(Rn=1,Pn.exports=Ln()),Pn.exports}var Bn=Nn(zn()),Vn={},Hn=0,Un=e=>`${e[0].toUpperCase()}${e.slice(1)}`;function Wn(e){return e in Vn}function Gn(e){return Vn[e]}function Kn(e){if(typeof e==`function`){let t=`${Hn++}`;return Vn[t]=e,t}Object.assign(Vn,e)}function qn(e){let t=Bn(e);return t.injectIntoDevTools(),t}var Jn=0,Yn=/^three(?=[A-Z])/;function Xn(e,t){let n=Un(e),r=Gn(n);if(e!==`primitive`&&!r)throw Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);if(e===`primitive`&&!t.object)throw Error(`R3F: Primitives without 'object' are invalid!`);if(t.args!==void 0&&!Array.isArray(t.args))throw Error(`R3F: The args prop must be an array!`)}function Zn(e,t,n){var r;return e=Wn(Un(e))?e:e.replace(Yn,``),Xn(e,t),e===`primitive`&&(r=t.object)!=null&&r.__r3f&&delete t.object.__r3f,Vt(t.object,n,e,t)}function Qn(e){if(!e.isHidden){var t;e.props.attach&&(t=e.parent)!=null&&t.object?Wt(e.parent,e):Qt(e.object)&&(e.previousVisible=e.object.visible,e.object.visible=!1),e.isHidden=!0,k(e)}}function $n(e){if(e.isHidden){var t;e.props.attach&&(t=e.parent)!=null&&t.object?Ut(e.parent,e):Qt(e.object)&&(e.object.visible=e.previousVisible??!0),e.previousVisible=void 0,e.isHidden=!1,k(e)}}function er(e,t,n){let r=t.root.getState();if(e.parent||e.object===r.scene){if(!t.object){let e=Gn(Un(t.type));t.object=t.props.object??new e(...t.props.args??[]),t.object.__r3f=t}if(O(t.object,t.props),t.props.attach)Ut(e,t);else if(Qt(t.object)&&Qt(e.object)){let r=e.object.children.indexOf(n?.object);if(n&&r!==-1){let n=e.object.children.indexOf(t.object);if(n!==-1){e.object.children.splice(n,1);let i=n<r?r-1:r;e.object.children.splice(i,0,t.object)}else t.object.parent=e.object,e.object.children.splice(r,0,t.object),t.object.dispatchEvent({type:`added`}),e.object.dispatchEvent({type:`childadded`,child:t.object})}else e.object.add(t.object)}for(let e of t.children)er(t,e);k(t)}}function tr(e,t){if(t){if(t.parent===e){let n=e.children.indexOf(t);n!==-1&&e.children.splice(n,1)}t.parent=e,e.children.push(t),er(e,t)}}function nr(e,t,n){if(!t||!n)return;if(t.parent===e){let n=e.children.indexOf(t);n!==-1&&e.children.splice(n,1)}t.parent=e;let r=e.children.indexOf(n);r===-1?e.children.push(t):e.children.splice(r,0,t),er(e,t,n)}function rr(e){if(typeof e.dispose==`function`){let t=()=>{try{e.dispose()}catch{}};typeof IS_REACT_ACT_ENVIRONMENT<`u`?t():(0,bt.unstable_scheduleCallback)(bt.unstable_IdlePriority,t)}}function ir(e,t,n){if(!t)return;let r=!!t.parent;t.parent=null;let i=e.children.indexOf(t);i!==-1&&e.children.splice(i,1),t.props.attach?Wt(e,t):Qt(t.object)&&Qt(e.object)&&(e.object.remove(t.object),nn(kt(t),t.object));let a=t.props.dispose!==null&&n!==!1;for(let e=t.children.length-1;e>=0;e--)ir(t,t.children[e],a);if(t.children.length=0,delete t.object.__r3f,a&&t.type!==`primitive`&&t.object.type!==`Scene`&&rr(t.object),n===void 0&&r){var o;let e=(o=t.root)==null||o.getState==null?void 0:o.getState();e&&e.internal.frames===0&&e.invalidate()}}function ar(e,t){for(let n of[e,e.alternate])if(n!==null){if(typeof n.ref==`function`){n.refCleanup==null||n.refCleanup();let e=n.ref(t);typeof e==`function`&&(n.refCleanup=e)}else n.ref&&(n.ref.current=t)}}var or=[];function sr(){if(or.length!==0)try{cr()}finally{or.length=0}}function cr(){for(let[e]of or){let t=e.parent;if(t){e.props.attach?Wt(t,e):Qt(e.object)&&Qt(t.object)&&t.object.remove(e.object);for(let t of e.children)t.props.attach?Wt(e,t):Qt(t.object)&&Qt(e.object)&&e.object.remove(t.object)}e.isHidden&&$n(e),e.object.__r3f&&delete e.object.__r3f,e.type!==`primitive`&&rr(e.object)}for(let[e,t,n]of or){e.props=t;let r=e.parent;if(r){let t=Gn(Un(e.type)),i=e.object;e.object=e.props.object??new t(...e.props.args??[]),e.object.__r3f=e,ar(n,e.object),tn(kt(e),i,e.object),O(e.object,e.props),e.props.attach?Ut(r,e):Qt(e.object)&&Qt(r.object)&&r.object.add(e.object);for(let t of e.children)t.props.attach?Ut(e,t):Qt(t.object)&&Qt(e.object)&&e.object.add(t.object);k(e)}}}var lr=()=>{},ur={},dr=Jn;function fr(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return En;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return wn;case`message`:switch((0,bt.unstable_getCurrentPriorityLevel)()){case bt.unstable_ImmediatePriority:return En;case bt.unstable_UserBlockingPriority:return wn;case bt.unstable_NormalPriority:case bt.unstable_LowPriority:return Tn;case bt.unstable_IdlePriority:return Dn;default:return Tn}default:return Tn}}function pr(e){typeof queueMicrotask==`function`?queueMicrotask(e):typeof Promise<`u`?Promise.resolve().then(e).catch(e=>{setTimeout(()=>{throw e})}):setTimeout(e)}var mr=qn({isPrimaryRenderer:!1,warnsIfNotActing:!1,supportsMutation:!0,supportsPersistence:!1,supportsHydration:!1,createInstance:Zn,removeChild:ir,appendChild:tr,appendInitialChild:tr,insertBefore:nr,appendChildToContainer(e,t){let n=e.getState().scene.__r3f;t&&n&&tr(n,t)},removeChildFromContainer(e,t){let n=e.getState().scene.__r3f;t&&n&&ir(n,t)},insertInContainerBefore(e,t,n){let r=e.getState().scene.__r3f;t&&n&&r&&nr(r,t,n)},getRootHostContext:()=>ur,getChildHostContext:()=>ur,commitUpdate(e,t,n,r,i){var a;Xn(t,r);let o=!1;if(e.type===`primitive`&&n.object!==r.object?o=!0:r.args?.length===n.args?.length?(a=r.args)!=null&&a.some((e,t)=>e!==n.args?.[t])&&(o=!0):o=!0,o)or.push([e,Bt(r),i]);else{let t=Jt(e,r),n=e.props.attach;e.props=Bt(r),n===void 0?delete e.props.attach:e.props.attach=n,Object.keys(t).length&&O(e.object,t)}},finalizeInitialChildren:()=>!1,commitMount(){},getPublicInstance:e=>e?.object,prepareForCommit:()=>null,preparePortalMount:e=>Vt(e.getState().scene,e,``,{}),resetAfterCommit:sr,shouldSetTextContent:()=>!1,clearContainer:()=>!1,hideInstance:Qn,unhideInstance:$n,createTextInstance:lr,hideTextInstance:lr,unhideTextInstance:lr,supportsMicrotasks:!0,scheduleMicrotask:pr,scheduleTimeout:typeof setTimeout==`function`?setTimeout:void 0,cancelTimeout:typeof clearTimeout==`function`?clearTimeout:void 0,noTimeout:-1,getInstanceFromNode:()=>null,beforeActiveInstanceBlur(){},afterActiveInstanceBlur(){},detachDeletedInstance(){},prepareScopeUpdate(){},getInstanceFromScope:()=>null,shouldAttemptEagerTransition:()=>!1,trackSchedulerEvent:()=>{},resolveEventType:()=>null,resolveEventTimeStamp:()=>-1.1,requestPostPaintCallback(){},maySuspendCommit:()=>!1,preloadInstance:()=>!0,suspendInstance(){},waitForCommitToBeReady:()=>null,NotPendingTransition:null,HostTransitionContext:T.createContext(null),setCurrentUpdatePriority(e){dr=e},getCurrentUpdatePriority(){return dr},resolveUpdatePriority(){if(dr!==Jn)return dr;let e=typeof window<`u`?window.event?.type:void 0;return e===void 0?Tn:fr(e)},resetFormInstance(){},rendererPackageName:`@react-three/fiber`,rendererVersion:Mn.version,applyViewTransitionName(e,t,n){},restoreViewTransitionName(e,t){},cancelViewTransitionName(e,t,n){},cancelRootViewTransitionName(e){},restoreRootViewTransitionName(e){},InstanceMeasurement:null,measureInstance:e=>null,wasInstanceInViewport:e=>!0,hasInstanceChanged:(e,t)=>!1,hasInstanceAffectedParent:(e,t)=>!1,suspendOnActiveViewTransition(e,t){},startViewTransition(e,t,n,r,i,a,o,s,c,l,u){return r(),i(),u?.(),o(),null},startGestureTransition(e,t,n,r,i,a,o,s,c,l){return o(),s(),l?.(),null},stopViewTransition(e){},addViewTransitionFinishedListener(e,t){t()},createViewTransitionInstance:e=>null,getCurrentGestureOffset(e){throw Error(`startGestureTransition is not yet supported in react-three-fiber.`)},cloneMutableInstance(e,t){return e},cloneMutableTextInstance(e){return e},cloneRootViewTransitionContainer(e){throw Error(`Not implemented.`)},removeRootViewTransitionClone(e,t){throw Error(`Not implemented.`)},createFragmentInstance:e=>null,updateFragmentInstanceFiber(e,t){},commitNewChildToFragmentInstance(e,t){},deleteChildFromFragmentInstance(e,t){},measureClonedInstance:e=>null,maySuspendCommitOnUpdate:(e,t,n)=>!1,maySuspendCommitInSyncRender:(e,t)=>!1,startSuspendingCommit:()=>null,getSuspendedCommitReason:(e,t)=>null}),hr=new Map;function gr(e,t){let n=e.state;switch(t.type){case`use`:return n.status!==`disposed`&&(e.state={status:`open`},!0);case`unmount`:return n.status!==`disposed`&&(e.state={status:`closing`,token:t.token},!0);case`dispose`:return n.status!==`closing`||n.token!==t.token?!1:(e.state={status:`disposed`},!0)}}function _r(e){let t=hr.get(e),n=t?.fiber,r=t?.store;t&&console.warn(`R3F.createRoot should only be called once!`);let i=typeof reportError==`function`?reportError:console.error,a=r||hn(Fr,Ir),o=n||mr.createContainer(a,Cn,null,!1,null,``,i,i,i,null),s=t||{fiber:o,store:a,state:{status:`open`},ready:on(void 0),configuration:{},ownsRenderer:!1};t||hr.set(e,s);let c=!1;return{get ready(){return s.ready},configure(t={}){if(!gr(s,{type:`use`}))return sn(Error(`R3F: Cannot configure a root after disposal has started.`));let n=s.ready,{promise:r,resolve:i,reject:o}=cn();s.ready=r;let c=n=>{let r=a.getState();r.gl||(s.ownsRenderer=!ln(t.gl),r.set({gl:n})),An(s,e,t),!s.unwatchDpr&&(t.dpr===void 0||Array.isArray(t.dpr))&&(s.unwatchDpr=jn(s)),i(this)},l=()=>{try{let n=a.getState().gl??un(e,t.gl);an(n)?Promise.resolve(n).then(c).catch(o):c(n)}catch(e){o(e)}};return n.status===`pending`?n.then(l,o):l(),r},render(t){if(!gr(s,{type:`use`}))return a;if(!a.getState().gl&&s.ready.status===`fulfilled`&&this.configure(),s.ready.status===`rejected`)throw s.ready.reason;let n=()=>{if(s.state.status!==`open`||s.ready.status===`rejected`)return;if(s.ready.status===`pending`){s.ready.then(n,i);return}let r=s.configuration.previous?.onCreated,l=(0,C.jsx)(vr,{store:a,children:t,onCreated:r,rootElement:e});c?mr.updateContainer(l,o,null,Nt):(c=!0,mr.updateContainerSync(l,o,null,Nt),mr.flushSyncWork())};return n(),a},unmount(){hr.get(e)===s&&br(e)}}}function vr({store:e,children:t,onCreated:n,rootElement:r}){return xt(()=>{let t=e.getState();t.set(e=>({internal:{...e.internal,active:!0}})),n&&n(t),e.getState().events.connected||t.events.connect==null||t.events.connect(r)},[]),(0,C.jsx)(mn.Provider,{value:e,children:t})}function yr(e){try{return e()}catch(e){console.warn(`[R3F] Error while unmounting root; teardown may be incomplete:`,e)}}function br(e,t){let n=hr.get(e),r=Symbol(`unmount`);if(!n||!gr(n,{type:`unmount`,token:r}))return;let i=()=>{var a;if(n.ready.status===`pending`){n.ready.then(i,i);return}if(!gr(n,{type:`dispose`,token:r}))return;hr.delete(e);let o=n.store.getState();o.internal.active=!1,yr(()=>n.unwatchDpr==null?void 0:n.unwatchDpr()),yr(()=>o.events.disconnect==null?void 0:o.events.disconnect()),(a=o.gl)!=null&&a.xr&&yr(()=>o.xr.disconnect()),o.scene&&yr(()=>Rt(o.scene));let s=yr(()=>fn(o.gl,n.ownsRenderer));an(s)?s.then(()=>t?.(e)):t?.(e)};mr.updateContainer(null,n.fiber,null,()=>{n.state.status===`closing`&&n.state.token===r&&mr.updateContainer(null,n.fiber,null,i)})}var xr=new Set,Sr=new Set,Cr=new Set;function wr(e,t){if(e.size)for(let{callback:n}of e.values())n(t)}function Tr(e,t){switch(e){case`before`:return wr(xr,t);case`after`:return wr(Sr,t);case`tail`:return wr(Cr,t)}}var Er,Dr;function Or(e,t,n){let r=t.clock.getDelta();t.frameloop===`never`&&typeof e==`number`&&(r=e-t.clock.elapsedTime,t.clock.oldTime=t.clock.elapsedTime,t.clock.elapsedTime=e),Er=t.internal.subscribers;for(let e=0;e<Er.length;e++)Dr=Er[e],Dr.ref.current(Dr.store.getState(),r,n);return!t.internal.priority&&t.gl.render&&t.gl.render(t.scene,t.camera),t.internal.frames=Math.max(0,t.internal.frames-1),t.frameloop===`always`?1:t.internal.frames}var kr=!1,Ar=!1,jr,Mr,Nr;function Pr(e){Mr=requestAnimationFrame(Pr),kr=!0,jr=0,Tr(`before`,e),Ar=!0;for(let n of hr.values()){var t;Nr=n.store.getState(),Nr.internal.active&&(Nr.frameloop===`always`||Nr.internal.frames>0)&&!((t=Nr.gl.xr)!=null&&t.isPresenting)&&(jr+=Or(e,Nr))}if(Ar=!1,Tr(`after`,e),jr===0)return Tr(`tail`,e),kr=!1,cancelAnimationFrame(Mr)}function Fr(e,t=1){var n;if(!e)return hr.forEach(e=>Fr(e.store.getState(),t));(n=e.gl.xr)!=null&&n.isPresenting||!e.internal.active||e.frameloop===`never`||(t>1?e.internal.frames=Math.min(60,e.internal.frames+t):Ar?e.internal.frames=2:e.internal.frames=1,kr||(kr=!0,requestAnimationFrame(Pr)))}function Ir(e,t=!0,n,r){if(t&&Tr(`before`,e),n)Or(e,n,r);else for(let t of hr.values())Or(e,t.store.getState());t&&Tr(`after`,e)}function Lr(e,t,n){return(0,C.jsx)(zr,{children:e,container:t,state:n})}function Rr(e,t){let{parentStore:n,container:r}=e,i=tt((e,n)=>({...t,set:e,get:n,setEvents:t=>e(e=>({...e,events:{...e.events,...t}}))})),a={current:n.getState()};return i.setState(t=>Br(a.current,t,e)),{parentStore:n,container:r,portalStore:i,parentStateRef:a}}function zr({state:e={},children:t,container:n}){let r=gn(),{events:i,size:a,...o}=e,[s]=T.useState(()=>new h),[c]=T.useState(()=>new p),l={parentStore:r,container:n,raycaster:s,pointer:c,events:i,size:a},u=St((e,t)=>Br(e,t,l)),[d,f]=T.useState(()=>Rr(l,o));(d.parentStore!==r||d.container!==n)&&f(Rr(l,o));let{portalStore:m,parentStateRef:g}=d;return xt(()=>{let e=e=>{g.current=e,m.setState(t=>u.current(e,t))},t=r.subscribe(e),n=r.getState();return n!==g.current&&e(n),t},[r,m,g]),(0,C.jsx)(C.Fragment,{children:mr.createPortal((0,C.jsx)(mn.Provider,{value:m,children:t}),m,null)})}function Br(e,t,n){let{parentStore:r,container:i,raycaster:a,pointer:o,events:s,size:c}=n,l;if(t.camera&&c){let n=t.camera;l=e.viewport.getCurrentViewport(n,new S,c),n!==e.camera&&Zt(n,c)}return{...e,...t,scene:i,raycaster:a,pointer:o,mouse:o,previousRoot:r,events:{...e.events,...t.events,...s},size:{...e.size,...c},viewport:{...e.viewport,...l}}}var Vr={onClick:[`click`,!1],onContextMenu:[`contextmenu`,!1],onDoubleClick:[`dblclick`,!1],onWheel:[`wheel`,!0],onPointerDown:[`pointerdown`,!0],onPointerUp:[`pointerup`,!0],onPointerLeave:[`pointerleave`,!0],onPointerMove:[`pointermove`,!0],onPointerCancel:[`pointercancel`,!0],onLostPointerCapture:[`lostpointercapture`,!0]};function Hr(e){let{handlePointer:t}=rn(e);return{priority:1,enabled:!0,compute(e,t,n){t.pointer.set(e.offsetX/t.size.width*2-1,-(e.offsetY/t.size.height)*2+1),t.raycaster.setFromCamera(t.pointer,t.camera)},connected:void 0,handlers:Object.keys(Vr).reduce((e,n)=>({...e,[n]:t(n)}),{}),update:()=>{var t;let{events:n,internal:r}=e.getState();(t=r.lastEvent)!=null&&t.current&&n.handlers&&n.handlers.onPointerMove(r.lastEvent.current)},connect:t=>{let{set:n,events:r}=e.getState();if(r.disconnect==null||r.disconnect(),n(e=>({events:{...e.events,connected:t}})),r.handlers)for(let e in r.handlers){let n=r.handlers[e],[i,a]=Vr[e];t.addEventListener(i,n,{passive:a})}},disconnect:()=>{let{set:t,events:n}=e.getState();if(n.connected){if(n.handlers)for(let e in n.handlers){let t=n.handlers[e],[r]=Vr[e];n.connected.removeEventListener(r,t)}t(e=>({events:{...e.events,connected:void 0}}))}}}}function Ur(e,t){let n;return(...r)=>{window.clearTimeout(n),n=window.setTimeout(()=>e(...r),t)}}function Wr({debounce:e,scroll:t,polyfill:n,offsetSize:r}={debounce:0,scroll:!1,offsetSize:!1}){let i=n||(typeof window>`u`?class{}:window.ResizeObserver);if(!i)throw Error(`This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills`);let[a,o]=(0,T.useState)({left:0,top:0,width:0,height:0,bottom:0,right:0,x:0,y:0}),s=(0,T.useRef)({element:null,scrollContainers:null,resizeObserver:null,lastBounds:a,orientationHandler:null}),c=e?typeof e==`number`?e:e.scroll:null,l=e?typeof e==`number`?e:e.resize:null,u=(0,T.useRef)(!1);(0,T.useEffect)(()=>(u.current=!0,()=>void(u.current=!1)));let[d,f,p]=(0,T.useMemo)(()=>{let e=()=>{if(!s.current.element)return;let{left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d}=s.current.element.getBoundingClientRect(),f={left:e,top:t,width:n,height:i,bottom:a,right:c,x:l,y:d};s.current.element instanceof HTMLElement&&r&&(f.height=s.current.element.offsetHeight,f.width=s.current.element.offsetWidth),Object.freeze(f),u.current&&!Yr(s.current.lastBounds,f)&&o(s.current.lastBounds=f)};return[e,l?Ur(e,l):e,c?Ur(e,c):e]},[o,r,c,l]);function m(){s.current.scrollContainers&&(s.current.scrollContainers.forEach(e=>e.removeEventListener(`scroll`,p,!0)),s.current.scrollContainers=null),s.current.resizeObserver&&(s.current.resizeObserver.disconnect(),s.current.resizeObserver=null),s.current.orientationHandler&&(`orientation`in screen&&`removeEventListener`in screen.orientation?screen.orientation.removeEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.removeEventListener(`orientationchange`,s.current.orientationHandler))}function h(){s.current.element&&(s.current.resizeObserver=new i(p),s.current.resizeObserver.observe(s.current.element),t&&s.current.scrollContainers&&s.current.scrollContainers.forEach(e=>e.addEventListener(`scroll`,p,{capture:!0,passive:!0})),s.current.orientationHandler=()=>{p()},`orientation`in screen&&`addEventListener`in screen.orientation?screen.orientation.addEventListener(`change`,s.current.orientationHandler):`onorientationchange`in window&&window.addEventListener(`orientationchange`,s.current.orientationHandler))}return Kr(p,!!t),Gr(f),(0,T.useEffect)(()=>{m(),h()},[t,p,f]),(0,T.useEffect)(()=>m,[]),[e=>{!e||e===s.current.element||(m(),s.current.element=e,s.current.scrollContainers=qr(e),h())},a,d]}function Gr(e){(0,T.useEffect)(()=>{let t=e;return window.addEventListener(`resize`,t),()=>void window.removeEventListener(`resize`,t)},[e])}function Kr(e,t){(0,T.useEffect)(()=>{if(t){let t=e;return window.addEventListener(`scroll`,t,{capture:!0,passive:!0}),()=>void window.removeEventListener(`scroll`,t,!0)}},[e,t])}function qr(e){let t=[];if(!e||e===document.body)return t;let{overflow:n,overflowX:r,overflowY:i}=window.getComputedStyle(e);return[n,r,i].some(e=>e===`auto`||e===`scroll`)&&t.push(e),[...t,...qr(e.parentElement)]}var Jr=[`x`,`y`,`top`,`bottom`,`left`,`right`,`width`,`height`],Yr=(e,t)=>Jr.every(n=>e[n]===t[n]);function Xr({ref:e,children:t,fallback:n,resize:r,style:i,gl:a,events:o=Hr,eventSource:s,eventPrefix:c,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:m,dpr:h,performance:g,raycaster:_,camera:v,scene:y,onPointerMissed:ee,onCreated:ne,...re}){T.useMemo(()=>Kn(te),[]);let b=Et(),[x,ie]=Wr({scroll:!0,debounce:{scroll:50,resize:0},...r}),ae=T.useRef(null),oe=T.useRef(null);T.useImperativeHandle(e,()=>ae.current);let se=St(ee),S=T.useCallback(e=>se.current==null?void 0:se.current(e),[se]),[ce,le]=T.useState(!1),[ue,de]=T.useState(!1);if(ce)throw ce;if(ue)throw ue;let fe=T.useRef(null),[pe,me]=wt(),he=T.useRef(null),ge=()=>s?jt(s)?s.current:s:oe.current;return T.useInsertionEffect(()=>()=>{let e=fe.current;fe.current=null,e?.unmount()},[]),xt(()=>{let e=ae.current;ie.width>0&&ie.height>0&&e&&(fe.current||=_r(e),fe.current.configure({gl:a,scene:y,events:o,shadows:l,linear:u,flat:d,legacy:f,orthographic:p,frameloop:m,dpr:h,performance:g,raycaster:_,camera:v,size:ie,onPointerMissed:S,onCreated:e=>{he.current=e,e.events.connect==null||e.events.connect(ge()??oe.current),c&&e.setEvents({compute:(e,t)=>{let n=e[c+`X`],r=e[c+`Y`];t.pointer.set(n/t.size.width*2-1,-(r/t.size.height)*2+1),t.raycaster.setFromCamera(t.pointer,t.camera)}}),ne?.(e)}}).catch(de),fe.current.ready.status===`fulfilled`?fe.current.render((0,C.jsx)(b,{children:(0,C.jsx)(Ot,{set:de,children:(0,C.jsx)(T.Suspense,{fallback:(0,C.jsx)(Dt,{set:le}),children:t??null})})})):fe.current.ready.status===`pending`&&me(fe.current.ready))}),T.useEffect(()=>{let e=he.current?.get(),t=ge();e&&t&&e.events.connected!==t&&(e.events.connect==null||e.events.connect(t))}),T.useEffect(()=>{let e=ae.current;return()=>{var t;e.isConnected||(t=fe.current)==null||t.unmount()}},[]),(0,C.jsxs)(`div`,{ref:oe,style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,pointerEvents:s?`none`:`auto`,...i},...re,children:[(0,C.jsx)(`div`,{ref:x,style:{width:`100%`,height:`100%`},children:(0,C.jsx)(`canvas`,{ref:ae,style:{display:`block`},children:n})}),pe]})}function Zr(e){return(0,C.jsx)(ft,{children:(0,C.jsx)(Xr,{...e})})}var Qr=({animate:e,range:t,rangeStart:n,rangeEnd:r,loop:i,loopDuration:a,reflection:o,uniforms:s,vertexShader:c,fragmentShader:u,onInit:d,shader:f})=>{let p=(0,T.useRef)(new me),m=(0,T.useMemo)(()=>{let e=Object.entries(s),t=s.colors,n=Te(t[0]),r=Te(t[1]),i=Te(t[2]),a={uC1r:{value:Ee(n?.r)},uC1g:{value:Ee(n?.g)},uC1b:{value:Ee(n?.b)},uC2r:{value:Ee(r?.r)},uC2g:{value:Ee(r?.g)},uC2b:{value:Ee(r?.b)},uC3r:{value:Ee(i?.r)},uC3g:{value:Ee(i?.g)},uC3b:{value:Ee(i?.b)}},p=e.reduce((e,[t,n])=>{let r=ve.clone({[t]:{value:n}});return w(w({},e),r)},{}),m={userData:p,metalness:f===`glass`?0:.2,roughness:f===`glass`?.1:1-(typeof o==`number`?o:.1),side:2,onBeforeCompile:e=>{e.uniforms=w(w(w({},e.uniforms),p),a),e.vertexShader=c,e.fragmentShader=u}};f===`glass`&&(m.transparent=!0,m.opacity=.3,m.transmission=.9,m.thickness=.5,m.clearcoat=1,m.clearcoatRoughness=0,m.ior=1.5,m.envMapIntensity=1);let h=new l(m);return e.forEach(([e])=>Object.defineProperty(h,e,{get:()=>h.uniforms[e].value,set:t=>h.uniforms[e].value=t})),d&&d(h),h},[s,c,u,d,o,f]);return(0,T.useEffect)(()=>()=>{m.dispose()},[m]),(0,T.useEffect)(()=>{e===`on`?p.current.start():p.current.stop()},[e]),vn(()=>{if(e===`on`&&m.userData.uTime){let e=p.current.getElapsedTime();i===`on`&&Number.isFinite(a)&&a>0?(e%=a,m.userData.uLoop&&(m.userData.uLoop.value=1),m.userData.uLoopDuration&&(m.userData.uLoopDuration.value=a)):(m.userData.uLoop&&(m.userData.uLoop.value=0),t===`enabled`&&Number.isFinite(n)&&Number.isFinite(r)&&r>n&&(e=n+e,e>=r&&(e=n,p.current.start()))),m.userData.uTime.value=e}}),(0,C.jsx)(`primitive`,{attach:`material`,object:m})},$r={};Ve($r,{fragment:()=>ei,vertex:()=>A});var ei=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

varying vec3 color1;
varying vec3 color2;
varying vec3 color3;

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;

  #include <clipping_planes_fragment>

  vec4 diffuseColor = vec4(
      mix(mix(color1, color2, smoothstep(-3.0, 3.0, vPos.x)), color3, vPos.z),
      1);
  // diffuseColor는 오브젝트의 베이스 색상 (환경이나 빛이 고려되지 않은 본연의
  // 색)

  // mix(x, y, a): a를 축으로 했을 때 가장 낮은 값에서 x값의 영향력을 100%, 가장
  // 높은 값에서 y값의 영향력을 100%로 만든다. smoothstep(x, y, a): a축을
  // 기준으로 x를 최소값, y를 최대값으로 그 사이의 값을 쪼갠다. x와 y 사이를
  // 0-100 사이의 그라디언트처럼 단계별로 표현하고, x 미만의 값은 0, y 이상의
  // 값은 100으로 처리

  // 1. smoothstep(-3.0, 3.0,vPos.x)로 x축의 그라디언트가 표현 될 범위를 -3,
  // 3으로 정한다.
  // 2. mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x))로 color1과 color3을
  // 위의 범위 안에서 그라디언트로 표현한다.
  // 예를 들어 color1이 노랑, color3이 파랑이라고 치면, x축 기준 -3부터 3까지
  // 노랑과 파랑 사이의 그라디언트가 나타나고, -3보다 작은 값에서는 계속 노랑,
  // 3보다 큰 값에서는 계속 파랑이 나타난다.
  // 3. mix()를 한 번 더 사용해서 위의 그라디언트와 color2를 z축 기준으로
  // 분배한다.

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  // #include <transmissionmap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
    vec3 outgoingLight =
        reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
        reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    //위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
  #ifdef TRANSMISSION
    diffuseColor.a *=
        mix(saturate(1. - totalTransmission +
                    linearToRelativeLuminance2(reflectedLight.directSpecular +
                                              reflectedLight.indirectSpecular)),
            1.0, metalness);
  #endif


  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>


  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.
}
`,A=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

varying vec2 vUv;

uniform float uTime;
uniform float uSpeed;
uniform float uLoop;
uniform float uLoopDuration;

uniform float uLoadingTime;

uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  vUv = uv;

  float t = uTime * uSpeed;
  
  // For seamless loops, sample noise using 4D-like circular interpolation
  vec3 noisePos = 0.43 * position * uNoiseDensity;
  float distortion;
  
  if (uLoop > 0.5) {
    // Create truly dynamic seamless loop using 4D noise simulation
    // Loop progress only depends on time and duration, not speed
    float loopProgress = uTime / uLoopDuration;
    float angle = loopProgress * 6.28318530718; // 2*PI
    
    // Radius scales with speed to maintain consistent visual speed
    // Larger radius = more distance traveled = faster perceived motion
    float radius = 5.0 * uSpeed;
    
    // Sample 4 noise values at cardinal points around the circle
    vec3 offset0 = vec3(cos(angle) * radius, sin(angle) * radius, 0.0);
    vec3 offset1 = vec3(cos(angle + 1.57079632679) * radius, sin(angle + 1.57079632679) * radius, 0.0);
    vec3 offset2 = vec3(cos(angle + 3.14159265359) * radius, sin(angle + 3.14159265359) * radius, 0.0);
    vec3 offset3 = vec3(cos(angle + 4.71238898038) * radius, sin(angle + 4.71238898038) * radius, 0.0);
    
    // Get noise at all 4 points
    float n0 = cnoise(noisePos + offset0);
    float n1 = cnoise(noisePos + offset1);
    float n2 = cnoise(noisePos + offset2);
    float n3 = cnoise(noisePos + offset3);
    
    // Smooth interpolation weights using cosine
    float w0 = (cos(angle) + 1.0) * 0.5;
    float w1 = (cos(angle + 1.57079632679) + 1.0) * 0.5;
    float w2 = (cos(angle + 3.14159265359) + 1.0) * 0.5;
    float w3 = (cos(angle + 4.71238898038) + 1.0) * 0.5;
    
    // Normalize weights
    float totalWeight = w0 + w1 + w2 + w3;
    w0 /= totalWeight;
    w1 /= totalWeight;
    w2 /= totalWeight;
    w3 /= totalWeight;
    
    // Blend all samples with amplitude boost to match single-sample strength
    // Blending reduces amplitude by ~30%, so we compensate
    float blendedNoise = n0 * w0 + n1 * w1 + n2 * w2 + n3 * w3;
    distortion = 0.75 * blendedNoise * 1.5;
  } else {
    // Normal linear time progression
    distortion = 0.75 * cnoise(noisePos + t);
  }

  vec3 pos = position + normal * distortion * uNoiseStrength * uLoadingTime;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,ti={};Ve(ti,{fragment:()=>ni,vertex:()=>ri});var ni=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.
varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;
varying vec3 color1;
varying vec3 color2;
varying vec3 color3;
varying float distanceToCenter;


// for npm package, need to add this manually
// 'linearToRelativeLuminance' : function already has a body
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {
  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;
#include <clipping_planes_fragment>

  float distanceToCenter = distance(vPos, vec3(0, 0, 0));
  // distanceToCenter로 중심점과의 거리를 구함.

  vec4 diffuseColor =
      vec4(mix(color3, mix(color2, color1, smoothstep(-1.0, 1.0, vPos.y)),
               distanceToCenter),
           1);

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
#ifdef TRANSMISSION
  float totalTransmission = transmission;
#endif
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>
// #include <transmissionmap_fragment>
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
  vec3 outgoingLight =
      reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
      reflectedLight.directSpecular + reflectedLight.indirectSpecular;
//위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
#ifdef TRANSMISSION
  diffuseColor.a *=
      mix(saturate(1. - totalTransmission +
                   linearToRelativeLuminance2(reflectedLight.directSpecular +
                                             reflectedLight.indirectSpecular)),
          1.0, metalness);
#endif
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.

#include <tonemapping_fragment>
#include <encodings_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`,ri=`// #pragma glslify: pnoise = require(glsl-noise/periodic/3d)

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

// Classic Perlin noise, periodic variant
float pnoise(vec3 P, vec3 rep)
{
  vec3 Pi0 = mod(floor(P), rep); // Integer part, modulo period
  vec3 Pi1 = mod(Pi0 + vec3(1.0), rep); // Integer part + 1, mod period
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}


//-------- start here ------------

varying vec3 vNormal;
uniform float uTime;
uniform float uSpeed;
uniform float uLoop;
uniform float uLoopDuration;
uniform float uNoiseDensity;
uniform float uNoiseStrength;
uniform float uFrequency;
uniform float uAmplitude;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying vec3 vViewPosition;

#define STANDARD
#ifndef FLAT_SHADED
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif

#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>


// rotation
mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

void main() {
  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  float t = uTime * uSpeed;
  
  // For seamless loops, sample noise using 4D-like circular interpolation
  float distortion;
  float angle;
  
  if (uLoop > 0.5) {
    // Create truly dynamic seamless loop using 4D noise simulation
    float loopProgress = uTime / uLoopDuration;
    float loopAngle = loopProgress * 6.28318530718; // 2*PI
    
    // Radius scales with speed to maintain consistent visual speed
    float radius = 5.0 * uSpeed;
    
    // Sample 4 noise values at cardinal points
    vec3 offset0 = vec3(cos(loopAngle) * radius, sin(loopAngle) * radius, 0.0);
    vec3 offset1 = vec3(cos(loopAngle + 1.57079632679) * radius, sin(loopAngle + 1.57079632679) * radius, 0.0);
    vec3 offset2 = vec3(cos(loopAngle + 3.14159265359) * radius, sin(loopAngle + 3.14159265359) * radius, 0.0);
    vec3 offset3 = vec3(cos(loopAngle + 4.71238898038) * radius, sin(loopAngle + 4.71238898038) * radius, 0.0);
    
    // Get noise at all 4 points
    float n0 = pnoise((normal + offset0) * uNoiseDensity, vec3(10.0));
    float n1 = pnoise((normal + offset1) * uNoiseDensity, vec3(10.0));
    float n2 = pnoise((normal + offset2) * uNoiseDensity, vec3(10.0));
    float n3 = pnoise((normal + offset3) * uNoiseDensity, vec3(10.0));
    
    // Smooth interpolation weights
    float w0 = (cos(loopAngle) + 1.0) * 0.5;
    float w1 = (cos(loopAngle + 1.57079632679) + 1.0) * 0.5;
    float w2 = (cos(loopAngle + 3.14159265359) + 1.0) * 0.5;
    float w3 = (cos(loopAngle + 4.71238898038) + 1.0) * 0.5;
    
    float totalWeight = w0 + w1 + w2 + w3;
    w0 /= totalWeight;
    w1 /= totalWeight;
    w2 /= totalWeight;
    w3 /= totalWeight;
    
    // Blend samples with amplitude boost to match single-sample strength
    float blendedNoise = n0 * w0 + n1 * w1 + n2 * w2 + n3 * w3;
    distortion = blendedNoise * 1.5 * uNoiseStrength;
    
    // Apply loop to spiral effect with blended offset
    float angleOffset = offset0.x * w0 + offset1.x * w1 + offset2.x * w2 + offset3.x * w3;
    angle = sin(uv.y * uFrequency + angleOffset) * uAmplitude;
  } else {
    // Normal linear time progression
    distortion = pnoise((normal + t) * uNoiseDensity, vec3(10.0)) * uNoiseStrength;
    angle = sin(uv.y * uFrequency + t) * uAmplitude;
  }
  
  vec3 pos = position + (normal * distortion);
  pos = rotateY(pos, angle);

  vPos = pos;
  vDistort = distortion;
  vNormal = normal;
  vUv = uv;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,ii={};Ve(ii,{fragment:()=>ai,vertex:()=>oi});var ai=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

varying vec3 color1;
varying vec3 color2;
varying vec3 color3;

// for npm package, need to add this manually
// 'linearToRelativeLuminance' : function already has a body
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;

  #include <clipping_planes_fragment>

  vec4 diffuseColor = vec4(
      mix(mix(color1, color2, smoothstep(-3.0, 3.0, vPos.x)), color3, vPos.z),
      1);
  // diffuseColor는 오브젝트의 베이스 색상 (환경이나 빛이 고려되지 않은 본연의
  // 색)

  // mix(x, y, a): a를 축으로 했을 때 가장 낮은 값에서 x값의 영향력을 100%, 가장
  // 높은 값에서 y값의 영향력을 100%로 만든다. smoothstep(x, y, a): a축을
  // 기준으로 x를 최소값, y를 최대값으로 그 사이의 값을 쪼갠다. x와 y 사이를
  // 0-100 사이의 그라디언트처럼 단계별로 표현하고, x 미만의 값은 0, y 이상의
  // 값은 100으로 처리

  // 1. smoothstep(-3.0, 3.0,vPos.x)로 x축의 그라디언트가 표현 될 범위를 -3,
  // 3으로 정한다.
  // 2. mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x))로 color1과 color3을
  // 위의 범위 안에서 그라디언트로 표현한다.
  // 예를 들어 color1이 노랑, color3이 파랑이라고 치면, x축 기준 -3부터 3까지
  // 노랑과 파랑 사이의 그라디언트가 나타나고, -3보다 작은 값에서는 계속 노랑,
  // 3보다 큰 값에서는 계속 파랑이 나타난다.
  // 3. mix()를 한 번 더 사용해서 위의 그라디언트와 color2를 z축 기준으로
  // 분배한다.

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  // #include <transmissionmap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
    vec3 outgoingLight =
        reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
        reflectedLight.directSpecular + reflectedLight.indirectSpecular;
    //위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
  #ifdef TRANSMISSION
    diffuseColor.a *=
        mix(saturate(1. - totalTransmission +
                    linearToRelativeLuminance2(reflectedLight.directSpecular +
                                              reflectedLight.indirectSpecular)),
            1.0, metalness);
  #endif


  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>


  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.
}
`,oi=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 
vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

uniform float uTime;
uniform float uSpeed;
uniform float uLoop;
uniform float uLoopDuration;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  float t = uTime * uSpeed;
  
  // For seamless loops, sample noise using 4D-like circular interpolation
  vec3 noisePos = 0.43 * position * uNoiseDensity;
  float distortion;
  
  if (uLoop > 0.5) {
    // Create truly dynamic seamless loop using 4D noise simulation
    float loopProgress = uTime / uLoopDuration;
    float angle = loopProgress * 6.28318530718; // 2*PI
    
    // Radius scales with speed to maintain consistent visual speed
    float radius = 5.0 * uSpeed;
    
    // Sample 4 noise values at cardinal points
    vec3 offset0 = vec3(cos(angle) * radius, sin(angle) * radius, 0.0);
    vec3 offset1 = vec3(cos(angle + 1.57079632679) * radius, sin(angle + 1.57079632679) * radius, 0.0);
    vec3 offset2 = vec3(cos(angle + 3.14159265359) * radius, sin(angle + 3.14159265359) * radius, 0.0);
    vec3 offset3 = vec3(cos(angle + 4.71238898038) * radius, sin(angle + 4.71238898038) * radius, 0.0);
    
    // Get noise at all 4 points
    float n0 = cnoise(noisePos + offset0);
    float n1 = cnoise(noisePos + offset1);
    float n2 = cnoise(noisePos + offset2);
    float n3 = cnoise(noisePos + offset3);
    
    // Smooth interpolation weights
    float w0 = (cos(angle) + 1.0) * 0.5;
    float w1 = (cos(angle + 1.57079632679) + 1.0) * 0.5;
    float w2 = (cos(angle + 3.14159265359) + 1.0) * 0.5;
    float w3 = (cos(angle + 4.71238898038) + 1.0) * 0.5;
    
    float totalWeight = w0 + w1 + w2 + w3;
    w0 /= totalWeight;
    w1 /= totalWeight;
    w2 /= totalWeight;
    w3 /= totalWeight;
    
    // Blend samples with amplitude boost to match single-sample strength
    float blendedNoise = n0 * w0 + n1 * w1 + n2 * w2 + n3 * w3;
    distortion = 0.75 * blendedNoise * 1.5;
  } else {
    // Normal linear time progression
    distortion = 0.75 * cnoise(noisePos + t);
  }

  vec3 pos = position + normal * distortion * uNoiseStrength;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,si={};Ve(si,{plane:()=>$r,sphere:()=>ti,waterPlane:()=>ii});var ci={};Ve(ci,{fragment:()=>li,vertex:()=>ui});var li=`// Glass Plane Fragment Shader - Transparency & Refraction

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

// transmission is already defined by Three.js when TRANSMISSION is enabled
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif

varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif

#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
#include <transmission_pars_fragment>

// Custom uniforms for glass effect
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uTransparency;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uReflectivity;
// envMap and envMapIntensity are provided by Three.js

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;

// Fresnel calculation
float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - dot(viewDirection, normal), power);
}

// Chromatic aberration for refraction
vec3 chromaticRefraction(vec3 viewDirection, vec3 normal, float ior, float chromaticStrength) {
  vec3 refractedR = refract(viewDirection, normal, 1.0 / (ior - chromaticStrength));
  vec3 refractedG = refract(viewDirection, normal, 1.0 / ior);
  vec3 refractedB = refract(viewDirection, normal, 1.0 / (ior + chromaticStrength));
  
  #ifdef ENVMAP_TYPE_CUBE
  return vec3(
    textureCube(envMap, refractedR).r,
    textureCube(envMap, refractedG).g,
    textureCube(envMap, refractedB).b
  );
  #else
  return vec3(0.5);
  #endif
}

void main() {
  #include <clipping_planes_fragment>
  
  vec4 diffuseColor = vec4(diffuse, opacity);
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
  
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <specularmap_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  
  // Glass-specific calculations
  vec3 viewDirection = normalize(vViewPosition);
  vec3 worldNormal = normalize(vNormal);
  
  // Calculate Fresnel effect
  float fresnelFactor = fresnel(viewDirection, worldNormal, uFresnelPower);
  
  // Base glass color gradient
  vec3 gradientColor = mix(uColor1, uColor2, vUv.y);
  gradientColor = mix(gradientColor, uColor3, fresnelFactor);
  
  // Reflection
  #ifdef ENVMAP_TYPE_CUBE
  vec3 reflectionColor = textureCube(envMap, vReflect).rgb * envMapIntensity;
  #else
  vec3 reflectionColor = vec3(0.5);
  #endif
  
  // Refraction with chromatic aberration
  vec3 refractionColor;
  #ifdef ENVMAP_TYPE_CUBE
  if (uChromaticAberration > 0.0) {
    refractionColor = chromaticRefraction(-viewDirection, worldNormal, uRefraction, uChromaticAberration);
  } else {
    refractionColor = textureCube(envMap, vRefract).rgb;
  }
  refractionColor *= envMapIntensity;
  #else
  refractionColor = vec3(0.3);
  #endif
  
  // Mix reflection and refraction based on Fresnel
  vec3 envColor = mix(refractionColor, reflectionColor, fresnelFactor * uReflectivity);
  
  // Combine with gradient color
  vec3 finalColor = mix(gradientColor, envColor, 0.7);
  
  // Apply transparency
  float finalAlpha = mix(uTransparency, 1.0, fresnelFactor * 0.5);
  
  // Set diffuse color for standard lighting
  diffuseColor.rgb = finalColor;
  diffuseColor.a = finalAlpha;
  
  // Skip transmission_fragment to avoid conflicts
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + 
                       reflectedLight.directSpecular + reflectedLight.indirectSpecular + 
                       totalEmissiveRadiance;
  
  // Add our glass color contribution
  outgoingLight += finalColor * 0.8;
  
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}
`,ui=`// Glass Plane Vertex Shader - Refraction & Transparency Effects

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseStrength;
uniform float uDistortion;

// Noise functions for glass distortion
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1),
    dot(p2, x2), dot(p3, x3)));
}

void main() {
  #include <uv_pars_vertex>
  #include <uv_vertex>
  #include <uv2_pars_vertex>
  #include <uv2_vertex>
  #include <color_pars_vertex>
  #include <color_vertex>
  #include <morphcolor_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  
  #ifndef FLAT_SHADED
  vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
  vTangent = normalize(transformedTangent);
  vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <displacementmap_vertex>
  
  // Pass UV coordinates
  vUv = uv;

  // Calculate time-based animation
  float time = uTime * uSpeed;
  
  // Create subtle wave distortion for glass effect
  float waveX = sin(position.x * uWaveFrequency + time) * uWaveAmplitude;
  float waveY = cos(position.y * uWaveFrequency + time) * uWaveAmplitude;
  float waveZ = sin(position.z * uWaveFrequency + time * 0.5) * uWaveAmplitude * 0.5;
  
  // Add noise for organic glass distortion
  vec3 noisePos = position + vec3(time * 0.1);
  float noise = snoise(noisePos * 0.5) * uNoiseStrength;
  
  // Apply distortion to transformed position
  transformed += vec3(waveX, waveY, waveZ) * uDistortion + normal * noise;
  
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  
  vViewPosition = -mvPosition.xyz;
  vPosition = transformed;
  
  // Calculate world position for refraction
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vGlassWorldPos = worldPosition.xyz;
  
  // Calculate reflection and refraction vectors
  vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
  vec3 viewVector = normalize(cameraPosition - worldPosition.xyz);
  
  // Reflection vector
  vReflect = reflect(-viewVector, worldNormal);
  
  // Refraction vector with index of refraction for glass (1.5)
  float ior = 1.5;
  vRefract = refract(-viewVector, worldNormal, 1.0 / ior);
  
  #include <fog_vertex>
  #include <shadowmap_vertex>
}
`,di={};Ve(di,{fragment:()=>fi,vertex:()=>pi});var fi=`// Glass Sphere Fragment Shader - Transparency & Refraction

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

// transmission is already defined by Three.js when TRANSMISSION is enabled
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif

varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif

#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
#include <transmission_pars_fragment>

// Custom uniforms for glass effect
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uTransparency;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uReflectivity;
// envMap and envMapIntensity are provided by Three.js

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vDistortion;

// Fresnel calculation
float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - abs(dot(viewDirection, normal)), power);
}

// Chromatic aberration for refraction
vec3 chromaticRefraction(vec3 viewDirection, vec3 normal, float ior, float chromaticStrength) {
  vec3 refractedR = refract(viewDirection, normal, 1.0 / (ior - chromaticStrength));
  vec3 refractedG = refract(viewDirection, normal, 1.0 / ior);
  vec3 refractedB = refract(viewDirection, normal, 1.0 / (ior + chromaticStrength));
  
  #ifdef ENVMAP_TYPE_CUBE
  return vec3(
    textureCube(envMap, refractedR).r,
    textureCube(envMap, refractedG).g,
    textureCube(envMap, refractedB).b
  );
  #else
  return vec3(0.5);
  #endif
}

// Caustics simulation for sphere
float caustics(vec3 position, float time) {
  float c1 = sin(position.x * 4.0 + time) * sin(position.y * 4.0 + time * 0.8);
  float c2 = sin(position.z * 3.0 - time * 1.2) * sin(position.x * 3.0 + time);
  return (c1 + c2) * 0.5 + 0.5;
}

void main() {
  #include <clipping_planes_fragment>
  
  vec4 diffuseColor = vec4(diffuse, opacity);
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
  
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <specularmap_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  
  // Glass-specific calculations
  vec3 viewDirection = normalize(vViewPosition);
  vec3 worldNormal = normalize(vNormal);
  
  // Calculate Fresnel effect
  float fresnelFactor = fresnel(viewDirection, worldNormal, uFresnelPower);
  
  // For sphere, use spherical UV mapping for gradient
  float sphericalU = atan(vPosition.z, vPosition.x) / (2.0 * PI) + 0.5;
  float sphericalV = acos(vPosition.y / length(vPosition)) / PI;
  vec2 sphericalUV = vec2(sphericalU, sphericalV);
  
  // Create color gradient based on spherical coordinates
  vec3 gradientColor = mix(uColor1, uColor2, sphericalUV.y);
  gradientColor = mix(gradientColor, uColor3, pow(fresnelFactor, 1.5));
  
  // Add caustics effect for sphere
  float causticsValue = caustics(vGlassWorldPos, uTime);
  gradientColor += vec3(causticsValue * 0.1);
  
  // Reflection
  #ifdef ENVMAP_TYPE_CUBE
  vec3 reflectionColor = textureCube(envMap, vReflect).rgb * envMapIntensity;
  #else
  vec3 reflectionColor = vec3(0.5);
  #endif
  
  // Refraction with chromatic aberration (enhanced for sphere)
  vec3 refractionColor;
  #ifdef ENVMAP_TYPE_CUBE
  if (uChromaticAberration > 0.0) {
    float chromaticIntensity = uChromaticAberration * (1.0 + vDistortion * 0.5);
    refractionColor = chromaticRefraction(-viewDirection, worldNormal, uRefraction, chromaticIntensity);
  } else {
    refractionColor = textureCube(envMap, vRefract).rgb;
  }
  refractionColor *= envMapIntensity;
  #else
  refractionColor = vec3(0.3);
  #endif
  
  // Mix reflection and refraction based on Fresnel (stronger effect for sphere)
  vec3 envColor = mix(refractionColor, reflectionColor, fresnelFactor * uReflectivity);
  
  // Add inner glow effect for sphere
  float innerGlow = pow(1.0 - abs(dot(viewDirection, worldNormal)), 3.0);
  vec3 glowColor = mix(uColor2, uColor3, innerGlow) * innerGlow * 0.5;
  
  // Combine all effects
  vec3 finalColor = mix(gradientColor, envColor, 0.8) + glowColor;
  
  // Apply transparency with sphere thickness consideration
  float thickness = 1.0 - pow(abs(dot(viewDirection, worldNormal)), 0.5);
  float finalAlpha = mix(uTransparency * thickness, 1.0, fresnelFactor * 0.7);
  
  // Set diffuse color for standard lighting
  diffuseColor.rgb = finalColor;
  diffuseColor.a = finalAlpha;
  
  // Skip transmission_fragment to avoid conflicts
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + 
                       reflectedLight.directSpecular + reflectedLight.indirectSpecular + 
                       totalEmissiveRadiance;
  
  // Add our glass color contribution
  outgoingLight += finalColor * 0.9;
  
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}
`,pi=`// Glass Sphere Vertex Shader - Refraction & Transparency Effects

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vDistortion;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseStrength;
uniform float uDistortion;

// Noise functions for glass distortion
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1),
    dot(p2, x2), dot(p3, x3)));
}

void main() {
  #include <uv_pars_vertex>
  #include <uv_vertex>
  #include <uv2_pars_vertex>
  #include <uv2_vertex>
  #include <color_pars_vertex>
  #include <color_vertex>
  #include <morphcolor_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  
  #ifndef FLAT_SHADED
  vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
  vTangent = normalize(transformedTangent);
  vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <displacementmap_vertex>
  
  // Pass UV coordinates
  vUv = uv;

  // Calculate time-based animation
  float time = uTime * uSpeed;
  
  // For sphere, use spherical coordinates for better distortion
  float theta = atan(position.z, position.x);
  float phi = acos(position.y / length(position));
  
  // Create waves based on spherical coordinates
  float waveTheta = sin(theta * uWaveFrequency * 2.0 + time) * uWaveAmplitude;
  float wavePhi = cos(phi * uWaveFrequency + time * 1.5) * uWaveAmplitude;
  
  // Add noise for organic glass distortion
  vec3 noisePos = position + vec3(time * 0.1);
  float noise = snoise(noisePos * 0.8) * uNoiseStrength;
  
  // Calculate distortion based on position on sphere
  float distortionAmount = (waveTheta + wavePhi) * uDistortion + noise;
  vDistortion = distortionAmount;
  
  // Apply distortion along normal for sphere
  transformed += normal * distortionAmount;
  
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  
  vViewPosition = -mvPosition.xyz;
  vPosition = transformed;
  
  // Calculate world position for refraction
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vGlassWorldPos = worldPosition.xyz;
  
  // Calculate reflection and refraction vectors
  vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
  vec3 viewVector = normalize(cameraPosition - worldPosition.xyz);
  
  // Reflection vector
  vReflect = reflect(-viewVector, worldNormal);
  
  // Refraction vector with index of refraction for glass (1.5)
  // For sphere, adjust IOR based on curvature
  float ior = 1.5 + sin(theta * 2.0 + time) * 0.1;
  vRefract = refract(-viewVector, worldNormal, 1.0 / ior);
  
  #include <fog_vertex>
  #include <shadowmap_vertex>
}
`,mi={};Ve(mi,{fragment:()=>hi,vertex:()=>gi});var hi=`// Glass WaterPlane Fragment Shader - Liquid Glass Effect

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

// transmission is already defined by Three.js when TRANSMISSION is enabled
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif

varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif

#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
#include <transmission_pars_fragment>

// Custom uniforms for liquid glass effect
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uTransparency;
uniform float uRefraction;
uniform float uChromaticAberration;
uniform float uFresnelPower;
uniform float uReflectivity;
// envMap and envMapIntensity are provided by Three.js
uniform float uLiquidEffect;
uniform float uFoamIntensity;

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vWaveHeight;
varying vec3 vWaveNormal;

// Fresnel calculation
float fresnel(vec3 viewDirection, vec3 normal, float power) {
  return pow(1.0 - abs(dot(viewDirection, normal)), power);
}

// Chromatic aberration for refraction
vec3 chromaticRefraction(vec3 viewDirection, vec3 normal, float ior, float chromaticStrength) {
  vec3 refractedR = refract(viewDirection, normal, 1.0 / (ior - chromaticStrength));
  vec3 refractedG = refract(viewDirection, normal, 1.0 / ior);
  vec3 refractedB = refract(viewDirection, normal, 1.0 / (ior + chromaticStrength));
  
  #ifdef ENVMAP_TYPE_CUBE
  vec3 result = vec3(
    textureCube(envMap, refractedR).r,
    textureCube(envMap, refractedG).g,
    textureCube(envMap, refractedB).b
  );
  
  // Add distortion based on wave height
  float distortion = vWaveHeight * 0.1;
  result = mix(result, textureCube(envMap, refractedG + vec3(distortion)).rgb, 0.3);
  #else
  vec3 result = vec3(0.5);
  #endif
  
  return result;
}

// Foam effect for water surface
float foam(vec2 uv, float waveHeight, float time) {
  float foamThreshold = 0.3;
  float foamAmount = smoothstep(foamThreshold - 0.1, foamThreshold + 0.1, abs(waveHeight));
  
  // Add foam texture pattern
  float foamPattern = sin(uv.x * 40.0 + time) * cos(uv.y * 30.0 - time * 0.5);
  foamPattern += sin(uv.x * 25.0 - time * 0.8) * sin(uv.y * 35.0 + time);
  foamPattern = clamp(foamPattern * 0.5 + 0.5, 0.0, 1.0);
  
  return foamAmount * foamPattern;
}

// Caustics for underwater effect
vec3 caustics(vec3 position, float time) {
  float c1 = sin(position.x * 6.0 + time * 1.5) * sin(position.z * 6.0 + time);
  float c2 = cos(position.x * 4.0 - time) * cos(position.z * 5.0 + time * 1.2);
  float c3 = sin((position.x + position.z) * 3.0 + time * 0.8);
  
  float causticPattern = (c1 + c2 + c3) / 3.0;
  causticPattern = pow(max(0.0, causticPattern), 2.0);
  
  return vec3(causticPattern) * vec3(0.3, 0.6, 1.0);
}

void main() {
  #include <clipping_planes_fragment>
  
  vec4 diffuseColor = vec4(diffuse, opacity);
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
  
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <specularmap_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  
  // Use wave normal for more accurate water surface
  vec3 viewDirection = normalize(vViewPosition);
  vec3 worldNormal = normalize(vWaveNormal);
  
  // Calculate Fresnel effect
  float fresnelFactor = fresnel(viewDirection, worldNormal, uFresnelPower);
  
  // Water color gradient with depth effect
  float depth = 1.0 - abs(vWaveHeight) * 2.0;
  vec3 shallowColor = mix(uColor1, uColor2, vUv.y);
  vec3 deepColor = mix(uColor2, uColor3, depth);
  vec3 gradientColor = mix(shallowColor, deepColor, fresnelFactor);
  
  // Add foam effect
  float foamAmount = foam(vUv, vWaveHeight, uTime) * uFoamIntensity;
  vec3 foamColor = vec3(1.0, 1.0, 1.0);
  gradientColor = mix(gradientColor, foamColor, foamAmount);
  
  // Reflection
  #ifdef ENVMAP_TYPE_CUBE
  vec3 reflectionColor = textureCube(envMap, vReflect).rgb * envMapIntensity;
  
  // Add slight blur to reflection for water effect
  vec3 blurredReflection = reflectionColor;
  for (int i = 0; i < 4; i++) {
    vec3 offset = vec3(
      sin(float(i) * 2.0) * 0.01,
      0.0,
      cos(float(i) * 2.0) * 0.01
    );
    blurredReflection += textureCube(envMap, vReflect + offset).rgb * envMapIntensity;
  }
  blurredReflection /= 5.0;
  reflectionColor = mix(reflectionColor, blurredReflection, uLiquidEffect);
  #else
  vec3 reflectionColor = vec3(0.5);
  #endif
  
  // Refraction with chromatic aberration (stronger for water)
  vec3 refractionColor;
  #ifdef ENVMAP_TYPE_CUBE
  if (uChromaticAberration > 0.0) {
    float waterIOR = 1.33 + vWaveHeight * 0.1;
    refractionColor = chromaticRefraction(-viewDirection, worldNormal, waterIOR, uChromaticAberration * 1.5);
  } else {
    refractionColor = textureCube(envMap, vRefract).rgb;
  }
  refractionColor *= envMapIntensity;
  #else
  refractionColor = vec3(0.3);
  #endif
  
  // Add caustics to refraction
  vec3 causticsColor = caustics(vGlassWorldPos, uTime);
  refractionColor += causticsColor * 0.3 * uLiquidEffect;
  
  // Mix reflection and refraction based on Fresnel and wave
  float reflectionMix = fresnelFactor * uReflectivity * (1.0 + abs(vWaveHeight));
  vec3 envColor = mix(refractionColor, reflectionColor, clamp(reflectionMix, 0.0, 1.0));
  
  // Combine all effects
  vec3 finalColor = mix(gradientColor, envColor, 0.85);
  
  // Apply transparency with wave variation
  float waveAlpha = 1.0 - abs(vWaveHeight) * 0.3;
  float finalAlpha = mix(uTransparency * waveAlpha, 1.0, fresnelFactor * 0.6 + foamAmount * 0.4);
  
  // Set diffuse color for standard lighting
  diffuseColor.rgb = finalColor;
  diffuseColor.a = finalAlpha;
  
  // Skip transmission_fragment to avoid conflicts
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + 
                       reflectedLight.directSpecular + reflectedLight.indirectSpecular + 
                       totalEmissiveRadiance;
  
  // Add our liquid glass color contribution
  outgoingLight += finalColor * 0.95;
  
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}
`,gi=`// Glass WaterPlane Vertex Shader - Liquid Glass Effect

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

varying vec2 vUv;
varying vec3 vPosition;
varying vec3 vNormal;
varying vec3 vGlassWorldPos;
varying vec3 vReflect;
varying vec3 vRefract;
varying float vWaveHeight;
varying vec3 vWaveNormal;

uniform float uTime;
uniform float uSpeed;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uNoiseStrength;
uniform float uDistortion;
uniform float uFlowSpeed;
uniform vec2 uFlowDirection;

// Noise functions for water-like glass distortion
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1),
    dot(p2, x2), dot(p3, x3)));
}

// Water wave function
vec3 waterWave(vec2 pos, float time) {
  // Flow effect
  vec2 flowPos = pos + uFlowDirection * time * uFlowSpeed;
  
  // Multiple wave layers for realistic water
  float wave1 = sin(flowPos.x * uWaveFrequency + time) * cos(flowPos.y * uWaveFrequency * 0.8 + time * 0.7);
  float wave2 = sin(flowPos.x * uWaveFrequency * 1.7 - time * 1.3) * sin(flowPos.y * uWaveFrequency * 1.3 + time);
  float wave3 = cos(flowPos.x * uWaveFrequency * 0.5 + time * 0.5) * sin(flowPos.y * uWaveFrequency * 0.6 - time * 0.8);
  
  // Combine waves
  float height = (wave1 * 0.5 + wave2 * 0.3 + wave3 * 0.2) * uWaveAmplitude;
  
  // Calculate wave normals
  float dx = cos(flowPos.x * uWaveFrequency + time) * uWaveFrequency * 0.5 * uWaveAmplitude;
  float dz = -sin(flowPos.y * uWaveFrequency * 0.8 + time * 0.7) * uWaveFrequency * 0.8 * 0.5 * uWaveAmplitude;
  
  return vec3(dx, height, dz);
}

void main() {
  #include <uv_pars_vertex>
  #include <uv_vertex>
  #include <uv2_pars_vertex>
  #include <uv2_vertex>
  #include <color_pars_vertex>
  #include <color_vertex>
  #include <morphcolor_vertex>
  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <defaultnormal_vertex>
  #include <normal_vertex>
  
  // Pass UV coordinates
  vUv = uv;

  // Calculate time-based animation
  float time = uTime * uSpeed;
  
  // Calculate water waves
  vec3 waveData = waterWave(position.xz, time);
  float waveHeight = waveData.y;
  vec2 waveGradient = waveData.xz;
  
  // Add noise for organic water movement
  vec3 noisePos = vec3(position.x, position.y, position.z) + vec3(time * 0.05);
  float noise = snoise(noisePos * 1.2) * uNoiseStrength * 0.5;
  
  // Store wave height for fragment shader
  vWaveHeight = waveHeight + noise;
  
  // Calculate perturbed normal for water surface
  vec3 waveNormal = normalize(vec3(-waveGradient.x, 1.0, -waveGradient.y));
  vWaveNormal = waveNormal;
  
  // Blend original normal with wave normal
  vec3 blendedNormal = normalize(mix(normal, waveNormal, 0.7));
  
  #ifndef FLAT_SHADED
  vNormal = normalize(mat3(modelViewMatrix) * blendedNormal);
  #ifdef USE_TANGENT
  vTangent = normalize(transformedTangent);
  vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <displacementmap_vertex>
  
  // Apply wave displacement and additional distortion
  transformed.y += waveHeight + noise;
  transformed += blendedNormal * uDistortion * noise;
  
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  
  vViewPosition = -mvPosition.xyz;
  vPosition = transformed;
  
  // Calculate world position for refraction
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);
  vGlassWorldPos = worldPosition.xyz;
  
  // Calculate reflection and refraction vectors with wave normal
  vec3 worldNormal = normalize(mat3(modelMatrix) * blendedNormal);
  vec3 viewVector = normalize(cameraPosition - worldPosition.xyz);
  
  // Reflection vector
  vReflect = reflect(-viewVector, worldNormal);
  
  // Refraction vector with varying IOR for water effect
  float ior = 1.33 + sin(time + position.x * 2.0) * 0.1; // Water IOR ~1.33
  vRefract = refract(-viewVector, worldNormal, 1.0 / ior);
  
  #include <fog_vertex>
  #include <shadowmap_vertex>
}
`,_i={};Ve(_i,{plane:()=>ci,sphere:()=>di,waterPlane:()=>mi});var vi={};Ve(vi,{fragment:()=>yi,vertex:()=>bi});var yi=`uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;


varying vec3 vNormal;
varying vec3 vPos;

void main() {
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);

  gl_FragColor = vec4(color1 * vPos.x + color2 * vPos.y + color3 * vPos.z, 1.);

}
`,bi=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

varying vec2 vUv;

uniform float uTime;
uniform float uSpeed;

uniform float uLoadingTime;

uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  vUv = uv;

  // vNormal = normal;

  float t = uTime * uSpeed;
  // Create a sine wave from top to bottom of the sphere
  float distortion = 0.75 * cnoise(0.43 * position * uNoiseDensity + t);

  vec3 pos = position + normal * distortion * uNoiseStrength * uLoadingTime;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,xi={};Ve(xi,{fragment:()=>Si,vertex:()=>Ci});var Si=`
#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
// #include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>
// include를 통해 가져온 값은 대부분 환경, 빛 등을 계산하기 위해서 기본 fragment
// shader의 값들을 받아왔습니다. 일단은 무시하셔도 됩니다.
varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;
varying vec3 color1;
varying vec3 color2;
varying vec3 color3;
varying float distanceToCenter;
void main() {
  //-------- basic gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.5;
#include <clipping_planes_fragment>

  float distanceToCenter = distance(vPos, vec3(0, 0, 0));
  // distanceToCenter로 중심점과의 거리를 구함.

  vec4 diffuseColor =
      vec4(mix(color3, mix(color2, color1, smoothstep(-1.0, 1.0, vPos.y)),
               distanceToCenter),
           1);

  //-------- materiality ------------
  ReflectedLight reflectedLight =
      ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive;
#ifdef TRANSMISSION
  float totalTransmission = transmission;
#endif
#include <logdepthbuf_fragment>
#include <map_fragment>
#include <color_fragment>
#include <alphamap_fragment>
#include <alphatest_fragment>
#include <roughnessmap_fragment>
#include <metalnessmap_fragment>
#include <normal_fragment_begin>
#include <normal_fragment_maps>
#include <clearcoat_normal_fragment_begin>
#include <clearcoat_normal_fragment_maps>
#include <emissivemap_fragment>
// #include <transmissionmap_fragment>
#include <lights_physical_fragment>
#include <lights_fragment_begin>
#include <lights_fragment_maps>
#include <lights_fragment_end>
#include <aomap_fragment>
  vec3 outgoingLight =
      reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
      reflectedLight.directSpecular + reflectedLight.indirectSpecular;
//위에서 정의한 diffuseColor에 환경이나 반사값들을 반영한 값.
#ifdef TRANSMISSION
  diffuseColor.a *=
      mix(saturate(1. - totalTransmission +
                   linearToRelativeLuminance(reflectedLight.directSpecular +
                                             reflectedLight.indirectSpecular)),
          1.0, metalness);
#endif
  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
  // gl_FragColor가 fragment shader를 통해 나타나는 최종값으로, diffuseColor에서
  // 정의한 그라디언트 색상 위에 반사나 빛을 계산한 값을 최종값으로 정의.
  // gl_FragColor = vec4(mix(mix(color1, color3, smoothstep(-3.0, 3.0,vPos.x)),
  // color2, vNormal.z), 1.0); 위처럼 최종값을 그라디언트 값 자체를 넣으면 환경
  // 영향없는 그라디언트만 표현됨.

#include <tonemapping_fragment>
#include <encodings_fragment>
#include <fog_fragment>
#include <premultiplied_alpha_fragment>
#include <dithering_fragment>
}
`,Ci=`// #pragma glslify: pnoise = require(glsl-noise/periodic/3d)

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

// Classic Perlin noise, periodic variant
float pnoise(vec3 P, vec3 rep)
{
  vec3 Pi0 = mod(floor(P), rep); // Integer part, modulo period
  vec3 Pi1 = mod(Pi0 + vec3(1.0), rep); // Integer part + 1, mod period
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);
  return 2.2 * n_xyz;
}


//-------- start here ------------

varying vec3 vNormal;
uniform float uTime;
uniform float uSpeed;
uniform float uNoiseDensity;
uniform float uNoiseStrength;
uniform float uFrequency;
uniform float uAmplitude;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying vec3 vViewPosition;

#define STANDARD
#ifndef FLAT_SHADED
  #ifdef USE_TANGENT
    varying vec3 vTangent;
    varying vec3 vBitangent;
  #endif
#endif

#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>


// rotation
mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

void main() {
  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  float t = uTime * uSpeed;
  float distortion =
      pnoise((normal + t) * uNoiseDensity, vec3(10.0)) * uNoiseStrength;
  vec3 pos = position + (normal * distortion);
  float angle = sin(uv.y * uFrequency + t) * uAmplitude;
  pos = rotateY(pos, angle);

  vPos = pos;
  vDistort = distortion;
  vNormal = normal;
  vUv = uv;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,wi={};Ve(wi,{fragment:()=>Ti,vertex:()=>Ei});var Ti=`uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;


varying vec3 vNormal;
varying vec3 vPos;

void main() {
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);

  gl_FragColor = vec4(color1 * vPos.x + color2 * vPos.y + color3 * vPos.z, 1.);

}
`,Ei=`// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- start here ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);

  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;

varying vec2 vUv;

uniform float uTime;
uniform float uSpeed;

uniform float uLoadingTime;

uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- start vertex ------------
  vUv = uv;

  // vNormal = normal;

  float t = uTime * uSpeed;
  // Create a sine wave from top to bottom of the sphere
  float distortion = 0.75 * cnoise(0.43 * position * uNoiseDensity + t);

  vec3 pos = position + normal * distortion * uNoiseStrength * uLoadingTime;
  vPos = pos;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.);
}
`,Di={};Ve(Di,{plane:()=>vi,sphere:()=>xi,waterPlane:()=>wi});var Oi={};Ve(Oi,{fragment:()=>ki,vertex:()=>Ai});var ki=`// Cosmic Plane Fragment Shader - Holographic Gradient

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vHolographicIntensity;
varying float vCosmicWave;

uniform float uTime;
uniform float uSpeed;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

// Holographic helper functions
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    
    return mix(mix(hash(i + vec2(0.0, 0.0)), 
                   hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), 
                   hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- Cosmic Holographic Gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.2; // More reflective for holographic effect

  #include <clipping_planes_fragment>

  float t = uTime * uSpeed;
  
  // Create holographic interference patterns
  float interference1 = sin(vPos.x * 20.0 + t * 3.0) * cos(vPos.y * 15.0 + t * 2.0);
  float interference2 = sin(vPos.x * 35.0 + t * 4.0) * sin(vPos.y * 30.0 + t * 3.5);
  float interference3 = cos(vPos.x * 50.0 + t * 5.0) * cos(vPos.y * 45.0 + t * 4.5);
  
  // Combine interference patterns
  float holographicPattern = (interference1 + interference2 * 0.5 + interference3 * 0.25) / 1.75;
  
  // Create cosmic shimmer effect
  float shimmer = noise2D(vPos.xy * 40.0 + t * 2.0) * 0.3;
  float cosmicGlow = noise2D(vPos.xy * 8.0 + t * 0.5) * 0.5;
  
  // Holographic color shifting
  vec3 holographicShift = vec3(
    sin(vPos.x * 10.0 + t * 2.0 + 0.0) * 0.1,
    sin(vPos.x * 10.0 + t * 2.0 + 2.094) * 0.1,  // 120 degrees
    sin(vPos.x * 10.0 + t * 2.0 + 4.188) * 0.1   // 240 degrees
  );
  
  // Enhanced gradient mixing with cosmic effects
  float gradientX = smoothstep(-4.0, 4.0, vPos.x + holographicPattern * 2.0);
  float gradientY = smoothstep(-4.0, 4.0, vPos.y + vCosmicWave * 1.5);
  float gradientZ = smoothstep(-2.0, 2.0, vPos.z + shimmer);
  
  // Multi-layer color mixing for depth
  vec3 baseGradient = mix(
    mix(color1, color2, gradientX), 
    color3, 
    gradientY * 0.7 + gradientZ * 0.3
  );
  
  // Apply holographic color shifts
  vec3 holographicColor = baseGradient + holographicShift;
  
  // Add cosmic glow and shimmer
  vec3 cosmicEnhancement = vec3(
    cosmicGlow * 0.2,
    shimmer * 0.15,
    (cosmicGlow + shimmer) * 0.1
  );
  
  // Holographic intensity modulation
  float intensityMod = 1.0 + vHolographicIntensity * 0.5 + abs(holographicPattern) * 0.3;
  
  // Final color with cosmic and holographic effects
  vec3 finalColor = (holographicColor + cosmicEnhancement) * intensityMod;
  
  // Add subtle iridescence
  float iridescence = sin(vPos.x * 25.0 + t * 3.0) * cos(vPos.y * 20.0 + t * 2.5) * 0.1;
  finalColor += vec3(iridescence * 0.2, iridescence * 0.3, iridescence * 0.4);

  vec4 diffuseColor = vec4(finalColor, 1.0);

  //-------- Enhanced Materiality for Holographic Effect ------------
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive + finalColor * 0.1; // Add some emission for glow

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
                      reflectedLight.directSpecular + reflectedLight.indirectSpecular +
                      totalEmissiveRadiance;

  #ifdef TRANSMISSION
    diffuseColor.a *= mix(saturate(1. - totalTransmission +
                        linearToRelativeLuminance2(reflectedLight.directSpecular +
                                                  reflectedLight.indirectSpecular)),
                1.0, metalness);
  #endif

  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>

  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
}
`,Ai=`// Cosmic Plane Vertex Shader - Holographic Effect
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- Holographic Effect Functions ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

mat3 rotation3dX(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }
vec3 rotateX(vec3 v, float angle) { return rotation3dX(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vHolographicIntensity;
varying float vCosmicWave;

uniform float uTime;
uniform float uSpeed;
uniform float uLoadingTime;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- Cosmic Holographic Effect ------------
  vUv = uv;
  
  float t = uTime * uSpeed;
  
  // Create holographic interference patterns
  float holographicPattern = sin(position.x * 15.0 + t * 2.0) * 
                            sin(position.y * 12.0 + t * 1.5) * 0.1;
  
  // Cosmic wave distortion
  float cosmicWave = cnoise(position * uNoiseDensity * 0.5 + vec3(t * 0.3, t * 0.2, t * 0.4));
  vCosmicWave = cosmicWave;
  
  // Multi-layer noise for depth
  float noise1 = cnoise(position * uNoiseDensity * 2.0 + t * 0.8);
  float noise2 = cnoise(position * uNoiseDensity * 0.3 + t * 0.2) * 0.5;
  float noise3 = cnoise(position * uNoiseDensity * 4.0 + t * 1.2) * 0.25;
  
  float combinedNoise = noise1 + noise2 + noise3;
  
  // Holographic shimmer effect
  float shimmer = sin(position.x * 30.0 + t * 4.0) * 
                  cos(position.y * 25.0 + t * 3.0) * 0.05;
  
  // Calculate holographic intensity for fragment shader
  vHolographicIntensity = abs(holographicPattern) + abs(shimmer) * 2.0;
  
  // Apply displacement with holographic and cosmic effects
  float totalDisplacement = (combinedNoise + holographicPattern + shimmer) * uNoiseStrength * uLoadingTime;
  
  vec3 pos = position + normal * totalDisplacement;
  vPos = pos;
  
  // Add subtle rotation effect for cosmic feel
  pos = rotateY(pos, sin(t * 0.1) * 0.05);
  pos = rotateX(pos, cos(t * 0.07) * 0.03);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,ji={};Ve(ji,{fragment:()=>Mi,vertex:()=>Ni});var Mi=`// Cosmic Sphere Fragment Shader - Nebula Particle Effect

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vNebulaIntensity;
varying float vParticleDensity;
varying vec3 vCosmicSwirl;

uniform float uTime;
uniform float uSpeed;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

// Nebula helper functions
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    
    return mix(mix(hash(i + vec2(0.0, 0.0)), 
                   hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), 
                   hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Fractal Brownian Motion for complex nebula patterns
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    
    for(int i = 0; i < 5; i++) {
        value += amplitude * noise2D(p * frequency);
        amplitude *= 0.5;
        frequency *= 2.0;
    }
    return value;
}

// Star field generation
float stars(vec2 p, float density) {
    vec2 n = floor(p * density);
    vec2 f = fract(p * density);
    
    float d = 1.0;
    for(int i = -1; i <= 1; i++) {
        for(int j = -1; j <= 1; j++) {
            vec2 g = vec2(float(i), float(j));
            vec2 o = hash(n + g) * vec2(1.0);
            vec2 r = g + o - f;
            d = min(d, dot(r, r));
        }
    }
    
    return 1.0 - smoothstep(0.0, 0.02, sqrt(d));
}

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- Cosmic Nebula Gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.1; // Very reflective for cosmic shine

  #include <clipping_planes_fragment>

  float t = uTime * uSpeed;
  
  // Calculate distance from center for radial effects
  float distanceFromCenter = length(vPos);
  float angle = atan(vPos.y, vPos.x);
  
  // Create complex nebula patterns using FBM
  vec2 nebulaCoords = vPos.xy * 3.0 + vCosmicSwirl.xy;
  float nebulaPattern1 = fbm(nebulaCoords + t * 0.1);
  float nebulaPattern2 = fbm(nebulaCoords * 2.0 + t * 0.15);
  float nebulaPattern3 = fbm(nebulaCoords * 4.0 + t * 0.2);
  
  // Combine nebula patterns
  float combinedNebula = (nebulaPattern1 + nebulaPattern2 * 0.5 + nebulaPattern3 * 0.25) / 1.75;
  
  // Create particle-like bright spots
  float particleField = stars(vPos.xy * 20.0 + t * 0.5, 50.0);
  float microParticles = stars(vPos.xy * 80.0 + t * 1.0, 200.0) * 0.5;
  
  // Create cosmic dust clouds
  float dustClouds = fbm(vPos.xy * 8.0 + t * 0.05) * 0.3;
  
  // Energy streams
  float energyStream1 = sin(vPos.x * 15.0 + t * 3.0 + angle * 2.0) * 0.1;
  float energyStream2 = cos(vPos.y * 20.0 + t * 2.5 + distanceFromCenter * 5.0) * 0.1;
  
  // Cosmic gradient mixing with nebula influence
  float gradientX = smoothstep(-3.0, 3.0, vPos.x + combinedNebula * 2.0 + vCosmicSwirl.x * 3.0);
  float gradientY = smoothstep(-3.0, 3.0, vPos.y + vNebulaIntensity * 1.5 + vCosmicSwirl.y * 2.0);
  float gradientZ = smoothstep(-2.0, 2.0, vPos.z + dustClouds * 2.0);
  
  // Multi-layer color mixing
  vec3 baseGradient = mix(
    mix(color1, color2, gradientX), 
    color3, 
    gradientY * 0.6 + gradientZ * 0.4
  );
  
  // Add nebula color variations
  vec3 nebulaColor = baseGradient;
  nebulaColor.r += combinedNebula * 0.3 + energyStream1;
  nebulaColor.g += vNebulaIntensity * 0.2 + energyStream2;
  nebulaColor.b += dustClouds * 0.4 + abs(vCosmicSwirl.z) * 0.5;
  
  // Add particle brightness
  vec3 particleGlow = vec3(
    particleField * 0.8 + microParticles * 0.4,
    particleField * 0.6 + microParticles * 0.3,
    particleField * 0.9 + microParticles * 0.5
  );
  
  // Create pulsing cosmic energy
  float cosmicPulse = sin(t * 1.5 + distanceFromCenter * 3.0) * 0.1 + 1.0;
  
  // Combine all effects
  vec3 finalColor = (nebulaColor + particleGlow * 2.0) * cosmicPulse;
  
  // Add cosmic rim lighting effect
  float rimLight = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0);
  finalColor += rimLight * 0.3 * (color1 + color2 + color3) / 3.0;
  
  // Enhance particle density areas
  finalColor = mix(finalColor, finalColor * 1.5, vParticleDensity * 0.5);
  
  // Add subtle color temperature variation
  float temperature = sin(angle * 3.0 + t * 0.8) * 0.1;
  finalColor.r += temperature * 0.1;
  finalColor.b -= temperature * 0.1;

  vec4 diffuseColor = vec4(finalColor, 1.0);

  //-------- Enhanced Materiality for Cosmic Effect ------------
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive + finalColor * 0.2; // Strong emission for nebula glow

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
                      reflectedLight.directSpecular + reflectedLight.indirectSpecular +
                      totalEmissiveRadiance;

  #ifdef TRANSMISSION
    diffuseColor.a *= mix(saturate(1. - totalTransmission +
                        linearToRelativeLuminance2(reflectedLight.directSpecular +
                                                  reflectedLight.indirectSpecular)),
                1.0, metalness);
  #endif

  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>

  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
}
`,Ni=`// Cosmic Sphere Vertex Shader - Nebula Effect
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- Nebula Effect Functions ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

mat3 rotation3dX(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
}

mat3 rotation3dZ(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }
vec3 rotateX(vec3 v, float angle) { return rotation3dX(angle) * v; }
vec3 rotateZ(vec3 v, float angle) { return rotation3dZ(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vNebulaIntensity;
varying float vParticleDensity;
varying vec3 vCosmicSwirl;

uniform float uTime;
uniform float uSpeed;
uniform float uLoadingTime;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- Cosmic Nebula Effect ------------
  vUv = uv;
  
  float t = uTime * uSpeed;
  
  // Create swirling nebula patterns
  vec3 swirlCenter = vec3(0.0, 0.0, 0.0);
  vec3 toCenter = position - swirlCenter;
  float distanceFromCenter = length(toCenter);
  
  // Create spiral motion
  float angle = atan(toCenter.y, toCenter.x);
  float spiralAngle = angle + distanceFromCenter * 2.0 + t * 0.5;
  
  // Multi-octave noise for nebula density
  float nebula1 = cnoise(position * uNoiseDensity * 0.8 + vec3(t * 0.2, t * 0.3, t * 0.1));
  float nebula2 = cnoise(position * uNoiseDensity * 1.5 + vec3(t * 0.4, t * 0.2, t * 0.5)) * 0.7;
  float nebula3 = cnoise(position * uNoiseDensity * 3.0 + vec3(t * 0.8, t * 0.6, t * 0.9)) * 0.4;
  float nebula4 = cnoise(position * uNoiseDensity * 6.0 + vec3(t * 1.2, t * 1.0, t * 1.4)) * 0.2;
  
  // Combine nebula layers for complexity
  float nebulaPattern = nebula1 + nebula2 + nebula3 + nebula4;
  vNebulaIntensity = abs(nebulaPattern);
  
  // Create particle-like density variations
  float particleDensity = cnoise(position * uNoiseDensity * 8.0 + vec3(t * 2.0, t * 1.5, t * 2.5));
  vParticleDensity = smoothstep(-0.3, 0.8, particleDensity);
  
  // Create cosmic swirl effect
  vec3 swirl = vec3(
    sin(spiralAngle + t * 0.3) * distanceFromCenter * 0.1,
    cos(spiralAngle + t * 0.2) * distanceFromCenter * 0.1,
    sin(distanceFromCenter * 3.0 + t * 0.4) * 0.05
  );
  vCosmicSwirl = swirl;
  
  // Create pulsing effect for cosmic energy
  float pulse = sin(t * 2.0 + distanceFromCenter * 5.0) * 0.1 + 1.0;
  
  // Apply complex displacement
  float totalDisplacement = nebulaPattern * uNoiseStrength * uLoadingTime * pulse;
  
  // Add swirl displacement
  vec3 pos = position + normal * totalDisplacement + swirl * 0.3;
  vPos = pos;
  
  // Add cosmic rotation for dynamic feel
  pos = rotateY(pos, sin(t * 0.1 + distanceFromCenter) * 0.1);
  pos = rotateX(pos, cos(t * 0.08 + angle) * 0.08);
  pos = rotateZ(pos, sin(t * 0.05 + spiralAngle) * 0.05);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,Pi={};Ve(Pi,{fragment:()=>Fi,vertex:()=>Ii});var Fi=`// Cosmic WaterPlane Fragment Shader - Aurora Wave Effect

#define STANDARD
#ifdef PHYSICAL
#define REFLECTIVITY
#define CLEARCOAT
#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
uniform float transmission;
#endif
#ifdef REFLECTIVITY
uniform float reflectivity;
#endif
#ifdef CLEARCOAT
uniform float clearcoat;
uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <color_pars_fragment>
#include <common>
#include <dithering_pars_fragment>
#include <emissivemap_pars_fragment>
#include <lightmap_pars_fragment>
#include <map_pars_fragment>
#include <packing>
#include <uv2_pars_fragment>
#include <uv_pars_fragment>
#include <bsdfs>
#include <bumpmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <shadowmap_pars_fragment>

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vAuroraIntensity;
varying float vWaveHeight;
varying vec3 vFlowDirection;

uniform float uTime;
uniform float uSpeed;

uniform float uC1r;
uniform float uC1g;
uniform float uC1b;
uniform float uC2r;
uniform float uC2g;
uniform float uC2b;
uniform float uC3r;
uniform float uC3g;
uniform float uC3b;

// Aurora helper functions
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    
    return mix(mix(hash(i + vec2(0.0, 0.0)), 
                   hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), 
                   hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// Fractal Brownian Motion for aurora patterns
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    
    for(int i = 0; i < 4; i++) {
        value += amplitude * noise2D(p * frequency);
        amplitude *= 0.5;
        frequency *= 2.0;
    }
    return value;
}

// Aurora curtain effect
float aurora(vec2 p, float time) {
    vec2 q = vec2(fbm(p + vec2(0.0, time * 0.1)),
                  fbm(p + vec2(5.2, time * 0.15)));
    
    vec2 r = vec2(fbm(p + 4.0 * q + vec2(1.7, time * 0.2)),
                  fbm(p + 4.0 * q + vec2(8.3, time * 0.18)));
    
    return fbm(p + 4.0 * r);
}

// Water caustics effect
float caustics(vec2 p, float time) {
    vec2 uv = p * 4.0;
    vec2 p0 = uv + vec2(time * 0.3, time * 0.2);
    vec2 p1 = uv + vec2(time * -0.4, time * 0.3);
    
    float c1 = sin(length(p0) * 8.0 - time * 2.0) * 0.5 + 0.5;
    float c2 = sin(length(p1) * 6.0 - time * 1.5) * 0.5 + 0.5;
    
    return (c1 + c2) * 0.5;
}

// for npm package, need to add this manually
float linearToRelativeLuminance2( const in vec3 color ) {
    vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
    return dot( weights, color.rgb );
}

void main() {

  //-------- Cosmic Aurora Water Gradient ------------
  vec3 color1 = vec3(uC1r, uC1g, uC1b);
  vec3 color2 = vec3(uC2r, uC2g, uC2b);
  vec3 color3 = vec3(uC3r, uC3g, uC3b);
  
  float clearcoat = 1.0;
  float clearcoatRoughness = 0.05; // Very smooth for water-like reflection

  #include <clipping_planes_fragment>

  float t = uTime * uSpeed;
  
  // Create aurora patterns
  vec2 auroraCoords = vPos.xy * 2.0 + vFlowDirection.xy * t * 0.5;
  float auroraPattern1 = aurora(auroraCoords, t);
  float auroraPattern2 = aurora(auroraCoords * 1.5 + vec2(3.0, 1.0), t * 1.2);
  float auroraPattern3 = aurora(auroraCoords * 0.7 + vec2(-2.0, 4.0), t * 0.8);
  
  // Combine aurora layers
  float combinedAurora = (auroraPattern1 + auroraPattern2 * 0.7 + auroraPattern3 * 0.5) / 2.2;
  
  // Create water caustics
  float causticsPattern = caustics(vPos.xy, t);
  
  // Create flowing light streams
  float lightStream1 = sin(vPos.x * 8.0 + t * 2.0 + combinedAurora * 3.0) * 0.2;
  float lightStream2 = cos(vPos.y * 6.0 + t * 1.5 + vWaveHeight * 4.0) * 0.15;
  float lightStream3 = sin((vPos.x + vPos.y) * 10.0 + t * 2.5) * 0.1;
  
  // Create cosmic energy waves
  float distanceFromCenter = length(vPos.xy);
  float energyWave = sin(distanceFromCenter * 5.0 - t * 3.0) * 
                     exp(-distanceFromCenter * 0.05) * 0.3;
  
  // Aurora color shifting effect
  vec3 auroraShift = vec3(
    sin(combinedAurora * 6.28 + t * 1.0) * 0.2,
    sin(combinedAurora * 6.28 + t * 1.0 + 2.094) * 0.2,  // 120 degrees
    sin(combinedAurora * 6.28 + t * 1.0 + 4.188) * 0.2   // 240 degrees
  );
  
  // Enhanced gradient mixing with aurora and water effects
  float gradientX = smoothstep(-4.0, 4.0, vPos.x + combinedAurora * 3.0 + vFlowDirection.x * 2.0);
  float gradientY = smoothstep(-4.0, 4.0, vPos.y + vWaveHeight * 2.0 + lightStream1 * 3.0);
  float gradientZ = smoothstep(-3.0, 3.0, vPos.z + causticsPattern * 2.0);
  
  // Multi-layer color mixing
  vec3 baseGradient = mix(
    mix(color1, color2, gradientX), 
    color3, 
    gradientY * 0.7 + gradientZ * 0.3
  );
  
  // Apply aurora color shifts
  vec3 auroraColor = baseGradient + auroraShift;
  
  // Add water caustics coloring
  vec3 causticsColor = vec3(
    causticsPattern * 0.3,
    causticsPattern * 0.4,
    causticsPattern * 0.5
  );
  
  // Add light streams
  vec3 lightStreams = vec3(
    abs(lightStream1) * 0.4,
    abs(lightStream2) * 0.3,
    abs(lightStream3) * 0.5
  );
  
  // Aurora intensity modulation
  float auroraIntensityMod = 1.0 + vAuroraIntensity * 0.8 + abs(combinedAurora) * 0.6;
  
  // Combine all effects
  vec3 finalColor = (auroraColor + causticsColor + lightStreams + vec3(energyWave * 0.2)) * auroraIntensityMod;
  
  // Add water-like shimmer
  float shimmer = sin(vPos.x * 20.0 + t * 4.0) * 
                  cos(vPos.y * 18.0 + t * 3.5) * 
                  vWaveHeight * 0.1;
  finalColor += vec3(shimmer * 0.3, shimmer * 0.4, shimmer * 0.6);
  
  // Add aurora dancing effect
  float auroraMovement = sin(vPos.x * 3.0 + t * 1.2 + combinedAurora * 2.0) * 
                         cos(vPos.y * 2.5 + t * 0.9) * 0.15;
  finalColor.g += abs(auroraMovement) * 0.4;
  finalColor.b += abs(auroraMovement) * 0.2;
  
  // Add cosmic depth variation
  float depthVariation = noise2D(vPos.xy * 5.0 + t * 0.3) * 0.1;
  finalColor *= (1.0 + depthVariation);

  vec4 diffuseColor = vec4(finalColor, 1.0);

  //-------- Enhanced Materiality for Water Aurora Effect ------------
  ReflectedLight reflectedLight = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  vec3 totalEmissiveRadiance = emissive + finalColor * 0.15; // Moderate emission for aurora glow

  #ifdef TRANSMISSION
    float totalTransmission = transmission;
  #endif
  #include <logdepthbuf_fragment>
  #include <map_fragment>
  #include <color_fragment>
  #include <alphamap_fragment>
  #include <alphatest_fragment>
  #include <roughnessmap_fragment>
  #include <metalnessmap_fragment>
  #include <normal_fragment_begin>
  #include <normal_fragment_maps>
  #include <clearcoat_normal_fragment_begin>
  #include <clearcoat_normal_fragment_maps>
  #include <emissivemap_fragment>
  #include <lights_physical_fragment>
  #include <lights_fragment_begin>
  #include <lights_fragment_maps>
  #include <lights_fragment_end>
  #include <aomap_fragment>
  
  vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse +
                      reflectedLight.directSpecular + reflectedLight.indirectSpecular +
                      totalEmissiveRadiance;

  #ifdef TRANSMISSION
    diffuseColor.a *= mix(saturate(1. - totalTransmission +
                        linearToRelativeLuminance2(reflectedLight.directSpecular +
                                                  reflectedLight.indirectSpecular)),
                1.0, metalness);
  #endif

  #include <tonemapping_fragment>
  #include <encodings_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>

  gl_FragColor = vec4(outgoingLight, diffuseColor.a);
}
`,Ii=`// Cosmic WaterPlane Vertex Shader - Aurora Wave Effect
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}

//-------- Aurora Wave Effect Functions ------------

mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}

vec3 rotateY(vec3 v, float angle) { return rotation3dY(angle) * v; }

varying vec3 vNormal;
varying float displacement;
varying vec3 vPos;
varying float vDistort;
varying vec2 vUv;
varying float vAuroraIntensity;
varying float vWaveHeight;
varying vec3 vFlowDirection;

uniform float uTime;
uniform float uSpeed;
uniform float uLoadingTime;
uniform float uNoiseDensity;
uniform float uNoiseStrength;

#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif
#include <clipping_planes_pars_vertex>
#include <color_pars_vertex>
#include <common>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <morphtarget_pars_vertex>
#include <shadowmap_pars_vertex>
#include <skinning_pars_vertex>
#include <uv2_pars_vertex>
#include <uv_pars_vertex>

void main() {

  #include <beginnormal_vertex>
  #include <color_vertex>
  #include <defaultnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <uv2_vertex>
  #include <uv_vertex>
  #ifndef FLAT_SHADED
    vNormal = normalize(transformedNormal);
  #ifdef USE_TANGENT
    vTangent = normalize(transformedTangent);
    vBitangent = normalize(cross(vNormal, vTangent) * tangent.w);
  #endif
  #endif
  #include <begin_vertex>

  #include <clipping_planes_vertex>
  #include <displacementmap_vertex>
  #include <logdepthbuf_vertex>
  #include <morphtarget_vertex>
  #include <project_vertex>
  #include <skinning_vertex>
    vViewPosition = -mvPosition.xyz;
  #include <fog_vertex>
  #include <shadowmap_vertex>
  #include <worldpos_vertex>

  //-------- Cosmic Aurora Wave Effect ------------
  vUv = uv;
  
  float t = uTime * uSpeed;
  
  // Create flowing aurora patterns
  float auroraFlow1 = sin(position.x * 5.0 + t * 1.5) * cos(position.y * 3.0 + t * 1.0);
  float auroraFlow2 = sin(position.x * 8.0 + t * 2.0) * sin(position.y * 6.0 + t * 1.8);
  float auroraFlow3 = cos(position.x * 12.0 + t * 2.5) * cos(position.y * 9.0 + t * 2.2);
  
  // Combine aurora flows
  float auroraPattern = (auroraFlow1 + auroraFlow2 * 0.7 + auroraFlow3 * 0.4) / 2.1;
  vAuroraIntensity = abs(auroraPattern);
  
  // Create multi-layered waves
  float wave1 = cnoise(vec3(position.xy * uNoiseDensity * 0.5, t * 0.3));
  float wave2 = cnoise(vec3(position.xy * uNoiseDensity * 1.2, t * 0.5)) * 0.6;
  float wave3 = cnoise(vec3(position.xy * uNoiseDensity * 2.5, t * 0.8)) * 0.3;
  float wave4 = cnoise(vec3(position.xy * uNoiseDensity * 5.0, t * 1.2)) * 0.15;
  
  // Combine waves for complex water surface
  float combinedWaves = wave1 + wave2 + wave3 + wave4;
  vWaveHeight = combinedWaves;
  
  // Create flowing current patterns
  vec2 flowDirection = vec2(
    sin(position.x * 2.0 + t * 0.8) + cos(position.y * 1.5 + t * 0.6),
    cos(position.x * 1.8 + t * 0.7) + sin(position.y * 2.2 + t * 0.9)
  );
  vFlowDirection = vec3(normalize(flowDirection), 0.0);
  
  // Aurora-influenced wave distortion
  float auroraWave = sin(position.x * 15.0 + t * 3.0 + auroraPattern * 5.0) * 
                     cos(position.y * 12.0 + t * 2.5 + auroraPattern * 4.0) * 0.2;
  
  // Create cosmic energy ripples
  float distanceFromCenter = length(position.xy);
  float cosmicRipple = sin(distanceFromCenter * 8.0 - t * 4.0) * 
                       exp(-distanceFromCenter * 0.1) * 0.3;
  
  // Pulsing effect for cosmic energy
  float cosmicPulse = sin(t * 1.5 + distanceFromCenter * 2.0) * 0.1 + 1.0;
  
  // Apply complex displacement
  float totalDisplacement = (combinedWaves + auroraWave + cosmicRipple) * 
                           uNoiseStrength * uLoadingTime * cosmicPulse;
  
  vec3 pos = position + normal * totalDisplacement;
  vPos = pos;
  
  // Add subtle rotation for cosmic flow
  pos = rotateY(pos, sin(t * 0.05 + distanceFromCenter * 0.1) * 0.02);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,Li={};Ve(Li,{plane:()=>Oi,sphere:()=>ji,waterPlane:()=>Pi});var Ri={};Ve(Ri,{cosmic:()=>Li,defaults:()=>si,glass:()=>_i,positionMix:()=>Di});var zi={performance:!1,render:!0},Bi={enable:e=>{zi[e]=!0},disable:e=>{zi[e]=!1},enableAll:()=>{Object.keys(zi).forEach(e=>{zi[e]=!0})},disableAll:()=>{Object.keys(zi).forEach(e=>{zi[e]=!1})},performance:(...e)=>{zi.performance&&console.log(`[Performance]`,...e)},render:(...e)=>{zi.render&&console.log(`[Render]`,...e)}};typeof window<`u`&&(window.debug=Bi);function Vi(e){return e/180*Math.PI}function Hi(e){return e.map(e=>Vi(e))}function Ui(e){return e.replace(`http://localhost:3001/customize`,``).replace(`https://shadergradient.co/customize`,``).replace(`https://www.shadergradient.co/customize`,``)}function Wi({animate:e,range:t,rangeStart:n,rangeEnd:r,loop:i,loopDuration:a,positionX:o,positionY:s,positionZ:c,rotationX:l,rotationY:u,rotationZ:d,type:f,color1:p,color2:m,color3:h,reflection:g,uTime:_,uSpeed:v,uDensity:y,uStrength:ee,uFrequency:te,uAmplitude:ne,shader:re}){let{vertex:b,fragment:x}=Ri[re][f],ie={colors:[p,m,h],uTime:_,uSpeed:v,uLoadingTime:1,uNoiseDensity:y,uNoiseStrength:ee,uFrequency:te,uAmplitude:ne,uIntensity:.5,uLoop:+(i===`on`),uLoopDuration:a||5},ae=re===`glass`?{uColor1:Te(p),uColor2:Te(m),uColor3:Te(h),uTransparency:.1,uRefraction:1.5,uChromaticAberration:.1,uFresnelPower:2,uReflectivity:.9,uWaveAmplitude:.02,uWaveFrequency:5,uDistortion:.1,uFlowSpeed:.1,uFlowDirection:{x:1,y:.5},uLiquidEffect:.5,uFoamIntensity:.3,envMapIntensity:1}:{},oe=w(w({},ie),ae);return(0,C.jsxs)(`mesh`,{name:`shadergradient-mesh`,position:[o,s,c],rotation:Hi([l,u,d]),children:[(0,C.jsx)(Se,{type:f}),(0,C.jsx)(Qr,{animate:e,range:t,rangeStart:n,rangeEnd:r,loop:i,loopDuration:a,reflection:g,shader:re,uniforms:oe,vertexShader:b,fragmentShader:x,onInit:e=>{Bi.performance(`material (onInit)`,e)}})]})}var Gi=class{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}},Ki=new v(-1,1,1,-1,0,1),qi=new x;qi.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),qi.setAttribute(`uv`,new o([0,2,0,0,2,0],2));var Ji=class{constructor(e){this._mesh=new a(qi,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ki)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Yi=class extends Gi{constructor(e,t,n,r,i){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i===void 0?0:i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _e}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==void 0&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor&&(e.getClearColor(this._oldClearColor),i=e.getClearAlpha(),e.setClearColor(this.clearColor,this.clearAlpha)),this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor&&e.setClearColor(this._oldClearColor,i),this.overrideMaterial!==void 0&&(this.scene.overrideMaterial=a),e.autoClear=r}},Xi=class extends Gi{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof b?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ve.clone(e.uniforms),this.material=new b({defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ji(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}},Zi={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;

		}`},Qi=class extends Gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},$i=class extends Gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ea=class{constructor(e,t){if(this.renderer=e,t===void 0){let n={minFilter:ge,magFilter:ge,format:fe},r=e.getSize(new p);this._pixelRatio=e.getPixelRatio(),this._width=r.width,this._height=r.height,t=new f(this._width*this._pixelRatio,this._height*this._pixelRatio,n),t.texture.name=`EffectComposer.rt1`}else this._pixelRatio=1,this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],Zi===void 0&&console.error(`THREE.EffectComposer relies on CopyShader`),Xi===void 0&&console.error(`THREE.EffectComposer relies on ShaderPass`),this.copyPass=new Xi(Zi),this.clock=new me}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Qi!==void 0&&(r instanceof Qi?n=!0:r instanceof $i&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new p);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}};new v(-1,1,1,-1,0,1);var ta=new x;ta.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),ta.setAttribute(`uv`,new o([0,2,0,0,2,0],2));var na={uniforms:{tDiffuse:{value:null},shape:{value:1},radius:{value:2},rotateR:{value:Math.PI/12},rotateG:{value:Math.PI/12*2},rotateB:{value:Math.PI/12*3},scatter:{value:1},width:{value:20},height:{value:20},blending:{value:1},blendingMode:{value:1},greyscale:{value:!1},disable:{value:!1}},vertexShader:`

		varying vec2 vUV;
		varying vec3 vPosition;

		void main() {

			vUV = uv;
			vPosition = position;

			gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

		}`,fragmentShader:`

		#define SQRT2_MINUS_ONE 0.41421356
		#define SQRT2_HALF_MINUS_ONE 0.20710678
		#define PI2 6.28318531
		#define SHAPE_DOT 1
		#define SHAPE_ELLIPSE 2
		#define SHAPE_LINE 3
		#define SHAPE_SQUARE 4
		#define BLENDING_LINEAR 1
		#define BLENDING_MULTIPLY 2
		#define BLENDING_ADD 3
		#define BLENDING_LIGHTER 4
		#define BLENDING_DARKER 5
		uniform sampler2D tDiffuse;
		uniform float radius;
		uniform float rotateR;
		uniform float rotateG;
		uniform float rotateB;
		uniform float scatter;
		uniform float width;
		uniform float height;
		uniform int shape;
		uniform bool disable;
		uniform float blending;
		uniform int blendingMode;
		varying vec2 vUV;
		varying vec3 vPosition;
		uniform bool greyscale;
		const int samples = 8;

		float blend( float a, float b, float t ) {

		// linear blend
			return a * ( 1.0 - t ) + b * t;

		}

		float hypot( float x, float y ) {

		// vector magnitude
			return sqrt( x * x + y * y );

		}

		float rand( vec2 seed ){

		// get pseudo-random number
			return fract( sin( dot( seed.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );

		}

		float distanceToDotRadius( float channel, vec2 coord, vec2 normal, vec2 p, float angle, float rad_max ) {

		// apply shape-specific transforms
			float dist = hypot( coord.x - p.x, coord.y - p.y );
			float rad = channel;

			if ( shape == SHAPE_DOT ) {

				rad = pow( abs( rad ), 1.125 ) * rad_max;

			} else if ( shape == SHAPE_ELLIPSE ) {

				rad = pow( abs( rad ), 1.125 ) * rad_max;

				if ( dist != 0.0 ) {
					float dot_p = abs( ( p.x - coord.x ) / dist * normal.x + ( p.y - coord.y ) / dist * normal.y );
					dist = ( dist * ( 1.0 - SQRT2_HALF_MINUS_ONE ) ) + dot_p * dist * SQRT2_MINUS_ONE;
				}

			} else if ( shape == SHAPE_LINE ) {

				rad = pow( abs( rad ), 1.5) * rad_max;
				float dot_p = ( p.x - coord.x ) * normal.x + ( p.y - coord.y ) * normal.y;
				dist = hypot( normal.x * dot_p, normal.y * dot_p );

			} else if ( shape == SHAPE_SQUARE ) {

				float theta = atan( p.y - coord.y, p.x - coord.x ) - angle;
				float sin_t = abs( sin( theta ) );
				float cos_t = abs( cos( theta ) );
				rad = pow( abs( rad ), 1.4 );
				rad = rad_max * ( rad + ( ( sin_t > cos_t ) ? rad - sin_t * rad : rad - cos_t * rad ) );

			}

			return rad - dist;

		}

		struct Cell {

		// grid sample positions
			vec2 normal;
			vec2 p1;
			vec2 p2;
			vec2 p3;
			vec2 p4;
			float samp2;
			float samp1;
			float samp3;
			float samp4;

		};

		vec4 getSample( vec2 point ) {

		// multi-sampled point
			vec4 tex = texture2D( tDiffuse, vec2( point.x / width, point.y / height ) );
			float base = rand( vec2( floor( point.x ), floor( point.y ) ) ) * PI2;
			float step = PI2 / float( samples );
			// float dist = radius * 0.66;
			float dist = radius * 0.0;

			for ( int i = 0; i < samples; ++i ) {

				float r = base + step * float( i );
				vec2 coord = point + vec2( cos( r ) * dist, sin( r ) * dist );
				tex += texture2D( tDiffuse, vec2( coord.x / width, coord.y / height ) );

			}

			tex /= float( samples ) + 1.0;
			return tex;

		}

		float getDotColour( Cell c, vec2 p, int channel, float angle, float aa ) {

		// get colour for given point
			float dist_c_1, dist_c_2, dist_c_3, dist_c_4, res;

			if ( channel == 0 ) {

				c.samp1 = getSample( c.p1 ).r;
				c.samp2 = getSample( c.p2 ).r;
				c.samp3 = getSample( c.p3 ).r;
				c.samp4 = getSample( c.p4 ).r;

			} else if (channel == 1) {

				c.samp1 = getSample( c.p1 ).g;
				c.samp2 = getSample( c.p2 ).g;
				c.samp3 = getSample( c.p3 ).g;
				c.samp4 = getSample( c.p4 ).g;

			} else {

				c.samp1 = getSample( c.p1 ).b;
				c.samp3 = getSample( c.p3 ).b;
				c.samp2 = getSample( c.p2 ).b;
				c.samp4 = getSample( c.p4 ).b;

			}

			dist_c_1 = distanceToDotRadius( c.samp1, c.p1, c.normal, p, angle, radius );
			dist_c_2 = distanceToDotRadius( c.samp2, c.p2, c.normal, p, angle, radius );
			dist_c_3 = distanceToDotRadius( c.samp3, c.p3, c.normal, p, angle, radius );
			dist_c_4 = distanceToDotRadius( c.samp4, c.p4, c.normal, p, angle, radius );
			res = ( dist_c_1 > 0.0 ) ? clamp( dist_c_1 / aa, 0.0, 1.0 ) : 0.0;
			// res = 0.0;
			res += ( dist_c_2 > 0.0 ) ? clamp( dist_c_2 / aa, 0.0, 1.0 ) : 0.0;
			res += ( dist_c_3 > 0.0 ) ? clamp( dist_c_3 / aa, 0.0, 1.0 ) : 0.0;
			res += ( dist_c_4 > 0.0 ) ? clamp( dist_c_4 / aa, 0.0, 1.0 ) : 0.0;
			res = clamp( res, 0.0, 1.0 );

			return res;
			// return 2

		}

		Cell getReferenceCell( vec2 p, vec2 origin, float grid_angle, float step ) {

		// get containing cell
			Cell c;

		// calc grid
			vec2 n = vec2( cos( grid_angle ), sin( grid_angle ) );
			float threshold = step * 0.5;
			float dot_normal = n.x * ( p.x - origin.x ) + n.y * ( p.y - origin.y );
			float dot_line = -n.y * ( p.x - origin.x ) + n.x * ( p.y - origin.y );
			vec2 offset = vec2( n.x * dot_normal, n.y * dot_normal );
			float offset_normal = mod( hypot( offset.x, offset.y ), step );
			float normal_dir = ( dot_normal < 0.0 ) ? 1.0 : -1.0;
			float normal_scale = ( ( offset_normal < threshold ) ? -offset_normal : step - offset_normal ) * normal_dir;
			float offset_line = mod( hypot( ( p.x - offset.x ) - origin.x, ( p.y - offset.y ) - origin.y ), step );
			float line_dir = ( dot_line < 0.0 ) ? 1.0 : -1.0;
			float line_scale = ( ( offset_line < threshold ) ? -offset_line : step - offset_line ) * line_dir;

		// get closest corner
			c.normal = n;
			c.p1.x = p.x - n.x * normal_scale + n.y * line_scale;
			c.p1.y = p.y - n.y * normal_scale - n.x * line_scale;

		// scatter
			if ( scatter != 0.0 ) {

				float off_mag = scatter * threshold * 0.5;
				float off_angle = rand( vec2( floor( c.p1.x ), floor( c.p1.y ) ) ) * PI2;
				c.p1.x += cos( off_angle ) * off_mag;
				c.p1.y += sin( off_angle ) * off_mag;

			}

		// find corners
			float normal_step = normal_dir * ( ( offset_normal < threshold ) ? step : -step );
			float line_step = line_dir * ( ( offset_line < threshold ) ? step : -step );
			c.p2.x = c.p1.x - n.x * normal_step;
			c.p2.y = c.p1.y - n.y * normal_step;
			c.p3.x = c.p1.x + n.y * line_step;
			c.p3.y = c.p1.y - n.x * line_step;
			c.p4.x = c.p1.x - n.x * normal_step + n.y * line_step;
			c.p4.y = c.p1.y - n.y * normal_step - n.x * line_step;

			return c;

		}

		float blendColour( float a, float b, float t ) {

		// blend colours
			if ( blendingMode == BLENDING_LINEAR ) {
				return blend( a, b, 1.0 - t );
			} else if ( blendingMode == BLENDING_ADD ) {
				return blend( a, min( 1.0, a + b ), t );
			} else if ( blendingMode == BLENDING_MULTIPLY ) {
				return blend( a, max( 0.0, a * b ), t );
			} else if ( blendingMode == BLENDING_LIGHTER ) {
				return blend( a, max( a, b ), t );
			} else if ( blendingMode == BLENDING_DARKER ) {
				return blend( a, min( a, b ), t );
			} else {
				return blend( a, b, 1.0 - t );
			}

		}

		void main() {

			if ( ! disable ) {

		// setup
				vec2 p = vec2( vUV.x * width, vUV.y * height ) - vec2(vPosition.x, vPosition.y) * 3.0; // - position values to remove black borders.
				vec2 origin = vec2( 0, 0 );
				float aa = ( radius < 2.5 ) ? radius * 0.5 : 1.25;
				// float aa = 0.0;

		// get channel samples
				Cell cell_r = getReferenceCell( p, origin, rotateR, radius );
				Cell cell_g = getReferenceCell( p, origin, rotateG, radius );
				Cell cell_b = getReferenceCell( p, origin, rotateB, radius );
				float r = getDotColour( cell_r, p, 0, rotateR, aa );
				float g = getDotColour( cell_g, p, 1, rotateG, aa );
				float b = getDotColour( cell_b, p, 2, rotateB, aa );

		// blend with original
				vec4 colour = texture2D( tDiffuse, vUV );
				
				// add masking before blendColour
				if (colour.r == 0.0) {
					r = 0.0;
				} else {
					r = blendColour( r, colour.r, blending );
				}

				if (colour.g == 0.0) {
					g = 0.0;
				} else {
					g = blendColour( g, colour.g, blending );
				}

				if (colour.b == 0.0) {
					b = 0.0;
				} else {
					b = blendColour( b, colour.b, blending );
				}
				
				
				

				if ( greyscale ) {
					r = g = b = (r + b + g) / 3.0;
				}

				// add alpha channel to each r, g, b colors
				vec4 vR;
				vec4 vG;
				vec4 vB;
	
				// apply transparent to outside of mesh
				if (r == 0.0 && colour.r == 0.0) {
					vR = vec4( 0, 0, 0, 0 );
				} else {
					vR = vec4( r, 0, 0, 1 );
				}
	
				if (g == 0.0 && colour.g == 0.0) {
					vG = vec4( 0, 0, 0, 0 );
				} else {
					vG = vec4( 0, g, 0, 1 );
				}
	
				if (b == 0.0 && colour.b == 0.0) {
					vB = vec4( 0, 0, 0, 0 );
				} else {
					vB = vec4( 0, 0, b, 1 );
				}

				// gl_FragColor = vec4( r, g, b, 1.0 );
				gl_FragColor = vR + vG + vB;

			} else {

				gl_FragColor = texture2D( tDiffuse, vUV );

			}

		}`},ra=class{constructor(){this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}},ia=new v(-1,1,1,-1,0,1),aa=new x;aa.setAttribute(`position`,new o([-1,3,0,-1,-1,0,3,-1,0],3)),aa.setAttribute(`uv`,new o([0,2,0,0,2,0],2));var oa=class{constructor(e){this._mesh=new a(aa,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ia)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},j={SKIP:0,ADD:1,ALPHA:2,AVERAGE:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,EXCLUSION:8,LIGHTEN:9,MULTIPLY:10,DIVIDE:11,NEGATION:12,NORMAL:13,OVERLAY:14,REFLECT:15,SCREEN:16,SOFT_LIGHT:17,SUBTRACT:18},sa=new Map([[j.SKIP,null],[j.ADD,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return min(x + y, 1.0) * opacity + x * (1.0 - opacity);

}
`],[j.ALPHA,`vec3 blend(const in vec3 x, const in vec3 y, const in float opacity) {

	return y * opacity + x * (1.0 - opacity);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	float a = min(y.a, opacity);

	return vec4(blend(x.rgb, y.rgb, a), max(x.a, a));

}
`],[j.AVERAGE,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (x + y) * 0.5 * opacity + x * (1.0 - opacity);

}
`],[j.COLOR_BURN,`float blend(const in float x, const in float y) {

	return (y == 0.0) ? y : max(1.0 - (1.0 - x) / y, 0.0);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`],[j.COLOR_DODGE,`float blend(const in float x, const in float y) {

	return (y == 1.0) ? y : min(x / (1.0 - y), 1.0);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`],[j.DARKEN,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return min(x, y) * opacity + x * (1.0 - opacity);

}
`],[j.DIFFERENCE,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return abs(x - y) * opacity + x * (1.0 - opacity);

}
`],[j.EXCLUSION,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (x + y - 2.0 * x * y) * opacity + x * (1.0 - opacity);

}
`],[j.LIGHTEN,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return max(x, y) * opacity + x * (1.0 - opacity);

}
`],[j.MULTIPLY,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return x * y * opacity + x * (1.0 - opacity);

}
`],[j.DIVIDE,`float blend(const in float x, const in float y) {

	return (y > 0.0) ? min(x / y, 1.0) : 1.0;

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`],[j.NEGATION,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (1.0 - abs(1.0 - x - y)) * opacity + x * (1.0 - opacity);

}
`],[j.NORMAL,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return y * opacity + x * (1.0 - opacity);

}
`],[j.OVERLAY,`float blend(const in float x, const in float y) {

	return (x < 0.5) ? (2.0 * x * y) : (1.0 - 2.0 * (1.0 - x) * (1.0 - y));

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`],[j.REFLECT,`float blend(const in float x, const in float y) {

	return (y == 1.0) ? y : min(x * x / (1.0 - y), 1.0);

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`],[j.SCREEN,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return (1.0 - (1.0 - x) * (1.0 - y)) * opacity + x * (1.0 - opacity);

}
`],[j.SOFT_LIGHT,`float blend(const in float x, const in float y) {

	return (y < 0.5) ?
		(2.0 * x * y + x * x * (1.0 - 2.0 * y)) :
		(sqrt(x) * (2.0 * y - 1.0) + 2.0 * x * (1.0 - y));

}

vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	vec4 z = vec4(
		blend(x.r, y.r),
		blend(x.g, y.g),
		blend(x.b, y.b),
		blend(x.a, y.a)
	);

	return z * opacity + x * (1.0 - opacity);

}
`],[j.SUBTRACT,`vec4 blend(const in vec4 x, const in vec4 y, const in float opacity) {

	return max(x + y - 1.0, 0.0) * opacity + x * (1.0 - opacity);

}
`]]),ca=class extends c{constructor(e,t=1){super(),this.blendFunction=e,this.opacity=new he(t)}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e,this.dispatchEvent({type:`change`})}getShaderCode(){return sa.get(this.blendFunction)}},la=!0,ua=class extends ra{constructor(e,t,n){super(),na===void 0&&console.error(`THREE.HalftonePass requires HalftoneShader`),this.uniforms=ve.clone(na.uniforms),this.material=new b({uniforms:this.uniforms,fragmentShader:na.fragmentShader,vertexShader:na.vertexShader}),la&&(this.uniforms.width.value=e,this.uniforms.height.value=t),this.uniforms.disable.value=n.disable,this.fsQuad=new oa(this.material),this.blendMode=new ca(j.SCREEN),this.extensions=null}render(e,t,n){this.material.uniforms.tDiffuse.value=n.texture,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){la&&(this.uniforms.width.value=e,this.uniforms.height.value=t)}initialize(e,t,n){}addEventListener(){}getAttributes(){return this.attributes}getFragmentShader(){return na.fragmentShader}getVertexShader(){return na.vertexShader}update(e,t,n){}};function da({disable:e=!1}){let{gl:t,scene:n,camera:r,size:i}=_n(),a=(0,T.useRef)(null),o=(0,T.useRef)(null),s=(0,T.useMemo)(()=>({shape:1,radius:2,rotateR:Math.PI/12,rotateB:Math.PI/12*2,rotateG:Math.PI/12*3,scatter:1,blending:1,blendingMode:1,greyscale:!1}),[]);return(0,T.useEffect)(()=>{let c=new ea(t),l=new Yi(n,r),u=new ua(i.width,i.height,Re(w({},s),{disable:e}));return c.addPass(l),c.addPass(u),a.current=c,o.current=u,()=>{var e,t,n,r,i,s,d,f;(e=l.dispose)==null||e.call(l),(t=u.fsQuad)!=null&&t.dispose&&u.fsQuad.dispose(),(r=(n=u.material)?.dispose)==null||r.call(n),(s=(i=c.renderTarget1)?.dispose)==null||s.call(i),(f=(d=c.renderTarget2)?.dispose)==null||f.call(d),a.current=null,o.current=null}},[r,t,s,n]),(0,T.useEffect)(()=>{var e;let t=a.current;t&&(t.setSize(i.width,i.height),(e=o.current)==null||e.setSize(i.width,i.height))},[i.height,i.width]),(0,T.useEffect)(()=>{var t;(t=o.current?.uniforms)!=null&&t.disable&&(o.current.uniforms.disable.value=e)},[e]),vn((e,n)=>{let r=a.current;r&&(t.autoClear=!0,r.render(n))},1),(0,C.jsx)(C.Fragment,{})}var fa=(e,t,n)=>({dpr:e,camera:{fov:t},linear:!0,flat:!0,gl:{preserveDrawingBuffer:n?.preserveDrawingBuffer,powerPreference:n?.powerPreference}}),pa={zoom:1,distance:14},ma={zoom:5,distance:14};function ha({type:e,cAzimuthAngle:t,cPolarAngle:n,cDistance:r,cameraZoom:i,zoomOut:a,enableTransition:o=!0}){let s=(0,T.useRef)();return vn((e,t)=>s.current.update(t)),(0,T.useEffect)(()=>{s.current?.rotateTo(Vi(t),Vi(n),o)},[s,t,n,o]),(0,T.useEffect)(()=>{let t=s.current;a?e===`sphere`?(t?.dollyTo(ma.distance,o),t?.zoomTo(ma.zoom,o)):(t?.dollyTo(pa.distance,o),t?.zoomTo(pa.zoom,o)):e===`sphere`?(t?.zoomTo(i,o),t?.dollyTo(14,o)):(t?.dollyTo(r,o),t?.zoomTo(1,o))},[s,a,e,i,r,o]),s}var M={LEFT:1,RIGHT:2,MIDDLE:4},N=Object.freeze({NONE:0,ROTATE:1,TRUCK:2,OFFSET:4,DOLLY:8,ZOOM:16,TOUCH_ROTATE:32,TOUCH_TRUCK:64,TOUCH_OFFSET:128,TOUCH_DOLLY:256,TOUCH_ZOOM:512,TOUCH_DOLLY_TRUCK:1024,TOUCH_DOLLY_OFFSET:2048,TOUCH_DOLLY_ROTATE:4096,TOUCH_ZOOM_TRUCK:8192,TOUCH_ZOOM_OFFSET:16384,TOUCH_ZOOM_ROTATE:32768}),ga={NONE:0,IN:1,OUT:-1};function _a(e){return e.isPerspectiveCamera}function va(e){return e.isOrthographicCamera}var ya=Math.PI*2,ba=Math.PI/2,xa=1e-5,Sa=Math.PI/180;function P(e,t,n){return Math.max(t,Math.min(n,e))}function F(e,t=xa){return Math.abs(e)<t}function I(e,t,n=xa){return F(e-t,n)}function Ca(e,t){return Math.round(e/t)*t}function wa(e){return isFinite(e)?e:e<0?-Number.MAX_VALUE:Number.MAX_VALUE}function Ta(e){return Math.abs(e)<Number.MAX_VALUE?e:1/0*e}function Ea(e,t,n,r,i=1/0,a){r=Math.max(1e-4,r);let o=2/r,s=o*a,c=1/(1+s+.48*s*s+.235*s*s*s),l=e-t,u=t,d=i*r;l=P(l,-d,d),t=e-l;let f=(n.value+o*l)*a;n.value=(n.value-o*f)*c;let p=t+(l+f)*c;return u-e>0==p>u&&(p=u,n.value=(p-u)/a),p}function Da(e,t,n,r,i=1/0,a,o){r=Math.max(1e-4,r);let s=2/r,c=s*a,l=1/(1+c+.48*c*c+.235*c*c*c),u=t.x,d=t.y,f=t.z,p=e.x-u,m=e.y-d,h=e.z-f,g=u,_=d,v=f,y=i*r,ee=y*y,te=p*p+m*m+h*h;if(te>ee){let e=Math.sqrt(te);p=p/e*y,m=m/e*y,h=h/e*y}u=e.x-p,d=e.y-m,f=e.z-h;let ne=(n.x+s*p)*a,re=(n.y+s*m)*a,b=(n.z+s*h)*a;n.x=(n.x-s*ne)*l,n.y=(n.y-s*re)*l,n.z=(n.z-s*b)*l,o.x=u+(p+ne)*l,o.y=d+(m+re)*l,o.z=f+(h+b)*l;let x=g-e.x,ie=_-e.y,ae=v-e.z,oe=o.x-g,se=o.y-_,S=o.z-v;return x*oe+ie*se+ae*S>0&&(o.x=g,o.y=_,o.z=v,n.x=(o.x-g)/a,n.y=(o.y-_)/a,n.z=(o.z-v)/a),o}function Oa(e,t){t.set(0,0),e.forEach(e=>{t.x+=e.clientX,t.y+=e.clientY}),t.x/=e.length,t.y/=e.length}function ka(e,t){return va(e)?(console.warn(`${t} is not supported in OrthographicCamera`),!0):!1}var Aa=class{constructor(){this._listeners={}}addEventListener(e,t){let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}removeAllEventListeners(e){e?Array.isArray(this._listeners[e])&&(this._listeners[e].length=0):this._listeners={}}dispatchEvent(e){let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e)}}},ja=`2.9.0`,Ma=1/8,Na=/Mac/.test((globalThis==null?void 0:globalThis.navigator)?.platform),L,Pa,Fa,Ia,La,R,z,Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka,qa,Ja,Ya,Xa,Za,Qa,B,$a=class e extends Aa{static install(e){L=e.THREE,Pa=Object.freeze(new L.Vector3(0,0,0)),Fa=Object.freeze(new L.Vector3(0,1,0)),Ia=Object.freeze(new L.Vector3(0,0,1)),La=new L.Vector2,R=new L.Vector3,z=new L.Vector3,Ra=new L.Vector3,za=new L.Vector3,Ba=new L.Vector3,Va=new L.Vector3,Ha=new L.Vector3,Ua=new L.Vector3,Wa=new L.Vector3,Ga=new L.Spherical,Ka=new L.Spherical,qa=new L.Box3,Ja=new L.Box3,Ya=new L.Sphere,Xa=new L.Quaternion,Za=new L.Quaternion,Qa=new L.Matrix4,B=new L.Raycaster}static get ACTION(){return N}constructor(t,n){super(),this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.minDistance=2**-52,this.maxDistance=1/0,this.infinityDolly=!1,this.minZoom=.01,this.maxZoom=1/0,this.smoothTime=.25,this.draggingSmoothTime=.125,this.maxSpeed=1/0,this.azimuthRotateSpeed=1,this.polarRotateSpeed=1,this.dollySpeed=1,this.dollyDragInverted=!1,this.truckSpeed=2,this.dollyToCursor=!1,this.dragToOffset=!1,this.verticalDragToForward=!1,this.boundaryFriction=0,this.restThreshold=.01,this.colliderMeshes=[],this.cancel=()=>{},this._enabled=!0,this._state=N.NONE,this._viewport=null,this._changedDolly=0,this._changedZoom=0,this._hasRested=!0,this._boundaryEnclosesCamera=!1,this._needsUpdate=!0,this._updatedLastTime=!1,this._elementRect=new DOMRect,this._isDragging=!1,this._dragNeedsUpdate=!0,this._activePointers=[],this._lockedPointer=null,this._interactiveArea=new DOMRect(0,0,1,1),this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._isUserControllingOffset=!1,this._isUserControllingZoom=!1,this._lastDollyDirection=ga.NONE,this._thetaVelocity={value:0},this._phiVelocity={value:0},this._radiusVelocity={value:0},this._targetVelocity=new L.Vector3,this._focalOffsetVelocity=new L.Vector3,this._zoomVelocity={value:0},this._truckInternal=(e,t,n)=>{let r,i;if(_a(this._camera)){let n=R.copy(this._camera.position).sub(this._target),a=this._camera.getEffectiveFOV()*Sa,o=n.length()*Math.tan(a*.5);r=this.truckSpeed*e*o/this._elementRect.height,i=this.truckSpeed*t*o/this._elementRect.height}else if(va(this._camera)){let n=this._camera;r=e*(n.right-n.left)/n.zoom/this._elementRect.width,i=t*(n.top-n.bottom)/n.zoom/this._elementRect.height}else return;this.verticalDragToForward?(n?this.setFocalOffset(this._focalOffsetEnd.x+r,this._focalOffsetEnd.y,this._focalOffsetEnd.z,!0):this.truck(r,0,!0),this.forward(-i,!0)):n?this.setFocalOffset(this._focalOffsetEnd.x+r,this._focalOffsetEnd.y+i,this._focalOffsetEnd.z,!0):this.truck(r,i,!0)},this._rotateInternal=(e,t)=>{let n=ya*this.azimuthRotateSpeed*e/this._elementRect.height,r=ya*this.polarRotateSpeed*t/this._elementRect.height;this.rotate(n,r,!0)},this._dollyInternal=(e,t,n)=>{let r=.95**(-e*this.dollySpeed),i=this._sphericalEnd.radius,a=this._sphericalEnd.radius*r,o=P(a,this.minDistance,this.maxDistance),s=o-a;this.infinityDolly&&this.dollyToCursor?this._dollyToNoClamp(a,!0):(this.infinityDolly&&!this.dollyToCursor&&this.dollyInFixed(s,!0),this._dollyToNoClamp(o,!0)),this.dollyToCursor&&(this._changedDolly+=(this.infinityDolly?a:o)-i,this._dollyControlCoord.set(t,n)),this._lastDollyDirection=Math.sign(-e)},this._zoomInternal=(e,t,n)=>{let r=.95**(e*this.dollySpeed),i=this._zoom,a=this._zoom*r;this.zoomTo(a,!0),this.dollyToCursor&&(this._changedZoom+=a-i,this._dollyControlCoord.set(t,n))},L===void 0&&console.error("camera-controls: `THREE` is undefined. You must first run `CameraControls.install( { THREE: THREE } )`. Check the docs for further information."),this._camera=t,this._yAxisUpSpace=new L.Quaternion().setFromUnitVectors(this._camera.up,Fa),this._yAxisUpSpaceInverse=this._yAxisUpSpace.clone().invert(),this._state=N.NONE,this._target=new L.Vector3,this._targetEnd=this._target.clone(),this._focalOffset=new L.Vector3,this._focalOffsetEnd=this._focalOffset.clone(),this._spherical=new L.Spherical().setFromVector3(R.copy(this._camera.position).applyQuaternion(this._yAxisUpSpace)),this._sphericalEnd=this._spherical.clone(),this._lastDistance=this._spherical.radius,this._zoom=this._camera.zoom,this._zoomEnd=this._zoom,this._lastZoom=this._zoom,this._nearPlaneCorners=[new L.Vector3,new L.Vector3,new L.Vector3,new L.Vector3],this._updateNearPlaneCorners(),this._boundary=new L.Box3(new L.Vector3(-1/0,-1/0,-1/0),new L.Vector3(1/0,1/0,1/0)),this._cameraUp0=this._camera.up.clone(),this._target0=this._target.clone(),this._position0=this._camera.position.clone(),this._zoom0=this._zoom,this._focalOffset0=this._focalOffset.clone(),this._dollyControlCoord=new L.Vector2,this.mouseButtons={left:N.ROTATE,middle:N.DOLLY,right:N.TRUCK,wheel:_a(this._camera)?N.DOLLY:va(this._camera)?N.ZOOM:N.NONE},this.touches={one:N.TOUCH_ROTATE,two:_a(this._camera)?N.TOUCH_DOLLY_TRUCK:va(this._camera)?N.TOUCH_ZOOM_TRUCK:N.NONE,three:N.TOUCH_TRUCK};let r=new L.Vector2,i=new L.Vector2,a=new L.Vector2,o=e=>{if(!this._enabled||!this._domElement)return;if(this._interactiveArea.left!==0||this._interactiveArea.top!==0||this._interactiveArea.width!==1||this._interactiveArea.height!==1){let t=this._domElement.getBoundingClientRect(),n=e.clientX/t.width,r=e.clientY/t.height;if(n<this._interactiveArea.left||n>this._interactiveArea.right||r<this._interactiveArea.top||r>this._interactiveArea.bottom)return}let t=e.pointerType===`mouse`?(e.buttons&M.LEFT)===M.LEFT?M.LEFT:(e.buttons&M.MIDDLE)===M.MIDDLE?M.MIDDLE:(e.buttons&M.RIGHT)===M.RIGHT?M.RIGHT:null:null;if(t!==null){let e=this._findPointerByMouseButton(t);e&&this._disposePointer(e)}if((e.buttons&M.LEFT)===M.LEFT&&this._lockedPointer)return;let n={pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY,deltaX:0,deltaY:0,mouseButton:t};this._activePointers.push(n),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this._domElement.ownerDocument.addEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.addEventListener(`pointerup`,c),this._isDragging=!0,f(e)},s=e=>{e.cancelable&&e.preventDefault();let t=e.pointerId,n=this._lockedPointer||this._findPointerById(t);if(n){if(n.clientX=e.clientX,n.clientY=e.clientY,n.deltaX=e.movementX,n.deltaY=e.movementY,this._state=0,e.pointerType===`touch`)switch(this._activePointers.length){case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three}else(!this._isDragging&&this._lockedPointer||this._isDragging&&(e.buttons&M.LEFT)===M.LEFT)&&(this._state|=this.mouseButtons.left),this._isDragging&&(e.buttons&M.MIDDLE)===M.MIDDLE&&(this._state|=this.mouseButtons.middle),this._isDragging&&(e.buttons&M.RIGHT)===M.RIGHT&&(this._state|=this.mouseButtons.right);p()}},c=e=>{let t=this._findPointerById(e.pointerId);if(!(t&&t===this._lockedPointer)){if(t&&this._disposePointer(t),e.pointerType===`touch`)switch(this._activePointers.length){case 0:this._state=N.NONE;break;case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three}else this._state=N.NONE;m()}},l=-1,u=e=>{if(!this._domElement||!this._enabled||this.mouseButtons.wheel===N.NONE)return;if(this._interactiveArea.left!==0||this._interactiveArea.top!==0||this._interactiveArea.width!==1||this._interactiveArea.height!==1){let t=this._domElement.getBoundingClientRect(),n=e.clientX/t.width,r=e.clientY/t.height;if(n<this._interactiveArea.left||n>this._interactiveArea.right||r<this._interactiveArea.top||r>this._interactiveArea.bottom)return}if(e.preventDefault(),this.dollyToCursor||this.mouseButtons.wheel===N.ROTATE||this.mouseButtons.wheel===N.TRUCK){let e=performance.now();l-e<1e3&&this._getClientRect(this._elementRect),l=e}let t=Na?-1:-3,n=e.deltaMode===1?e.deltaY/t:e.deltaY/(t*10),r=this.dollyToCursor?(e.clientX-this._elementRect.x)/this._elementRect.width*2-1:0,i=this.dollyToCursor?(e.clientY-this._elementRect.y)/this._elementRect.height*-2+1:0;switch(this.mouseButtons.wheel){case N.ROTATE:this._rotateInternal(e.deltaX,e.deltaY),this._isUserControllingRotate=!0;break;case N.TRUCK:this._truckInternal(e.deltaX,e.deltaY,!1),this._isUserControllingTruck=!0;break;case N.OFFSET:this._truckInternal(e.deltaX,e.deltaY,!0),this._isUserControllingOffset=!0;break;case N.DOLLY:this._dollyInternal(-n,r,i),this._isUserControllingDolly=!0;break;case N.ZOOM:this._zoomInternal(-n,r,i),this._isUserControllingZoom=!0}this.dispatchEvent({type:`control`})},d=t=>{if(this._domElement&&this._enabled){if(this.mouseButtons.right===e.ACTION.NONE){let e=t instanceof PointerEvent?t.pointerId:0,n=this._findPointerById(e);n&&this._disposePointer(n),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c);return}t.preventDefault()}},f=e=>{if(this._enabled){if(Oa(this._activePointers,La),this._getClientRect(this._elementRect),r.copy(La),i.copy(La),this._activePointers.length>=2){let e=La.x-this._activePointers[1].clientX,t=La.y-this._activePointers[1].clientY,n=Math.sqrt(e*e+t*t);a.set(0,n);let r=(this._activePointers[0].clientX+this._activePointers[1].clientX)*.5,o=(this._activePointers[0].clientY+this._activePointers[1].clientY)*.5;i.set(r,o)}if(this._state=0,!e)this._lockedPointer&&(this._state|=this.mouseButtons.left);else if(`pointerType`in e&&e.pointerType===`touch`)switch(this._activePointers.length){case 1:this._state=this.touches.one;break;case 2:this._state=this.touches.two;break;case 3:this._state=this.touches.three}else!this._lockedPointer&&(e.buttons&M.LEFT)===M.LEFT&&(this._state|=this.mouseButtons.left),(e.buttons&M.MIDDLE)===M.MIDDLE&&(this._state|=this.mouseButtons.middle),(e.buttons&M.RIGHT)===M.RIGHT&&(this._state|=this.mouseButtons.right);((this._state&N.ROTATE)===N.ROTATE||(this._state&N.TOUCH_ROTATE)===N.TOUCH_ROTATE||(this._state&N.TOUCH_DOLLY_ROTATE)===N.TOUCH_DOLLY_ROTATE||(this._state&N.TOUCH_ZOOM_ROTATE)===N.TOUCH_ZOOM_ROTATE)&&(this._sphericalEnd.theta=this._spherical.theta,this._sphericalEnd.phi=this._spherical.phi,this._thetaVelocity.value=0,this._phiVelocity.value=0),((this._state&N.TRUCK)===N.TRUCK||(this._state&N.TOUCH_TRUCK)===N.TOUCH_TRUCK||(this._state&N.TOUCH_DOLLY_TRUCK)===N.TOUCH_DOLLY_TRUCK||(this._state&N.TOUCH_ZOOM_TRUCK)===N.TOUCH_ZOOM_TRUCK)&&(this._targetEnd.copy(this._target),this._targetVelocity.set(0,0,0)),((this._state&N.DOLLY)===N.DOLLY||(this._state&N.TOUCH_DOLLY)===N.TOUCH_DOLLY||(this._state&N.TOUCH_DOLLY_TRUCK)===N.TOUCH_DOLLY_TRUCK||(this._state&N.TOUCH_DOLLY_OFFSET)===N.TOUCH_DOLLY_OFFSET||(this._state&N.TOUCH_DOLLY_ROTATE)===N.TOUCH_DOLLY_ROTATE)&&(this._sphericalEnd.radius=this._spherical.radius,this._radiusVelocity.value=0),((this._state&N.ZOOM)===N.ZOOM||(this._state&N.TOUCH_ZOOM)===N.TOUCH_ZOOM||(this._state&N.TOUCH_ZOOM_TRUCK)===N.TOUCH_ZOOM_TRUCK||(this._state&N.TOUCH_ZOOM_OFFSET)===N.TOUCH_ZOOM_OFFSET||(this._state&N.TOUCH_ZOOM_ROTATE)===N.TOUCH_ZOOM_ROTATE)&&(this._zoomEnd=this._zoom,this._zoomVelocity.value=0),((this._state&N.OFFSET)===N.OFFSET||(this._state&N.TOUCH_OFFSET)===N.TOUCH_OFFSET||(this._state&N.TOUCH_DOLLY_OFFSET)===N.TOUCH_DOLLY_OFFSET||(this._state&N.TOUCH_ZOOM_OFFSET)===N.TOUCH_ZOOM_OFFSET)&&(this._focalOffsetEnd.copy(this._focalOffset),this._focalOffsetVelocity.set(0,0,0)),this.dispatchEvent({type:`controlstart`})}},p=()=>{if(!this._enabled||!this._dragNeedsUpdate)return;this._dragNeedsUpdate=!1,Oa(this._activePointers,La);let e=this._domElement&&this._domElement.ownerDocument.pointerLockElement===this._domElement?this._lockedPointer||this._activePointers[0]:null,t=e?-e.deltaX:i.x-La.x,n=e?-e.deltaY:i.y-La.y;if(i.copy(La),((this._state&N.ROTATE)===N.ROTATE||(this._state&N.TOUCH_ROTATE)===N.TOUCH_ROTATE||(this._state&N.TOUCH_DOLLY_ROTATE)===N.TOUCH_DOLLY_ROTATE||(this._state&N.TOUCH_ZOOM_ROTATE)===N.TOUCH_ZOOM_ROTATE)&&(this._rotateInternal(t,n),this._isUserControllingRotate=!0),(this._state&N.DOLLY)===N.DOLLY||(this._state&N.ZOOM)===N.ZOOM){let e=this.dollyToCursor?(r.x-this._elementRect.x)/this._elementRect.width*2-1:0,t=this.dollyToCursor?(r.y-this._elementRect.y)/this._elementRect.height*-2+1:0,i=this.dollyDragInverted?-1:1;(this._state&N.DOLLY)===N.DOLLY?(this._dollyInternal(i*n*Ma,e,t),this._isUserControllingDolly=!0):(this._zoomInternal(i*n*Ma,e,t),this._isUserControllingZoom=!0)}if((this._state&N.TOUCH_DOLLY)===N.TOUCH_DOLLY||(this._state&N.TOUCH_ZOOM)===N.TOUCH_ZOOM||(this._state&N.TOUCH_DOLLY_TRUCK)===N.TOUCH_DOLLY_TRUCK||(this._state&N.TOUCH_ZOOM_TRUCK)===N.TOUCH_ZOOM_TRUCK||(this._state&N.TOUCH_DOLLY_OFFSET)===N.TOUCH_DOLLY_OFFSET||(this._state&N.TOUCH_ZOOM_OFFSET)===N.TOUCH_ZOOM_OFFSET||(this._state&N.TOUCH_DOLLY_ROTATE)===N.TOUCH_DOLLY_ROTATE||(this._state&N.TOUCH_ZOOM_ROTATE)===N.TOUCH_ZOOM_ROTATE){let e=La.x-this._activePointers[1].clientX,t=La.y-this._activePointers[1].clientY,n=Math.sqrt(e*e+t*t),r=a.y-n;a.set(0,n);let o=this.dollyToCursor?(i.x-this._elementRect.x)/this._elementRect.width*2-1:0,s=this.dollyToCursor?(i.y-this._elementRect.y)/this._elementRect.height*-2+1:0;(this._state&N.TOUCH_DOLLY)===N.TOUCH_DOLLY||(this._state&N.TOUCH_DOLLY_ROTATE)===N.TOUCH_DOLLY_ROTATE||(this._state&N.TOUCH_DOLLY_TRUCK)===N.TOUCH_DOLLY_TRUCK||(this._state&N.TOUCH_DOLLY_OFFSET)===N.TOUCH_DOLLY_OFFSET?(this._dollyInternal(r*Ma,o,s),this._isUserControllingDolly=!0):(this._zoomInternal(r*Ma,o,s),this._isUserControllingZoom=!0)}((this._state&N.TRUCK)===N.TRUCK||(this._state&N.TOUCH_TRUCK)===N.TOUCH_TRUCK||(this._state&N.TOUCH_DOLLY_TRUCK)===N.TOUCH_DOLLY_TRUCK||(this._state&N.TOUCH_ZOOM_TRUCK)===N.TOUCH_ZOOM_TRUCK)&&(this._truckInternal(t,n,!1),this._isUserControllingTruck=!0),((this._state&N.OFFSET)===N.OFFSET||(this._state&N.TOUCH_OFFSET)===N.TOUCH_OFFSET||(this._state&N.TOUCH_DOLLY_OFFSET)===N.TOUCH_DOLLY_OFFSET||(this._state&N.TOUCH_ZOOM_OFFSET)===N.TOUCH_ZOOM_OFFSET)&&(this._truckInternal(t,n,!0),this._isUserControllingOffset=!0),this.dispatchEvent({type:`control`})},m=()=>{Oa(this._activePointers,La),i.copy(La),this._dragNeedsUpdate=!1,(this._activePointers.length===0||this._activePointers.length===1&&this._activePointers[0]===this._lockedPointer)&&(this._isDragging=!1),this._activePointers.length===0&&this._domElement&&(this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this.dispatchEvent({type:`controlend`}))};this.lockPointer=()=>{!this._enabled||!this._domElement||(this.cancel(),this._lockedPointer={pointerId:-1,clientX:0,clientY:0,deltaX:0,deltaY:0,mouseButton:null},this._activePointers.push(this._lockedPointer),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this._domElement.requestPointerLock(),this._domElement.ownerDocument.addEventListener(`pointerlockchange`,h),this._domElement.ownerDocument.addEventListener(`pointerlockerror`,g),this._domElement.ownerDocument.addEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.addEventListener(`pointerup`,c),f())},this.unlockPointer=()=>{var e,t,n;this._lockedPointer!==null&&(this._disposePointer(this._lockedPointer),this._lockedPointer=null),(e=this._domElement)==null||e.ownerDocument.exitPointerLock(),(t=this._domElement)==null||t.ownerDocument.removeEventListener(`pointerlockchange`,h),(n=this._domElement)==null||n.ownerDocument.removeEventListener(`pointerlockerror`,g),this.cancel()};let h=()=>{this._domElement&&this._domElement.ownerDocument.pointerLockElement===this._domElement||this.unlockPointer()},g=()=>{this.unlockPointer()};this._addAllEventListeners=e=>{this._domElement=e,this._domElement.style.touchAction=`none`,this._domElement.style.userSelect=`none`,this._domElement.style.webkitUserSelect=`none`,this._domElement.addEventListener(`pointerdown`,o),this._domElement.addEventListener(`pointercancel`,c),this._domElement.addEventListener(`wheel`,u,{passive:!1}),this._domElement.addEventListener(`contextmenu`,d)},this._removeAllEventListeners=()=>{this._domElement&&(this._domElement.style.touchAction=``,this._domElement.style.userSelect=``,this._domElement.style.webkitUserSelect=``,this._domElement.removeEventListener(`pointerdown`,o),this._domElement.removeEventListener(`pointercancel`,c),this._domElement.removeEventListener(`wheel`,u,{passive:!1}),this._domElement.removeEventListener(`contextmenu`,d),this._domElement.ownerDocument.removeEventListener(`pointermove`,s,{passive:!1}),this._domElement.ownerDocument.removeEventListener(`pointerup`,c),this._domElement.ownerDocument.removeEventListener(`pointerlockchange`,h),this._domElement.ownerDocument.removeEventListener(`pointerlockerror`,g))},this.cancel=()=>{this._state!==N.NONE&&(this._state=N.NONE,this._activePointers.length=0,m())},n&&this.connect(n),this.update(0)}get camera(){return this._camera}set camera(e){this._camera=e,this.updateCameraUp(),this._camera.updateProjectionMatrix(),this._updateNearPlaneCorners(),this._needsUpdate=!0}get enabled(){return this._enabled}set enabled(e){this._enabled=e,this._domElement&&(e?(this._domElement.style.touchAction=`none`,this._domElement.style.userSelect=`none`,this._domElement.style.webkitUserSelect=`none`):(this.cancel(),this._domElement.style.touchAction=``,this._domElement.style.userSelect=``,this._domElement.style.webkitUserSelect=``))}get active(){return!this._hasRested}get currentAction(){return this._state}get distance(){return this._spherical.radius}set distance(e){this._spherical.radius===e&&this._sphericalEnd.radius===e||(this._spherical.radius=e,this._sphericalEnd.radius=e,this._needsUpdate=!0)}get azimuthAngle(){return this._spherical.theta}set azimuthAngle(e){this._spherical.theta===e&&this._sphericalEnd.theta===e||(this._spherical.theta=e,this._sphericalEnd.theta=e,this._needsUpdate=!0)}get polarAngle(){return this._spherical.phi}set polarAngle(e){this._spherical.phi===e&&this._sphericalEnd.phi===e||(this._spherical.phi=e,this._sphericalEnd.phi=e,this._needsUpdate=!0)}get boundaryEnclosesCamera(){return this._boundaryEnclosesCamera}set boundaryEnclosesCamera(e){this._boundaryEnclosesCamera=e,this._needsUpdate=!0}set interactiveArea(e){this._interactiveArea.width=P(e.width,0,1),this._interactiveArea.height=P(e.height,0,1),this._interactiveArea.x=P(e.x,0,1-this._interactiveArea.width),this._interactiveArea.y=P(e.y,0,1-this._interactiveArea.height)}addEventListener(e,t){super.addEventListener(e,t)}removeEventListener(e,t){super.removeEventListener(e,t)}rotate(e,t,n=!1){return this.rotateTo(this._sphericalEnd.theta+e,this._sphericalEnd.phi+t,n)}rotateAzimuthTo(e,t=!1){return this.rotateTo(e,this._sphericalEnd.phi,t)}rotatePolarTo(e,t=!1){return this.rotateTo(this._sphericalEnd.theta,e,t)}rotateTo(e,t,n=!1){this._isUserControllingRotate=!1;let r=P(e,this.minAzimuthAngle,this.maxAzimuthAngle),i=P(t,this.minPolarAngle,this.maxPolarAngle);this._sphericalEnd.theta=r,this._sphericalEnd.phi=i,this._sphericalEnd.makeSafe(),this._needsUpdate=!0,n||(this._spherical.theta=this._sphericalEnd.theta,this._spherical.phi=this._sphericalEnd.phi);let a=!n||I(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&I(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold);return this._createOnRestPromise(a)}dolly(e,t=!1){return this.dollyTo(this._sphericalEnd.radius-e,t)}dollyTo(e,t=!1){return this._isUserControllingDolly=!1,this._lastDollyDirection=ga.NONE,this._changedDolly=0,this._dollyToNoClamp(P(e,this.minDistance,this.maxDistance),t)}_dollyToNoClamp(e,t=!1){let n=this._sphericalEnd.radius;if(this.colliderMeshes.length>=1){let t=this._collisionTest(),r=I(t,this._spherical.radius);if(!(n>e)&&r)return Promise.resolve();this._sphericalEnd.radius=Math.min(e,t)}else this._sphericalEnd.radius=e;this._needsUpdate=!0,t||(this._spherical.radius=this._sphericalEnd.radius);let r=!t||I(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(r)}dollyInFixed(e,t=!1){this._targetEnd.add(this._getCameraDirection(za).multiplyScalar(e)),t||this._target.copy(this._targetEnd);let n=!t||I(this._target.x,this._targetEnd.x,this.restThreshold)&&I(this._target.y,this._targetEnd.y,this.restThreshold)&&I(this._target.z,this._targetEnd.z,this.restThreshold);return this._createOnRestPromise(n)}zoom(e,t=!1){return this.zoomTo(this._zoomEnd+e,t)}zoomTo(e,t=!1){this._isUserControllingZoom=!1,this._zoomEnd=P(e,this.minZoom,this.maxZoom),this._needsUpdate=!0,t||(this._zoom=this._zoomEnd);let n=!t||I(this._zoom,this._zoomEnd,this.restThreshold);return this._changedZoom=0,this._createOnRestPromise(n)}pan(e,t,n=!1){return console.warn("`pan` has been renamed to `truck`"),this.truck(e,t,n)}truck(e,t,n=!1){this._camera.updateMatrix(),Ba.setFromMatrixColumn(this._camera.matrix,0),Va.setFromMatrixColumn(this._camera.matrix,1),Ba.multiplyScalar(e),Va.multiplyScalar(-t);let r=R.copy(Ba).add(Va),i=z.copy(this._targetEnd).add(r);return this.moveTo(i.x,i.y,i.z,n)}forward(e,t=!1){R.setFromMatrixColumn(this._camera.matrix,0),R.crossVectors(this._camera.up,R),R.multiplyScalar(e);let n=z.copy(this._targetEnd).add(R);return this.moveTo(n.x,n.y,n.z,t)}elevate(e,t=!1){return R.copy(this._camera.up).multiplyScalar(e),this.moveTo(this._targetEnd.x+R.x,this._targetEnd.y+R.y,this._targetEnd.z+R.z,t)}moveTo(e,t,n,r=!1){this._isUserControllingTruck=!1;let i=R.set(e,t,n).sub(this._targetEnd);this._encloseToBoundary(this._targetEnd,i,this.boundaryFriction),this._needsUpdate=!0,r||this._target.copy(this._targetEnd);let a=!r||I(this._target.x,this._targetEnd.x,this.restThreshold)&&I(this._target.y,this._targetEnd.y,this.restThreshold)&&I(this._target.z,this._targetEnd.z,this.restThreshold);return this._createOnRestPromise(a)}lookInDirectionOf(e,t,n,r=!1){let i=R.set(e,t,n).sub(this._targetEnd).normalize().multiplyScalar(-this._sphericalEnd.radius).add(this._targetEnd);return this.setPosition(i.x,i.y,i.z,r)}fitToBox(e,t,{cover:n=!1,paddingLeft:r=0,paddingRight:i=0,paddingBottom:a=0,paddingTop:o=0}={}){let s=[],c=e.isBox3?qa.copy(e):qa.setFromObject(e);c.isEmpty()&&(console.warn(`camera-controls: fitTo() cannot be used with an empty box. Aborting`),Promise.resolve());let l=Ca(this._sphericalEnd.theta,ba),u=Ca(this._sphericalEnd.phi,ba);s.push(this.rotateTo(l,u,t));let d=R.setFromSpherical(this._sphericalEnd).normalize(),f=Xa.setFromUnitVectors(d,Ia),p=I(Math.abs(d.y),1);p&&f.multiply(Za.setFromAxisAngle(Fa,l)),f.multiply(this._yAxisUpSpaceInverse);let m=Ja.makeEmpty();z.copy(c.min).applyQuaternion(f),m.expandByPoint(z),z.copy(c.min).setX(c.max.x).applyQuaternion(f),m.expandByPoint(z),z.copy(c.min).setY(c.max.y).applyQuaternion(f),m.expandByPoint(z),z.copy(c.max).setZ(c.min.z).applyQuaternion(f),m.expandByPoint(z),z.copy(c.min).setZ(c.max.z).applyQuaternion(f),m.expandByPoint(z),z.copy(c.max).setY(c.min.y).applyQuaternion(f),m.expandByPoint(z),z.copy(c.max).setX(c.min.x).applyQuaternion(f),m.expandByPoint(z),z.copy(c.max).applyQuaternion(f),m.expandByPoint(z),m.min.x-=r,m.min.y-=a,m.max.x+=i,m.max.y+=o,f.setFromUnitVectors(Ia,d),p&&f.premultiply(Za.invert()),f.premultiply(this._yAxisUpSpace);let h=m.getSize(R),g=m.getCenter(z).applyQuaternion(f);if(_a(this._camera)){let e=this.getDistanceToFitBox(h.x,h.y,h.z,n);s.push(this.moveTo(g.x,g.y,g.z,t)),s.push(this.dollyTo(e,t)),s.push(this.setFocalOffset(0,0,0,t))}else if(va(this._camera)){let e=this._camera,r=e.right-e.left,i=e.top-e.bottom,a=n?Math.max(r/h.x,i/h.y):Math.min(r/h.x,i/h.y);s.push(this.moveTo(g.x,g.y,g.z,t)),s.push(this.zoomTo(a,t)),s.push(this.setFocalOffset(0,0,0,t))}return Promise.all(s)}fitToSphere(t,n){let r=[],i=`isObject3D`in t?e.createBoundingSphere(t,Ya):Ya.copy(t);if(r.push(this.moveTo(i.center.x,i.center.y,i.center.z,n)),_a(this._camera)){let e=this.getDistanceToFitSphere(i.radius);r.push(this.dollyTo(e,n))}else if(va(this._camera)){let e=this._camera.right-this._camera.left,t=this._camera.top-this._camera.bottom,a=2*i.radius,o=Math.min(e/a,t/a);r.push(this.zoomTo(o,n))}return r.push(this.setFocalOffset(0,0,0,n)),Promise.all(r)}setLookAt(e,t,n,r,i,a,o=!1){this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._lastDollyDirection=ga.NONE,this._changedDolly=0;let s=z.set(r,i,a),c=R.set(e,t,n);this._targetEnd.copy(s),this._sphericalEnd.setFromVector3(c.sub(s).applyQuaternion(this._yAxisUpSpace)),this.normalizeRotations(),this._needsUpdate=!0,o||(this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd));let l=!o||I(this._target.x,this._targetEnd.x,this.restThreshold)&&I(this._target.y,this._targetEnd.y,this.restThreshold)&&I(this._target.z,this._targetEnd.z,this.restThreshold)&&I(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&I(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold)&&I(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(l)}lerpLookAt(e,t,n,r,i,a,o,s,c,l,u,d,f,p=!1){this._isUserControllingRotate=!1,this._isUserControllingDolly=!1,this._isUserControllingTruck=!1,this._lastDollyDirection=ga.NONE,this._changedDolly=0;let m=R.set(r,i,a),h=z.set(e,t,n);Ga.setFromVector3(h.sub(m).applyQuaternion(this._yAxisUpSpace));let g=Ra.set(l,u,d),_=z.set(o,s,c);Ka.setFromVector3(_.sub(g).applyQuaternion(this._yAxisUpSpace)),this._targetEnd.copy(m.lerp(g,f));let v=Ka.theta-Ga.theta,y=Ka.phi-Ga.phi,ee=Ka.radius-Ga.radius;this._sphericalEnd.set(Ga.radius+ee*f,Ga.phi+y*f,Ga.theta+v*f),this.normalizeRotations(),this._needsUpdate=!0,p||(this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd));let te=!p||I(this._target.x,this._targetEnd.x,this.restThreshold)&&I(this._target.y,this._targetEnd.y,this.restThreshold)&&I(this._target.z,this._targetEnd.z,this.restThreshold)&&I(this._spherical.theta,this._sphericalEnd.theta,this.restThreshold)&&I(this._spherical.phi,this._sphericalEnd.phi,this.restThreshold)&&I(this._spherical.radius,this._sphericalEnd.radius,this.restThreshold);return this._createOnRestPromise(te)}setPosition(e,t,n,r=!1){return this.setLookAt(e,t,n,this._targetEnd.x,this._targetEnd.y,this._targetEnd.z,r)}setTarget(e,t,n,r=!1){let i=this.getPosition(R),a=this.setLookAt(i.x,i.y,i.z,e,t,n,r);return this._sphericalEnd.phi=P(this._sphericalEnd.phi,this.minPolarAngle,this.maxPolarAngle),a}setFocalOffset(e,t,n,r=!1){this._isUserControllingOffset=!1,this._focalOffsetEnd.set(e,t,n),this._needsUpdate=!0,r||this._focalOffset.copy(this._focalOffsetEnd);let i=!r||I(this._focalOffset.x,this._focalOffsetEnd.x,this.restThreshold)&&I(this._focalOffset.y,this._focalOffsetEnd.y,this.restThreshold)&&I(this._focalOffset.z,this._focalOffsetEnd.z,this.restThreshold);return this._createOnRestPromise(i)}setOrbitPoint(e,t,n){this._camera.updateMatrixWorld(),Ba.setFromMatrixColumn(this._camera.matrixWorldInverse,0),Va.setFromMatrixColumn(this._camera.matrixWorldInverse,1),Ha.setFromMatrixColumn(this._camera.matrixWorldInverse,2);let r=R.set(e,t,n),i=r.distanceTo(this._camera.position),a=r.sub(this._camera.position);Ba.multiplyScalar(a.x),Va.multiplyScalar(a.y),Ha.multiplyScalar(a.z),R.copy(Ba).add(Va).add(Ha),R.z+=i,this.dollyTo(i,!1),this.setFocalOffset(-R.x,R.y,-R.z,!1),this.moveTo(e,t,n,!1)}setBoundary(e){e?(this._boundary.copy(e),this._boundary.clampPoint(this._targetEnd,this._targetEnd),this._needsUpdate=!0):(this._boundary.min.set(-1/0,-1/0,-1/0),this._boundary.max.set(1/0,1/0,1/0),this._needsUpdate=!0)}setViewport(e,t,n,r){e===null?this._viewport=null:(this._viewport=this._viewport||new L.Vector4,typeof e==`number`?this._viewport.set(e,t,n,r):this._viewport.copy(e))}getDistanceToFitBox(e,t,n,r=!1){if(ka(this._camera,`getDistanceToFitBox`))return this._spherical.radius;let i=e/t,a=this._camera.getEffectiveFOV()*Sa,o=this._camera.aspect;return((r?i>o:i<o)?t:e/o)*.5/Math.tan(a*.5)+n*.5}getDistanceToFitSphere(e){if(ka(this._camera,`getDistanceToFitSphere`))return this._spherical.radius;let t=this._camera.getEffectiveFOV()*Sa,n=Math.atan(Math.tan(t*.5)*this._camera.aspect)*2,r=1<this._camera.aspect?t:n;return e/Math.sin(r*.5)}getTarget(e,t=!0){return(e&&e.isVector3?e:new L.Vector3).copy(t?this._targetEnd:this._target)}getPosition(e,t=!0){return(e&&e.isVector3?e:new L.Vector3).setFromSpherical(t?this._sphericalEnd:this._spherical).applyQuaternion(this._yAxisUpSpaceInverse).add(t?this._targetEnd:this._target)}getSpherical(e,t=!0){return(e||new L.Spherical).copy(t?this._sphericalEnd:this._spherical)}getFocalOffset(e,t=!0){return(e&&e.isVector3?e:new L.Vector3).copy(t?this._focalOffsetEnd:this._focalOffset)}normalizeRotations(){this._sphericalEnd.theta=this._sphericalEnd.theta%ya,this._sphericalEnd.theta<0&&(this._sphericalEnd.theta+=ya),this._spherical.theta+=ya*Math.round((this._sphericalEnd.theta-this._spherical.theta)/ya)}stop(){this._focalOffset.copy(this._focalOffsetEnd),this._target.copy(this._targetEnd),this._spherical.copy(this._sphericalEnd),this._zoom=this._zoomEnd}reset(e=!1){if(!I(this._camera.up.x,this._cameraUp0.x)||!I(this._camera.up.y,this._cameraUp0.y)||!I(this._camera.up.z,this._cameraUp0.z)){this._camera.up.copy(this._cameraUp0);let e=this.getPosition(R);this.updateCameraUp(),this.setPosition(e.x,e.y,e.z)}let t=[this.setLookAt(this._position0.x,this._position0.y,this._position0.z,this._target0.x,this._target0.y,this._target0.z,e),this.setFocalOffset(this._focalOffset0.x,this._focalOffset0.y,this._focalOffset0.z,e),this.zoomTo(this._zoom0,e)];return Promise.all(t)}saveState(){this._cameraUp0.copy(this._camera.up),this.getTarget(this._target0),this.getPosition(this._position0),this._zoom0=this._zoom,this._focalOffset0.copy(this._focalOffset)}updateCameraUp(){this._yAxisUpSpace.setFromUnitVectors(this._camera.up,Fa),this._yAxisUpSpaceInverse.copy(this._yAxisUpSpace).invert()}applyCameraUp(){let e=R.subVectors(this._target,this._camera.position).normalize(),t=z.crossVectors(e,this._camera.up);this._camera.up.crossVectors(t,e).normalize(),this._camera.updateMatrixWorld();let n=this.getPosition(R);this.updateCameraUp(),this.setPosition(n.x,n.y,n.z)}update(e){let t=this._sphericalEnd.theta-this._spherical.theta,n=this._sphericalEnd.phi-this._spherical.phi,r=this._sphericalEnd.radius-this._spherical.radius,i=Ua.subVectors(this._targetEnd,this._target),a=Wa.subVectors(this._focalOffsetEnd,this._focalOffset),o=this._zoomEnd-this._zoom;if(F(t))this._thetaVelocity.value=0,this._spherical.theta=this._sphericalEnd.theta;else{let t=this._isUserControllingRotate?this.draggingSmoothTime:this.smoothTime;this._spherical.theta=Ea(this._spherical.theta,this._sphericalEnd.theta,this._thetaVelocity,t,1/0,e),this._needsUpdate=!0}if(F(n))this._phiVelocity.value=0,this._spherical.phi=this._sphericalEnd.phi;else{let t=this._isUserControllingRotate?this.draggingSmoothTime:this.smoothTime;this._spherical.phi=Ea(this._spherical.phi,this._sphericalEnd.phi,this._phiVelocity,t,1/0,e),this._needsUpdate=!0}if(F(r))this._radiusVelocity.value=0,this._spherical.radius=this._sphericalEnd.radius;else{let t=this._isUserControllingDolly?this.draggingSmoothTime:this.smoothTime;this._spherical.radius=Ea(this._spherical.radius,this._sphericalEnd.radius,this._radiusVelocity,t,this.maxSpeed,e),this._needsUpdate=!0}if(F(i.x)&&F(i.y)&&F(i.z))this._targetVelocity.set(0,0,0),this._target.copy(this._targetEnd);else{let t=this._isUserControllingTruck?this.draggingSmoothTime:this.smoothTime;Da(this._target,this._targetEnd,this._targetVelocity,t,this.maxSpeed,e,this._target),this._needsUpdate=!0}if(F(a.x)&&F(a.y)&&F(a.z))this._focalOffsetVelocity.set(0,0,0),this._focalOffset.copy(this._focalOffsetEnd);else{let t=this._isUserControllingOffset?this.draggingSmoothTime:this.smoothTime;Da(this._focalOffset,this._focalOffsetEnd,this._focalOffsetVelocity,t,this.maxSpeed,e,this._focalOffset),this._needsUpdate=!0}if(F(o))this._zoomVelocity.value=0,this._zoom=this._zoomEnd;else{let t=this._isUserControllingZoom?this.draggingSmoothTime:this.smoothTime;this._zoom=Ea(this._zoom,this._zoomEnd,this._zoomVelocity,t,1/0,e)}if(this.dollyToCursor){if(_a(this._camera)&&this._changedDolly!==0){let e=this._spherical.radius-this._lastDistance,t=this._camera,n=this._getCameraDirection(za),r=R.copy(n).cross(t.up).normalize();r.lengthSq()===0&&(r.x=1);let i=z.crossVectors(r,n),a=this._sphericalEnd.radius*Math.tan(t.getEffectiveFOV()*Sa*.5),o=(this._sphericalEnd.radius-e-this._sphericalEnd.radius)/this._sphericalEnd.radius,s=Ra.copy(this._targetEnd).add(r.multiplyScalar(this._dollyControlCoord.x*a*t.aspect)).add(i.multiplyScalar(this._dollyControlCoord.y*a)),c=R.copy(this._targetEnd).lerp(s,o),l=this._lastDollyDirection===ga.IN&&this._spherical.radius<=this.minDistance,u=this._lastDollyDirection===ga.OUT&&this.maxDistance<=this._spherical.radius;if(this.infinityDolly&&(l||u)){this._sphericalEnd.radius-=e,this._spherical.radius-=e;let t=z.copy(n).multiplyScalar(-e);c.add(t)}this._boundary.clampPoint(c,c);let d=z.subVectors(c,this._targetEnd);this._targetEnd.copy(c),this._target.add(d),this._changedDolly-=e,F(this._changedDolly)&&(this._changedDolly=0)}else if(va(this._camera)&&this._changedZoom!==0){let e=this._zoom-this._lastZoom,t=this._camera,n=R.set(this._dollyControlCoord.x,this._dollyControlCoord.y,(t.near+t.far)/(t.near-t.far)).unproject(t),r=z.set(0,0,-1).applyQuaternion(t.quaternion),i=Ra.copy(n).add(r.multiplyScalar(-n.dot(t.up))),a=-(this._zoom-e-this._zoom)/this._zoom,o=this._getCameraDirection(za),s=this._targetEnd.dot(o),c=R.copy(this._targetEnd).lerp(i,a),l=c.dot(o),u=o.multiplyScalar(l-s);c.sub(u),this._boundary.clampPoint(c,c);let d=z.subVectors(c,this._targetEnd);this._targetEnd.copy(c),this._target.add(d),this._changedZoom-=e,F(this._changedZoom)&&(this._changedZoom=0)}}this._camera.zoom!==this._zoom&&(this._camera.zoom=this._zoom,this._camera.updateProjectionMatrix(),this._updateNearPlaneCorners(),this._needsUpdate=!0),this._dragNeedsUpdate=!0;let s=this._collisionTest();this._spherical.radius=Math.min(this._spherical.radius,s),this._spherical.makeSafe(),this._camera.position.setFromSpherical(this._spherical).applyQuaternion(this._yAxisUpSpaceInverse).add(this._target),this._camera.lookAt(this._target),F(this._focalOffset.x)&&F(this._focalOffset.y)&&F(this._focalOffset.z)||(this._camera.updateMatrixWorld(),Ba.setFromMatrixColumn(this._camera.matrix,0),Va.setFromMatrixColumn(this._camera.matrix,1),Ha.setFromMatrixColumn(this._camera.matrix,2),Ba.multiplyScalar(this._focalOffset.x),Va.multiplyScalar(-this._focalOffset.y),Ha.multiplyScalar(this._focalOffset.z),R.copy(Ba).add(Va).add(Ha),this._camera.position.add(R)),this._boundaryEnclosesCamera&&this._encloseToBoundary(this._camera.position.copy(this._target),R.setFromSpherical(this._spherical).applyQuaternion(this._yAxisUpSpaceInverse),1);let c=this._needsUpdate;return c&&!this._updatedLastTime?(this._hasRested=!1,this.dispatchEvent({type:`wake`}),this.dispatchEvent({type:`update`})):c?(this.dispatchEvent({type:`update`}),F(t,this.restThreshold)&&F(n,this.restThreshold)&&F(r,this.restThreshold)&&F(i.x,this.restThreshold)&&F(i.y,this.restThreshold)&&F(i.z,this.restThreshold)&&F(a.x,this.restThreshold)&&F(a.y,this.restThreshold)&&F(a.z,this.restThreshold)&&F(o,this.restThreshold)&&!this._hasRested&&(this._hasRested=!0,this.dispatchEvent({type:`rest`}))):!c&&this._updatedLastTime&&this.dispatchEvent({type:`sleep`}),this._lastDistance=this._spherical.radius,this._lastZoom=this._zoom,this._updatedLastTime=c,this._needsUpdate=!1,c}toJSON(){return JSON.stringify({enabled:this._enabled,minDistance:this.minDistance,maxDistance:wa(this.maxDistance),minZoom:this.minZoom,maxZoom:wa(this.maxZoom),minPolarAngle:this.minPolarAngle,maxPolarAngle:wa(this.maxPolarAngle),minAzimuthAngle:wa(this.minAzimuthAngle),maxAzimuthAngle:wa(this.maxAzimuthAngle),smoothTime:this.smoothTime,draggingSmoothTime:this.draggingSmoothTime,dollySpeed:this.dollySpeed,truckSpeed:this.truckSpeed,dollyToCursor:this.dollyToCursor,verticalDragToForward:this.verticalDragToForward,target:this._targetEnd.toArray(),position:R.setFromSpherical(this._sphericalEnd).add(this._targetEnd).toArray(),zoom:this._zoomEnd,focalOffset:this._focalOffsetEnd.toArray(),target0:this._target0.toArray(),position0:this._position0.toArray(),zoom0:this._zoom0,focalOffset0:this._focalOffset0.toArray()})}fromJSON(e,t=!1){let n=JSON.parse(e);this.enabled=n.enabled,this.minDistance=n.minDistance,this.maxDistance=Ta(n.maxDistance),this.minZoom=n.minZoom,this.maxZoom=Ta(n.maxZoom),this.minPolarAngle=n.minPolarAngle,this.maxPolarAngle=Ta(n.maxPolarAngle),this.minAzimuthAngle=Ta(n.minAzimuthAngle),this.maxAzimuthAngle=Ta(n.maxAzimuthAngle),this.smoothTime=n.smoothTime,this.draggingSmoothTime=n.draggingSmoothTime,this.dollySpeed=n.dollySpeed,this.truckSpeed=n.truckSpeed,this.dollyToCursor=n.dollyToCursor,this.verticalDragToForward=n.verticalDragToForward,this._target0.fromArray(n.target0),this._position0.fromArray(n.position0),this._zoom0=n.zoom0,this._focalOffset0.fromArray(n.focalOffset0),this.moveTo(n.target[0],n.target[1],n.target[2],t),Ga.setFromVector3(R.fromArray(n.position).sub(this._targetEnd).applyQuaternion(this._yAxisUpSpace)),this.rotateTo(Ga.theta,Ga.phi,t),this.dollyTo(Ga.radius,t),this.zoomTo(n.zoom,t),this.setFocalOffset(n.focalOffset[0],n.focalOffset[1],n.focalOffset[2],t),this._needsUpdate=!0}connect(e){this._domElement?console.warn(`camera-controls is already connected.`):(e.setAttribute(`data-camera-controls-version`,ja),this._addAllEventListeners(e),this._getClientRect(this._elementRect))}disconnect(){this.cancel(),this._removeAllEventListeners(),this._domElement&&=(this._domElement.removeAttribute(`data-camera-controls-version`),void 0)}dispose(){this.removeAllEventListeners(),this.disconnect()}_getTargetDirection(e){return e.setFromSpherical(this._spherical).divideScalar(this._spherical.radius).applyQuaternion(this._yAxisUpSpaceInverse)}_getCameraDirection(e){return this._getTargetDirection(e).negate()}_findPointerById(e){return this._activePointers.find(t=>t.pointerId===e)}_findPointerByMouseButton(e){return this._activePointers.find(t=>t.mouseButton===e)}_disposePointer(e){this._activePointers.splice(this._activePointers.indexOf(e),1)}_encloseToBoundary(e,t,n){let r=t.lengthSq();if(r===0)return e;let i=z.copy(t).add(e),a=this._boundary.clampPoint(i,Ra).sub(i),o=a.lengthSq();if(o===0)return e.add(t);if(o===r)return e;if(n===0)return e.add(t).add(a);{let r=1+n*o/t.dot(a);return e.add(z.copy(t).multiplyScalar(r)).add(a.multiplyScalar(1-n))}}_updateNearPlaneCorners(){if(_a(this._camera)){let e=this._camera,t=e.near,n=e.getEffectiveFOV()*Sa,r=Math.tan(n*.5)*t,i=r*e.aspect;this._nearPlaneCorners[0].set(-i,-r,0),this._nearPlaneCorners[1].set(i,-r,0),this._nearPlaneCorners[2].set(i,r,0),this._nearPlaneCorners[3].set(-i,r,0)}else if(va(this._camera)){let e=this._camera,t=1/e.zoom,n=e.left*t,r=e.right*t,i=e.top*t,a=e.bottom*t;this._nearPlaneCorners[0].set(n,i,0),this._nearPlaneCorners[1].set(r,i,0),this._nearPlaneCorners[2].set(r,a,0),this._nearPlaneCorners[3].set(n,a,0)}}_collisionTest(){let e=1/0;if(!(this.colliderMeshes.length>=1)||ka(this._camera,`_collisionTest`))return e;let t=this._getTargetDirection(za);Qa.lookAt(Pa,t,this._camera.up);for(let n=0;n<4;n++){let r=z.copy(this._nearPlaneCorners[n]);r.applyMatrix4(Qa);let i=Ra.addVectors(this._target,r);B.set(i,t),B.far=this._spherical.radius+1;let a=B.intersectObjects(this.colliderMeshes);a.length!==0&&a[0].distance<e&&(e=a[0].distance)}return e}_getClientRect(e){if(!this._domElement)return;let t=this._domElement.getBoundingClientRect();return e.x=t.left,e.y=t.top,this._viewport?(e.x+=this._viewport.x,e.y+=t.height-this._viewport.w-this._viewport.y,e.width=this._viewport.z,e.height=this._viewport.w):(e.width=t.width,e.height=t.height),e}_createOnRestPromise(e){return e?Promise.resolve():(this._hasRested=!1,this.dispatchEvent({type:`transitionstart`}),new Promise(e=>{let t=()=>{this.removeEventListener(`rest`,t),e()};this.addEventListener(`rest`,t)}))}_addAllEventListeners(e){}_removeAllEventListeners(){}get dampingFactor(){return console.warn(`.dampingFactor has been deprecated. use smoothTime (in seconds) instead.`),0}set dampingFactor(e){console.warn(`.dampingFactor has been deprecated. use smoothTime (in seconds) instead.`)}get draggingDampingFactor(){return console.warn(`.draggingDampingFactor has been deprecated. use draggingSmoothTime (in seconds) instead.`),0}set draggingDampingFactor(e){console.warn(`.draggingDampingFactor has been deprecated. use draggingSmoothTime (in seconds) instead.`)}static createBoundingSphere(e,t=new L.Sphere){let n=t,r=n.center;qa.makeEmpty(),e.traverseVisible(e=>{e.isMesh&&qa.expandByObject(e)}),qa.getCenter(r);let i=0;return e.traverseVisible(e=>{if(!e.isMesh)return;let t=e,n=t.geometry.clone();n.applyMatrix4(t.matrixWorld);let a=n.attributes.position;for(let e=0,t=a.count;e<t;e++)R.fromBufferAttribute(a,e),i=Math.max(i,r.distanceToSquared(R))}),n.radius=Math.sqrt(i),n}};function eo(e){var t=e,{smoothTime:n=.05}=t,r=ze(t,[`smoothTime`]);$a.install({THREE:te}),Kn({CameraControls:$a});let i=_n(e=>e.camera),a=_n(e=>e.gl),o=ha(r),[s,c]=(0,T.useState)(!1);return(0,T.useEffect)(()=>{let e=o.current;if(!e)return;let{type:t,onCameraUpdate:n}=r||{};if(!n)return;let i=e=>Math.round(e*180/Math.PI),a=()=>({cAzimuthAngle:i(e.azimuthAngle),cPolarAngle:i(e.polarAngle)}),s=()=>{let n={};if(t===`sphere`){let t=e?.zoom;if(Number.isFinite(t))n.cameraZoom=Number(t.toFixed(2));else{let t=e?.camera?.zoom;Number.isFinite(t)&&(n.cameraZoom=Number(t.toFixed(2)))}}else Number.isFinite(e.distance)&&(n.cDistance=Number(e.distance.toFixed(2)));return n},l=()=>{c(!0)},u=()=>{c(!1),n(w(w({},a()),s()))};return e.addEventListener(`controlstart`,l),e.addEventListener(`rest`,u),()=>{e.removeEventListener(`controlstart`,l),e.removeEventListener(`rest`,u)}},[o,r]),(0,C.jsx)(`cameraControls`,{ref:o,args:[i,a.domElement],smoothTime:s?0:n,zoomSpeed:10,dollySpeed:5,maxDistance:1e3,restThreshold:.01,mouseButtons:{left:$a.ACTION.ROTATE,middle:r.type===`sphere`?$a.ACTION.ZOOM:$a.ACTION.DOLLY,right:$a.ACTION.NONE,wheel:r.type===`sphere`?$a.ACTION.ZOOM:$a.ACTION.DOLLY},touches:{one:$a.ACTION.ROTATE,two:$a.ACTION.NONE,three:$a.ACTION.NONE}})}function to(e){return(0,C.jsx)(C.Fragment,{children:(0,C.jsx)(eo,w({},e))})}var no=class extends se{constructor(e){super(e),this.type=m}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.RGBELoader: Read Error: `+(t||``));case 2:throw Error(`THREE.RGBELoader: Write Error: `+(t||``));case 3:throw Error(`THREE.RGBELoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.RGBELoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s+=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(n!==!1&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),l!==!1;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=d.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=d.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=d.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=d.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,f=c.height,p=i(s.subarray(s.pos),l,f),h,g,_;switch(this.type){case u:_=p.length/4;let e=new Float32Array(_*4);for(let t=0;t<_;t++)a(p,t*4,e,t*4);h=e,g=u;break;case m:_=p.length/4;let t=new Uint16Array(_*4);for(let e=0;e<_;e++)o(p,e*4,t,e*4);h=t,g=m;break;default:throw Error(`THREE.RGBELoader: Unsupported type: `+this.type)}return{width:l,height:f,data:h,header:c.string,gamma:c.gamma,exposure:c.exposure,type:g}}setDataType(e){return this.type=e,this}load(e,t,n,r){function i(e,n){switch(e.type){case u:case m:`colorSpace`in e?e.colorSpace=`srgb-linear`:e.encoding=3e3,e.minFilter=ge,e.magFilter=ge,e.generateMipmaps=!1,e.flipY=!0}t&&t(e,n)}return super.load(e,i,n,r)}};new le,new S,parseInt(`187`.replace(/\D+/g,``)),new i,new S,new S,new i,new i,new i,new S,new ce,new de,new S,new le,new oe,new i;function ro(e,{path:t}){return Sn(no,e,e=>e.setPath(t))}function io(e=!0,t=.1,n=`0px`){let[r,i]=(0,T.useState)(!e),a=(0,T.useRef)(null);return(0,T.useEffect)(()=>{if(!e)return;let r=new IntersectionObserver(([e])=>{i(e.isIntersecting)},{threshold:t,rootMargin:n});return a.current&&r.observe(a.current),()=>r.disconnect()},[e,t,n]),{isInView:r,containerRef:a}}var ao=(0,T.createContext)({}),oo=()=>(0,T.useContext)(ao);function so({children:e,style:t={},pixelDensity:n=1,fov:r=45,pointerEvents:i,className:a,envBasePath:o,lazyLoad:s=!0,threshold:c=.1,rootMargin:l=`0px`,preserveDrawingBuffer:u,powerPreference:d}){let{isInView:f,containerRef:p}=io(s,c,l),m=(0,T.useMemo)(()=>({envBasePath:o}),[o]);return co(),(0,C.jsx)(`div`,{ref:p,style:w({width:`100%`,height:`100%`},t),children:(!s||f)&&(0,C.jsx)(ao.Provider,{value:m,children:(0,C.jsx)(Zr,Re(w({id:`gradientCanvas`,style:{pointerEvents:i},resize:{offsetSize:!0},className:a},fa(n,r,{preserveDrawingBuffer:u,powerPreference:d})),{children:e}),n+r)})})}function co(){(0,T.useEffect)(()=>{pe.uv2_pars_vertex=``,pe.uv2_vertex=``,pe.uv2_pars_fragment=``,pe.encodings_fragment=``},[])}var lo=e=>e.current&&e.current.isScene,uo=e=>lo(e)?e.current:e;function fo({background:e=!1,envPreset:t}){let{envBasePath:n}=oo(),r=n||`https://ruucm.github.io/shadergradient/ui@0.0.0/assets/hdr/`,i={city:ro(`city.hdr`,{path:r}),dawn:ro(`dawn.hdr`,{path:r}),lobby:ro(`lobby.hdr`,{path:r})}[t],a=_n(e=>e.scene);T.useLayoutEffect(()=>{if(i){let t=uo(a);t.background;let n=t.environment;return e!==`only`&&(t.environment=i),e&&(t.background=i),()=>{e!==`only`&&(t.environment=n),e&&(t.background=`black`)}}},[a,i,e]);let o=i;return o.mapping=303,null}function po({lightType:e,brightness:t,envPreset:n}){return(0,C.jsxs)(C.Fragment,{children:[e===`3d`&&(0,C.jsx)(`ambientLight`,{intensity:(t||1)*Math.PI}),e===`env`&&(0,C.jsx)(T.Suspense,{fallback:(0,C.jsx)(mo,{}),children:(0,C.jsx)(fo,{envPreset:n,background:!1,loadingCallback:()=>{}})})]})}function mo(){return(0,C.jsx)(`ambientLight`,{intensity:.4})}function ho(e,t){let n=_n(e=>e.pointer),[r]=T.useState(()=>{let r=new h;return t&&O(r,t,{}),function(t,i){r.setFromCamera(n,e instanceof ue?e:e.current);let a=this.constructor.prototype.raycast.bind(this);a&&a(r,i)}});return r}function go(e,t,n){let{gl:r,size:i,viewport:a}=_n(),o=typeof e==`number`?e:i.width*a.dpr,s=typeof t==`number`?t:i.height*a.dpr,c=(typeof e==`number`?n:e)||{},{samples:l}=c,u=ze(c,[`samples`]),d=T.useMemo(()=>{let e;return e=new f(o,s,w({minFilter:ge,magFilter:ge,encoding:r.outputEncoding,type:m},u)),e.samples=l,e},[]);return T.useLayoutEffect(()=>{d.setSize(o,s),l&&(d.samples=l)},[l,d,o,s]),T.useEffect(()=>()=>d.dispose(),[]),d}function _o(e,t){if(typeof e==`function`)return e(t);e&&(e.current=t)}function vo(e){return t=>{for(let n of e)_o(n,t)}}var yo=e=>typeof e==`function`,bo=T.forwardRef((e,t)=>{var n=e,{envMap:r,resolution:i=256,frames:a=1/0,children:o,makeDefault:s}=n,c=ze(n,[`envMap`,`resolution`,`frames`,`children`,`makeDefault`]);let l=_n(({set:e})=>e),u=_n(({camera:e})=>e),d=_n(({size:e})=>e),f=T.useRef(null),p=T.useRef(null),m=go(i);T.useLayoutEffect(()=>{c.manual||f.current.updateProjectionMatrix()},[d,c]),T.useLayoutEffect(()=>{f.current.updateProjectionMatrix()}),T.useLayoutEffect(()=>{if(s){let e=u;return l(()=>({camera:f.current})),()=>l(()=>({camera:e}))}},[f,s,l]);let h=0,g=null,_=yo(o);return vn(e=>{_&&(a===1/0||h<a)&&(p.current.visible=!1,e.gl.setRenderTarget(m),g=e.scene.background,r&&(e.scene.background=r),e.gl.render(e.scene,f.current),e.scene.background=g,e.gl.setRenderTarget(null),p.current.visible=!0,h++)}),(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`orthographicCamera`,Re(w({left:d.width/-2,right:d.width/2,top:d.height/2,bottom:d.height/-2,ref:vo([f,t])},c),{children:!_&&o})),(0,C.jsx)(`group`,{ref:p,children:_&&o(m.texture)})]})}),xo=T.createContext({}),V=()=>T.useContext(xo),So=2*Math.PI,Co=new _,wo=new ce,[To,Eo]=[new ee,new ee],Do=new S,Oo=new S,ko=e=>`minPolarAngle`in e,Ao=({alignment:e=`bottom-right`,margin:t=[80,80],renderPriority:n=0,autoClear:i=!0,onUpdate:a,onTarget:o,children:s})=>{let c=_n(({size:e})=>e),l=_n(({camera:e})=>e),u=_n(({controls:e})=>e),d=_n(({gl:e})=>e),f=_n(({scene:e})=>e),p=_n(({invalidate:e})=>e),m=T.useRef(),h=T.useRef(),g=T.useRef(null),[_]=T.useState(()=>new r),v=T.useRef(!1),y=T.useRef(0),ee=T.useRef(new S(0,0,0)),te=T.useRef(new S(0,0,0));T.useEffect(()=>{te.current.copy(l.up)},[l]);let ne=T.useCallback(e=>{v.current=!0,(u||o)&&(ee.current=u?.target||o?.()),y.current=l.position.distanceTo(Do),To.copy(l.quaternion),Oo.copy(e).multiplyScalar(y.current).add(Do),Co.lookAt(Oo),Eo.copy(Co.quaternion),p()},[u,l,o,p]);T.useEffect(()=>(f.background&&(m.current=f.background,f.background=null,_.background=m.current),()=>{m.current&&(f.background=m.current)}),[]),vn((e,t)=>{var n;if(g.current&&h.current){if(v.current){if(To.angleTo(Eo)<.01)v.current=!1,ko(u)&&l.up.copy(te.current);else{let e=t*So;To.rotateTowards(Eo,e),l.position.set(0,0,1).applyQuaternion(To).multiplyScalar(y.current).add(ee.current),l.up.set(0,1,0).applyQuaternion(To).normalize(),l.quaternion.copy(To),a?a():u&&u.update(),p()}}wo.copy(l.matrix).invert(),(n=h.current)==null||n.quaternion.setFromRotationMatrix(wo),i&&(d.autoClear=!1),d.clearDepth(),d.render(_,g.current)}},n);let re=ho(g),b=T.useMemo(()=>({tweenCamera:ne,raycast:re}),[ne]),[x,ie]=t,ae=e.endsWith(`-center`)?0:e.endsWith(`-left`)?-c.width/2+x:c.width/2-x,oe=e.startsWith(`center-`)?0:e.startsWith(`top-`)?c.height/2-ie:-c.height/2+ie;return Lr((0,C.jsxs)(xo.Provider,{value:b,children:[(0,C.jsx)(bo,{ref:g,position:[0,0,200]}),(0,C.jsx)(`group`,{ref:h,position:[ae,oe,0],children:s})]}),_)};function jo({scale:e=[.8,.05,.05],color:t,rotation:n}){return(0,C.jsx)(`group`,{rotation:n,children:(0,C.jsxs)(`mesh`,{position:[.4,0,0],children:[(0,C.jsx)(`boxGeometry`,{args:e}),(0,C.jsx)(`meshBasicMaterial`,{color:t,toneMapped:!1})]})})}function Mo(e){var t=e,{onClick:n,font:r,disabled:i,arcStyle:a,label:o,labelColor:s,axisHeadScale:c=1}=t,l=ze(t,[`onClick`,`font`,`disabled`,`arcStyle`,`label`,`labelColor`,`axisHeadScale`]);let u=_n(e=>e.gl),d=T.useMemo(()=>{let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);return t.beginPath(),t.arc(32,32,16,0,2*Math.PI),t.closePath(),t.fillStyle=a,t.fill(),o&&(t.font=r,t.textAlign=`center`,t.fillStyle=s,t.fillText(o,32,41)),new ie(e)},[a,o,s,r]),[f,p]=T.useState(!1),m=(o?1:.75)*(f?1.2:1)*c;return(0,C.jsx)(`sprite`,Re(w({scale:m,onPointerOver:i?void 0:e=>{e.stopPropagation(),p(!0)},onPointerOut:i?void 0:n||(e=>{e.stopPropagation(),p(!1)})},l),{children:(0,C.jsx)(`spriteMaterial`,{map:d,"map-encoding":u.outputEncoding,"map-anisotropy":u.capabilities.getMaxAnisotropy()||1,alphaTest:.3,opacity:o?1:.75,toneMapped:!1})}))}var No=e=>{var t=e,{hideNegativeAxes:n,hideAxisHeads:r,disabled:i,font:a=`18px Inter var, Arial, sans-serif`,axisColors:o=[`#ff2060`,`#20df80`,`#2080ff`],axisHeadScale:s=1,axisScale:c,labels:l=[`X`,`Y`,`Z`],labelColor:u=`#000`,onClick:d}=t,f=ze(t,[`hideNegativeAxes`,`hideAxisHeads`,`disabled`,`font`,`axisColors`,`axisHeadScale`,`axisScale`,`labels`,`labelColor`,`onClick`]);let[p,m,h]=o,{tweenCamera:g,raycast:_}=V(),v={font:a,disabled:i,labelColor:u,raycast:_,onClick:d,axisHeadScale:s,onPointerDown:i?void 0:e=>{g(e.object.position),e.stopPropagation()}};return(0,C.jsxs)(`group`,Re(w({scale:40},f),{children:[(0,C.jsx)(jo,{color:p,rotation:[0,0,0],scale:c}),(0,C.jsx)(jo,{color:m,rotation:[0,0,Math.PI/2],scale:c}),(0,C.jsx)(jo,{color:h,rotation:[0,-Math.PI/2,0],scale:c}),!r&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Mo,w({arcStyle:p,position:[1,0,0],label:l[0]},v)),(0,C.jsx)(Mo,w({arcStyle:m,position:[0,1,0],label:l[1]},v)),(0,C.jsx)(Mo,w({arcStyle:h,position:[0,0,1],label:l[2]},v)),!n&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Mo,w({arcStyle:p,position:[-1,0,0]},v)),(0,C.jsx)(Mo,w({arcStyle:m,position:[0,-1,0]},v)),(0,C.jsx)(Mo,w({arcStyle:h,position:[0,0,-1]},v))]})]}),(0,C.jsx)(`ambientLight`,{intensity:.5}),(0,C.jsx)(`pointLight`,{position:[10,10,10],intensity:.5})]}))};function Po({margin:e=[65,110]}){return(0,C.jsx)(C.Fragment,{children:(0,C.jsx)(Ao,{alignment:`bottom-right`,margin:e,renderPriority:2,children:(0,C.jsx)(No,{axisColors:[`#FF430A`,`#FF430A`,`#FF430A`],labelColor:`white`,hideNegativeAxes:!0,axisHeadScale:.8})})})}var Fo={halo:{title:`Halo`,color:`white`,props:{type:`plane`,uAmplitude:1,uDensity:1.3,uSpeed:.4,uStrength:4,uTime:0,uFrequency:5.5,range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,axesHelper:`off`,brightness:1.2,cAzimuthAngle:180,cDistance:3.6,cPolarAngle:90,cameraZoom:1,color1:`#ff5005`,color2:`#dbba95`,color3:`#d0bce1`,embedMode:`off`,envPreset:`city`,gizmoHelper:`hide`,grain:`on`,lightType:`3d`,pixelDensity:1,fov:45,positionX:-1.4,positionY:0,positionZ:0,reflection:.1,rotationX:0,rotationY:10,rotationZ:50,shader:`defaults`,animate:`on`,wireframe:!1}},pensive:{title:`Pensive`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`off`,brightness:1.5,cAzimuthAngle:250,cDistance:1.5,cPolarAngle:140,cameraZoom:12.5,color1:`#809bd6`,color2:`#910aff`,color3:`#af38ff`,embedMode:`off`,envPreset:`city`,gizmoHelper:`hide`,grain:`on`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:0,positionZ:0,reflection:.5,rotationX:0,rotationY:0,rotationZ:140,shader:`defaults`,type:`sphere`,uAmplitude:7,uDensity:.8,uFrequency:5.5,uSpeed:.3,uStrength:.4,uTime:0,wireframe:!1}},mint:{title:`Mint`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`off`,brightness:1.2,cAzimuthAngle:170,cDistance:4.4,cPolarAngle:70,cameraZoom:1,color1:`#94ffd1`,color2:`#6bf5ff`,color3:`#ffffff`,embedMode:`off`,envPreset:`city`,gizmoHelper:`hide`,grain:`off`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:.9,positionZ:-.3,reflection:.1,rotationX:45,rotationY:0,rotationZ:0,shader:`defaults`,type:`waterPlane`,uAmplitude:0,uDensity:1.2,uFrequency:0,uSpeed:.2,uStrength:3.4,uTime:0,wireframe:!1}},interstella:{title:`Interstella`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`off`,brightness:.8,cAzimuthAngle:270,cDistance:.5,cPolarAngle:180,cameraZoom:15.1,color1:`#73bfc4`,color2:`#ff810a`,color3:`#8da0ce`,embedMode:`off`,envPreset:`city`,gizmoHelper:`hide`,grain:`on`,lightType:`env`,pixelDensity:1,fov:45,positionX:-.1,positionY:0,positionZ:0,reflection:.4,rotationX:0,rotationY:130,rotationZ:70,shader:`defaults`,type:`sphere`,uAmplitude:3.2,uDensity:.8,uFrequency:5.5,uSpeed:.3,uStrength:.3,uTime:0,wireframe:!1}},nightyNight:{title:`Nighty night`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`off`,brightness:1,cAzimuthAngle:180,cDistance:2.8,cPolarAngle:80,cameraZoom:9.1,color1:`#606080`,color2:`#8d7dca`,color3:`#212121`,embedMode:`off`,envPreset:`city`,gizmoHelper:`hide`,grain:`on`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:0,positionZ:0,reflection:.1,rotationX:50,rotationY:0,rotationZ:-60,shader:`defaults`,type:`waterPlane`,uAmplitude:0,uDensity:1.5,uFrequency:0,uSpeed:.3,uStrength:1.5,uTime:8,wireframe:!1}},violaOrientalis:{title:`Viola`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`on`,brightness:1.1,cAzimuthAngle:0,cDistance:7.1,cPolarAngle:140,cameraZoom:17.3,color1:`#ffffff`,color2:`#ffbb00`,color3:`#0700ff`,embedMode:`off`,envPreset:`city`,grain:`off`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:0,positionZ:0,reflection:.1,rotationX:0,rotationY:0,rotationZ:0,shader:`defaults`,type:`sphere`,uAmplitude:1.4,uDensity:1.1,uSpeed:.1,uStrength:1,uTime:0,uFrequency:5.5,wireframe:!1}},universe:{title:`Universe`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`on`,brightness:1.1,cAzimuthAngle:180,cDistance:3.9,cPolarAngle:115,cameraZoom:1,color1:`#5606ff`,color2:`#fe8989`,color3:`#000000`,embedMode:`off`,envPreset:`city`,grain:`off`,lightType:`3d`,pixelDensity:1,fov:45,positionX:-.5,positionY:.1,positionZ:0,reflection:.1,rotationX:0,rotationY:0,rotationZ:235,shader:`defaults`,type:`waterPlane`,uAmplitude:0,uDensity:1.1,uSpeed:.1,uStrength:2.4,uTime:.2,uFrequency:5.5,wireframe:!1}},sunset:{title:`Sunset`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`on`,bgColor1:`#000000`,bgColor2:`#000000`,brightness:1.5,cAzimuthAngle:60,cDistance:7.1,cPolarAngle:90,cameraZoom:15.3,color1:`#ff7a33`,color2:`#33a0ff`,color3:`#ffc53d`,embedMode:`off`,envPreset:`dawn`,grain:`off`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:-.15,positionZ:0,reflection:.1,rotationX:0,rotationY:0,rotationZ:0,shader:`defaults`,type:`sphere`,uAmplitude:1.4,uDensity:1.1,uSpeed:.1,uStrength:.4,uTime:0,uFrequency:5.5,wireframe:!1}},mandarin:{title:`Mandarin`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`on`,bgColor1:`#000000`,bgColor2:`#000000`,brightness:1.2,cAzimuthAngle:180,cDistance:2.4,cPolarAngle:95,cameraZoom:1,color1:`#ff6a1a`,color2:`#c73c00`,color3:`#FD4912`,embedMode:`off`,envPreset:`city`,grain:`off`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:-2.1,positionZ:0,reflection:.1,rotationX:0,rotationY:0,rotationZ:225,shader:`defaults`,type:`waterPlane`,uAmplitude:0,uDensity:1.8,uSpeed:.2,uStrength:3,uTime:.2,uFrequency:5.5,wireframe:!1}},cottonCandy:{title:`Cotton Candy`,color:`white`,props:{range:`disabled`,rangeStart:0,rangeEnd:40,frameRate:10,destination:`onCanvas`,format:`gif`,animate:`on`,axesHelper:`off`,brightness:1.2,cAzimuthAngle:180,cDistance:2.9,cPolarAngle:120,cameraZoom:1,color1:`#ebedff`,color2:`#f3f2f8`,color3:`#dbf8ff`,embedMode:`off`,envPreset:`city`,grain:`off`,lightType:`3d`,pixelDensity:1,fov:45,positionX:0,positionY:1.8,positionZ:0,reflection:.1,rotationX:0,rotationY:0,rotationZ:-90,shader:`defaults`,type:`waterPlane`,uAmplitude:0,uDensity:1,uSpeed:.3,uStrength:3,uTime:.2,uFrequency:5.5,wireframe:!1}}};Object.values(Fo);var Io=Be((e,t)=>{t.exports=e=>encodeURIComponent(e).replace(/[!'()*]/g,e=>`%${e.charCodeAt(0).toString(16).toUpperCase()}`)}),Lo=Be((e,t)=>{var n=`%[a-f0-9]{2}`,r=RegExp(`(`+n+`)|([^%]+?)`,`gi`),i=RegExp(`(`+n+`)+`,`gi`);function a(e,t){try{return[decodeURIComponent(e.join(``))]}catch{}if(e.length===1)return e;t||=1;var n=e.slice(0,t),r=e.slice(t);return Array.prototype.concat.call([],a(n),a(r))}function o(e){try{return decodeURIComponent(e)}catch{for(var t=e.match(r)||[],n=1;n<t.length;n++)e=a(t,n).join(``),t=e.match(r)||[];return e}}function s(e){for(var t={"%FE%FF":`��`,"%FF%FE":`��`},n=i.exec(e);n;){try{t[n[0]]=decodeURIComponent(n[0])}catch{var r=o(n[0]);r!==n[0]&&(t[n[0]]=r)}n=i.exec(e)}t[`%C2`]=`�`;for(var a=Object.keys(t),s=0;s<a.length;s++){var c=a[s];e=e.replace(new RegExp(c,`g`),t[c])}return e}t.exports=function(e){if(typeof e!=`string`)throw TypeError("Expected `encodedURI` to be of type `string`, got `"+typeof e+"`");try{return e=e.replace(/\+/g,` `),decodeURIComponent(e)}catch{return s(e)}}}),Ro=Be((e,t)=>{t.exports=(e,t)=>{if(typeof e!=`string`||typeof t!=`string`)throw TypeError("Expected the arguments to be of type `string`");if(t===``)return[e];let n=e.indexOf(t);return n===-1?[e]:[e.slice(0,n),e.slice(n+t.length)]}}),zo=Be((e,t)=>{t.exports=function(e,t){for(var n={},r=Object.keys(e),i=Array.isArray(t),a=0;a<r.length;a++){var o=r[a],s=e[o];(i?t.indexOf(o)!==-1:t(o,s,e))&&(n[o]=s)}return n}}),Bo=Ue(Be(e=>{var t=Io(),n=Lo(),r=Ro(),i=zo(),a=e=>e==null,o=Symbol(`encodeFragmentIdentifier`);function s(e){switch(e.arrayFormat){case`index`:return t=>(n,r)=>{let i=n.length;return r===void 0||e.skipNull&&r===null||e.skipEmptyString&&r===``?n:r===null?[...n,[u(t,e),`[`,i,`]`].join(``)]:[...n,[u(t,e),`[`,u(i,e),`]=`,u(r,e)].join(``)]};case`bracket`:return t=>(n,r)=>r===void 0||e.skipNull&&r===null||e.skipEmptyString&&r===``?n:r===null?[...n,[u(t,e),`[]`].join(``)]:[...n,[u(t,e),`[]=`,u(r,e)].join(``)];case`colon-list-separator`:return t=>(n,r)=>r===void 0||e.skipNull&&r===null||e.skipEmptyString&&r===``?n:r===null?[...n,[u(t,e),`:list=`].join(``)]:[...n,[u(t,e),`:list=`,u(r,e)].join(``)];case`comma`:case`separator`:case`bracket-separator`:{let t=e.arrayFormat===`bracket-separator`?`[]=`:`=`;return n=>(r,i)=>i===void 0||e.skipNull&&i===null||e.skipEmptyString&&i===``?r:(i=i===null?``:i,r.length===0?[[u(n,e),t,u(i,e)].join(``)]:[[r,u(i,e)].join(e.arrayFormatSeparator)])}default:return t=>(n,r)=>r===void 0||e.skipNull&&r===null||e.skipEmptyString&&r===``?n:r===null?[...n,u(t,e)]:[...n,[u(t,e),`=`,u(r,e)].join(``)]}}function c(e){let t;switch(e.arrayFormat){case`index`:return(e,n,r)=>{t=/\[(\d*)\]$/.exec(e),e=e.replace(/\[\d*\]$/,``),t?(r[e]===void 0&&(r[e]={}),r[e][t[1]]=n):r[e]=n};case`bracket`:return(e,n,r)=>{t=/(\[\])$/.exec(e),e=e.replace(/\[\]$/,``),t?r[e]===void 0?r[e]=[n]:r[e]=[].concat(r[e],n):r[e]=n};case`colon-list-separator`:return(e,n,r)=>{t=/(:list)$/.exec(e),e=e.replace(/:list$/,``),t?r[e]===void 0?r[e]=[n]:r[e]=[].concat(r[e],n):r[e]=n};case`comma`:case`separator`:return(t,n,r)=>{let i=typeof n==`string`&&n.includes(e.arrayFormatSeparator),a=typeof n==`string`&&!i&&d(n,e).includes(e.arrayFormatSeparator);n=a?d(n,e):n,r[t]=i||a?n.split(e.arrayFormatSeparator).map(t=>d(t,e)):n===null?n:d(n,e)};case`bracket-separator`:return(t,n,r)=>{let i=/(\[\])$/.test(t);if(t=t.replace(/\[\]$/,``),!i){r[t]=n&&d(n,e);return}let a=n===null?[]:n.split(e.arrayFormatSeparator).map(t=>d(t,e));r[t]===void 0?r[t]=a:r[t]=[].concat(r[t],a)};default:return(e,t,n)=>{n[e]=n[e]===void 0?t:[].concat(n[e],t)}}}function l(e){if(typeof e!=`string`||e.length!==1)throw TypeError(`arrayFormatSeparator must be single character string`)}function u(e,n){return n.encode?n.strict?t(e):encodeURIComponent(e):e}function d(e,t){return t.decode?n(e):e}function f(e){return Array.isArray(e)?e.sort():typeof e==`object`?f(Object.keys(e)).sort((e,t)=>Number(e)-Number(t)).map(t=>e[t]):e}function p(e){let t=e.indexOf(`#`);return t!==-1&&(e=e.slice(0,t)),e}function m(e){let t=``,n=e.indexOf(`#`);return n!==-1&&(t=e.slice(n)),t}function h(e){e=p(e);let t=e.indexOf(`?`);return t===-1?``:e.slice(t+1)}function g(e,t){return t.parseNumbers&&!Number.isNaN(Number(e))&&typeof e==`string`&&e.trim()!==``?e=Number(e):t.parseBooleans&&e!==null&&(e.toLowerCase()===`true`||e.toLowerCase()===`false`)&&(e=e.toLowerCase()===`true`),e}function _(e,t){t=Object.assign({decode:!0,sort:!0,arrayFormat:`none`,arrayFormatSeparator:`,`,parseNumbers:!1,parseBooleans:!1},t),l(t.arrayFormatSeparator);let n=c(t),i=Object.create(null);if(typeof e!=`string`||(e=e.trim().replace(/^[?#&]/,``),!e))return i;for(let a of e.split(`&`)){if(a===``)continue;let[e,o]=r(t.decode?a.replace(/\+/g,` `):a,`=`);o=o===void 0?null:[`comma`,`separator`,`bracket-separator`].includes(t.arrayFormat)?o:d(o,t),n(d(e,t),o,i)}for(let e of Object.keys(i)){let n=i[e];if(typeof n==`object`&&n)for(let e of Object.keys(n))n[e]=g(n[e],t);else i[e]=g(n,t)}return t.sort===!1?i:(t.sort===!0?Object.keys(i).sort():Object.keys(i).sort(t.sort)).reduce((e,t)=>{let n=i[t];return e[t]=n&&typeof n==`object`&&!Array.isArray(n)?f(n):n,e},Object.create(null))}e.extract=h,e.parse=_,e.stringify=(e,t)=>{if(!e)return``;t=Object.assign({encode:!0,strict:!0,arrayFormat:`none`,arrayFormatSeparator:`,`},t),l(t.arrayFormatSeparator);let n=n=>t.skipNull&&a(e[n])||t.skipEmptyString&&e[n]===``,r=s(t),i={};for(let t of Object.keys(e))n(t)||(i[t]=e[t]);let o=Object.keys(i);return t.sort!==!1&&o.sort(t.sort),o.map(n=>{let i=e[n];return i===void 0?``:i===null?u(n,t):Array.isArray(i)?i.length===0&&t.arrayFormat===`bracket-separator`?u(n,t)+`[]`:i.reduce(r(n),[]).join(`&`):u(n,t)+`=`+u(i,t)}).filter(e=>e.length>0).join(`&`)},e.parseUrl=(e,t)=>{t=Object.assign({decode:!0},t);let[n,i]=r(e,`#`);return Object.assign({url:n.split(`?`)[0]||``,query:_(h(e),t)},t&&t.parseFragmentIdentifier&&i?{fragmentIdentifier:d(i,t)}:{})},e.stringifyUrl=(t,n)=>{n=Object.assign({encode:!0,strict:!0,[o]:!0},n);let r=p(t.url).split(`?`)[0]||``,i=e.extract(t.url),a=e.parse(i,{sort:!1}),s=Object.assign(a,t.query),c=e.stringify(s,n);c&&=`?${c}`;let l=m(t.url);return t.fragmentIdentifier&&(l=`#${n[o]?u(t.fragmentIdentifier,n):t.fragmentIdentifier}`),`${r}${c}${l}`},e.pick=(t,n,r)=>{r=Object.assign({parseFragmentIdentifier:!0,[o]:!1},r);let{url:a,query:s,fragmentIdentifier:c}=e.parseUrl(t,r);return e.stringifyUrl({url:a,query:i(s,n),fragmentIdentifier:c},r)},e.exclude=(t,n,r)=>{let i=Array.isArray(n)?e=>!n.includes(e):(e,t)=>!n(e,t);return e.pick(t,i,r)}})());function Vo(e){let t=w(w({},Fo.halo.props),e),{control:n,urlString:r,onCameraUpdate:i}=t,a=ze(t,[`control`,`urlString`,`onCameraUpdate`]);n===`query`&&(a=Bo.parse(Ui(r),{parseNumbers:!0,parseBooleans:!0,arrayFormat:`index`}));let o=a,{lightType:s,envPreset:c,brightness:l,grain:u,toggleAxis:d}=o;return ze(o,[`lightType`,`envPreset`,`brightness`,`grain`,`toggleAxis`]),(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Wi,w({},a)),(0,C.jsx)(po,{lightType:s,brightness:l,envPreset:c}),u!==`off`&&(0,C.jsx)(da,{}),d&&(0,C.jsx)(Po,{}),(0,C.jsx)(to,Re(w({},a),{onCameraUpdate:i}))]})}pe.cube_uv_reflection_fragment=``;var Ho={orange:{color1:`#ffa51f`,color2:`#f03c00`,color3:`#ff7a10`,brightness:1.35,speed:.5},dark:{color1:`#3a1a08`,color2:`#120e0b`,color3:`#7a3510`,brightness:.9,speed:.32},black:{color1:`#1c0d05`,color2:`#0a0807`,color3:`#2e1306`,brightness:.8,speed:.32}};function Uo({run:e,fps:t=30}){let n=_n(e=>e.setFrameloop),r=_n(e=>e.invalidate);return(0,T.useEffect)(()=>{if(!e){n(`never`);return}n(`demand`),r();let i=window.setInterval(()=>r(),1e3/t);return()=>window.clearInterval(i)},[e,t,n,r]),null}function Wo({onReady:e}){let t=0,n=!1;return vn(()=>{!n&&++t>=8&&(n=!0,e())}),null}function Go({p:e,fixed:t,run:n=!0,onShown:r}){let i=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=typeof innerWidth<`u`&&innerWidth<900,[o,s]=(0,T.useState)(!1);return(0,C.jsx)(`div`,{style:{position:t?`fixed`:`absolute`,inset:0,zIndex:t?-1:0,pointerEvents:`none`,opacity:+!!o,transition:`opacity 0.9s ease`},children:(0,C.jsxs)(so,{lazyLoad:!1,pixelDensity:a?.5:.6,fov:45,pointerEvents:`none`,powerPreference:`low-power`,style:{position:`absolute`,inset:0,pointerEvents:`none`},children:[(0,C.jsx)(Uo,{run:n}),(0,C.jsx)(Wo,{onReady:()=>{s(!0),r?.()}}),(0,C.jsx)(Vo,{type:`plane`,animate:i?`off`:`on`,uTime:8,uSpeed:e.speed,uStrength:3,uDensity:1.3,uFrequency:5.5,uAmplitude:1,color1:e.color1,color2:e.color2,color3:e.color3,brightness:e.brightness,grain:`off`,lightType:`3d`,reflection:.08,cDistance:3.6,cPolarAngle:90,cAzimuthAngle:180,cameraZoom:1,positionX:0,positionY:0,positionZ:0,rotationX:0,rotationY:0,rotationZ:0,wireframe:!1,envPreset:`city`,enableTransition:!1})]})})}function Ko({theme:e}){return(0,T.useEffect)(()=>()=>{document.documentElement.classList.remove(`has-shader`)},[e]),e===`light`?null:(0,C.jsx)(Go,{p:Ho[e],fixed:!0,onShown:()=>window.setTimeout(()=>document.documentElement.classList.add(`has-shader`),950)})}export{Go as n,Ho as r,Ko as t};
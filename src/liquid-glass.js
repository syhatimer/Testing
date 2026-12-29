"use strict";var LiquidGlass=(()=>{var oa=Object.defineProperty;var Hu=Object.getOwnPropertyDescriptor;var Gu=Object.getOwnPropertyNames;var Wu=Object.prototype.hasOwnProperty;var Be=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var la=(t,e)=>{for(var n in e)oa(t,n,{get:e[n],enumerable:!0})},Uu=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Gu(e))!Wu.call(t,i)&&i!==n&&oa(t,i,{get:()=>e[i],enumerable:!(r=Hu(e,i))||r.enumerable});return t};var Vu=t=>Uu(oa({},"__esModule",{value:!0}),t);function mo(t){let e=t.toLowerCase(),n=Number.parseFloat(e);return e.endsWith("turn")?n*360:e.endsWith("grad")?n*.9:e.endsWith("rad")?n*180/Math.PI:n}function ha(t,e,n,r){if(!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(n)||!Number.isFinite(r))return;let i=$e(t),a=i+.3963377774*e+.2158037573*n,s=i-.1055613458*e-.0638541728*n,o=i-.0894841775*e-1.291485548*n,l=a*a*a,c=s*s*s,u=o*o*o,f=4.0767416621*l-3.3077115913*c+.2309699292*u,g=-1.2684380046*l+2.6097574011*c-.3413193965*u,m=-.0041960863*l-.7034186147*c+1.707614701*u;if(!(f<-1e-5||f>1+1e-5||g<-1e-5||g>1+1e-5||m<-1e-5||m>1+1e-5))return[$e(ua(f)),$e(ua(g)),$e(ua(m)),$e(r)]}function bo(t){let e=ca(t[0]),n=ca(t[1]),r=ca(t[2]),i=Math.cbrt(.4122214708*e+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*e+.6806995451*n+.1073969566*r),s=Math.cbrt(.0883024619*e+.2817188376*n+.6299787005*r);return[.2104542553*i+.793617785*a-.0040720468*s,1.9779984951*i-2.428592205*a+.4505937099*s,.0259040371*i+.7827717662*a-.808675766*s]}function td(t){if(!t.endsWith(")"))return;let e=t.indexOf("(");if(e<0)return;let n=t.slice(e+1,-1),r=0,i=-1,a=-1;for(let I=0;I<n.length;I+=1){let G=n.charCodeAt(I);if(G===40)r+=1;else if(G===41)r-=1;else if(G===44&&r===0)if(i<0)i=I;else if(a<0)a=I;else return}if(i<0||a<0)return;let s=n.slice(0,i).trim().toLowerCase().replace(/\s+/g," ");if(s!=="in srgb"&&s!=="in oklab")return;let o=I=>{let G=I.trim(),F=Zu.exec(G);if(F){let ne=cr(F[1].trim()),oe=Number.parseFloat(F[2])/100;return!ne||!Number.isFinite(oe)||oe<0||oe>1?void 0:{color:ne,pct:oe}}let _=Ju.exec(G);if(_){let ne=Number.parseFloat(_[1])/100,oe=cr(_[2].trim());return!oe||!Number.isFinite(ne)||ne<0||ne>1?void 0:{color:oe,pct:ne}}let V=cr(G);return V?{color:V,pct:null}:void 0},l=o(n.slice(i+1,a)),c=o(n.slice(a+1));if(!l||!c)return;let u=l.pct,f=c.pct;u===null&&f===null?(u=.5,f=.5):u===null?u=1-f:f===null&&(f=1-u);let g=u+f;if(g<=0)return;let m=g<1?g:1,x=u/g,b=f/g,p=l.color,y=c.color,w=p[3],v=y[3],h=w*x+v*b;if(h<=0)return lt;let M=$e(h*m);if(s==="in srgb")return[$e((p[0]*w*x+y[0]*v*b)/h),$e((p[1]*w*x+y[1]*v*b)/h),$e((p[2]*w*x+y[2]*v*b)/h),M];let S=bo(p),k=bo(y),C=(S[0]*w*x+k[0]*v*b)/h,P=(S[1]*w*x+k[1]*v*b)/h,R=(S[2]*w*x+k[2]*v*b)/h;return ha(C,P,R,M)}function bt(t){return t>=48&&t<=57?t-48:t>=65&&t<=70?t-55:t-87}function nd(t){let e=t.length;if(e===3||e===4){let n=bt(t.charCodeAt(0)),r=bt(t.charCodeAt(1)),i=bt(t.charCodeAt(2)),a=e===4?bt(t.charCodeAt(3))*17/255:1;return[n*17/255,r*17/255,i*17/255,a]}if(e===6||e===8){let n=bt(t.charCodeAt(0))<<4|bt(t.charCodeAt(1)),r=bt(t.charCodeAt(2))<<4|bt(t.charCodeAt(3)),i=bt(t.charCodeAt(4))<<4|bt(t.charCodeAt(5)),a=e===8?(bt(t.charCodeAt(6))<<4|bt(t.charCodeAt(7)))/255:1;return[n/255,r/255,i/255,a]}return null}function xo(t,e,n,r){return Number.isFinite(t)&&Number.isFinite(e)&&Number.isFinite(n)&&Number.isFinite(r)?[$e(t),$e(e),$e(n),$e(r)]:null}function cr(t){if(t==="transparent"||t==="rgba(0, 0, 0, 0)")return lt;let e=t.charCodeAt(0);if(e===35){let a=Xu.exec(t);return a?nd(a[1]??""):void 0}let n=t.indexOf("(");if(n<0)return ed.get(t.toLowerCase());let r=qu.exec(t);if(r)return xo(da(r[1]??""),da(r[2]??""),da(r[3]??""),It(r[4]));let i=Yu.exec(t);if(i)return xo(It(i[1]),It(i[2]),It(i[3]),It(i[4]));if(e===104||e===72){let a=Ku.exec(t);if(a){let s=mo(a[1]??""),o=Number.parseFloat(a[2]??"")/100,l=Number.parseFloat(a[3]??"")/100,c=It(a[4]);if(!Number.isFinite(s)||!Number.isFinite(o)||!Number.isFinite(l)||!Number.isFinite(c))return null;let u=$e(o),f=$e(l),g=(s%360+360)%360,m=(1-Math.abs(2*f-1))*u,x=g/60,b=m*(1-Math.abs(x%2-1)),p=f-m/2,y=0,w=0,v=0;return x<1?(y=m,w=b):x<2?(y=b,w=m):x<3?(w=m,v=b):x<4?(w=b,v=m):x<5?(y=b,v=m):(y=m,v=b),[$e(y+p),$e(w+p),$e(v+p),$e(c)]}}else if(e===111||e===79){let a=ju.exec(t);if(a){let o=It(a[1]),l=a[2]??"",c=a[3]??"",u=l.endsWith("%")?Number.parseFloat(l)/100*.4:Number.parseFloat(l),f=c.endsWith("%")?Number.parseFloat(c)/100*.4:Number.parseFloat(c);return ha(o,u,f,It(a[4]))}let s=Qu.exec(t);if(s){let o=It(s[1]),l=s[2]??"",c=Math.max(0,l.endsWith("%")?Number.parseFloat(l)/100*.4:Number.parseFloat(l)),u=mo(s[3]??"")*Math.PI/180;return ha(o,c*Math.cos(u),c*Math.sin(u),It(s[4]))}}else if((e===99||e===67)&&t.slice(0,n).toLowerCase()==="color-mix")return td(t)}function rd(){if(Tn!==void 0)return Tn;if(typeof OffscreenCanvas<"u")Tn=new OffscreenCanvas(1,1).getContext("2d",{willReadFrequently:!0});else if(typeof document<"u"){let t=document.createElement("canvas");t.width=1,t.height=1,Tn=t.getContext("2d",{willReadFrequently:!0})}else Tn=null;return Tn}function id(t){let e=rd();if(!e)return null;e.fillStyle="#000",e.fillStyle=t;let n=e.fillStyle;if(e.fillStyle="#fff",e.fillStyle=t,e.fillStyle!==n)return null;let r=typeof n=="string"?cr(n):void 0;if(r!==void 0)return r;e.clearRect(0,0,1,1),e.fillRect(0,0,1,1);let[i=0,a=0,s=0,o=0]=e.getImageData(0,0,1,1).data;return o===0?lt:[i/255,a/255,s/255,o/255]}function it(t){let e=t.trim(),n=Wr.get(e);if(n!==void 0)return n;let r=cr(e),i=r!==void 0?r:id(e);return Wr.size>=$u&&Wr.clear(),Wr.set(e,i),i}function Ur(t){let e=n=>Math.round($e(n)*255);return`rgba(${e(t[0])}, ${e(t[1])}, ${e(t[2])}, ${$e(t[3])})`}function yo(t,e,n){if(!t.includes("var("))return t;let r=n??getComputedStyle(e),i="",a=0;for(;a<t.length;){let s=t.indexOf("var(",a);if(s<0){i+=t.slice(a);break}i+=t.slice(a,s);let o=0,l=s+3;for(;l<t.length;l+=1)if(t[l]==="(")o+=1;else if(t[l]===")"&&(o-=1)===0)break;let c=t.slice(s+4,l),u=c.indexOf(","),f=(u<0?c:c.slice(0,u)).trim(),g=r.getPropertyValue(f).trim();i+=g||(u<0?"":yo(c.slice(u+1).trim(),e,r)),a=l+1}return i}function Vr(t,e,n){return it(yo(t,e,n))}var lt,Wr,$u,qu,Xu,Yu,Ku,ju,Qu,Zu,Ju,ed,$e,ca,ua,da,It,Tn,Cn=Be(()=>{"use strict";lt=[0,0,0,0],Wr=new Map,$u=4096,qu=/^rgba?\(\s*([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i,Xu=/^#([\da-f]{3,8})$/i,Yu=/^color\(srgb\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i,Ku=/^hsla?\(\s*([-+\d.e]+(?:deg|rad|grad|turn)?)[\s,]+([-+\d.e]+%?)[\s,]+([-+\d.e]+%?)(?:\s*[,/]\s*([-+\d.e]+%?))?\s*\)$/i,ju=/^oklab\(\s*([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+%?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i,Qu=/^oklch\(\s*([-+\d.e]+%?)\s+([-+\d.e]+%?)\s+([-+\d.e]+(?:deg|rad|grad|turn)?)(?:\s*\/\s*([-+\d.e]+%?))?\s*\)$/i,Zu=/^(.*\S)\s+([-+\d.e]+)%$/,Ju=/^([-+\d.e]+)%\s+(\S.*)$/,ed=new Map([["transparent",lt],["black",[0,0,0,1]],["white",[1,1,1,1]],["red",[1,0,0,1]],["green",[0,128/255,0,1]],["blue",[0,0,1,1]],["gray",[128/255,128/255,128/255,1]],["grey",[128/255,128/255,128/255,1]],["silver",[192/255,192/255,192/255,1]],["navy",[0,0,128/255,1]],["maroon",[128/255,0,0,1]],["purple",[128/255,0,128/255,1]],["fuchsia",[1,0,1,1]],["magenta",[1,0,1,1]],["lime",[0,1,0,1]],["olive",[128/255,128/255,0,1]],["yellow",[1,1,0,1]],["teal",[0,128/255,128/255,1]],["aqua",[0,1,1,1]],["cyan",[0,1,1,1]],["orange",[1,165/255,0,1]],["rebeccapurple",[102/255,51/255,153/255,1]]]),$e=t=>t<=0?0:t>=1?1:t,ca=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,ua=t=>t<=.0031308?t*12.92:1.055*Math.max(0,t)**(1/2.4)-.055;da=t=>t.endsWith("%")?Number.parseFloat(t)/100:Number.parseFloat(t)/255,It=t=>t===void 0?1:t.endsWith("%")?Number.parseFloat(t)/100:Number.parseFloat(t)});function dr(t,e,n=e,r={x:t.x+t.width/2,y:t.y+t.height/2}){return{x:r.x+(t.x-r.x)*e,y:r.y+(t.y-r.y)*n,width:t.width*e,height:t.height*n}}function Ht(t,e){let n=Math.max(0,t[0]),r=Math.max(0,t[1]),i=Math.max(0,t[2]),a=Math.max(0,t[3]),s=e.width,o=e.height,l=1,c=n+r;c>s&&(l=Math.min(l,c>0?s/c:0));let u=r+i;u>o&&(l=Math.min(l,u>0?o/u:0));let f=i+a;f>s&&(l=Math.min(l,f>0?s/f:0));let g=a+n;return g>o&&(l=Math.min(l,g>0?o/g:0)),l<1?[n*l,r*l,i*l,a*l]:[n,r,i,a]}function ct(t,e){if(t==="capsule")return hr(e);if(typeof t=="number"){let n=Math.max(0,t),r=n+n,i=1;r>e.width&&(i=Math.min(i,r>0?e.width/r:0)),r>e.height&&(i=Math.min(i,r>0?e.height/r:0));let a=i<1?n*i:n;return[a,a,a,a]}return Ht(t,e)}function Qr(t,e,n,r){let i=t.x,a=t.y,s=e.width-t.x-t.width,o=e.height-t.y-t.height,l=Math.max(0,n[0]-Math.max(a,i,0)),c=Math.max(0,n[1]-Math.max(a,s,0)),u=Math.max(0,n[2]-Math.max(o,s,0)),f=Math.max(0,n[3]-Math.max(o,i,0)),g=r[0],m=r[1],x=r[2],b=r[3],p=Math.max(l,g),y=Math.max(c,m),w=Math.max(u,x),v=Math.max(f,b),h=t.width,M=t.height;if(p+v>M){let S=l>=p&&p>g,k=f>=v&&v>b;if(S&&!k)v=Math.max(0,M-Math.min(p,M));else if(k&&!S)p=Math.max(0,M-Math.min(v,M));else{let C=M/(p+v);p*=C,v*=C}p=Math.min(p,M),v=Math.min(v,M)}if(y+w>M){let S=c>=y&&y>m,k=u>=w&&w>x;if(S&&!k)w=Math.max(0,M-Math.min(y,M));else if(k&&!S)y=Math.max(0,M-Math.min(w,M));else{let C=M/(y+w);y*=C,w*=C}y=Math.min(y,M),w=Math.min(w,M)}if(p+y>h){let S=l>=p&&p>g,k=c>=y&&y>m;if(S&&!k)y=Math.max(0,h-Math.min(p,h));else if(k&&!S)p=Math.max(0,h-Math.min(y,h));else{let C=h/(p+y);p*=C,y*=C}p=Math.min(p,h),y=Math.min(y,h)}if(v+w>h){let S=f>=v&&v>b,k=u>=w&&w>x;if(S&&!k)w=Math.max(0,h-Math.min(v,h));else if(k&&!S)v=Math.max(0,h-Math.min(w,h));else{let C=h/(v+w);v*=C,w*=C}v=Math.min(v,h),w=Math.min(w,h)}return[p,y,w,v]}var We,Yr,To,Co,Bo,Io,Kr,wa,hr,jr,ut=Be(()=>{"use strict";We=(t,e,n)=>Math.min(n,Math.max(e,t)),Yr=(t,e,n)=>t+(e-t)*n,To=t=>({x:t.x+t.width/2,y:t.y+t.height/2,width:t.width,height:t.height}),Co=t=>({x:t.x-t.width/2,y:t.y-t.height/2,width:t.width,height:t.height}),Bo=(t,e,n=e)=>({x:t.x-e,y:t.y-n,width:Math.max(0,t.width+e*2),height:Math.max(0,t.height+n*2)});Io=(t,e,n)=>({x:Yr(t.x,e.x,n),y:Yr(t.y,e.y,n),width:Yr(t.width,e.width,n),height:Yr(t.height,e.height,n)}),Kr=t=>({x:t.x,y:t.y,width:t.width,height:t.height}),wa=t=>[t,t,t,t],hr=t=>wa(Math.max(0,Math.min(t.width,t.height)/2));jr=(t,e)=>[t[0]*e,t[1]*e,t[2]*e,t[3]*e]});function No(t){let e=t.reportEveryMs??1e3,n=new Set,r=new Set,i=new Set,a=new Set,s=new Map,o=t.enabled,l,c=0,u=()=>o||i.size>0,f=p=>{let y=u();p();let w=u();if(w!==y)for(let v of a)v(w)},g=(p,y,w)=>{let v=s.get(p);v?(v.count+=y,v.ms+=w):s.set(p,{count:y,ms:w})},m=()=>{let p=performance.now(),y={};for(let[v,h]of s)y[v]=h;s=new Map;let w={at:p,intervalMs:p-c,counters:y};c=p;for(let v of n)v(w)},x=()=>{let p=o&&n.size>0;p&&l===void 0?(s=new Map,c=performance.now(),l=setInterval(m,e)):!p&&l!==void 0&&(clearInterval(l),l=void 0)};return{get enabled(){return o},tick(p,y=0){o&&g(p,1,y)},time(p,y){if(!o)return y();let w=performance.now();try{return y()}finally{g(p,1,performance.now()-w)}},mark(p){if(!Fo.has(p)){Fo.add(p);try{performance.mark(p,{detail:{source:Pd}})}catch{performance.mark(p)}}},merge(p){for(let y of i)y(p);if(o)for(let y in p){let w=p[y];w&&g(y.startsWith(Po)?y:Po+y,w.count,w.ms)}},subscribeWorker(p){return f(()=>i.add(p)),()=>f(()=>i.delete(p))},get workerWanted(){return u()},watchWorkerWanted(p){return a.add(p),()=>a.delete(p)},subscribeFrames(p){return r.add(p),()=>{r.delete(p)}},get tracing(){return r.size>0},frame(p,y){for(let w of r)w(p,y)},subscribe(p){return n.add(p),x(),()=>{n.delete(p),x()}},setEnabled(p){p!==o&&(f(()=>o=p),s=new Map,x())}}}var kt,Oo,Pd,Po,Fo,fr=Be(()=>{"use strict";kt={frame:"page.frame",measure:"page.measure",capture:"page.capture",captureItems:"page.capture.items",gap:"page.gap",inFlight:"page.inflight",inputSample:"input.sample",inputUnique:"input.unique",workerPresent:"worker.present",workerUnderlay:"worker.underlay",workerFrost:"worker.frost",workerGlass:"worker.glass",workerCopy:"worker.copy"},Oo=20,Pd="liquid-glass",Po="worker.",Fo=new Set});function Ho(t){let e=t.target;return e instanceof Element&&e.classList.contains(Bn)}function Uo(t=typeof document>"u"?void 0:document){if(!t||_o.has(t))return;let e=t.head??t.documentElement;if(!e)return;_o.add(t);let n=t.createElement("style");n.setAttribute("data-lg-styles","");let r,i=()=>{let l=Od(t,n.sheet);l!==r&&(n.textContent=Fd[l]),l==="explicit-layer"?r!==l&&e.append(n):e.firstChild!==n&&e.prepend(n),r=l},a=l=>{zo(l)&&!l.sheet&&l.addEventListener("load",i,{once:!0})};i();for(let l of e.children)a(l);let s=t.defaultView?.MutationObserver;if(!s)return;let o=l=>l!==n&&(l.nodeName.toLowerCase()==="style"||zo(l));new s(l=>{let c=!1;for(let u of l){for(let f of u.addedNodes)o(f)&&(c=!0,a(f));for(let f of u.removedNodes)o(f)&&(c=!0)}c&&i()}).observe(e,{childList:!0})}function zo(t){return t.nodeName.toLowerCase()==="link"&&"rel"in t&&typeof t.rel=="string"&&t.rel.toLowerCase().split(/\s+/).includes("stylesheet")}function Od(t,e){let n=t.defaultView??globalThis,r=(c,u)=>typeof u=="function"&&c instanceof u,i=c=>c===pr||c.startsWith(`${pr}.`),a=new Set,s=!1,o=c=>{if(!c||c===e||a.has(c))return!1;a.add(c);let u;try{u=c.cssRules}catch{return!1}return l(u)},l=c=>{for(let u of c){let f=[];if(r(u,n.CSSLayerStatementRule))f=Array.from(u.nameList);else if(r(u,n.CSSLayerBlockRule))f=[u.name];else if(r(u,n.CSSImportRule)){if(u.layerName!==null&&(f=[u.layerName]),o(u.styleSheet))return!0}else if(r(u,n.CSSConditionRule)&&l(u.cssRules))return!0;if(f.length>0&&(s=!0),f.some(i))return!0}return!1};for(let c of t.styleSheets)if(o(c))return"explicit-layer";return s?"layered":"unlayered"}var Ma,ka,Ea,Bn,Ra,La,Sa,Go,Wo,pr,Do,Fd,_o,gr=Be(()=>{"use strict";Ma="lg-rate",ka="lg-rate-mark",Ea="lg-pad",Bn="lg-pad-scroller";Ra="lg-tripwire",La="lg-fresh",Sa=`
[data-lg-canvas]{position:absolute;display:block;z-index:-1;pointer-events:none;margin:0;padding:0;border:0;max-width:none;max-height:none;background:none}
/* Promoting the 1\xD71 placeholder can leave the first glass frame blurry on iOS. */
@supports (-webkit-touch-callout:none){[data-lg-canvas]:where(:not([width="1"][height="1"])){will-change:transform}}
[data-lg-surface]{isolation:isolate}
.${Ma}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none}
.${ka}{position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;background:color-mix(in srgb,currentColor 1%,transparent);animation:lg-rate 1s linear infinite}
@keyframes lg-rate{to{transform:translateX(1px)}}
.${La}{position:fixed;top:0;left:0;width:1px;height:1px;pointer-events:none;animation:lg-scroll-fresh linear both;animation-timeline:scroll(root)}
@keyframes lg-scroll-fresh{from,to{outline-color:transparent}}
.${Ra}{position:absolute;left:0;width:1px;pointer-events:none;opacity:0;contain:strict}
.${Ea}{position:absolute;inset:0;z-index:1;overflow:hidden;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.${Bn}{position:absolute;top:0;left:0;transform-origin:0 0;overflow:scroll;overscroll-behavior:contain;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.${Bn}::-webkit-scrollbar{display:none}
.${Bn}>*{visibility:hidden}
`,Go=`
[data-lg-button]{position:relative;-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-button-gap,4px);box-sizing:border-box;min-height:var(--lg-button-height,28px);padding:0 var(--lg-button-padding,10px);margin:0;border:0;border-radius:var(--lg-button-radius,999px);background:none;color:inherit;font:inherit;line-height:1.2;white-space:nowrap;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
[data-lg-button-face]{display:inline-flex;align-items:inherit;justify-content:inherit;gap:inherit;min-width:0}
[data-lg-button]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
@keyframes lg-enter{from{opacity:0;transform:translateY(-12px) scale(.93)}}
@media (prefers-reduced-motion:no-preference){
 :where([data-lg-scene]) [data-lg-enter]:where(:not([data-lg-entered],[data-lg-fallback])){opacity:.001}
 [data-lg-enter]:where([data-lg-entered],[data-lg-fallback]){animation:lg-enter 360ms cubic-bezier(.2,.8,.2,1)}
}
[data-lg-field],[data-lg-notice]{display:flex;align-items:center;gap:8px;box-sizing:border-box;min-width:0;min-height:46px;padding:5px 6px 5px 16px;border-radius:999px}
[data-lg-field]>:where(svg){opacity:.7;flex:none}
[data-lg-expand]{padding-left:5px}
[data-lg-expand=false]{pointer-events:none}
[data-lg-expand=false]>:where(button){pointer-events:auto}
[data-lg-expand=false]>:where(input){opacity:0}
[data-lg-expand=false]:where([data-lg-fallback]){clip-path:circle(23px at 23px 50%)}
[data-lg-field=search]{position:relative}
[data-lg-search-ring]{
  position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;
  stroke:#007aff;opacity:0
}
[data-lg-search-ring]>:where(path:first-child){filter:blur(1.25px)}
[data-lg-search-ring]>:where(path:nth-child(2)){filter:blur(.65px)}
:where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]{opacity:1}
/* Without the renderer the field is a circular CSS capsule. */
:where([data-lg-fallback])>[data-lg-search-ring]{
  border-radius:inherit;outline:2px solid #007aff;box-shadow:0 0 3px 3px rgb(0 122 255 / .4)
}
:where([data-lg-fallback])>[data-lg-search-ring]>:where(path){display:none}
/* Keep native outlines for custom focus styles and high contrast. */
[data-lg-field]:where(:has(>[data-lg-search-ring]):has(>input:focus-visible)){outline:var(--lg-focus-ring,none)}
@container style(--lg-focus-ring){
  [data-lg-search-ring]{display:none}
}
@media (forced-colors:active){
  [data-lg-search-ring]{display:none}
  [data-lg-field=search]:where(:has(>input:focus-visible)){outline:2px solid Highlight}
}
@media (prefers-reduced-motion:no-preference){
 [data-lg-expand=true]>:where(input){transition:opacity 140ms ease-out 90ms}
 [data-lg-search-ring]{transition:opacity 140ms ease-out}
 [data-lg-search-ring]>:where(path:first-child){opacity:0;transition:opacity 140ms ease-out}
 :where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]{transition:opacity 180ms ease-out}
 :where([data-lg-field]:has(>input:focus-visible))>[data-lg-search-ring]>:where(path:first-child){opacity:.32;transition:opacity 200ms ease-out 40ms}
}
[data-lg-field]>:where(input){-webkit-appearance:none;appearance:none;min-width:0;flex:1;background:transparent;border:0;padding:0;outline:none;color:inherit;font:inherit;font-size:16px;line-height:1.4}
[data-lg-field]>:where(input)::placeholder{color:currentColor;opacity:.65}
[data-lg-field]>:where(input)::-webkit-search-cancel-button{appearance:none}
[data-lg-field=composer]:where(:has(input:focus-visible)),[data-lg-field]>:where(button:focus-visible),[data-lg-notice]>:where(button:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
[data-lg-field]>:where(button),[data-lg-notice]>:where(button){-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:36px;min-height:36px;border:none;border-radius:999px;padding:0 6px;color:inherit;font:inherit;font-weight:600;background:none;cursor:pointer;touch-action:manipulation}
:where([data-lg-field])>[data-lg-send]{background:var(--lg-send,#007aff);color:white}
[data-lg-field]>:where(button:disabled),[data-lg-notice]>:where(button:disabled){opacity:.45;cursor:default}
[data-lg-field]>:where(button:active:not(:disabled)),[data-lg-notice]>:where(button:active:not(:disabled)){opacity:.7}
[data-lg-notice]{border-radius:22px;font-size:14px}
[data-lg-notice]>:where(output){flex:1;overflow-wrap:anywhere}
[data-lg-button-ring]{position:absolute;inset:0;border-radius:inherit;pointer-events:none}
[data-lg-button]:where(:focus-visible){outline:none}
:where([data-lg-button]:focus-visible)>[data-lg-button-ring]{outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
[data-lg-segmented]{--_lg-selection:var(--lg-segment-selected-color,#0091ff);display:inline-flex;align-items:stretch;box-sizing:border-box;padding:var(--lg-segmented-padding,2px);border-radius:var(--lg-segmented-radius,999px);-webkit-tap-highlight-color:transparent;touch-action:pan-y}
[data-lg-segment]{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:var(--lg-segment-gap,6px);flex:1 1 0;min-width:0;min-height:var(--lg-segment-height,28px);box-sizing:border-box;padding:0 var(--lg-segment-padding,9px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;outline-offset:-3px}
[data-lg-segment]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
:where([data-lg-segmented]:active) [data-lg-segment]:where(:focus),[data-lg-segment]:where(:focus:not(:focus-visible)){outline:none}
@media(hover:hover) and (pointer:fine){
  :where([data-lg-fallback]) [data-lg-segment]{transition:background-color 160ms ease-out}
  :where([data-lg-fallback]) [data-lg-segment]:where(:hover:not(:disabled,[data-selected])){background-color:rgb(0 0 0 / .05)}
  :where([data-lg-fallback][data-lg-appearance=dark]) [data-lg-segment]:where(:hover:not(:disabled,[data-selected])){background-color:rgb(255 255 255 / .08)}
}
[data-lg-switch]{
  -webkit-appearance:none;appearance:none;position:relative;display:inline-block;flex:none;box-sizing:border-box;
  width:var(--lg-switch-width,63px);height:var(--lg-switch-height,28px);padding:0;margin:0;border:0;border-radius:999px;
  background:none;cursor:pointer;vertical-align:middle;
  -webkit-tap-highlight-color:transparent
}
[data-lg-switch]:where(:has(>[data-lg-appearance=dark])){color-scheme:dark}
[data-lg-switch]:where(:has(>[data-lg-appearance=light])){color-scheme:light}
[data-lg-switch-track]{
  position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:var(--lg-switch-off,light-dark(#e9e9ea,#59595e));
  --_lg-r:min(31.25%,calc(var(--lg-switch-height,28px) / 2))
}
[data-lg-switch-track=on]{background:var(--lg-switch-on,light-dark(#34c759,#30d158))}
:where([data-lg-switch]:not([data-lg-on]))>[data-lg-switch-track=on]{opacity:0}
[data-lg-switch]:where(:disabled){opacity:var(--lg-disabled-opacity,.5);cursor:default}
[data-lg-switch]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
/* The iOS canvas stays put. The accessible knob moves independently above it. */
[data-lg-thumb-stage]{position:absolute;inset:0;pointer-events:none}
:where([data-lg-switch])>[data-lg-thumb-stage]{inset:var(--lg-switch-inset,2px)}
[data-lg-switch-thumb]{
  position:absolute;top:50%;transform:translateY(-50%);inset-inline-start:var(--lg-switch-inset,2px);
  width:var(--lg-switch-thumb-width,37px);height:calc(100% - 2 * var(--lg-switch-inset,2px));
  border-radius:999px;pointer-events:none
}
[data-lg-thumb-face]{position:absolute;inset:0;border-radius:inherit;background:#fff;box-shadow:var(--lg-thumb-shadow,0 1px 2px rgb(0 0 0 / .1),0 3px 12px rgb(0 0 0 / .1));pointer-events:none}
:where([data-lg-thumb-stage])+[data-lg-switch-thumb]{top:var(--lg-switch-inset,2px);transform:none}
:where([data-lg-switch-thumb])>[data-lg-thumb-face]{background:none;box-shadow:var(--lg-thumb-shadow,0 1px 4px rgb(0 0 0 / .1))}
:where([data-lg-switch-thumb])>[data-lg-thumb-face]::before{
  content:"";position:absolute;inset:0;border-radius:inherit;background:var(--lg-switch-thumb,#fff);
  --_lg-r:31.25%
}
@supports (clip-path:shape(from 0 0,hline to 100%,vline to 100%,close)){
  :where([data-lg-switch-thumb])>[data-lg-thumb-face]::before{border-radius:0}
}
/* A circular end eases into a longer, continuous shoulder over 1.6 radii.
   Clip the paint only, leaving the raised lens, shadow and hit area intact. */
[data-lg-switch-track],:where([data-lg-switch-thumb])>[data-lg-thumb-face]::before{
  --_lg-a:calc(.105 * var(--_lg-r));--_lg-b:calc(.293 * var(--_lg-r));
  --_lg-c:calc(.544 * var(--_lg-r));--_lg-d:calc(.75 * var(--_lg-r));--_lg-e:calc(1.6 * var(--_lg-r));
  clip-path:shape(from 0 50%,
    curve to var(--_lg-b) 14.65% with 0 36.74% / var(--_lg-a) 24%,
    curve to var(--_lg-e) 0 with var(--_lg-c) 2.1% / var(--_lg-d) 0,
    hline to calc(100% - var(--_lg-e)),
    curve to calc(100% - var(--_lg-b)) 14.65% with calc(100% - var(--_lg-d)) 0 / calc(100% - var(--_lg-c)) 2.1%,
    curve to 100% 50% with calc(100% - var(--_lg-a)) 24% / 100% 36.74%,
    curve to calc(100% - var(--_lg-b)) 85.35% with 100% 63.26% / calc(100% - var(--_lg-a)) 76%,
    curve to calc(100% - var(--_lg-e)) 100% with calc(100% - var(--_lg-c)) 97.9% / calc(100% - var(--_lg-d)) 100%,
    hline to var(--_lg-e),
    curve to var(--_lg-b) 85.35% with var(--_lg-d) 100% / var(--_lg-c) 97.9%,
    curve to 0 50% with var(--_lg-a) 76% / 0 63.26%, close)
}
[data-lg-slider]{
  --_lg-half:calc(var(--lg-slider-thumb-width,37px) / 2);
  --_lg-progress:var(--_lg-position,var(--lg-slider-fraction));
  --_lg-pull:0px;
  position:relative;display:block;box-sizing:border-box;min-width:80px;height:var(--lg-slider-height,44px);
  -webkit-tap-highlight-color:transparent;touch-action:pan-y;-webkit-user-select:none;user-select:none
}
[data-lg-slider]:where(:has([data-lg-slider-rail]>[data-lg-appearance=dark])){color-scheme:dark}
[data-lg-slider]:where(:has([data-lg-slider-rail]>[data-lg-appearance=light])){color-scheme:light}
[data-lg-slider]:where([data-disabled]){opacity:var(--lg-disabled-opacity,.5)}
[data-lg-slider-track]{
  position:absolute;inset-inline:calc(.77 * var(--_lg-pull) - .365 * max(var(--_lg-pull),-1 * var(--_lg-pull))) calc(-.77 * var(--_lg-pull) - .365 * max(var(--_lg-pull),-1 * var(--_lg-pull)));top:0;bottom:0;
  height:calc(var(--lg-slider-track-height,6px) * var(--_lg-thickness,1));margin-block:auto;border-radius:999px;
  background:var(--lg-slider-track,light-dark(#00000019,#ffffff19));overflow:hidden;pointer-events:none
}
[data-lg-slider-fill]{
  /* Follow the centre of the thumb, easing into a completely empty or full track at the ends. */
  --_lg-end:calc(var(--_lg-half) * min(1,var(--_lg-progress) * 50,(1 - var(--_lg-progress)) * 50));
  width:calc(var(--_lg-end) + (100% - 2 * var(--_lg-end)) * var(--_lg-progress));
  height:100%;background:var(--lg-slider-fill,light-dark(#0088ff,#0091ff));border-radius:inherit
}
[data-lg-slider-rail]{position:absolute;top:0;bottom:0;inset-inline:var(--_lg-half);pointer-events:none}
[data-lg-slider-thumb]{
  position:absolute;top:0;bottom:0;inset-inline-start:calc(100% * var(--_lg-progress) + 1.135 * var(--_lg-pull));
  width:var(--lg-slider-thumb-width,37px);height:var(--lg-slider-thumb-height,24px);margin-block:auto;
  margin-inline-start:calc(-1 * var(--_lg-half));border-radius:999px;pointer-events:auto
}
:where([data-lg-slider-rail])>[data-lg-thumb-stage]{inset-inline:calc(-1 * var(--_lg-half));height:var(--lg-slider-thumb-height,24px);margin-block:auto}
:where([data-lg-thumb-stage])+[data-lg-slider-thumb]{inset-inline-start:0}
:where([data-lg-slider]:has([data-lg-thumb-stage])) [data-lg-slider-fill]{width:100%;transform-origin:left}
[data-lg-slider-fill]:where(:dir(rtl)){transform-origin:right}
:where([data-lg-slider-thumb])>[data-lg-thumb-face]{
  background:var(--lg-slider-thumb,#fff);
  box-shadow:var(--lg-thumb-shadow,0 1px 10px rgb(0 0 0 / .15))
}
[data-lg-slider-ticks]{position:absolute;inset-inline:calc(var(--_lg-half) - 1px);top:calc(50% + 7px);display:flex;justify-content:space-between;pointer-events:none}
[data-lg-slider-ticks]>:where(span){width:2px;height:2px;border-radius:50%;background:currentColor;opacity:.5}
[data-lg-slider-thumb]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
[data-lg-toolbar]{display:inline-flex;align-items:center;gap:var(--lg-toolbar-gap,4px);box-sizing:border-box;padding:var(--lg-toolbar-padding,3px);border-radius:999px;--icon-size:14px}
[data-lg-toolbar]:where([data-orientation=vertical]){flex-direction:column}
[data-lg-toolbar-item]{-webkit-appearance:none;appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;min-width:var(--lg-toolbar-item-size,22px);height:var(--lg-toolbar-item-size,22px);padding:0 var(--lg-toolbar-item-padding,0px);margin:0;border:0;border-radius:999px;background:none;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;outline-offset:-2px}
[data-lg-toolbar-item]:where([aria-pressed=true]){background:color-mix(in srgb,currentColor 12%,transparent)}
[data-lg-toolbar-item]>:where(svg){width:14px;height:14px}
[data-lg-toolbar-item]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
[data-lg-toolbar-spacer]{flex:1 0 var(--lg-toolbar-space,8px);align-self:stretch;pointer-events:none}
[data-lg-toolbar-spacer]:where([data-sizing=fixed]){flex-grow:0}
[data-lg-toolbar-separator]{flex:none;align-self:stretch;width:1px;margin:5px 2px;background:currentColor;opacity:.14}
[data-lg-morph]{position:relative;display:inline-flex;align-items:center;justify-content:center;isolation:isolate}
[data-lg-piece]{display:flex;flex:none;position:relative}
[data-lg-piece]:where(:first-of-type){z-index:1}
[data-lg-button]:where([data-lg-press]),[data-lg-piece]:where(:has([data-lg-press])){z-index:2}
[data-lg-button]:where([data-lg-press=held]),[data-lg-piece]:where(:has([data-lg-press=held])){z-index:3}
[data-lg-pages]{display:inline-flex;align-items:center;justify-content:center;min-height:36px;padding:8px 14px;box-sizing:border-box;border-radius:999px;cursor:pointer;touch-action:pan-y;user-select:none;-webkit-tap-highlight-color:transparent}
[data-lg-pages]:where([aria-disabled=true]){opacity:var(--lg-disabled-opacity,.45);cursor:default}
[data-lg-pages]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:3px}
[data-lg-dots]{display:flex;align-items:center;pointer-events:none}
[data-lg-dot]{display:grid;place-items:center;width:var(--lg-page-pitch,15.5px);height:16px}
[data-lg-dot]::after{content:"";width:7.5px;height:7.5px;background:currentColor;border-radius:50%;opacity:.32}
[data-lg-dot]:where([data-edge])::after{transform:scale(.62)}
[data-lg-dot]:where([data-selected])::after{opacity:1;transform:scale(1.12);background:var(--lg-page-active,currentColor)}
@media(prefers-reduced-motion:no-preference){
 [data-lg-dot]::after{transition:transform 180ms ease-out,opacity 150ms ease-out}
 [data-lg-dot]:where([data-selected])::after{transition-duration:150ms,15.625ms}
 :where([data-lg-pages][data-lg-scrubbing]) [data-lg-dots]{transform:scale(1.05)}
 [data-lg-dots]{transition:transform 250ms linear(0,0.0401,0.1313,0.2431,0.3577,0.4656,0.562,0.6452,0.7154,0.7736,0.821,0.8594,0.89,0.9144,0.9336,0.9487,0.9605,0.9696,0.9767,0.9822,1)}
 /* Only the CSS fallback resizes during motion. The renderer folds the glass and icons together. */
 [data-lg-tabbar]:where([data-lg-fallback][data-minimizable]){transition:width 320ms cubic-bezier(.2,.82,.22,1)}
 @keyframes lg-tab-reveal{0%,10%{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}
 :where([data-lg-tabbar][data-expanding]) [data-lg-tab-label],:where([data-lg-tabbar][data-expanding] [data-lg-tab]:not([data-selected]))>[data-lg-tab-icon]{animation:lg-tab-reveal 160ms ease-out}
 :where([data-lg-tabbar][data-lg-fallback][data-minimizable] [data-selected])>[data-lg-tab-icon]{transition:transform 180ms cubic-bezier(.2,.82,.22,1)}
 :where([data-lg-tabbar][data-lg-fallback][data-minimized]) [data-lg-tab-label]{transition:opacity 90ms ease-out}
}
:where([data-lg-tabbar][data-minimized]) [data-lg-tab-label]{opacity:0}
:where([data-lg-tabbar][data-minimized]) [data-lg-tab-icon]{transform:translateY(calc((12px + var(--lg-tab-gap,1px))/2))}
:where([data-lg-tabbar][data-lg-ink]) [data-lg-tab-icon]{transform:translateX(var(--_lg-tab-start,0px));will-change:transform}
[data-lg-tabbar]{--_lg-selection:var(--lg-tab-selected-color,#0091ff);--lg-segmented-padding:4px;padding-inline:8px;--lg-segment-height:54px;--lg-segment-padding:2px;--lg-segment-gap:0px;width:calc(var(--lg-tab-count,5) * var(--lg-tab-width,86px) + 16px);max-width:100%;font-size:10px;font-weight:600;letter-spacing:.01em}
[data-lg-tab]{flex:1 1 0;min-width:0;flex-direction:column;gap:var(--lg-tab-gap,1px);padding-top:1px}
:where([data-lg-segmented][data-lg-fallback]) [data-lg-segment]:where([data-selected]){background:rgb(0 0 0 / .075)}
:where([data-lg-segmented][data-lg-fallback][data-lg-appearance=dark]) [data-lg-segment]:where([data-selected]){background:rgb(0 0 0 / .34)}
[data-lg-tab-icon]{display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--lg-tab-icon-size,28px);height:var(--lg-tab-icon-size,28px);--icon-size:var(--lg-tab-icon-size,28px)}
[data-lg-tab-icon]>:where(img){border-radius:50%;object-fit:cover}
[data-lg-tab-label]{max-width:100%;overflow:hidden;text-overflow:ellipsis;line-height:12px;white-space:nowrap}
/* Reserve the compact icon's column as the other tabs grow out beside it. */
:where([data-lg-tabbar][data-expanding]) [data-lg-tab]{padding-inline:0}
:where([data-lg-tabbar][data-expanding]) [data-lg-tab]:where([data-selected]){min-width:min(40px,100%)}
:where([data-lg-tabbar][data-expanding]) [data-lg-tab-label]{transform-origin:center top;max-width:max(100%,40px);text-overflow:clip}
:where([data-lg-tabbar][data-expanding]) [data-lg-tab-icon]{transform-origin:center bottom}
[data-lg-menu-popup]{
  display:flex;flex-direction:column;box-sizing:border-box;width:var(--lg-menu-width,256px);max-width:calc(100vw - 16px);
  outline:none;font:var(--lg-menu-font,400 17px/22px -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif);
  letter-spacing:-.025em;-webkit-font-smoothing:antialiased;transform-origin:top center;
  -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none
}
[data-lg-menu-clip]{position:relative;z-index:1;display:flex;flex-direction:column;min-height:0;border-radius:inherit;opacity:var(--lg-menu-content,1)}
/* Keep the drop visible even if the worker is still producing its first frame. */
:where([data-lg-menu-popup]:not([data-lg-entered],[data-lg-fallback]))>[data-lg-menu-clip]{
  background:light-dark(rgb(250 250 252 / .9),rgb(43 43 45 / .9))
}
[data-lg-menu-content]{
  position:relative;box-sizing:border-box;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;
  padding:var(--lg-menu-padding,6px);border-radius:inherit;
  /* Rows at the panel's top and bottom edge round concentric with it: its radius less its inset. */
  --_lg-edge:max(var(--lg-menu-row-radius,13px),calc(var(--lg-menu-radius,32px) - var(--lg-menu-padding,6px)))
}
[data-lg-menu-content]::-webkit-scrollbar{display:none}
[data-lg-menu-content]:where(:has(>[data-lg-menu-heading]:first-child)){padding-block-start:14px}
[data-lg-menu-active]{background:var(--lg-row-tint,color-mix(in srgb,currentColor 8%,transparent))}
[data-lg-menu-item]:where([data-lg-menu-current]){background:color-mix(in srgb,currentColor 8%,transparent)}
[data-lg-menu-popup]:where([data-lg-menu-covered]){scale:.96875}
:where([data-lg-menu-covered])>[data-lg-menu-clip]{opacity:.5}
[data-lg-stack-source]{opacity:0}
[data-lg-menu-face]{display:inline-flex;align-items:center;justify-content:center;gap:inherit;opacity:var(--lg-menu-icon,1);transform:var(--lg-menu-icon-transform,none)}
[data-lg-button]:where([data-lg-hidden][data-lg-face-proxied]){opacity:0}
:where([data-lg-face-proxied])>[data-lg-button-face]{visibility:hidden}
[data-lg-menu-face-proxy]{position:absolute;z-index:0;box-sizing:border-box;display:inline-flex;align-items:center;white-space:nowrap;pointer-events:none;transform-origin:center}
:where([data-lg-menu-face-proxy])>[data-lg-menu-face]{opacity:1;transform:none}
[data-lg-menu-item]{
  display:flex;position:relative;align-items:center;gap:14px;min-height:var(--lg-menu-row,44px);
  box-sizing:border-box;padding:5px 16px;padding-inline-start:38px;border-radius:var(--lg-menu-row-radius,13px);
  color:inherit;text-decoration:none;cursor:default;outline:none;touch-action:manipulation
}
:where([data-lg-menu-content])>[data-lg-menu-item]:where(:first-child),:where([data-lg-menu-content]>[data-lg-menu-submenu]:first-child)>[data-lg-menu-item]{border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content])>[data-lg-menu-item]:where(:last-child),:where([data-lg-menu-content]>[data-lg-menu-submenu]:last-child)>[data-lg-menu-item]{border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child)>[data-lg-menu-item]:where(:first-child){border-start-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:first-child)>[data-lg-menu-item]:where(:last-child){border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child)>[data-lg-menu-item]:where(:first-child){border-end-start-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-menu-actions]:last-child)>[data-lg-menu-item]:where(:last-child){border-end-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:first-child)>[data-lg-menu-item]:where(:first-child){border-start-start-radius:var(--_lg-edge);border-start-end-radius:var(--_lg-edge)}
:where([data-lg-menu-content]>[data-lg-select-group]:last-child)>[data-lg-menu-item]:where(:last-child){border-end-start-radius:var(--_lg-edge);border-end-end-radius:var(--_lg-edge)}
[data-lg-menu-item]:where([aria-disabled=true]){opacity:var(--lg-disabled-opacity,.32)}
:where([data-lg-menu-popup]:not([data-lg-pointer])>[data-lg-menu-clip]>[data-lg-menu-content]) [data-lg-menu-item]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:-3px}
:where([data-lg-menu-popup][data-lg-pointer]) [data-lg-menu-item]:where(:focus){outline:none}
[data-lg-menu-item]:where(:active:not([aria-disabled=true])){background:color-mix(in srgb,currentColor 10%,transparent)}
[data-lg-menu-destructive]{color:var(--lg-menu-destructive,light-dark(#bd1525,#ff9098))}
[data-lg-menu-icon]{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;flex:none}
[data-lg-menu-icon]>:where(svg){width:100%;height:100%}
[data-lg-menu-label]{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-lg-menu-subtitle]{display:block;overflow:hidden;text-overflow:ellipsis;font-size:13px;line-height:18px;opacity:.76}
[data-lg-menu-item]:where(:has([data-lg-menu-subtitle])){min-height:61px}
[data-lg-menu-detail]{flex:none;text-align:end;font-size:14px;opacity:.72}
[data-lg-menu-check],[data-lg-menu-chevron]{flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
[data-lg-menu-check]{position:absolute;inset-inline-start:12px}
[data-lg-menu-chevron]{width:16px;height:16px}
:where([data-lg-menu-subtrigger]:dir(rtl)) [data-lg-menu-chevron]{transform:scaleX(-1)}
[data-lg-menu-heading]{padding:9px 38px 11px;font-size:13px;line-height:18px;font-weight:500;opacity:.73}
[data-lg-menu-separator]{height:1px;margin:10px 18px;background:currentColor;opacity:.12;transform:scaleY(.75)}
[data-lg-menu-actions]{display:flex;align-items:stretch}
:where([data-lg-menu-actions])>[data-lg-menu-item]{flex:1;min-width:0;flex-direction:column;justify-content:center;gap:5px;min-height:58px;padding:4px 1px;font-size:12px;font-weight:550;line-height:16px}
/* A choice in the strip is marked by the tile it sits on: there is no room beside it for a check. */
:where([data-lg-menu-actions])>[data-lg-menu-item]:where([aria-checked=true]){background:color-mix(in srgb,currentColor 7%,transparent)}
:where([data-lg-menu-actions]) [data-lg-menu-check]{display:none}
:where([data-lg-menu-actions]) [data-lg-menu-label]{flex:none;max-width:100%}
:where([data-lg-menu-actions]) [data-lg-menu-icon]{width:24px;height:24px}
[data-lg-menu-back]{padding-inline-start:24px;font-weight:550;min-height:50px}
:where([data-lg-menu-stacked]) [data-lg-menu-chevron]{animation:lg-turn .28s cubic-bezier(.2,.8,.2,1)}
@keyframes lg-turn{from{transform:rotate(-90deg)}}
@media (prefers-reduced-motion:no-preference){
  [data-lg-menu-item]{transition:background-color .1s ease-out}
  [data-lg-menu-active]{transition-duration:45ms}
}
@media (prefers-reduced-motion:reduce){:where([data-lg-menu-stacked]) [data-lg-menu-chevron]{animation:none}}
[data-lg-select-trigger]{justify-content:flex-start;min-width:var(--lg-select-width,180px);min-height:var(--lg-select-height,36px);padding-inline:14px 10px;text-align:start}
[data-lg-select-trigger]:where(:not([data-lg-menu-face-proxy])){position:relative}
[data-lg-select-ring]{transition:box-shadow 140ms ease}
[data-lg-select-trigger]:where([data-size=sm]){min-height:var(--lg-select-height-sm,30px);padding-inline:11px 8px;font-size:13px}
:where([data-lg-select-trigger][data-invalid])>[data-lg-select-ring],[data-lg-menu-face-proxy]:where([data-lg-select-trigger][data-invalid]){box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*100%),transparent),0 0 0 3px color-mix(in srgb,var(--lg-invalid,light-dark(#ff3b30,#ff453a)) calc(var(--_lg-ring,1)*18%),transparent)}
:where([data-lg-select-trigger][data-invalid]:focus-visible)>[data-lg-button-ring]{outline-color:var(--lg-invalid,light-dark(#ff3b30,#ff453a))}
:where([data-lg-select-trigger][data-invalid]) [data-lg-select-chevron]{color:var(--lg-invalid,light-dark(#ff3b30,#ff453a));opacity:.92}
:where([data-lg-select-trigger])>[data-lg-button-face]{flex:1}
:where([data-lg-select-trigger]) [data-lg-menu-face]{flex:1;min-width:0;justify-content:space-between;gap:10px}
[data-lg-select-value]{display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1}
[data-lg-select-text]{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-lg-select-icon]{display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;opacity:.88}
:where([data-lg-select-trigger][data-size=sm]) [data-lg-select-icon]{width:14px;height:14px}
[data-lg-select-icon]>:where(svg),[data-lg-select-value]>:where(svg){width:100%;height:100%;flex:none}
[data-lg-select-value]>:where(svg){width:16px;height:16px}
:where([data-lg-select-trigger][data-placeholder]) [data-lg-select-value]{opacity:var(--lg-select-placeholder-opacity,.62)}
[data-lg-select-chevron],[data-lg-select-check]{flex:none;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}
[data-lg-select-chevron]{width:14px;height:14px;stroke-width:2.4;opacity:.72}
:where([data-lg-select-trigger][data-size=sm]) [data-lg-select-chevron]{width:13px;height:13px}
[data-lg-select-popup]{width:max-content;min-width:var(--lg-anchor-width,0px);font-size:15px;line-height:20px}
:where([data-lg-select-popup]) [data-lg-menu-content]:where(:has(>[data-lg-select-group]:first-child>[data-lg-select-label]:first-child)){padding-block-start:8px}
[data-lg-select-label]{padding:6px 14px 4px;font-size:12px;line-height:16px}
[data-lg-select-option]{gap:10px;min-height:var(--lg-select-row,36px);padding-block:4px;padding-inline:14px 12px}
:where([data-lg-select-option])>[data-lg-menu-icon]{width:16px;height:16px;opacity:.88}
:where([data-lg-select-option])>[data-lg-menu-label]{display:flex;flex-direction:column;gap:1px}
[data-lg-select-option-title]{display:inline-flex;align-items:center;gap:8px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-lg-select-option-title]>:where(svg){width:16px;height:16px;flex:none}
[data-lg-select-option]:where(:has([data-lg-menu-subtitle])){min-height:54px;padding-block:7px}
[data-lg-select-check]{width:16px;height:16px;stroke-width:2.4}
:where([data-lg-select-popup]) [data-lg-menu-separator]{margin:6px 14px}
[data-lg-menu-content]:where([data-scroll-top]:not([data-scroll-bottom])){mask-image:linear-gradient(to bottom,transparent,black 24px);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px)}
[data-lg-menu-content]:where([data-scroll-bottom]:not([data-scroll-top])){mask-image:linear-gradient(to top,transparent,black 24px);-webkit-mask-image:linear-gradient(to top,transparent,black 24px)}
[data-lg-menu-content]:where([data-scroll-top][data-scroll-bottom]){mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,black 24px,black calc(100% - 24px),transparent)}
[data-lg-scroll-cue]{position:absolute;inset-inline:0;z-index:2;height:20px;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.62;transition:opacity 120ms ease}
[data-lg-scroll-cue=up]{top:2px}
[data-lg-scroll-cue=down]{bottom:2px}
[data-lg-scroll-cue]:where(:hover){opacity:1}
[data-lg-scroll-cue]>:where(svg){width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
[data-lg-dialog-overlay]{position:fixed;inset:0;z-index:45;display:grid;place-items:center;padding:16px;box-sizing:border-box}
[data-lg-popover]{max-width:calc(100vw - 16px);outline:none;box-sizing:border-box;font:var(--lg-popover-font,400 16px/1.35 -apple-system,BlinkMacSystemFont,"Inter Variable",system-ui,sans-serif)}
[data-lg-popover-clip]{border-radius:inherit}
[data-lg-popover-scroll]{overflow:auto;overscroll-behavior:contain;border-radius:inherit}
[data-lg-popover-content]{overflow:clip;padding:var(--lg-popover-padding,18px);display:flex;flex-direction:column;gap:12px}
:where([data-lg-popover]:not([data-lg-entered],[data-lg-fallback]))>[data-lg-popover-clip]{background:light-dark(rgb(250 250 252 / .9),rgb(36 36 40 / .9))}
[data-lg-popover-source]{pointer-events:none;opacity:var(--_lg-source-opacity,0)}
[data-lg-popover]{--_lg-dialog-sec:rgb(128 128 128 / .18);--_lg-dialog-sec-hover:rgb(128 128 128 / .25);--_lg-dialog-sec-active:rgb(128 128 128 / .32)}
[data-lg-dialog-overlay]:where([data-placement=bottom]){align-items:end;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr);padding-bottom:max(16px,env(safe-area-inset-bottom));overflow:hidden}
[data-lg-dialog-overlay]:where([data-contained]){position:absolute}
[data-lg-dialog-backdrop]{position:absolute;inset:0;z-index:0}
[data-lg-dialog-backdrop]:where([data-dim]){background:var(--lg-dialog-backdrop,light-dark(rgb(0 0 0 / .2),rgb(0 0 0 / .48)))}
[data-lg-dialog-popup]{
  position:relative;z-index:1;box-sizing:border-box;
  width:min(var(--lg-dialog-width,300px),calc(100% - 8px));max-width:100%;
  outline:none;text-align:start;
  font:var(--lg-dialog-font,400 14.5px/20px -apple-system,BlinkMacSystemFont,"SF Pro Text","Inter Variable",system-ui,sans-serif);
  letter-spacing:-.014em;-webkit-font-smoothing:antialiased;
  --_lg-dialog-sec:rgb(0 0 0 / .09);--_lg-dialog-sec-hover:rgb(0 0 0 / .135);--_lg-dialog-sec-active:rgb(0 0 0 / .17)
}
[data-lg-dialog-popup]:where([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone])){
  --_lg-dialog-sec:rgb(255 255 255 / .14);--_lg-dialog-sec-hover:rgb(255 255 255 / .2);--_lg-dialog-sec-active:rgb(255 255 255 / .24)
}
[data-lg-dialog-content]{
  position:relative;z-index:1;box-sizing:border-box;display:flex;flex-direction:column;
  padding:var(--lg-dialog-padding,20px 14px 14px);border-radius:inherit
}
:where([data-lg-dialog-popup]:not([data-lg-entered],[data-lg-fallback]))>[data-lg-dialog-content]{
  background:light-dark(rgb(250 250 252 / .9),rgb(36 36 40 / .9))
}
[data-lg-dialog-title]{
  margin:0;padding-inline:8px;font-size:17px;line-height:22px;font-weight:680;letter-spacing:-.022em;text-wrap:balance
}
[data-lg-dialog-description]{
  margin:8px 0 0;padding-inline:8px;font-size:14.5px;line-height:20px;font-weight:400;opacity:.84;text-wrap:pretty
}
[data-lg-dialog-actions]{
  display:flex;align-items:stretch;gap:10px;margin-top:20px
}
[data-lg-dialog-actions]:where([data-direction=vertical]){flex-direction:column;gap:8px}
[data-lg-dialog-action]{
  -webkit-appearance:none;appearance:none;flex:1 1 0;min-width:0;min-height:var(--lg-dialog-action-height,42px);
  padding:0 16px;margin:0;border:0;border-radius:999px;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  font-family:inherit;font-size:16px;line-height:20px;font-weight:550;letter-spacing:-.018em;white-space:nowrap;cursor:pointer;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;touch-action:manipulation;
  background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec));color:inherit;
  transition:background-color 140ms ease,filter 140ms ease
}
[data-lg-dialog-action=primary]{
  background:var(--lg-dialog-action-bg,var(--lg-dialog-primary,#0088ff));color:#fff;font-weight:580
}
[data-lg-dialog-action=destructive]{
  background:var(--lg-dialog-action-bg,var(--lg-dialog-destructive,light-dark(#ff3b30,#ff453a)));color:#fff;font-weight:580
}
[data-lg-action-sheet]{max-height:100%;display:flex;flex-direction:column;--lg-dialog-padding:10px;--lg-dialog-action-height:48px}
:where([data-lg-action-sheet])>[data-lg-dialog-content]{overflow:auto;overscroll-behavior:contain;gap:7px;text-align:center}
:where([data-lg-action-sheet]) [data-lg-dialog-title]{margin:8px 0 4px;font-size:15px}
:where([data-lg-action-sheet]) [data-lg-dialog-description]{margin:0 0 8px}
[data-lg-sheet-action]{flex:none;white-space:normal;padding-block:10px}
[data-lg-sheet-action=destructive]{color:var(--lg-dialog-destructive,light-dark(#d82321,#ff6961));background:var(--lg-dialog-action-bg,var(--_lg-dialog-sec))}
[data-lg-sheet-action=cancel]{margin-top:7px;font-weight:680}
@media (hover:hover) and (pointer:fine){
  [data-lg-dialog-action=secondary]:where(:hover:not(:disabled)){background:var(--_lg-dialog-sec-hover)}
  [data-lg-dialog-action=primary]:where(:hover:not(:disabled)),[data-lg-dialog-action=destructive]:where(:hover:not(:disabled)){filter:brightness(1.06)}
}
[data-lg-flex],[data-lg-menu-item],[data-lg-dialog-action],[data-lg-toolbar-item],[data-lg-field]>:where(button),[data-lg-notice]>:where(button){--_lg-action-transform:none;transform:var(--_lg-action-transform,none)}
[data-lg-dialog-action]:where(:active:not(:disabled)){transition-duration:80ms}
[data-lg-dialog-action=secondary]:where(:active:not(:disabled)){background:var(--_lg-dialog-sec-active)}
[data-lg-dialog-action]:where(:disabled){cursor:default;opacity:var(--lg-disabled-opacity,.45)}
[data-lg-dialog-action]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:2px}
@media (prefers-reduced-motion:reduce){[data-lg-dialog-action]{transition:none}}
[data-lg-color-picker]{position:relative;display:inline-block;width:var(--lg-color-wheel-size,240px);height:var(--lg-color-wheel-size,240px);-webkit-tap-highlight-color:transparent}
[data-lg-color-picker]:where([data-disabled]){opacity:var(--lg-disabled-opacity,.45);pointer-events:none}
[data-lg-color-wheel-colors],[data-lg-color-wheel]{position:absolute;inset:0;border-radius:50%}
[data-lg-color-wheel-colors]{background:radial-gradient(closest-side,#fff,rgb(255 255 255 / 0)),conic-gradient(from 90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);box-shadow:0 10px 34px rgb(0 0 0 / .1)}
[data-lg-color-wheel]{cursor:crosshair;touch-action:none;-webkit-user-select:none;user-select:none;outline:none}
[data-lg-color-wheel]:where(:focus-visible){outline:var(--lg-focus-ring,2px solid Highlight);outline-offset:4px}
[data-lg-color-knob],[data-lg-color-point]{position:absolute;translate:-50% -50%;border-radius:50%;pointer-events:none}
[data-lg-color-knob]{width:14px;height:14px;background:var(--lg-color);box-shadow:0 0 0 2px #fff,0 1px 4px rgb(0 0 0 / .3)}
[data-lg-color-point]{width:6px;height:6px;background:var(--lg-color);box-shadow:0 0 0 1.5px rgb(255 255 255 / .95),0 0 0 2.5px rgb(0 0 0 / .16)}
/* After control resets so background:none on buttons cannot erase the fallback. */
[data-lg-fallback],:where([data-lg-group]:not([data-lg-entered])) [data-lg-button]{
  background-color:var(--lg-fallback-light,rgb(250 250 252 / .82));
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4),0 1px 5px rgb(0 0 0 / .14);
  -webkit-backdrop-filter:blur(8px) saturate(1.3);backdrop-filter:blur(8px) saturate(1.3)
}
[data-lg-fallback]:where([inert]:is([data-lg-menu-popup],[data-lg-popover],[data-lg-dialog-popup])){
  box-shadow:inset 0 0 0 1px rgb(255 255 255 / .4)
}
[data-lg-fallback]:where([data-lg-tone=dark],[data-lg-appearance=dark]:not([data-lg-tone])),:where([data-lg-group][data-lg-appearance=dark]:not([data-lg-entered])) [data-lg-button]{
  background-color:var(--lg-fallback-dark,rgb(44 44 46 / .82))
}
/* Accessibility modes last, after the fallback, so their backgrounds win. */
@media (prefers-contrast:more),(prefers-reduced-transparency:reduce){
  [data-lg-menu-clip],[data-lg-dialog-content]{background:light-dark(white,#171719);color:light-dark(black,white)}
  [data-lg-menu-heading],[data-lg-menu-subtitle],[data-lg-menu-detail],[data-lg-select-value],[data-lg-select-chevron],[data-lg-dialog-description]{opacity:1}
  [data-lg-menu-active]{outline:2px solid currentColor;outline-offset:-2px}
}
@media (forced-colors:active){
  :where([data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup])>[data-lg-canvas]{visibility:hidden}
  [data-lg-menu-popup],[data-lg-button],[data-lg-dialog-popup],[data-lg-dialog-action]{background:Canvas;color:CanvasText;border:1px solid CanvasText}
  [data-lg-dialog-action=primary]{background:Highlight;color:HighlightText}
  [data-lg-button]:where([data-lg-hidden]){opacity:0}
  [data-lg-menu-item]:where(:focus){forced-color-adjust:none;background:Highlight;color:HighlightText;outline:none}
  [data-lg-menu-item]:where([aria-disabled=true]){color:GrayText;opacity:1}
  [data-lg-select-value],[data-lg-select-chevron]{opacity:1}
}
`,Wo=`
[data-lg-labels],[data-lg-labels] *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;text-decoration-color:transparent!important}
[data-lg-labels] svg,[data-lg-labels] svg *{fill:transparent!important;stroke:transparent!important}
[data-lg-labels] :is(img,picture,video){opacity:0!important}
/* Keep the DOM thumb visible while there is no lens to replace it. */
:where(:not([data-lg-entered],[data-lg-thumb-stage][data-lg-entered]+*)>[data-lg-thumb-face]){opacity:1!important}
/* Over a page's own rule for every button: without it the browser takes a sideways drag. */
[data-lg-switch]{touch-action:pan-y!important}
[data-lg-absorbed]{opacity:0!important}
[data-lg-segmented]:is([data-lg-native-labels],[data-lg-fallback],[data-lg-ink]) [data-lg-segment][data-selected]{color:var(--_lg-selection)!important}
[data-lg-tab-icon]>:is(svg,img){width:100%!important;height:100%!important;max-width:none!important}
[data-lg-surface][data-lg-appearance=dark][data-lg-tone=light]:not([data-lg-labels]){color:var(--lg-label-light,#000)!important}
[data-lg-surface][data-lg-appearance=light][data-lg-tone=dark]:not([data-lg-labels]){color:var(--lg-label-dark,#fff)!important}
[data-lg-surface][data-lg-fading]:not([data-lg-labels],[data-lg-lifted]){transition:color ${.5}s cubic-bezier(.45,0,.55,1)!important}
`,pr="liquid-glass",Do=`@layer ${pr}{
${Go}
${Wo}
}`,Fd={"explicit-layer":`${Sa}
${Do}`,layered:`${Sa}
@layer reset,theme,base,${pr};
${Do}`,unlayered:`${Sa}
${Go}
@layer ${pr}{
${Wo}
}`},_o=new WeakSet});function Vo(t){if(typeof IntersectionObserver>"u"||document.scrollingElement!==document.documentElement)return null;let e=document.createElement("div");e.className=Ra,e.setAttribute("aria-hidden","true"),e.setAttribute("data-lg-ignore",""),document.body.append(e);let n=!1,r=0,i=-1,a=new IntersectionObserver(s=>{if(n)for(let o=0;o<s.length;o+=1){let l=s[o].intersectionRatio;if(l<=(Aa[0]??0)||l>=(Aa[1]??1)){n=!1,t();return}}},{threshold:Aa});return a.observe(e),{arm(){let s=Nd/(window.devicePixelRatio||1),o=e.getBoundingClientRect().top,l=r-o-s,c=s*2;l!==r&&(r=l,e.style.top=`${l}px`),c!==i&&(i=c,e.style.height=`${c}px`),n=!0},destroy(){a.disconnect(),e.remove()}}}var Nd,Aa,$o=Be(()=>{"use strict";gr();Nd=4,Aa=[.05,.95]});function qo(t){let{gesture:e,telemetry:n}=t,r=0,i=()=>e?Zr*.75-r:Dd,a=!1,s=!1,o=0,l=0,c=-1/0,u=performance.now(),f=-1/0,g=!1,m=!1,x=()=>{o&&cancelAnimationFrame(o),o=0,s=!1,t.park(),y?.arm()},b=(h,M=!1)=>{if(o=0,a||!s)return;let S=h??performance.now();if(t.sample(S),!M){let R=i();if(g&&S-c<R&&S-u<R){p();return}if(!g&&!m&&S-f<R&&S-l<=Pt.parkAfterMs){u=Math.max(u,S),p();return}}m=!1,f=S;let{draw:k,awake:C}=t.wants(S),P=Math.min(Math.max(0,S-u),Pt.stepCapMs)/1e3;if(k&&(M||S-c>=i())&&t.inFlight()<Pt.framesInFlight){u=Math.max(u,S);let R=c;c=S;let I=S-R-Zr+r;r=I>Zr?0:Math.min(Math.max(I,0),Zr/2),t.draw(S,P)&&(n.tick(kt.frame),g&&S-R>=Oo&&Number.isFinite(R)&&n.tick(kt.gap,S-R)),l=S}else k&&S-u>=i()?(u=S,t.step(S,P),l=S):!k&&!C&&(u=Math.max(u,S));g=k,!k&&!C&&S-l>Pt.parkAfterMs?x():p()},p=()=>{a||(o=requestAnimationFrame(b))},y=Vo(()=>v.wake()),w=()=>{document.visibilityState==="visible"?v.wake():s&&(o&&cancelAnimationFrame(o),o=0,s=!1,t.park())};document.addEventListener("visibilitychange",w);let v={get running(){return s},drawNow(){a||document.visibilityState==="hidden"||(o&&cancelAnimationFrame(o),o=0,l=performance.now(),m=!0,s=!0,b(void 0,!0))},wake(){a||document.visibilityState==="hidden"||(l=performance.now(),m=!0,!s&&(u=performance.now(),g=!1,s=!0,p()))},destroy(){a=!0,s=!1,o&&cancelAnimationFrame(o),o=0,y?.destroy(),document.removeEventListener("visibilitychange",w)}};return v}var Pt,Dd,Zr,Ta=Be(()=>{"use strict";fr();$o();Pt={maxHz:120,iosHz:60,parkAfterMs:400,framesInFlight:2,stepCapMs:100},Dd=1e3/Pt.maxHz*.75,Zr=1e3/Pt.iosHz});function Hd(t,e){let n=[],r=[],i="";for(let a=0;a<e.length;a+=1){let s=ei(t,e[a]);Jr.lastIndex=0;let o=0,l=Jr.exec(s);for(;l!==null;)i+=`${s.slice(o,l.index)}#`,n.push(Number(l[1])),r.push(l[2]==="px"?Yo.px:Yo.number),o=Jr.lastIndex,l=Jr.exec(s);i+=`${s.slice(o)};`}return{values:n,slacks:r,shape:i}}function Gd(t,e){let n=t.length,r=[];for(let a=0;a<n;a+=1)r.push(Hd(t[a].style,e));let i=[t[0]];for(let a=0;a<n-1;){let s=r[a],o=t[a].at,l=s.values,c=s.slacks,u=l.length,f=a+1;for(;f+1<n;){let g=f+1,m=r[g];if(m.shape!==s.shape||r[f].shape!==s.shape)break;let x=t[g].at-o,b=m.values,p=!0;for(let y=a+1;y<g;y+=1){let w=r[y].values,v=(t[y].at-o)/x;for(let h=0;h<u;h+=1){let M=l[h]+(b[h]-l[h])*v;if(Math.abs(w[h]-M)>c[h]){p=!1;break}}if(!p)break}if(!p)break;f=g}i.push(t[f]),a=f}return i}function Wd(t){let e=t.length;if(e<2)return null;let n=t[0],r=t[e-1];if(!(r.at>n.at))return null;let i=[];for(let l=0;l<Xo.length;l+=1){let c=Xo[l];if(n.style[c]===void 0)continue;let u=ei(n.style,c);for(let f=1;f<e;f+=1)if(ei(t[f].style,c)!==u){i.push(c);break}}if(!i.length)return null;let a=r.at-n.at,s=Gd(t,i),o=[];for(let l=0;l<s.length;l+=1){let c=s[l],u={offset:(c.at-n.at)/a};for(let f=0;f<i.length;f+=1){let g=i[f];u[g]=ei(c.style,g)}o.push(u)}return o}function jo(t,e){let n=t.document;if(typeof t.requestAnimationFrame!="function"||!n.timeline)return mr;let r=new Map,i=0,a=!1,s=!1,o=-1/0,l=[],c=0,u=(x,b)=>{b.animation?.cancel(),r.delete(x)},f=(x,b)=>{b.stale=!1;let p=[...b.past],{at:y,style:w}=p.at(-1);for(let S of b.plan.frames())y+=Gt.tickMs,w={...w,...S},p.push({at:y,style:w});b.until=y,b.course=p;let v=Wd(p);if(!v||typeof x.animate!="function"){u(x,b);return}let h=p[0],M=y-h.at;try{let{animation:S}=b,k=S?.effect;S&&k?(k.setKeyframes(v),k.updateTiming({duration:M})):b.animation=x.animate(v,{duration:M,fill:"backwards",id:Ca}),b.animation.startTime=h.at+Gt.latencyMs}catch{u(x,b)}},g=()=>{!i&&!a&&(i=t.requestAnimationFrame(m))},m=x=>{i=0;let b=x-o;if(o=x,b>0&&b<50&&(l.push(b),l.length>_d&&l.shift(),l.length>=3&&(s=zd(l)<Gt.fastFrameMs)),++c<4&&g(),s){for(let[w,v]of r)u(w,v);return}let p=n.timeline.currentTime,y=(typeof p=="number"?p:x)-Gt.latencyMs;for(let[w,v]of r)if(!w.isConnected)u(w,v);else if(v.stale)f(w,v);else if(y>=v.until){let h=v.animation!==null;u(w,v),h&&e?.(w)}r.size>0&&g()};return g(),{set(x,b,p,y){let w=r.get(x);if(b===null){w&&u(x,w);return}let v=null;if(!w&&!a&&!s&&y){v={...b};let k=x.style;v.transform!==void 0&&(v.transform=k.transform),v.opacity!==void 0&&(v.opacity=k.opacity),v.translate!==void 0&&(v.translate=k.translate),v.scale!==void 0&&(v.scale=k.scale)}if(Ko(x,b),a||(g(),s))return;if(!y){w&&p<w.until-Gt.latencyMs&&u(x,w);return}if(!w){let k=v?[{at:p-1e3/Pt.iosHz,style:v}]:[];w={past:k,plan:y,animation:null,course:[],until:-1/0,stale:!0},r.set(x,w),k.push({at:p,style:{...v,...b}}),f(x,w);return}let{past:h}=w,M=h.at(-1),S=M?{...M.style,...b}:{...b};if(M&&p<=M.at)M.style=S,w.stale=!0;else{if(M&&p-M.at>Gt.restMs){let k=h.length;for(let C of w.course)C.at>M.at&&C.at<p&&h.push(C);h.length===k&&h.push({...M,at:p-Gt.tickMs})}h.push({at:p,style:S})}for(;h.length>2&&h[1].at<p-Gt.latencyMs-Gt.tickMs;)h.shift();(w.plan.key!==y.key||p>w.until)&&(w.stale=!0),w.plan=y},destroy(){a=!0,i&&t.cancelAnimationFrame(i),i=0;for(let[x,b]of r)u(x,b)}}}var Gt,Ca,Xo,Ko,mr,_d,zd,Yo,Jr,ei,Ba=Be(()=>{"use strict";Ta();Gt={latencyMs:32+1e3/Pt.iosHz,restMs:1500/Pt.iosHz,tickMs:1e3/120,fastFrameMs:11},Ca="lg-glide",Xo=["transform","opacity","translate","scale"],Ko=(t,e)=>{let n=t.style;e.transform!==void 0&&n.transform!==e.transform&&(n.transform=e.transform),e.opacity!==void 0&&n.opacity!==e.opacity&&(n.opacity=e.opacity),e.translate!==void 0&&n.translate!==e.translate&&(n.translate=e.translate),e.scale!==void 0&&n.scale!==e.scale&&(n.scale=e.scale)},mr={set(t,e){e&&Ko(t,e)},destroy(){}},_d=5,zd=t=>[...t].sort((e,n)=>e-n)[t.length>>1]??1/0,Yo={px:.04,number:3e-4},Jr=/(-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)([a-z%]*)/gi;ei=(t,e)=>t[e]||(e==="opacity"?"1":"none")});function Se(t,e,n,r){t.target=e,t.params=n,t.active=!0,r!==void 0&&(t.velocity=r)}function ge(t,e){t.value=e,t.target=e,t.velocity=0,t.active=!1}function Ft(t){let e=t.length,n=[],r=[],i=[],a=[],s=[];for(let o=0;o<e;o+=1){let l=t[o];n.push(l.value),r.push(l.velocity),i.push(l.target),a.push(l.params),s.push(l.active)}return()=>{for(let o=0;o<e;o+=1){let l=t[o];l.value=n[o],l.velocity=r[o],l.target=i[o],l.params=a[o],l.active=s[o]}}}function Jo(t,e,n,r){let i=2*Math.PI/t.response,a=t.dampingRatio;if(a<1){let x=a*i,b=i*Math.sqrt(1-a*a),p=Math.exp(-x*r),y=(n+x*e)/b,w=Math.cos(b*r),v=Math.sin(b*r);return{offset:p*(e*w+y*v),velocity:p*((y*b-x*e)*w-(e*b+x*y)*v)}}if(a===1){let x=n+i*e,b=Math.exp(-i*r),p=e+x*r;return{offset:p*b,velocity:(x-i*p)*b}}let s=a*i,o=i*Math.sqrt(a*a-1),l=-s+o,c=-s-o,u=(n-l*e)/(c-l),f=e-u,g=Math.exp(l*r),m=Math.exp(c*r);return{offset:f*g+u*m,velocity:f*l*g+u*c*m}}function Ee(t,e){let n=t.params;if(!t.active||!n||!(e>0))return t.active;let r=t.value-t.target,i=t.velocity,a=2*Math.PI/n.response,s=n.dampingRatio,o,l;if(s<1){let f=s*a,g=a*Math.sqrt(1-s*s),m=Math.exp(-f*e),x=(i+f*r)/g,b=Math.cos(g*e),p=Math.sin(g*e);o=m*(r*b+x*p),l=m*((x*g-f*r)*b-(r*g+f*x)*p)}else if(s===1){let f=i+a*r,g=Math.exp(-a*e),m=r+f*e;o=m*g,l=(f-a*m)*g}else{let f=s*a,g=a*Math.sqrt(s*s-1),m=-f+g,x=-f-g,b=(i-m*r)/(x-m),p=r-b,y=Math.exp(m*e),w=Math.exp(x*e);o=p*y+b*w,l=p*m*y+b*x*w}let c=n.clamp===!0&&(o===0||r!==0&&Math.sign(o)!==Math.sign(r)),u=Math.abs(o)<Qo.displacement&&Math.abs(l)<Qo.speed;return c||u?(t.value=t.target,t.velocity=0,t.active=!1):(t.value=t.target+o,t.velocity=l),t.active}function el([t,e,n,r],i,a=24){if(i<=0)return 0;if(i>=1)return 1;let s=0,o=1,l=i;for(let u=0;u<a;u+=1){l=(s+o)/2;let f=1-l;3*f*f*l*t+3*f*l*l*n+l*l*l<i?s=l:o=l}let c=1-l;return 3*c*c*l*e+3*c*l*l*r+l*l*l}var Qo,ke,Zo,Wt=Be(()=>{"use strict";Qo={displacement:1e-4,speed:.001},ke=(t=0)=>({value:t,velocity:0,target:t,params:null,active:!1}),Zo=t=>({...t,clamp:!0})});function ri({attributeName:t,target:e}){return t==="style"&&e instanceof HTMLElement&&(e.hasAttribute("data-lg-receding")||(e.hasAttribute("data-lg-popover-clip")||e.hasAttribute("data-lg-dialog-content"))&&e.parentElement?.hasAttribute("data-lg-revealing")===!0)}function tl(t,e,n){if(!e.width||!e.height)return Kr(t);let r=n.width/e.width,i=n.height/e.height;return{x:ti(n.x+(t.left-e.left)*r),y:ti(n.y+(t.top-e.top)*i),width:ti(t.width*r),height:ti(t.height*i)}}var Ia,ni,ti,ii=Be(()=>{"use strict";ut();Ia="lg-panel",ni=new WeakMap;ti=t=>Math.round(t*64)/64});function rl(t,e){let n=new Map,r=new Map,i=[],a=new WeakMap,s=new AbortController,o={capture:!0,passive:!0,signal:s.signal},l=-1/0,c=-1/0,u=!1,f=0,g=h=>!h.closest("[data-lg-ignore]")&&(h.hasAttribute("data-lg-surface")||h.childElementCount!==0&&h.querySelector("[data-lg-surface]")!==null),m=(h,M,S)=>{if(!(h instanceof Element)||!g(h))return;let k=n.get(h);k||(k=new Set,n.set(h,k)),k.add(M+S),e()},x=(h,M,S)=>{if(n.size===0||!(h instanceof Element))return;let k=n.get(h);k&&(k.delete(M+S),k.size===0&&n.delete(h),e())},b=h=>{r.delete(h)&&e()},p=()=>{if(n.size>0)for(let h of n.keys())h.isConnected||n.delete(h);if(r.size>0)for(let[h,M]of r)(!M.isConnected||h.playState!=="running")&&r.delete(h);return n.size>0||r.size>0},y=(h=!0)=>{if(l=performance.now(),u=!1,i=[],typeof t.getAnimations!="function")return r.clear(),!1;let M=!1;for(let S of t.getAnimations()){if(S.playState!=="running"||S.id===Ia||(Pa(S)&&i.push(S),r.has(S)))continue;let k=typeof KeyframeEffect<"u"&&S.effect instanceof KeyframeEffect?S.effect.target:null,C=a.get(S);if(C===void 0&&(C=k!==null&&g(k),a.set(S,C),C)){let P=()=>b(S);S.addEventListener("finish",P,{signal:s.signal}),S.addEventListener("cancel",P,{signal:s.signal}),S.addEventListener("remove",P,{signal:s.signal})}!C||!k||(r.set(S,k),M=!0)}if(h&&r.size>0)for(let[S,k]of r)(!k.isConnected||S.playState!=="running")&&r.delete(S);return M},w=h=>{let M=h&&!u?Ud:nl;return(u||performance.now()-l>=M)&&y(!1),p()};t.addEventListener("transitionrun",h=>m(h.target,"t:",h.propertyName),o),t.addEventListener("transitionend",h=>x(h.target,"t:",h.propertyName),o),t.addEventListener("transitioncancel",h=>x(h.target,"t:",h.propertyName),o),t.addEventListener("animationstart",h=>m(h.target,"a:",h.animationName),o),t.addEventListener("animationend",h=>x(h.target,"a:",h.animationName),o),t.addEventListener("animationcancel",h=>x(h.target,"a:",h.animationName),o);let v=()=>{u=!0,c=performance.now(),!f&&(f=requestAnimationFrame(()=>{f=0,(u||l<=c)&&y()&&e()}))};for(let h of["pointerdown","pointerup","click","keydown"])t.addEventListener(h,v,o);return{get active(){return w(!1)},peek(){return p()},check:w,hint(){u=!0},scriptedAnimations(){if(u||performance.now()-l>=nl)y();else if(i.length>0){let h=0;for(let M=0;M<i.length;M+=1){let S=i[M];S.playState==="running"&&(h!==M&&(i[h]=S),h+=1)}i.length=h}return i},destroy(){s.abort(),cancelAnimationFrame(f),f=0,n.clear(),r.clear(),i=[]}}}var nl,Ud,Pa,Fa=Be(()=>{"use strict";Ba();ii();nl=16,Ud=250,Pa=t=>!("animationName"in t||"transitionProperty"in t)&&t.id!==Ca&&t.id!==Ia});function br(){return typeof navigator>"u"?!1:/\b(iPhone|iPad|iPod)\b/.test(navigator.userAgent)?!0:navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}var il,Oa=Be(()=>{"use strict";il=()=>typeof window<"u"&&"GestureEvent"in window&&br()});function ol(t){let e=t.rect,n=Math.max(t.magnify,.05),r=n<1?(1/n-1)*Math.max(e.width,e.height)*.5:0,i=t.role,a=0;if(i==="body"){let s=Math.min(e.width,e.height);a=Math.max(60,.25*s)}else if(i==="thumb"){let s=t.expansion??t.lift;a=Math.abs(50-41*s)*t.lift}else if(i==="lens"){let s=Math.min(e.width,e.height),o=t.expansion??t.lift;a=t.selectionLens?(9*Math.abs(o)+s/19)*t.lift:(.055+.046)*s*t.lift}return 4+r+a}function Na(t){let e=Math.min(1.5,Math.max(.25,Math.min(t.rect.width,t.rect.height)/84));return(t.role==="slider"||t.role==="thumb"?46:33)*e}function ll(t,e){let n=0,r=0,i=e.width,a=e.height;for(let s=0;s<t.length;s+=1){let o=t[s],l=o.role;if(l==="pill")continue;let c=o.rect,u=3+(l!=="body"&&o.lift>0?Na(o):0);n=Math.max(n,u-c.x,c.x+c.width+u-i),r=Math.max(r,u-c.y,c.y+c.height+u-a)}return{x:n,y:r}}var Da=Be(()=>{"use strict"});function qd(t,e,n){return!!(t===t.ownerDocument.documentElement||e.position==="fixed"||e.position==="sticky"||e.zIndex!=="auto"&&pl(e,n)||e.opacity!=="1"&&parseFloat(e.opacity)<1||e.transform!=="none"||e.translate!=="none"||e.rotate!=="none"||e.scale!=="none"||e.filter!=="none"||(e.backdropFilter??"none")!=="none"||e.clipPath!=="none"||(e.maskImage??"none")!=="none"||e.mixBlendMode!=="normal"||e.isolation==="isolate"||e.willChange!=="auto"&&/\b(transform|opacity|filter|translate|rotate|scale)\b/.test(e.willChange)||e.contain!=="none"&&/\b(layout|paint|strict|content)\b/.test(e.contain)||e.containerType==="size"||e.containerType==="inline-size")}function gl(t){if(t.length===0)return new Map;if(t.length===1)return new Map([[t[0],1]]);let e=new Map,n=new Map,r=l=>{let c=n.get(l);return c||(c=getComputedStyle(l),n.set(l,c)),c},i=l=>{let c=e.get(l);if(!c){let u=r(l),f=l.parentElement?r(l.parentElement):null,g=u.zIndex!=="auto"&&pl(u,f)&&parseInt(u.zIndex,10)||0;c={context:qd(l,u,f),z:g},e.set(l,c)}return c},a=new Map;for(let l of t){let c=[l];for(let u=l.parentElement;u;u=u.parentElement)i(u).context&&c.push(u);a.set(l,c)}let s=(l,c)=>{if(l===c)return 0;if(l.contains(c))return-1;if(c.contains(l))return 1;let u=a.get(l)??[l],f=a.get(c)??[c],g=u.length-1,m=f.length-1;for(;g>0&&m>0&&u[g]===f[m];)g-=1,m-=1;let x=u[g]??l,b=f[m]??c,p=i(x).z,y=i(b).z;return p!==y?p-y:x.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1},o=[...t].sort(s);return new Map(o.map((l,c)=>[l,c+1]))}function _a(t,e){let n=0,r=0;for(let i=e;i<t.length;i+=1){let a=t.charCodeAt(i);if(a===92)i+=1;else if(r)a===r&&(r=0);else if(a===34||a===39)r=a;else if(a===40)n+=1;else if(a===41)n=Math.max(0,n-1);else if(a===59&&n===0)return i}return t.length}function dl(t){let e={rest:[],transforms:{}};for(let n=0;;){let r=_a(t,n),i=t.slice(n,r),a=i.indexOf(":"),s=(a<0?"":i.slice(0,a)).trim().toLowerCase();if(Xd(s)?e.transforms[s]=i.slice(a+1).trim():i.trim()&&e.rest.push(i.trim()),r>=t.length)return e;n=r+1}}function si(t,e,n,r){if(n-e!==r.length)return!1;for(let i=0;i<r.length;i+=1){let a=t.charCodeAt(e+i);if((a>=65&&a<=90?a+32:a)!==r.charCodeAt(i))return!1}return!0}function Yd(t,e,n){let r=t.indexOf("/*",e);if(r>=0&&r+2<=n)return!0;for(let i=t.indexOf("(",e+3);i>=0&&i<n;){if(si(t,i-3,i,"var"))return!0;i=t.indexOf("(",i+1)}return!1}function oi(t,e,n){for(;e<n&&Nt(t.charCodeAt(e));)e+=1;for(;n>e&&Nt(t.charCodeAt(n-1));)n-=1;if(n-e>=9&&si(t,n-9,n,"important")){let r=n-9;for(;r>e&&Nt(t.charCodeAt(r-1));)r-=1;if(r>e&&t.charCodeAt(r-1)===33)for(n=r-1;n>e&&Nt(t.charCodeAt(n-1));)n-=1}if(e===n)return!1;for(let r of Kd)if(si(t,e,n,r))return!1;return!Yd(t,e,n)}function hl(t,e,n){let r=t.indexOf(":",e);if(r<0||r>=n)return-1;for(;e<r&&Nt(t.charCodeAt(e));)e+=1;for(;r>e&&Nt(t.charCodeAt(r-1));)r-=1;for(let i=0;i<ai.length;i+=1)if(si(t,e,r,ai[i]))return i;return-1}function fl(t,e,n,r,i,a){for(;e<n&&Nt(t.charCodeAt(e));)e+=1;for(;n>e&&Nt(t.charCodeAt(n-1));)n-=1;for(;i<a&&Nt(r.charCodeAt(i));)i+=1;for(;a>i&&Nt(r.charCodeAt(a-1));)a-=1;if(n-e!==a-i)return!1;for(let s=0;e+s<n;s+=1)if(t.charCodeAt(e+s)!==r.charCodeAt(i+s))return!1;return!0}function jd(t,e){let n=Math.min(t.length,e.length),r=0;for(;r<n&&t.charCodeAt(r)===e.charCodeAt(r);)r+=1;let i=0;for(;i<n-r&&t.charCodeAt(t.length-1-i)===e.charCodeAt(e.length-1-i);)i+=1;let a=-1,s=-1,o=0,l=0,c=-1;for(let b=0;;){let p=_a(t,b),y=hl(t,b,p);if(y>=0&&(o&1<<y&&(l|=1<<y),o|=1<<y),a<0&&p>=r&&(a=b,s=p,c=y),p>=t.length)break;b=p+1}let u=t.length-i;if(s<u)return;let f=_a(e,a);if(f-(e.length-i)!==s-u)return;let g=hl(e,a,f);if(c<0&&g<0)return fl(t,a,s,e,a,f);if(c!==g||l&1<<c)return;let m=t.indexOf(":",a)+1,x=e.indexOf(":",a)+1;return fl(t,m,s,e,x,f)||oi(t,m,s)&&oi(e,x,f)}function In(t,e){if(t===e)return!0;if(t!==null&&e!==null){let i=jd(t,e);if(i!==void 0)return i}let n=dl(t??""),r=dl(e??"");if(n.rest.length!==r.rest.length)return!1;for(let i=0;i<n.rest.length;i+=1)if(n.rest[i]!==r.rest[i])return!1;for(let i of ai){let a=n.transforms[i],s=r.transforms[i];if(a!==s&&!(a!==void 0&&s!==void 0&&oi(a,0,a.length)&&oi(s,0,s.length)))return!1}return!0}var pl,ai,Xd,Nt,Kd,za=Be(()=>{"use strict";pl=(t,e)=>{if(t.position!=="static")return!0;if(e===null)return!1;let n=e.display;return n==="flex"||n==="inline-flex"||n==="grid"||n==="inline-grid"};ai=["transform","translate","rotate","scale"],Xd=t=>ai.includes(t);Nt=t=>t>=9&&t<=13||t===32||t===160||t===5760||t>=8192&&t<=8202||t===8232||t===8233||t===8239||t===8287||t===12288||t===65279;Kd=["none","initial","inherit","unset","revert","revert-layer"]});var Jd,xr,Cl=Be(()=>{Jd=URL.createObjectURL(new Blob([`"use strict";(()=>{function ur(n){let e=n.rect,t=Math.max(n.magnify,.05),r=t<1?(1/t-1)*Math.max(e.width,e.height)*.5:0,i=n.role,a=0;if(i==="body"){let s=Math.min(e.width,e.height);a=Math.max(60,.25*s)}else if(i==="thumb"){let s=n.expansion??n.lift;a=Math.abs(50-41*s)*n.lift}else if(i==="lens"){let s=Math.min(e.width,e.height),o=n.expansion??n.lift;a=n.selectionLens?(9*Math.abs(o)+s/19)*n.lift:(.055+.046)*s*n.lift}return 4+r+a}function Gt(n){let e=Math.min(1.5,Math.max(.25,Math.min(n.rect.width,n.rect.height)/84));return(n.role==="slider"||n.role==="thumb"?46:33)*e}var Ct=new WeakMap;function R(n){let e=Ct.get(n);return e||(e=new _t(n),Ct.set(n,e)),e}function Dt(n){Ct.delete(n)}var _t=class{constructor(e){this.gl=e}gl;program;draw;read;unit=-1;textures=[];blending;blendSet=!1;clipping;view=[-1,-1,-1,-1];clip=[-1,-1,-1,-1];color=[-1,-1,-1,-1];values=new WeakMap;changed(e,t,r=0,i=0,a=0){if(!e)return!1;let s=this.values.get(e);return s?at(s,t,r,i,a):(this.values.set(e,[t,r,i,a]),!0)}uniform1i(e,t){this.changed(e,t)&&this.gl.uniform1i(e,t)}uniform1f(e,t){this.changed(e,t)&&this.gl.uniform1f(e,t)}uniform2f(e,t,r){this.changed(e,t,r)&&this.gl.uniform2f(e,t,r)}uniform3f(e,t,r,i){this.changed(e,t,r,i)&&this.gl.uniform3f(e,t,r,i)}uniform4f(e,t,r,i,a){this.changed(e,t,r,i,a)&&this.gl.uniform4f(e,t,r,i,a)}use(e){this.program!==e&&(this.gl.useProgram(e),this.program=e)}framebuffer(e){this.draw!==e&&(this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e),this.draw=this.read=e)}readFrom(e){this.read!==e&&(this.gl.bindFramebuffer(this.gl.READ_FRAMEBUFFER,e),this.read=e)}texture(e,t,r=!1){let i=this.gl,a=this.textures[e]===t;a&&!r||(this.unit!==e&&(i.activeTexture(i.TEXTURE0+e),this.unit=e),!a&&(i.bindTexture(i.TEXTURE_2D,t),this.textures[e]=t))}blend(e){if(this.blending===e)return;let t=this.gl;e?(t.enable(t.BLEND),this.blendSet||t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),this.blendSet=!0):t.disable(t.BLEND),this.blending=e}viewport(e,t,r,i){at(this.view,e,t,r,i)&&this.gl.viewport(e,t,r,i)}scissor(e,t,r,i){this.clipping||this.gl.enable(this.gl.SCISSOR_TEST),this.clipping=!0,at(this.clip,e,t,r,i)&&this.gl.scissor(e,t,r,i)}unclip(){this.clipping!==!1&&this.gl.disable(this.gl.SCISSOR_TEST),this.clipping=!1}clear(e,t,r,i){at(this.color,e,t,r,i)&&this.gl.clearColor(e,t,r,i),this.gl.clear(this.gl.COLOR_BUFFER_BIT)}};function at(n,e,t,r,i){return Object.is(n[0],e)&&Object.is(n[1],t)&&Object.is(n[2],r)&&Object.is(n[3],i)?!1:(n[0]=e,n[1]=t,n[2]=r,n[3]=i,!0)}function fe(n,e,t,r){let i=n.createProgram(),a=n.createShader(n.VERTEX_SHADER),s=n.createShader(n.FRAGMENT_SHADER);if(!a||!s)throw a&&n.deleteShader(a),s&&n.deleteShader(s),n.deleteProgram(i),new Error(\`Could not create the \${e} shader\`);return n.shaderSource(a,t),n.compileShader(a),n.shaderSource(s,r),n.compileShader(s),n.attachShader(i,a),n.attachShader(i,s),n.linkProgram(i),{name:e,program:i,vs:a,fs:s}}function de(n,e){let{name:t,program:r,vs:i,fs:a}=e;if(!n.getProgramParameter(r,n.LINK_STATUS)&&!n.isContextLost()){let s=!n.getShaderParameter(i,n.COMPILE_STATUS),o=!n.getShaderParameter(a,n.COMPILE_STATUS),l=s?n.getShaderInfoLog(i)??"":"",c=o?n.getShaderInfoLog(a)??"":"",u=n.getProgramInfoLog(r)??"";throw n.deleteShader(i),n.deleteShader(a),n.deleteProgram(r),s?new Error(\`The \${t} vertex shader did not compile: \${l}\`):o?new Error(\`The \${t} fragment shader did not compile: \${c}\`):new Error(\`The \${t} shader did not link: \${u}\`)}return n.deleteShader(i),n.deleteShader(a),r}var wn=37297;function Pe(n){let e=n.getExtension("KHR_parallel_shader_compile");return e?e.COMPLETION_STATUS_KHR??wn:null}function Se(n,e,t){return t===null?!0:n.getProgramParameter(e.program,t)!==!1}function $(n,e){e&&(n.deleteShader(e.vs),n.deleteShader(e.fs),n.deleteProgram(e.program))}function pr(n,e,t,r){return de(n,fe(n,e,t,r))}function ye(n,e,t){let r={};for(let i of t)r[i]=n.getUniformLocation(e,i);return r}function ae(n,e,t){let r=n.createTexture(),i=R(n);i.texture(0,r,!0),n.texStorage2D(n.TEXTURE_2D,1,n.RGBA8,e,t),st(n,n.LINEAR);let a=n.createFramebuffer();return i.framebuffer(a),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),i.unclip(),i.clear(0,0,0,0),i.framebuffer(null),{texture:r,framebuffer:a,width:e,height:t}}function q(n,e){e&&(n.deleteTexture(e.texture),n.deleteFramebuffer(e.framebuffer))}var hr=new WeakMap;function ce(n){if(typeof n.invalidateFramebuffer!="function")return;let e=hr.get(n);e||(e=[n.COLOR_ATTACHMENT0],hr.set(n,e)),n.invalidateFramebuffer(n.FRAMEBUFFER,e)}var fr=new WeakSet;function st(n,e){n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,e),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}var Me=class{constructor(e,t,r){this.gl=e;this.unit=r;this.width=t,this.texture=e.createTexture()}gl;unit;texture;width;height=0;upload(e,t){let r=this.gl,i=Math.max(1,Math.ceil(t/this.width));if(R(r).texture(this.unit,this.texture,!0),i>this.height){let a=Math.max(1,this.height);for(;a<i;)a*=2;this.height=a,r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,this.width,a,0,r.RGBA,r.FLOAT,null),st(r,r.NEAREST)}if(fr.has(r)||(r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),fr.add(r)),i===1){let a=Math.min(this.width,Math.max(1,t)),s=a*4,o=e.length>=s?e:dr(e,s);r.texSubImage2D(r.TEXTURE_2D,0,0,0,a,1,r.RGBA,r.FLOAT,o,0)}else{let a=i*this.width*4,s=e.length>=a?e:dr(e,a);r.texSubImage2D(r.TEXTURE_2D,0,0,0,this.width,i,r.RGBA,r.FLOAT,s,0)}}dispose(){this.gl.deleteTexture(this.texture)}},Ke=new Float32Array(0);function dr(n,e){return Ke.length<e&&(Ke=new Float32Array(e)),Ke.set(n),Ke.fill(0,n.length,e),Ke}var Sn=\`#version 300 es
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}\`,Ln=\`#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uOrigin;
out vec4 color;
void main() {
  vec4 c = texelFetch(uImage, ivec2(gl_FragCoord.xy - uOrigin), 0);
  color = vec4(c.rgb * c.a, c.a);
}\`,mr=[1024,2048,4096],An=6,pe=1,ot=class{constructor(e){this.gl=e;this.maxSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.pageSize=Math.min(4096,this.maxSize),this.startStraightProbe()}gl;entries=new Map;pages=[];pageSize;maxSize;dead=0;generation=0;dropped=new Set;straightSnapshots=null;straightProbe=null;premultiplier=null;get(e){return this.entries.get(e)?.placement??null}texture(e){return this.pages[e]?.texture??null}put(e,t,r=!1){let i=this.entries.get(e);if(i){let a=i.placement;if(i.image!==t&&i.image.close(),i.image=t,i.snapshot=r,a&&a.width===t.width&&a.height===t.height){this.upload(a,t,r);return}a&&this.free(a),i.placement=this.place(e,t,r);return}this.entries.set(e,{image:t,snapshot:r,placement:this.place(e,t,r)})}release(e){let t=this.entries.get(e);t&&(t.image.close(),t.placement&&this.free(t.placement),this.entries.delete(e),this.dropped.delete(e))}compact(){let e=0,t=1/0;for(let r of this.pages)!r||r.dedicated||(e+=r.width*r.height,t=Math.min(t,r.width*r.height));return e<=t||this.dead<e/2?!1:(this.repack(),!0)}restore(e){this.straightProbe=null,this.gl=e,this.maxSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.pageSize=Math.min(4096,this.maxSize),this.pages=[],this.premultiplier=null,this.straightSnapshots===null&&this.startStraightProbe(),this.repack()}reset(){for(let e of this.pages)e&&this.gl.deleteTexture(e.texture);this.premultiplier&&(this.premultiplier.attached=null);for(let e of this.entries.values())e.image.close();this.pages=[],this.entries.clear(),this.dropped.clear(),this.dead=0,this.generation+=1}dispose(){this.dropStraightProbe();for(let e of this.pages)e&&this.gl.deleteTexture(e.texture);this.premultiplier&&(this.gl.deleteProgram(this.premultiplier.program),this.gl.deleteTexture(this.premultiplier.scratch),this.gl.deleteFramebuffer(this.premultiplier.framebuffer),this.premultiplier=null);for(let e of this.entries.values())e.image.close();this.pages=[],this.entries.clear()}place(e,t,r){let i=t.width,a=t.height;if(i===0||a===0)return null;let s=this.allocate(i,a);return!s&&this.dead>0&&(this.repack(e),s=this.allocate(i,a)),s?(this.upload(s,t,r),this.generation+=1,s):(this.dropped.add(e),null)}allocate(e,t){if(e>this.maxSize||t>this.maxSize)return null;if(e+pe>this.pageSize||t+pe>this.pageSize)return this.dedicate(e,t);for(let c=0;c<this.pages.length;c+=1){let u=this.pages[c];if(!u||u.dedicated)continue;let f=gr(u,e+pe,t+pe);if(f)return{page:c,x:f[0],y:f[1],width:e,height:t,pageWidth:u.width,pageHeight:u.height}}let r=this.sharedPages();if(r>=An)return null;let i=mr[Math.min(r,mr.length-1)]??this.pageSize,a=Math.min(i,this.pageSize);for(;a<this.pageSize&&(e+pe>a||t+pe>a);)a*=2;a=Math.min(a,this.pageSize);let s=this.addPage(a,a,!1),o=this.pages[s],l=o?gr(o,e+pe,t+pe):null;return!o||!l?null:{page:s,x:l[0],y:l[1],width:e,height:t,pageWidth:o.width,pageHeight:o.height}}dedicate(e,t){return{page:this.addPage(e,t,!0),x:0,y:0,width:e,height:t,pageWidth:e,pageHeight:t}}sharedPages(){let e=0;for(let t=0;t<this.pages.length;t+=1){let r=this.pages[t];r&&!r.dedicated&&(e+=1)}return e}addPage(e,t,r){let i=this.gl,a=i.createTexture();R(i).texture(0,a,!0),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA8,e,t),st(i,i.LINEAR);let s={texture:a,width:e,height:t,shelves:[],top:0,dedicated:r},o=this.pages.indexOf(null);return o>=0?(this.pages[o]=s,o):(this.pages.push(s),this.pages.length-1)}free(e){let t=this.pages[e.page];if(t){if(t.dedicated){this.premultiplier?.attached===t.texture&&(this.premultiplier.attached=null),this.gl.deleteTexture(t.texture),this.pages[e.page]=null;return}this.dead+=(e.width+pe)*(e.height+pe)}}repack(e){let t=this.gl;for(let a of this.pages)a&&t.deleteTexture(a.texture);this.premultiplier&&(this.premultiplier.attached=null),this.pages=[],this.dead=0,this.generation+=1;let r=[...this.entries].filter(([a])=>a!==e).sort(([,a],[,s])=>s.image.height-a.image.height);for(let[a,s]of r){s.placement=null;let o=this.allocate(s.image.width,s.image.height);if(!o){this.dropped.add(a);continue}this.dropped.delete(a),s.placement=o,this.upload(o,s.image,s.snapshot)}let i=e===void 0?void 0:this.entries.get(e);i&&(i.placement=null)}upload(e,t,r){let i=this.gl,a=this.pages[e.page];if(a){if(r&&this.straight()){this.premultiplied(a.texture,e,t);return}R(i).texture(0,a.texture,!0),i.texSubImage2D(i.TEXTURE_2D,0,e.x,e.y,i.RGBA,i.UNSIGNED_BYTE,t)}}startStraightProbe(){if(this.straightSnapshots!==null||this.straightProbe||typeof OffscreenCanvas>"u")return;let e=this.gl;if(typeof e.getBufferSubData!="function"||typeof e.fenceSync!="function")return;let t=new OffscreenCanvas(1,1),r=t.getContext("2d");if(!r)return;r.fillStyle="rgba(255, 255, 255, 0.1)",r.fillRect(0,0,1,1);let i=t.transferToImageBitmap(),a=e.createTexture(),s=e.createFramebuffer(),o=e.createBuffer();R(e).texture(0,a,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,i),R(e).framebuffer(s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,o),e.bufferData(e.PIXEL_PACK_BUFFER,4,e.STREAM_READ),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,0),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let l=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),R(e).framebuffer(null),e.deleteFramebuffer(s),e.deleteTexture(a),i.close(),this.straightProbe={buffer:o,sync:l}}dropStraightProbe(){let e=this.straightProbe;e&&(this.straightProbe=null,e.sync&&this.gl.deleteSync(e.sync),this.gl.deleteBuffer(e.buffer))}straight(){if(this.straightSnapshots!==null)return this.straightSnapshots;let e=this.gl,t=this.straightProbe;if(t){this.straightProbe=null;let i=new Uint8Array(4);return e.bindBuffer(e.PIXEL_PACK_BUFFER,t.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,i),e.bindBuffer(e.PIXEL_PACK_BUFFER,null),t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.buffer),this.straightSnapshots=(i[0]??0)>128,this.straightSnapshots}let r=!1;if(typeof OffscreenCanvas<"u"){let i=new OffscreenCanvas(1,1),a=i.getContext("2d");if(a){a.fillStyle="rgba(255, 255, 255, 0.1)",a.fillRect(0,0,1,1);let s=i.transferToImageBitmap(),o=e.createTexture(),l=e.createFramebuffer();R(e).texture(0,o,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,s),R(e).framebuffer(l),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0);let c=new Uint8Array(4);e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,c),r=(c[0]??0)>128,R(e).framebuffer(null),e.deleteFramebuffer(l),e.deleteTexture(o),s.close()}}return this.straightSnapshots=r,r}premultiplied(e,t,r){let i=this.gl;if(!this.premultiplier){let f=pr(i,"premultiply",Sn,Ln),h=i.createTexture(),p=i.createFramebuffer();if(!h||!p)return;R(i).texture(0,h,!0),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST);let v=i.getUniformLocation(f,"uImage");R(i).use(f),i.uniform1i(v,0),this.premultiplier={program:f,origin:i.getUniformLocation(f,"uOrigin"),scratch:h,framebuffer:p,attached:null}}let a=this.premultiplier,{program:s,origin:o,scratch:l,framebuffer:c}=a,u=R(i);u.texture(0,l,!0),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,r),u.framebuffer(c),a.attached!==e&&(i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,e,0),a.attached=e),u.viewport(t.x,t.y,t.width,t.height),u.unclip(),u.blend(!1),u.use(s),i.bindVertexArray(null),i.uniform2f(o,t.x,t.y),i.drawArrays(i.TRIANGLES,0,3),u.framebuffer(null)}};function gr(n,e,t){let r=null;for(let a of n.shelves)a.height>=t&&a.height<=t*1.5+4&&a.x+e<=n.width&&(!r||a.height<r.height)&&(r=a);if(r){let a=[r.x,r.y];return r.x+=e,a}if(n.top+t>n.height||e>n.width)return null;let i={y:n.top,height:t,x:e};return n.shelves.push(i),n.top+=t,[0,i.y]}var lt=class{constructor(e){this.gl=e}gl;frames=[];finishedAt=-1/0;took=0;add(e){let t=this.gl,r=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);r&&(this.frames.push({sync:r,at:e}),t.flush())}ready(e){let t=this.count(e),r=this.frames[0];return t!==1||!r?t===0:e>=Math.max(r.at,this.finishedAt)+this.took-4}count(e){let t=this.gl,r=this.frames;r.length&&t.isContextLost()&&(r.length=0);for(let i=r[0];i&&!(e-i.at<200&&t.getSyncParameter(i.sync,t.SYNC_STATUS)!==t.SIGNALED);i=r[0])t.deleteSync(i.sync),r.shift(),this.took=e-Math.max(i.at,this.finishedAt),this.finishedAt=e;return r.length}clear(){for(let{sync:e}of this.frames)this.gl.deleteSync(e);this.frames.length=0,this.finishedAt=-1/0,this.took=0}};var K=[0,0,0,0];function I(n){return n[2]<=n[0]||n[3]<=n[1]}function ee(n,e){return I(n)?e:I(e)?n:[Math.min(n[0],e[0]),Math.min(n[1],e[1]),Math.max(n[2],e[2]),Math.max(n[3],e[3])]}function X(n,e){let t=[Math.max(n[0],e[0]),Math.max(n[1],e[1]),Math.min(n[2],e[2]),Math.min(n[3],e[3])];return I(t)?K:t}function te(n,e){return!I(n)&&!I(e)&&n[0]<e[2]&&e[0]<n[2]&&n[1]<e[3]&&e[1]<n[3]}function Ne(n,e){return I(e)?!0:I(n)?!1:e[0]>=n[0]&&e[1]>=n[1]&&e[2]<=n[2]&&e[3]<=n[3]}function re(n,e){return I(n)?n:[n[0]-e,n[1]-e,n[2]+e,n[3]+e]}function Le(n,e,t,r){return[n,e,n+t,e+r]}function Re(n,e,t,r){return I(n)?K:X([Math.floor(n[0]*e),Math.floor(n[1]*e),Math.ceil(n[2]*e),Math.ceil(n[3]*e)],[0,0,t,r])}var ct=n=>I(n)?0:(n[2]-n[0])*(n[3]-n[1]);function Ot(n,e){if(I(e))return n.slice();let t=e,r=n.slice();for(let i=!0;i;){i=!1;let a=0;for(let s=0;s<r.length;s+=1){let o=r[s],l=ee(t,o);ct(l)<=1.25*(ct(t)+ct(o))?(t=l,i=!0):(r[a]=o,a+=1)}r.length=a}return r.push(t),r}function ut(n,e){let t=K,r=-1;for(let i of n){if(Ne(i,e))return i;let a=ct(X(i,e));a>r&&(t=i,r=a)}return t}function Nt(n,e){if(I(e))return!0;for(let t=0;t<n.length;t+=1)if(Ne(n[t],e))return!0;return!1}var En=32;function Ut(n,e){let t=[];for(let r=0;r<n.length;r+=1){let i=n[r],a=!1;for(let s=0;s<e.length;s+=1)if(Ne(e[s],i)){a=!0;break}a||t.push(i)}t.length+e.length>En&&(t=[]);for(let r=0;r<e.length;r+=1){let i=e[r];I(i)||(t=ht(t,i))}return t}function ht(n,e){let t=e,r=n.slice();for(let i=!0;i;){i=!1;let a=0;for(let s=0;s<r.length;s+=1){let o=r[s],l=Bn(t,o);l?(t=l,i=!0):(r[a]=o,a+=1)}r.length=a}return r.push(t),r}function Bn(n,e){return n[1]===e[1]&&n[3]===e[3]&&(n[2]===e[0]||e[2]===n[0])?[Math.min(n[0],e[0]),n[1],Math.max(n[2],e[2]),n[3]]:n[0]===e[0]&&n[2]===e[2]&&(n[3]===e[1]||e[3]===n[1])?[n[0],Math.min(n[1],e[1]),n[2],Math.max(n[3],e[3])]:null}var br=256,me=32,Wt=0,Xt=1,qt=2,je=4,dt=class{items=new Map;clips=new Map;scrollers=new Map;backdrop=[0,0,0,0];clipVersion=0;pageVersion=0;damage=[];damageFloor=0;ownerVersions=new Map;anchors=new Map;waitingAnchor=new Set;spans=null;bitmapOwners=new Map;instancesStale=!0;builtGeneration=-1;instanceBacking=new Float32Array(0);instanceData=new Float32Array(0);groups=new Map;itemSlots=new Map;dirtyStart=Number.POSITIVE_INFINITY;dirtyEnd=0;slots=new Map;clipIndex=new Map;clipTable=new Float32Array(0);clipsStale=!0;scrollerIndex=new Map;scrollerIds=[];scrollerParent=[];scrollerDepth=[];scrollersStale=!0;ownOffsets=new Float32Array(0);resolved=new Uint8Array(0);offsets=new Float32Array(0);baseScroller=new Map;innerScrollers=new Map;pageGroups=[];pageGroupsAt=-1;movers={scrollers:[],flat:[]};apply(e,t){if(e.reset){for(let h of this.ownerVersions.keys())this.bump(h);for(let h of this.items.values())this.bump(h.owner);this.items.clear(),this.clips.clear(),this.scrollers.clear(),this.anchors.clear(),this.waitingAnchor.clear()}for(let h of e.remove){let p=this.items.get(h);p&&(this.bump(p.owner,p),this.items.delete(h),this.anchors.delete(h),this.waitingAnchor.delete(h))}let r=!this.instancesStale&&!e.reset&&e.remove.length===0&&e.clips.length===0&&e.scrollers.length===0&&e.releaseBitmaps.length===0&&this.builtGeneration===t.generation;for(let h of e.upsert){let p=this.items.get(h.key),v=p?Pn(p,h):null;if(v)for(let w of v)this.bump(h.owner,h,w);else p&&this.bump(p.owner,p),this.bump(h.owner,h);this.items.set(h.key,h),this.anchors.delete(h.key),h.owner!==0?(this.waitingAnchor.add(h.key),r=!1):r&&!this.scrollerIndex.has(h.scroller)&&(r=!1)}if(e.clips.length||e.scrollers.length||e.reset){let h=new Set;for(let p of e.clips){let v=this.clips.get(p.id);(!v||!kn(v,p))&&h.add(p.id),this.clips.set(p.id,p)}for(let p of e.scrollers)this.scrollers.set(p.id,p);this.clipsStale=!0,this.scrollersStale=!0,this.clipVersion+=1,e.reset||e.scrollers.length?this.bumpAll():h.size&&this.bumpClipped(h)}let[i,a,s,o]=e.backdrop,[l,c,u,f]=this.backdrop;(i!==l||a!==c||s!==u||o!==f)&&(this.backdrop=e.backdrop,this.bump(0,null));for(let h of e.releaseBitmaps)t.release(h);for(let h of e.bitmaps){t.put(h.id,h.image,h.snapshot);let p=this.bitmapOwners.get(h.id);if(p){for(let v of p)v!==0&&this.bump(v);if(p.has(0))for(let v of this.items.values())v.owner===0&&v.kind==="bitmap"&&v.bitmap===h.id&&this.bump(0,v)}}if(r&&e.upsert.length>0&&this.builtGeneration===t.generation){let h=!0;for(let p of e.upsert)if(!this.patchItemInPlace(p,t)){h=!1;break}h||(this.instancesStale=!0,this.scrollersStale=!0)}else(e.upsert.length||e.remove.length||e.reset||e.clips.length||e.scrollers.length)&&(this.instancesStale=!0,(e.upsert.length||e.reset)&&(this.scrollersStale=!0))}reset(){this.items.clear(),this.clips.clear(),this.scrollers.clear(),this.backdrop=[0,0,0,0],this.clipVersion+=1,this.pageVersion=0,this.damage=[],this.damageFloor=0,this.ownerVersions.clear(),this.anchors.clear(),this.waitingAnchor.clear(),this.bitmapOwners=new Map,this.instancesStale=!0,this.builtGeneration=-1,this.instanceData=this.instanceBacking.subarray(0,0),this.groups=new Map,this.itemSlots=new Map,this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,this.slots=new Map,this.clipIndex=new Map,this.clipTable=new Float32Array(0),this.clipsStale=!0,this.scrollerIndex=new Map,this.scrollerIds=[],this.scrollerParent=[],this.scrollerDepth=[],this.scrollersStale=!0,this.baseScroller=new Map,this.innerScrollers=new Map,this.pageGroups=[],this.pageGroupsAt=-1}patchItemInPlace(e,t){let r=this.itemSlots.get(e.key);if(!r||r.owner!==e.owner||r.order!==e.order||r.kind!==e.kind)return!1;let i=this.instanceData;if(e.kind==="bitmap"){let a=t.get(e.bitmap);if(!a||a.page!==r.page||r.count!==1)return!1;let s=this.bitmapOwners.get(e.bitmap);s||this.bitmapOwners.set(e.bitmap,s=new Set),s.add(e.owner),this.writeBitmap(i,r.start,e,a)}else{let a=0;for(let u=e.shadows.length-1;u>=0;u-=1){let f=e.shadows[u];f&&f.color[3]>0&&(a+=1)}let s=e.border,o=(s[0]>0||s[1]>0||s[2]>0||s[3]>0)&&e.borderColor[3]>0,l=e.fill[3]>0||o;if(l&&(a+=1),a!==r.count)return!1;let c=r.start;for(let u=e.shadows.length-1;u>=0;u-=1){let f=e.shadows[u];!f||f.color[3]<=0||(this.writeShadow(i,c,e,u),c+=1)}l&&this.writeBox(i,c,e)}return r.start<this.dirtyStart&&(this.dirtyStart=r.start),r.start+r.count>this.dirtyEnd&&(this.dirtyEnd=r.start+r.count),!0}invalidate(){this.instancesStale=!0}ownerVersion(e){return e===0?this.pageVersion:this.ownerVersions.get(e)??0}assignAnchors(e,t){if(!this.waitingAnchor.size)return;let r=new Map;for(let i of e)r.set(i.id,i);for(let i of this.waitingAnchor){let a=this.items.get(i);if(!a){this.waitingAnchor.delete(i);continue}let s=r.get(a.owner);if(!s)continue;let o=this.ownerBaseScroller(a.owner),l=t[o*4]??0,c=t[o*4+1]??0;this.anchors.set(i,[s.screen.x-l,s.screen.y-c,...pt(s)]),this.waitingAnchor.delete(i),this.instancesStale=!0,this.bump(a.owner)}}instances(e){if(!this.instancesStale&&this.builtGeneration===e.generation){let t=this.dirtyEnd>this.dirtyStart?this.dirtyStart:0,r=this.dirtyEnd>this.dirtyStart?this.dirtyEnd:0;return this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,{data:this.instanceData,groups:this.groups,rebuilt:!1,dirtyStart:t,dirtyEnd:r}}return this.ensureTables(),this.build(e),this.instancesStale=!1,this.builtGeneration=e.generation,this.dirtyStart=Number.POSITIVE_INFINITY,this.dirtyEnd=0,{data:this.instanceData,groups:this.groups,rebuilt:!0,dirtyStart:0,dirtyEnd:0}}clipData(){return this.ensureTables(),{data:this.clipTable,count:this.clipIndex.size}}within(e,t,r=-1){this.ensureTables();let i=e.slice(),a=this.scrollerIndex.get(t);if(a===void 0)return i;let s=this.scrollerIndex.get(r)??-1,o=this.scrollerParent.length;for(let l=0;l<o;l+=1)for(let c=l,u=0;c>=0&&u<64&&c!==s;u+=1){if(c===a){i[l*4+2]=1;break}let f=this.scrollerParent[c]??-1;if(f===c)break;c=f}return i}scrollOffsets(e){this.ensureTables();let t=this.scrollerParent.length;this.offsets.length!==t*4?(this.ownOffsets=new Float32Array(t*2),this.resolved=new Uint8Array(t),this.offsets=new Float32Array(t*4)):(this.ownOffsets.fill(0),this.resolved.fill(0));let r=this.ownOffsets,i=this.offsets;for(let a=0;a+2<e.length;a+=3){let s=this.scrollerIndex.get(e[a]??-1);s!==void 0&&(r[s*2]=-(e[a+1]??0),r[s*2+1]=-(e[a+2]??0))}for(let a=0;a<t;a+=1)this.resolveScroller(a,0);return i}resolveScroller(e,t){let r=this.resolved;if(r[e])return;let i=this.scrollerParent[e]??-1,a=0,s=0,o=this.offsets;i>=0&&i!==e&&t<64&&(this.resolveScroller(i,t+1),a=o[i*4]??0,s=o[i*4+1]??0);let l=this.ownOffsets;o[e*4]=(l[e*2]??0)+a,o[e*4+1]=(l[e*2+1]??0)+s,r[e]=1}ownerSpan(e){if(this.ownerScrollers(e).length)return null;if(!this.spans){let r=this.spans=new Map;for(let i of this.items.values()){if(i.owner===0)continue;let a=r.get(i.owner);if(a===null)continue;let s=this.anchors.get(i.key);if(!s){r.set(i.owner,null);continue}let[o,l,c,u]=s,[f,h,p,v]=zt(i);r.set(i.owner,ee(a??K,[(f-o)/c,(h-l)/u,(p-o)/c,(v-l)/u]))}}let t=this.spans.get(e);return t===void 0?K:t}ownerBaseScroller(e){return this.ensureTables(),this.baseScroller.get(e)??0}ownerScrollers(e){return this.ensureTables(),this.innerScrollers.get(e)??Tn}scrollerId(e){return this.scrollerIds[e]??0}nearBuf=[0,0,0,0];allBuf=[0,0,0,0];compareScroller=(e,t)=>(this.scrollerIds[e]??0)-(this.scrollerIds[t]??0);pageMovers(e,t,r){let{scrollers:i,flat:a}=this.movers;if(i.length=0,a.length=0,I(e))return this.movers;this.ensureTables(),this.pageGroupsAt!==this.pageVersion&&this.buildPageGroups();let s=this.nearBuf;s[0]=e[0]-32,s[1]=e[1]-32,s[2]=e[2]+32,s[3]=e[3]+32;let o=this.allBuf,l=Math.max(e[0]-2,t[0]),c=Math.max(e[1]-2,t[1]),u=Math.min(e[2]+2,t[2]),f=Math.min(e[3]+2,t[3]);u>l&&f>c?(o[0]=l,o[1]=c,o[2]=u,o[3]=f):(o[0]=0,o[1]=0,o[2]=0,o[3]=0);let h=this.pageGroups;for(let p=0;p<h.length;p+=1){let v=h[p];if(!Ht(v.bounds,r,v.scroller,s))continue;let w=v.clips,d=!0;for(let A=0;A<w.length;A+=1){let B=w[A];if(!Ht(B.rect,r,B.scroller,s)){d=!1;break}}if(!d)continue;let y=!0;for(let A=0;A<w.length;A+=1){let B=w[A];if(!vr(B.even,r,B.scroller,o)){y=!1;break}}let b=a.length,L=!1,S=v.items;for(let A=0;A<S.length;A+=1){let B=S[A];if(Ht(B.box,r,v.scroller,s)){if(!y||!vr(B.even,r,v.scroller,o)){L=!0;break}a.push(B.key)}}if(!L)continue;a.length=b;let E=v.scrollers;for(let A=0;A<E.length;A+=1){let B=E[A];i.includes(B)||i.push(B)}}return i.length>1&&i.sort(this.compareScroller),a.length>1&&a.sort(Mn),this.movers}ownerSlots(){return this.slots}bump(e,t=null,r=null){if(e!==0){this.spans=null,this.ownerVersions.set(e,(this.ownerVersions.get(e)??0)+1);return}this.pageVersion+=1;let i=t?.scroller??0,a=0,s=0,o=0,l=0;if(t&&([a,s,o,l]=r??zt(t)),this.damage.push({version:this.pageVersion,scroller:i,scrollerIdx:this.scrollerIndex.get(i)??0,global:!t,x0:a,y0:s,x1:o,y1:l}),this.damage.length>br){let c=this.damage.splice(0,br/2);this.damageFloor=c[c.length-1]?.version??this.damageFloor}}pageStamp(e,t){if(!this.damage.length)return this.damageFloor;let r=!I(e),i=e[0]-32,a=e[1]-32,s=e[2]+32,o=e[3]+32;for(let l=this.damage.length-1;l>=0;l-=1){let c=this.damage[l];if(!c||c.version<=this.damageFloor)break;if(c.global)return c.version;if(!r)continue;let u=c.scrollerIdx,f=t[u*4]??0,h=t[u*4+1]??0,p=c.x0+f,v=c.y0+h,w=c.x1+f,d=c.y1+h;if(w>p&&d>v&&p<s&&i<w&&v<o&&a<d)return c.version}return this.damageFloor}bumpClipped(e){let t=new Map,r=i=>{if(i===0)return!1;let a=t.get(i);if(a!==void 0)return a;t.set(i,!1);let s=this.clips.get(i),o=e.has(i)||s!==void 0&&r(s.parent);return t.set(i,o),o};for(let i of this.items.values())r(i.clip)&&this.bump(i.owner,i)}bumpAll(){this.bump(0,null);for(let e of this.ownerVersions.keys())this.bump(e);for(let e of this.items.values())e.owner!==0&&!this.ownerVersions.has(e.owner)&&this.bump(e.owner)}ensureTables(){this.scrollersStale&&this.buildScrollers(),this.clipsStale&&this.buildClips()}buildScrollers(){this.scrollersStale=!1,this.clipsStale=!0,this.pageGroupsAt=-1;let e=new Map([[0,0]]),t=[-1],r=(o,l)=>{e.has(o)||(e.set(o,t.length),t.push(l))};for(let o of this.scrollers.values())o.id!==0&&r(o.id,o.parent);for(let o of this.items.values())r(o.scroller,0);for(let o of this.clips.values())r(o.scroller,0);this.scrollerIndex=e,this.scrollerIds=[...e.keys()];for(let o of this.damage)o.scrollerIdx=e.get(o.scroller)??0;this.scrollerParent=t.map((o,l)=>l===0?-1:e.get(o)??0),this.scrollerDepth=this.scrollerParent.map((o,l)=>{let c=0;for(let u=l;u>0&&c<64;c+=1)u=this.scrollerParent[u]??0;return c});let i=new Map;for(let o of this.items.values()){if(o.owner===0)continue;let l=e.get(o.scroller)??0,c=i.get(o.owner);(c===void 0||(this.scrollerDepth[l]??0)<(this.scrollerDepth[c]??0))&&i.set(o.owner,l)}this.baseScroller=i;let a=new Map;for(let o of this.items.values()){if(o.owner===0)continue;let l=a.get(o.owner);l||a.set(o.owner,l=new Set),l.add(e.get(o.scroller)??0);for(let c of this.clipsAround(o.clip))l.add(e.get(c.scroller)??0)}let s=new Map;for(let[o,l]of a)l.delete(i.get(o)??0),l.size&&s.set(o,[...l]);this.innerScrollers=s}clipsAround(e){let t=[];for(let r=e;r!==0&&t.length<64;){let i=this.clips.get(r);if(!i||(t.push(i),i.parent===r))break;r=i.parent}return t}buildPageGroups(){this.pageGroupsAt=this.pageVersion;let e=this.scrollerIndex,t=new Map,r=[];for(let i of this.items.values()){if(i.owner!==0)continue;let a=t.get(i.scroller);a||t.set(i.scroller,a=new Map);let s=a.get(i.clip),o=zt(i);if(s)s.bounds=ee(s.bounds,o);else{let l=e.get(i.scroller)??0,c=this.clipsAround(i.clip).map(({rect:f,radii:h,scroller:p})=>({scroller:e.get(p)??0,rect:Le(f.x,f.y,f.width,f.height),even:yr(f,Math.max(...h))})),u=[...new Set([l,...c.map(f=>f.scroller)])];s={scroller:l,clips:c,scrollers:u,bounds:o,items:[]},a.set(i.clip,s),r.push(s)}s.items.push({key:i.key,box:o,even:Rn(i)})}this.pageGroups=r}buildClips(){this.clipsStale=!1;let e=new Map;for(let r of this.clips.values())r.id!==0&&e.set(r.id,e.size);let t=new Float32Array(Math.max(1,e.size)*12);for(let r of this.clips.values()){let i=e.get(r.id);if(i===void 0)continue;let a=i*12;t[a]=r.rect.x,t[a+1]=r.rect.y,t[a+2]=r.rect.width,t[a+3]=r.rect.height,ft(t,a+4,r.radii),t[a+8]=this.scrollerIndex.get(r.scroller)??0,t[a+9]=r.parent===r.id?-1:e.get(r.parent)??-1}this.clipIndex=e,this.clipTable=t}build(e){let t=new Map;for(let u of this.items.values()){let f=t.get(u.owner);f||t.set(u.owner,f=[]),f.push(u)}let r=0;for(let u of t.values()){u.sort((f,h)=>f.order-h.order);for(let f of u)r+=f.kind==="box"?1+f.shadows.length:1}let i=r*me;this.instanceBacking.length<i&&(this.instanceBacking=new Float32Array(Math.max(i,this.instanceBacking.length*2)));let a=this.instanceBacking;a.fill(0,0,i),this.slots=new Map([[0,0]]);for(let u of t.keys())this.slots.has(u)||this.slots.set(u,this.slots.size);let s=new Map,o=new Map,l=new Map,c=0;for(let[u,f]of t){let h=[],p=c,v=-1,w=c;for(let d of f){if(d.kind==="bitmap"){let S=o.get(d.bitmap);S||o.set(d.bitmap,S=new Set),S.add(u);let E=e.get(d.bitmap);if(!E)continue;let A=E.page-E.page%je;v!==-1&&v!==A&&(h.push({start:p,count:c-p,page:v}),p=c),v=A,l.set(d.key,{start:c,count:1,owner:u,order:d.order,kind:"bitmap",page:E.page}),this.writeBitmap(a,c,d,E),c+=1;continue}let y=c;for(let S=d.shadows.length-1;S>=0;S-=1){let E=d.shadows[S];!E||E.color[3]<=0||(this.writeShadow(a,c,d,S),c+=1)}let b=d.border,L=(b[0]>0||b[1]>0||b[2]>0||b[3]>0)&&d.borderColor[3]>0;(d.fill[3]>0||L)&&(this.writeBox(a,c,d),c+=1),l.set(d.key,{start:y,count:c-y,owner:u,order:d.order,kind:"box",page:-1})}c>p&&h.push({start:p,count:c-p,page:v}),s.set(u,{owner:u,runs:h,count:c-w})}this.instanceData=a.subarray(0,c*me),this.groups=s,this.bitmapOwners=o,this.itemSlots=l}writeCommon(e,t,r,i){let a=t*me;e[a]=r.rect.x,e[a+1]=r.rect.y,e[a+2]=r.rect.width,e[a+3]=r.rect.height,ft(e,a+4,r.radii),e[a+20]=i,e[a+21]=r.clip===0?-1:this.clipIndex.get(r.clip)??-1,e[a+22]=this.scrollerIndex.get(r.scroller)??0,e[a+23]=r.opacity;let s=this.anchors.get(r.key);return r.owner!==0&&s?ft(e,a+24,s):(e[a+24]=0,e[a+25]=0,e[a+26]=1,e[a+27]=1),e[a+28]=r.owner!==0&&s?this.slots.get(r.owner)??0:0,a}writeBox(e,t,r){let i=this.writeCommon(e,t,r,Wt);Vt(e,i+8,r.fill),ft(e,i+12,r.border),Vt(e,i+16,r.borderColor)}writeShadow(e,t,r,i){let a=r.shadows[i];if(!a)return;let s=this.writeCommon(e,t,r,qt);e[s+8]=0,e[s+9]=0,e[s+10]=0,e[s+11]=0,e[s+12]=a.blur/2,e[s+13]=a.spread,e[s+14]=a.x,e[s+15]=a.y,Vt(e,s+16,a.color)}writeBitmap(e,t,r,{x:i,y:a,pageWidth:s,pageHeight:o,page:l}){let c=this.writeCommon(e,t,r,Xt),u=r.source;e[c+8]=(i+u.x)/s,e[c+9]=(a+u.y)/o,e[c+10]=(i+u.x+u.width)/s,e[c+11]=(a+u.y+u.height)/o,e[c+12]=1/s,e[c+13]=1/o,e[c+14]=l%je,e[c+15]=0,e[c+16]=0,e[c+17]=0,e[c+18]=0,e[c+19]=0}},Tn=[];function Mn(n,e){return n-e}function zt(n){let{x:e,y:t,width:r,height:i}=n.rect,a=0;if(n.kind==="box")for(let s of n.shadows)a=Math.max(a,Math.max(Math.abs(s.x),Math.abs(s.y))+s.blur+Math.max(0,s.spread));return[e-a,t-a,e+r+a,t+i+a]}function Pn(n,e){if(n.kind!=="box"||e.kind!=="box"||e.owner!==0)return null;let t=n.rect,r=e.rect;if(t.x!==r.x||t.y!==r.y||n.owner!==e.owner||n.order!==e.order||n.scroller!==e.scroller||n.clip!==e.clip||n.opacity!==e.opacity||n.fill.some((o,l)=>o!==e.fill[l])||!xr(n)||!xr(e))return null;let i=Math.max(t.width,r.width),a=Math.max(t.height,r.height),s=[];return t.width!==r.width&&s.push([r.x+Math.min(t.width,r.width),r.y,r.x+i,r.y+a]),t.height!==r.height&&s.push([r.x,r.y+Math.min(t.height,r.height),r.x+i,r.y+a]),s}function xr(n){return n.shadows.length===0&&n.radii.every(e=>e===0)&&n.border.every(e=>e===0)}function Rn(n){return n.kind!=="box"?K:yr(n.rect,Math.max(...n.radii)+Math.max(...n.border))}function yr(n,e){return[n.x+e,n.y+e,n.x+n.width-e,n.y+n.height-e]}function Ht(n,e,t,r){let i=e[t*4]??0,a=e[t*4+1]??0;return n[0]+i<r[2]&&r[0]<n[2]+i&&n[1]+a<r[3]&&r[1]<n[3]+a}function vr(n,e,t,r){let i=e[t*4]??0,a=e[t*4+1]??0;return n[0]+i<=r[0]&&n[1]+a<=r[1]&&n[2]+i>=r[2]&&n[3]+a>=r[3]}function pt(n){let e=n.size.width>0?n.screen.width/n.size.width:1,t=n.size.height>0?n.screen.height/n.size.height:1;return[e||1,t||1]}function ft(n,e,t){n[e]=t[0]??0,n[e+1]=t[1]??0,n[e+2]=t[2]??0,n[e+3]=t[3]??0}function Vt(n,e,t){let r=t[3];n[e]=t[0]*r,n[e+1]=t[1]*r,n[e+2]=t[2]*r,n[e+3]=r}function kn(n,e){return n.parent===e.parent&&n.scroller===e.scroller&&n.rect.x===e.rect.x&&n.rect.y===e.rect.y&&n.rect.width===e.rect.width&&n.rect.height===e.rect.height&&n.radii.every((t,r)=>t===e.radii[r])}var wr=\`#version 300 es
// Frost, steps 2 and 3: one axis of a separable Gaussian over the cells, pairing adjacent taps
// via hardware linear filtering with pre-normalized weights so each fetch evaluates two taps.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uInvSize;
uniform vec2 uStep;
uniform float uCenterWeight;
uniform int uPairs;
// (offset in texels, normalized combined weight) for up to 8 tap pairs (16 discrete taps)
uniform vec2 uKernel[8];

out vec4 outColor;

void main() {
  vec2 uv = gl_FragCoord.xy * uInvSize;
  vec3 sum = textureLod(uSource, uv, 0.0).rgb * uCenterWeight;
  for (int i = 0; i < 8; i += 1) {
    if (i >= uPairs) break;
    vec2 delta = uStep * uKernel[i].x;
    sum += (textureLod(uSource, uv + delta, 0.0).rgb + textureLod(uSource, uv - delta, 0.0).rgb) * uKernel[i].y;
  }
  outColor = vec4(sum, 1.0);
}
\`;var Sr=\`#version 300 es
// Frost, step 1: average the backdrop over one cell (a few CSS px) per texel. Colors are
// averaged as color^gamma: above 1 the average leans to the lighter detail (light glass), below
// 1 to the darker (dark glass), which keeps the frost from looking muddy.
precision highp float;
precision highp int;

uniform sampler2D uSource;
uniform vec2 uSourceSize;
// source texels per cell
uniform float uCell;
// samples per axis
uniform int uTaps;
uniform float uGamma;

out vec4 outColor;

vec3 sampleAt(vec2 uv, vec3 gamma) {
  vec3 texel = textureLod(uSource, uv, 0.0).rgb;
  return pow(max(texel, vec3(0.0)), gamma);
}

void main() {
  vec2 invSource = 1.0 / uSourceSize;
  float fTaps = float(uTaps);
  vec2 stepUv = (uCell / fTaps) * invSource;
  vec2 startUv = (gl_FragCoord.xy - 0.5) * uCell * invSource + 0.5 * stepUv;
  vec3 gamma = vec3(uGamma);
  vec3 sum = vec3(0.0);
  // Static bounds let the compiler unroll the grid without local coordinate arrays.
  // Keep the samples in row-major order and the macro on one line for minification.
#define GRID(N) for (int y = 0; y < N; y += 1) for (int x = 0; x < N; x += 1) sum += sampleAt(startUv + vec2(float(x), float(y)) * stepUv, gamma)
  if (uTaps == 1) { sum = sampleAt(startUv, gamma); }
  else if (uTaps == 2) { GRID(2); }
  else if (uTaps == 3) { GRID(3); }
  else if (uTaps == 4) { GRID(4); }
  else if (uTaps == 5) { GRID(5); }
  else if (uTaps == 6) { GRID(6); }
  else if (uTaps == 7) { GRID(7); }
  else { GRID(8); }
#undef GRID
  // Glass reads only the frost's color, so its alpha stays opaque.
  outColor = vec4(sum * (1.0 / (fTaps * fTaps)), 1.0);
}
\`;var ke=\`#version 300 es
// One triangle covering the viewport; passes restrict themselves with the scissor.
void main() {
  vec2 corner = vec2(float((gl_VertexID & 1) * 4 - 1), float((gl_VertexID >> 1) * 4 - 1));
  gl_Position = vec4(corner, 0.0, 1.0);
}
\`;var Cn=64,_n=4,Dn=2.5,Ue=16,On=Ue/2;function Qt(n){let e=Math.min(_n,Math.max(1,n/Dn));return Math.max(e,2.5*n/Ue)}function Ar(n){return Math.min(Ue,Math.ceil(2.5*n/Qt(n)))}function Er(n){if(n<=0)return 0;let e=Qt(n);return(Ar(n)+2)*e+2}var Br=12,Nn=["uSource","uSourceSize","uCell","uTaps","uGamma"],Un=["uSource","uInvSize","uStep","uCenterWeight","uPairs","uKernel"],Ye=class n{constructor(e,t){this.gl=e;this.pending=t??null}gl;down=null;blur=null;uDown=null;uBlur=null;pending;entries=new Map;scratch=new Map;frame=0;blurSigma=Number.NaN;blurTaps=-1;static begin(e){return{down:fe(e,"frost downsample",ke,Sr),blur:fe(e,"frost blur",ke,wr)}}ensurePrograms(){if(this.down&&this.blur&&this.uDown&&this.uBlur)return{down:this.down,blur:this.blur,uDown:this.uDown,uBlur:this.uBlur};let e=this.gl,t=this.pending??n.begin(e);this.pending=null;let r=de(e,t.down),i=de(e,t.blur),a=ye(e,r,Nn),s=ye(e,i,Un);return R(e).use(r),e.uniform1i(a.uSource,0),R(e).use(i),e.uniform1i(s.uSource,0),this.down=r,this.blur=i,this.uDown=a,this.uBlur=s,{down:r,blur:i,uDown:a,uBlur:s}}beginFrame(){this.frame+=1}ensure(e,t,r,i,a,s){let o=this.gl,l=Qt(r),c=Math.max(1,Math.ceil(s.width/l)),u=Math.max(1,Math.ceil(s.height/l)),f=\`\${e}|\${r}|\${i}\`,h=this.entries.get(f);h&&(h.width!==c||h.height!==u)&&(this.free(f,h),h=void 0);let p=h!==void 0&&h.signature!==t.signature;if(!h){let d=ae(o,c,u),y=r/l,b=Ar(r);h={cell:l,sigma:y,taps:b,linear:Hn(y,b),gamma:i,width:c,height:u,blurred:d,frost:{texture:d.texture,uvScale:[1/(l*c),1/(l*u)],gamma:i},signature:"",valid:[],usedAt:this.frame},this.entries.set(f,h)}h.usedAt=this.frame,p&&(h.valid=[]),h.signature=t.signature;let v=h.valid.length===0,w=[];for(let d of a){if(I(d))continue;let y=jt(d,l,h);if(I(y))continue;let b=X(re(y,1),[0,0,c,u]);if(!Yt(h.valid,b).length)continue;let L=p?b:jt(re(d,Cn),l,h),S=X(L,Vn(h,t,d,s));if(I(S))continue;let E=Yt(h.valid,S);h.valid.length+E.length>Br&&(h.valid=[],v=!0,E=[S]);for(let A of E)w.push(A),h.valid=ht(h.valid,A)}return w.length&&this.compute(h,t,w,s,v),h.frost}sweep(){for(let[e,t]of this.entries)this.frame-t.usedAt>120&&this.free(e,t)}reset(){for(let[e,t]of this.entries)this.free(e,t);this.frame=0,this.blurSigma=Number.NaN,this.blurTaps=-1}dispose(){for(let[e,t]of this.entries)this.free(e,t);this.down&&this.gl.deleteProgram(this.down),this.blur&&this.gl.deleteProgram(this.blur),this.pending&&($(this.gl,this.pending.down),$(this.gl,this.pending.blur),this.pending=null),this.down=null,this.blur=null,this.uDown=null,this.uBlur=null}compute(e,t,r,i,a){let s=this.gl,{down:o,blur:l,uDown:c,uBlur:u}=this.ensurePrograms(),f=this.scratchFor(e.width,e.height),h=e.cell,p=[0,0,e.width,e.height],v=Lr(r,e.taps,e.taps,p),w=Lr(r,0,e.taps,p),d=R(s);d.blend(!1),d.viewport(0,0,e.width,e.height),d.use(o),d.framebuffer(f.down.framebuffer),ce(s),d.texture(0,t.target.texture),d.uniform2f(c.uSourceSize,t.target.width,t.target.height);let y=h*t.target.width/i.width;d.uniform1f(c.uCell,y),d.uniform1i(c.uTaps,Math.min(8,Math.max(1,Math.ceil(y/2)))),d.uniform1f(c.uGamma,e.gamma),Kt(s,v);let b=1/e.width,L=1/e.height,{center:S,pairs:E,kernel:A}=e.linear;d.use(l),d.uniform2f(u.uInvSize,b,L),d.uniform1f(u.uCenterWeight,S),d.uniform1i(u.uPairs,E),(this.blurSigma!==e.sigma||this.blurTaps!==e.taps)&&(s.uniform2fv(u.uKernel,A,0,E*2),this.blurSigma=e.sigma,this.blurTaps=e.taps),d.framebuffer(f.across.framebuffer),ce(s),d.texture(0,f.down.texture),d.uniform2f(u.uStep,b,0),Kt(s,w),d.framebuffer(e.blurred.framebuffer),a&&ce(s),d.texture(0,f.across.texture),d.uniform2f(u.uStep,0,L),Kt(s,r)}scratchFor(e,t){let r=\`\${e}x\${t}\`,i=this.scratch.get(r);return i||(i={down:ae(this.gl,e,t),across:ae(this.gl,e,t)},this.scratch.set(r,i)),i}free(e,t){q(this.gl,t.blurred),this.entries.delete(e);for(let a of this.entries.values())if(a.width===t.width&&a.height===t.height)return;let r=\`\${t.width}x\${t.height}\`,i=this.scratch.get(r);i&&(q(this.gl,i.down),q(this.gl,i.across),this.scratch.delete(r))}};function zn(n){let e=new Float32Array(Ue),t=Math.fround(Math.max(n,.01)),r=Math.fround(t*t);for(let i=1;i<=Ue;i+=1){let a=Math.fround(Math.fround(-.5*i*i)/r);e[i-1]=Math.exp(a)}return e}function Hn(n,e){let t=zn(n),r=Math.min(Ue,Math.max(0,e)),i=1;for(let l=1;l<=r;l+=1)i+=2*(t[l-1]??0);let a=1/i,s=new Float32Array(On*2),o=0;for(let l=1;l<=r;l+=2){let c=(t[l-1]??0)*a;if(l+1<=r){let u=(t[l]??0)*a,f=c+u;s[o*2]=f>0?(l*c+(l+1)*u)/f:l,s[o*2+1]=f}else s[o*2]=l,s[o*2+1]=c;o+=1}return{center:a,pairs:o,kernel:s}}function Vn(n,e,t,r){let i=n.cell,a=n.taps,s=jt(t,i,n),o=X([(s[0]-a)*i,(s[1]-a)*i,(s[2]+a)*i,(s[3]+a)*i],[0,0,r.width,r.height]),l=ut(e.valid,o);return I(l)?[0,0,0,0]:[l[0]>0?Math.ceil(l[0]/i)+a:0,l[1]>0?Math.ceil(l[1]/i)+a:0,l[2]<r.width?Math.floor(l[2]/i)-a:n.width,l[3]<r.height?Math.floor(l[3]/i)-a:n.height]}function jt(n,e,t){return X([Math.floor(n[0]/e),Math.floor(n[1]/e),Math.ceil(n[2]/e),Math.ceil(n[3]/e)],[0,0,t.width,t.height])}function Yt(n,e){let t=[e];for(let r of n){if(!t.length)break;let i=[];for(let a of t)Wn(a,r,i);t=i}return t}function Wn(n,e,t){if(!te(n,e)){t.push(n);return}let[r,i,a,s]=n,o=Math.max(i,e[1]),l=Math.min(s,e[3]);e[1]>i&&t.push([r,i,a,e[1]]),e[3]<s&&t.push([r,e[3],a,s]),e[0]>r&&t.push([r,o,e[0],l]),e[2]<a&&t.push([e[2],o,a,l])}function Lr(n,e,t,r){let i=[];for(let[a,s,o,l]of n){let c=X([a-e,s-t,o+e,l+t],r);if(!i.length||i.length>=Br)i.push(c);else for(let u of Yt(i,c))i=ht(i,u)}return i}function Kt(n,e){for(let[t,r,i,a]of e)R(n).scissor(t,r,i-t,a-r),n.drawArrays(n.TRIANGLES,0,3)}var Tr=\`// Continuous corners: a squircle at smoothing 0.8125. A corner of radius r keeps a circular arc around its middle
// and eases into each edge over a transition that reaches (1 + s) r from the corner along that
// edge. A side that is too short for its full reach gives up smoothing on that side only, so a
// capsule's ends stay a half circle while its long sides still ease in (its shoulders).
//
// The curve is drawn in polar form around the arc's centre C (r in from both edges): rho = r on
// the arc, and over a transition a cubic Hermite from the arc to the edge's tangent line, plus
// two terms fitted to the Bezier transition (within 0.03% of r for any smoothing up to 0.8125).
const float SQUIRCLE = 0.8125;
const float HALF_PI = 1.5707963;
// The transition's terms below at s = SQUIRCLE, the smoothing of nearly every corner.
const float SQUIRCLE_PA = 0.932660263;
const float SQUIRCLE_INV_SPAN = 0.757316094;
const float SQUIRCLE_ROOT = 1.28847051;
const float SQUIRCLE_M1 = 1.38235843;
const float SQUIRCLE_K1 = -0.0616609565;
const float SQUIRCLE_K2 = 0.5811269;
// Strictly greater than tan(HALF_PI - SQUIRCLE_PA) = 0.74203121: inside this wedge both
// coordinates lie on the circular arc for every smoothing <= SQUIRCLE (psi < pa).
const float SQUIRCLE_ARC_SLOPE = 0.7421;

// A transition of smoothing s, at polar angle psi from the edge's own axis: rho / r and its
// derivative with psi. psi runs from the arc's end (pi/2 - pi/4 s) to the edge (pi/2 + atan s).
vec2 transition(float s, float psi) {
  bool squircle = abs(s - SQUIRCLE) < 1e-6;
  float pa = squircle ? SQUIRCLE_PA : HALF_PI - 0.7853982 * s;
  vec2 result = vec2(1.0, 0.0);
  if (s >= 1e-3 && psi > pa) {
    float invSpan, root, m1, k1, k2;
    if (squircle) {
      invSpan = SQUIRCLE_INV_SPAN;
      root = SQUIRCLE_ROOT;
      m1 = SQUIRCLE_M1;
      k1 = SQUIRCLE_K1;
      k2 = SQUIRCLE_K2;
    } else {
      float span = HALF_PI + atan(s) - pa;
      invSpan = 1.0 / span;
      root = sqrt(1.0 + s * s);
      m1 = s * root * span;
      float s2 = s * s;
      k1 = s2 * (-0.76417 + s * (0.00658 + s * (1.63745 - 0.77474 * s)));
      k2 = s2 * (0.29963 + s * (-0.15395 + s * (0.60184 + 0.57503 * s)));
    }
    float u = clamp((psi - pa) * invSpan, 0.0, 1.0);
    float u2 = u * u;
    float v = 1.0 - u;
    float rootMinus1 = root - 1.0;
    float hermite = 1.0 + u2 * ((3.0 - 2.0 * u) * rootMinus1 + (u - 1.0) * m1);
    float dHermite = u * (6.0 * v * rootMinus1 + (3.0 * u - 2.0) * m1);
    float bump = u2 * v * v;
    float dBump = 2.0 * u * v * v - 2.0 * u2 * v;
    float value = hermite + k1 * bump + k2 * bump * u;
    float slope = dHermite + k1 * dBump + k2 * (dBump * u + bump);
    result = vec2(value, slope * invSpan);
  }
  return result;
}

// Where a point lies against a shape: in the frame of the corner that owns it (q: the point
// measured from that corner's arc centre, r in from both edges), with the corner's smoothing
// along each of its edges.
struct Corner {
  vec2 q;
  vec2 side;
  float r;
  float sTop;
  float sSide;
  float edge;
  float span2;
  // Field.r: the radius of the corner on the point's side of the centre
  float quadrant;
};

Corner cornerOf(vec2 p, vec4 box, vec4 radii, vec4 splits, float smoothing) {
  vec2 rel = p - box.xy;
  vec2 h = box.zw;
  // Each corner owns the part of the shape nearest it. Splits are precomputed per shape on the
  // CPU (0 on all sides for equal nonzero radii, proportional otherwise).
  float splitY = rel.x < 0.0 ? splits.x : splits.y;
  bool top = rel.y < splitY;
  float splitX = top ? splits.z : splits.w;
  bool left = rel.x < splitX;
  float r = left ? (top ? radii.x : radii.w) : (top ? radii.y : radii.z);
  float shareY = top ? splitY + h.y : h.y - splitY;
  float shareX = left ? splitX + h.x : h.x - splitX;
  Corner c;
  c.r = min(r, min(shareX, shareY));
  float qr = rel.x < 0.0 ? (rel.y < 0.0 ? radii.x : radii.w) : (rel.y < 0.0 ? radii.y : radii.z);
  c.quadrant = min(qr, min(h.x, h.y));
  float most = SQUIRCLE * clamp(smoothing, 0.0, 1.0);
  // Smoothing along the horizontal edge (it eases into the top or bottom) and the vertical one.
  float invR = c.r > 1e-3 ? 1.0 / c.r : 0.0;
  c.sTop = invR > 0.0 ? clamp(shareX * invR - 1.0, 0.0, most) : 0.0;
  c.sSide = invR > 0.0 ? clamp(shareY * invR - 1.0, 0.0, most) : 0.0;
  // Measured from the owning corner, not mirrored about the middle: a corner's region can
  // reach past the middle when it is the larger of the two on its side.
  c.side = vec2(left ? -1.0 : 1.0, top ? -1.0 : 1.0);
  c.q = rel * c.side - (h - c.r);
  c.edge = max(c.q.x, c.q.y) - c.r;
  c.span2 = dot(c.q, c.q);
  return c;
}

// The corner lies between the rays (1, -sSide) and (-sTop, 1).
bool inCurve(Corner c) {
  return c.r > 1e-3 && c.span2 > 1e-8 && c.q.y >= -c.sSide * c.q.x && c.q.x >= -c.sTop * c.q.y;
}

// Circular on both sides, the curve is the arc itself: rho = r, no slope.
bool circular(Corner c) {
  return c.sTop < 1e-3 && c.sSide < 1e-3;
}

// Inside the middle wedge of the corner quadrant, every smoothing <= SQUIRCLE stays on its
// circular arc (rho = r, slope = 0), skipping atan() and the Hermite transition.
bool onArc(Corner c) {
  return c.q.x > 0.0 && c.q.y > 0.0 && c.q.x >= c.q.y * SQUIRCLE_ARC_SLOPE && c.q.y >= c.q.x * SQUIRCLE_ARC_SLOPE;
}

// The curve in polar form around the arc's centre, at the point: rho and its slope relative to rho.
vec2 curveAt(Corner c) {
  float phi = atan(c.q.y, c.q.x);
  // The top's transition is measured from the x axis, the side's (mirrored) from the y axis.
  bool useTop = phi > 0.7853982;
  vec2 shape = transition(useTop ? c.sTop : c.sSide, useTop ? phi : HALF_PI - phi);
  return vec2(c.r * shape.x, (useTop ? shape.y : -shape.y) / shape.x);
}

// Signed distance and outward normal. Exact along the straight edges; in a corner, the distance to the
// curve along its normal, to first order, and never deeper than the nearest edge's line.
float cornerDistance(Corner c, float bezel, out vec2 normal) {
  normal = vec2(0.0, -1.0);
  float d = c.edge;
  if (inCurve(c)) {
    float invSpan = inversesqrt(c.span2);
    float span = c.span2 * invSpan;
    vec2 u = c.q * invSpan;
    if (circular(c) || onArc(c)) {
      normal = u * c.side;
      d = max(span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      float invStretch = inversesqrt(1.0 + curve.y * curve.y);
      normal = (u - curve.y * vec2(-u.y, u.x)) * invStretch * c.side;
      d = max((span - curve.x) * invStretch, c.edge);
    }
  } else if (max(c.q.x, c.q.y) > 0.0) {
    // Beside one straight edge.
    normal = (c.q.x > c.q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * c.side;
  } else {
    // Along the straight edges, lean towards every edge that is nearly as close, so the bend
    // turns smoothly around tight corners instead of folding along the diagonal.
    float diff = abs(c.q.x - c.q.y);
    float scale = max(bezel * 0.35, 1.0);
    if (diff > 18.0 * scale) {
      normal = (c.q.x > c.q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) * c.side;
    } else {
      float e = exp(-diff / scale);
      float invLen = inversesqrt(1.0 + e * e);
      normal = (c.q.x > c.q.y ? vec2(1.0, e) : vec2(e, 1.0)) * (invLen * c.side);
    }
  }
  return d;
}

// The same distance as cornerDistance, without the normal (single-return for FXC).
float cornerDistanceOnly(Corner c) {
  float d = c.edge;
  if (inCurve(c)) {
    float span = sqrt(c.span2);
    if (circular(c) || onArc(c)) {
      d = max(span - c.r, c.edge);
    } else {
      vec2 curve = curveAt(c);
      d = max((span - curve.x) * inversesqrt(1.0 + curve.y * curve.y), c.edge);
    }
  }
  return d;
}

float coverage(float d) {
  // A soft pixel footprint in local units, including at fractional display scales.
  return 1.0 - smoothstep(-0.8 * uPixel, 0.8 * uPixel, d);
}

float coverageFast(float d, float e, float invBand) {
  float t = clamp((d + e) * invBand, 0.0, 1.0);
  return 1.0 - t * t * (3.0 - 2.0 * t);
}

// Coverage of a thin stroke that fades from the boundary toward positive d. Average
// three nested strokes to approximate a smoothstep falloff across its width. Subtract
// the same silhouette each time so the stroke never overlaps the opposite side.
float rimCoverage(float d, float width) {
  float stroke = 0.0;
  float e = 0.8 * uPixel;
  if (d > -e && d < width + e) {
    float invBand = 0.625 / uPixel;
    float inner = coverageFast(d - width * 0.173, e, invBand);
    float middle = coverageFast(d - width * 0.5, e, invBand);
    float outer = coverageFast(d - width * 0.827, e, invBand);
    stroke = max((7.0 * (inner + outer) + 16.0 * middle) * (1.0 / 30.0) - coverageFast(d, e, invBand), 0.0);
  }
  return stroke;
}
\`;var Mr=\`#version 300 es
// The base image of one glass surface. Lifted tabs disperse this image in a second pass.
//
// Coordinates: "local" is the surface's own untransformed CSS px (0, 0 at the border box's top
// left, y down), where shapes live. The backdrop is a viewport-sized texture in screen CSS px;
// local maps to screen by the surface's current transform (a scale and an offset).
//
// Shapes come in three groups, in this order in the arrays:
//   body   [0, uBodyEnd)          glass melted together with smooth-min: bodies and buttons
//   lenses [uBodyEnd, uLensEnd)   glass above the bodies that refracts them (tab lens, thumbs)
//   pills  [uLensEnd, uPillEnd)   flat ink laid on the body under its labels (selection pill)
//
// Variants compiled from this source via #define (selected per surface by shape composition):
//   GLASS_SINGLE   1 body, 0 lenses, 0 pills (surfaces, buttons, dialogs, settled menus/selects)
//   GLASS_PILLS    1 body, 0 lenses, >=1 pills (resting tab bar / segmented)
//   GLASS_SLIDER   0 bodies, 1 slider thumb, 0 pills
//   GLASS_SWITCH   0 bodies, 1 switch toggle thumb, 0 pills
//   GLASS_BAR      1 body, 1 non-thumb lens, >=0 pills (lifted tab bar / segmented)
//   GLASS_MULTI    0 or >1 bodies, 0 lenses, 0 pills (groups, split toolbars, morphing menus)
//   GLASS_EXTENDED general fallback
//   GLASS_SHADOW   exterior of large opaque bodies without lenses
//
// Functions keep a single return and set every out parameter up front. With early returns in
// \\\`cornerDistance\\\`, D3D11's compiler (FXC) emits bytecode its own validator rejects (X8000), and
// ANGLE then compiles the variant up to three times and keeps an unoptimized one. Textures have
// no mips, so textureLod reads what texture would, without gradients inside the branches.
//
// Output is premultiplied. Inside glass it is opaque; outside, shadows and the outline are
// black with the alpha that darkens whatever is behind by the right amount, so the canvas can
// sit over the live page.
precision highp float;
precision highp int;

#ifdef GLASS_SHADOW
#define GLASS_MULTI
#endif

#ifdef GLASS_COMPACT_BAR
#define GLASS_PILLS
float lensSelection = 0.0;
vec2 lensLabelAt;
#endif

out vec4 outColor;

uniform vec4 uFragToLocal;
// local to the backdrop's uv and to the frost's uv: uv = local * xy + zw
uniform vec4 uLocalToBackdrop;
uniform vec4 uLocalToFrost;
// local CSS px per output pixel, the width of the anti-aliasing ramp
uniform float uPixel;

uniform sampler2D uBackdrop;
uniform sampler2D uFrost;
uniform int uFrosted;
// 1 / the gamma the frost was averaged in
uniform float uInvFrostGamma;

uniform sampler2D uLabels;
uniform int uLabeled; // 0 none, 1 native colors, 2 moving selection accent, -1 selection without labels
uniform vec4 uSelectionColor;
uniform vec4 uLabelMap;

const int MAX_SHAPES = 8;
uniform int uBodyEnd;
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Dominant body index and the inset past every merge and corner (GlassPass.setBodyBounds).
uniform vec2 uInterior;
uniform vec4 uBodyBounds;
#endif
uniform int uLensEnd;
uniform int uLensKind; // 0 other lens, 1 slider, 2 switch, 3 tab
uniform float uLensExpansion;
uniform int uPillEnd;
// center, half size
uniform vec4 uBox[MAX_SHAPES];
// clockwise from the top left
uniform vec4 uRadii[MAX_SHAPES];
// precomputed axis split coordinates per shape: (splitLeft, splitRight, splitTop, splitBottom)
uniform vec4 uSplits[MAX_SHAPES];
// lift, magnify, alpha, merge radius with the shapes before it in its group
uniform vec4 uShape[MAX_SHAPES];
// straight RGBA, alpha 0 for none
uniform vec4 uShapeTint[MAX_SHAPES];
uniform float uShapeLight[MAX_SHAPES];
// 0 for circular corners, 1 for continuous ones
uniform float uSmoothing[MAX_SHAPES];

// 1 for dark glass, then the rim's bend: depth it runs (CSS px), inward pull at the edge as a
// share of the corner radius, and the falloff's power
uniform vec4 uOptics;
// The rim's red/blue split, the dimming layer between the backdrop and the glass (0..1, clear
// glass over bright content), and the shadow's alpha
uniform vec3 uParams;
// The face's tone on luma: lift, gain, curve, saturation
uniform vec4 uFace;
// Lighting: specular rims, sheen, hairline on the flanks, hairline kept at top and bottom
uniform vec4 uLighting;
// Frosted glass's sharp share: in the middle, and added towards the rim
uniform vec2 uSharp;
// The light: its axis on screen (y down) and the strength of specular glass's highlight (0: none)
uniform vec2 uLight;
uniform vec4 uTint;
// x, y, sigma, spread
uniform vec4 uShadow;
// 1: the shadow has a canvas of its own under this one (see \\\`SurfaceFrame.cast\\\`). The glass is drawn
// without it, and the shadow without the glass.
uniform float uCast;
uniform float uOpacity;

struct Field {
  float d;
  vec2 n;
  vec2 c;
  vec2 h;
  // the corner radius where the point is
  float r;
  float alpha;
  float lift;
  float magnify;
  float light;
  vec4 tint;
};

#include "corners.glsl"

Corner shapeCorner(int i, vec2 p) {
  return cornerOf(p, uBox[i], uRadii[i], uSplits[i], uSmoothing[i]);
}

// The same distance as cornerDistance, without the normal.
float shapeDistanceOnly(int i, vec2 p) {
  return cornerDistanceOnly(shapeCorner(i, p));
}

Field shapeField(int i, vec2 p) {
  Corner c = shapeCorner(i, p);
  Field f;
  f.d = cornerDistance(c, uOptics.y, f.n);
  f.r = c.quadrant;
  f.c = uBox[i].xy;
  f.h = uBox[i].zw;
  f.lift = uShape[i].x;
  f.magnify = uShape[i].y;
  f.alpha = uShape[i].z;
  f.light = uShapeLight[i];
  f.tint = uShapeTint[i];
  return f;
}

#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
// Polynomial smooth-min. Every attribute blends with the same share, so the refraction of
// the melted shape stays continuous where two shapes meet.
float shareOf(float a, float b, float k) {
  return k > 1e-3 ? clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0) : (a <= b ? 1.0 : 0.0);
}

// A group is never empty (to > from). Keeping a single shapeField call site avoids duplicating
// the corner SDF twice in HLSL/FXC, which halves shader compile time.
Field groupField(int from, int to, vec2 p) {
  Field a;
  a.d = 1e6;
  a.n = vec2(0.0, -1.0);
  a.c = vec2(0.0);
  a.h = vec2(1.0);
  a.r = 0.0;
  a.alpha = 0.0;
  a.lift = 0.0;
  a.magnify = 1.0;
  a.light = 0.0;
  a.tint = vec4(0.0);
  for (int i = from; i < to; i += 1) {
    Field b = shapeField(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a.d, b.d, k);
      a.d = mix(b.d, a.d, s) - k * s * (1.0 - s);
      a.n = mix(b.n, a.n, s);
      a.c = mix(b.c, a.c, s);
      a.h = mix(b.h, a.h, s);
      a.r = mix(b.r, a.r, s);
      a.alpha = mix(b.alpha, a.alpha, s);
      a.lift = mix(b.lift, a.lift, s);
      a.magnify = mix(b.magnify, a.magnify, s);
      a.light = mix(b.light, a.light, s);
      a.tint = mix(b.tint, a.tint, s);
    }
  }
  float length2 = dot(a.n, a.n);
  a.n = length2 > 1e-8 ? a.n * inversesqrt(length2) : vec2(0.0, -1.0);
  return a;
}

float groupDistance(int from, int to, vec2 p) {
  float a = 1e6;
  for (int i = from; i < to; i += 1) {
    float b = shapeDistanceOnly(i, p);
    if (i == from) {
      a = b;
    } else {
      float k = uShape[i].w;
      float s = shareOf(a, b, k);
      a = mix(b, a, s) - k * s * (1.0 - s);
    }
  }
  return a;
}
#endif

#include "lighting.glsl"

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
// The frost as stored, in its averaging gamma.
vec3 frostAt(vec2 local) {
  return textureLod(uFrost, local * uLocalToFrost.xy + uLocalToFrost.zw, 0.0).rgb;
}

vec3 behindAt(vec2 local) {
  vec3 seen;
  if (uFrosted == 1) seen = pow(frostAt(local), vec3(uInvFrostGamma));
  else seen = sharpAt(local);
  return seen;
}

// The face's tone: a milky lift of the darks and a gain on luma, then saturation around the
// toned luma. Clear glass is the identity.
vec3 face(vec3 seen) {
  if (uFace.x == 0.0) return seen; // Clear glass.
  float l = dot(seen, LUMA);
  float tl = uFace.x + l * (uFace.y - uFace.z * l);
  // Recover subtle colors lost to frost, easing off on vivid pixels before channels clip.
  float chroma = max(max(seen.r, seen.g), seen.b) - min(min(seen.r, seen.g), seen.b);
  float saturation = uFace.w * (1.0 - 0.38 * smoothstep(0.12, 0.72, chroma));
  return clamp(vec3(tl) + (seen - vec3(l)) * saturation, 0.0, 1.0);
}

// Colored glass keeps some of the light and dark of what is behind it.
vec3 tinted(vec3 seen, vec4 tint) {
  float l = dot(seen, LUMA);
  return mix(seen, clamp(tint.rgb * (0.75 + 0.5 * l), 0.0, 1.0), tint.a);
}
#endif

// Circular cross section shared by the glass material and displacement maps.
float lensProfile(float within, float band) {
  float t = clamp(within / max(band, 1e-4), 0.0, 1.0);
  return 1.0 - sqrt(t * (2.0 - t));
}

// MaterialView applies the inner refraction to the already warped backdrop.
// A normal displacement advances the depth seen by the next map.
vec2 thumbRefraction(vec2 normal, float within, float size, float lift, bool toggle) {
  float inner = min(60.0, 0.3 * size) * lift * lensProfile(within, min(20.0, 0.18 * size) * lift);
  float below = toggle ? (50.0 - 41.0 * uLensExpansion) * lensProfile(within + inner, 36.0) : 0.0;
  return normal * (below * lift - inner);
}

// How far the rim pulls a point inward, at \\\`within\\\` px inside an edge of corner radius \\\`radius\\\`.
float rimPull(float within, float radius) {
  float band = clamp(uOptics.y, 1.0, radius);
  float pull = 0.0;
  if (within < band) {
    if (uOptics.w == 0.0) pull = radius * uOptics.z * lensProfile(within, band);
    else pull = radius * uOptics.z * pow(1.0 - within / band, uOptics.w);
  }
  return pull;
}

#if !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
bool selectionBar() {
  return uLabeled == 2 || uLabeled == -1;
}

// The press lights the whole tab bar, while tabLift follows the lens alone.
// Keep fine strokes visible as they pass from the track into the lens.
float sharpShare(float rim, float light, float tabLift) {
  float detail = 0.08 * tabLift;
  if (selectionBar()) detail = max(detail, light * (0.10 + 0.02 * tabLift));
  return clamp(uSharp.x + uSharp.y * rim, detail, 1.0);
}

float pressLight(float light, float tabLift) {
  float dark = selectionBar() ? mix(0.14, 0.22, tabLift) : 0.18;
  return light * (uOptics.x > 0.5 ? dark : 0.3);
}

// Gather incident color in a fan around the outward normal, independent of
// the specular light axis. Regular glass already has a low-pass view of the
// scene. Average in its stored gamma and decode once.
vec3 ambientRim(vec3 lit, vec2 p, Field f, float wash) {
  vec3 outLit = lit;
  vec2 edge = p - f.d * f.n;
  vec2 ray = f.n * REFLECTION_REACH;
  vec3 nearby;
  float chroma = 0.0;
  vec2 edgeUV;
  if (uFrosted == 1) {
    edgeUV = edge * uLocalToFrost.xy + uLocalToFrost.zw;
    vec2 rayUV = ray * uLocalToFrost.xy;
    vec2 sideUV = vec2(-ray.y, ray.x) * uLocalToFrost.xy;
    vec3 nearbyG = 0.30 * textureLod(uFrost, edgeUV + rayUV * 0.33, 0.0).rgb
                 + 0.19 * (textureLod(uFrost, edgeUV + rayUV * 0.60 - sideUV * 0.16, 0.0).rgb
                         + textureLod(uFrost, edgeUV + rayUV * 0.60 + sideUV * 0.16, 0.0).rgb)
                 + 0.16 * (textureLod(uFrost, edgeUV + rayUV * 0.91 - sideUV * 0.27, 0.0).rgb
                         + textureLod(uFrost, edgeUV + rayUV * 0.91 + sideUV * 0.27, 0.0).rgb);
    // Monotonic pow() preserves equality, so achromatic frost always has chroma 0.
    if (!(nearbyG.r == nearbyG.g && nearbyG.g == nearbyG.b)) {
      nearby = pow(nearbyG, vec3(uInvFrostGamma));
      chroma = max(nearby.r, max(nearby.g, nearby.b)) - min(nearby.r, min(nearby.g, nearby.b));
    }
  } else {
    edgeUV = edge * uLocalToBackdrop.xy + uLocalToBackdrop.zw;
    vec2 rayUV = ray * uLocalToBackdrop.xy;
    vec2 sideUV = vec2(-ray.y, ray.x) * (0.10 * uLocalToBackdrop.xy);
    nearby = 0.24 * textureLod(uBackdrop, edgeUV + rayUV * 0.24 - sideUV, 0.0).rgb
           + 0.22 * textureLod(uBackdrop, edgeUV + rayUV * 0.40 + sideUV, 0.0).rgb
           + 0.20 * textureLod(uBackdrop, edgeUV + rayUV * 0.57, 0.0).rgb
           + 0.18 * textureLod(uBackdrop, edgeUV + rayUV * 0.76 - sideUV, 0.0).rgb
           + 0.16 * textureLod(uBackdrop, edgeUV + rayUV * 0.98 + sideUV, 0.0).rgb;
    chroma = max(nearby.r, max(nearby.g, nearby.b)) - min(nearby.r, min(nearby.g, nearby.b));
  }
  // Only brighter, chromatic surroundings spill onto the face. Suppress
  // neutral text and stop a uniform wallpaper lighting itself twice.
  if (chroma > 0.008) {
    vec3 local = uFrosted == 1
      ? pow(textureLod(uFrost, edgeUV, 0.0).rgb, vec3(uInvFrostGamma))
      : textureLod(uBackdrop, edgeUV, 0.0).rgb;
    vec3 delta = max(nearby - local, vec3(0.0));
    float peak = max(delta.r, max(delta.g, delta.b));
    if (peak > 0.0) {
      // Lift dim colors without changing their hue. Clear glass has no low-pass
      // texture to smooth small bright details, so keep its response gentler.
      float gain = uFrosted == 1 ? inversesqrt(0.05 + peak) : 0.55;
      vec3 spill = delta * (gain * smoothstep(0.008, 0.075, chroma));
      float weight = 0.30 * wash * wash;
      float rawBevel = rimCoverage(-f.d, BEVEL);
      if (rawBevel > 0.0) {
        float bevel = rawBevel / max(coverage(f.d), 1e-4);
        // Concentrate the brightest part where the edge faces straight out
        // from the centre. The broad wash still follows the whole contour.
        vec2 offset = (edge - f.c) / max(f.h, vec2(1.0));
        float lateral = dot(offset, vec2(-f.n.y, f.n.x));
        float glint = 1.0 - smoothstep(0.0, 0.75, abs(lateral));
        weight += (0.66 + 0.20 * glint) * bevel;
      }
      outLit = lit + (1.0 - lit) * spill * weight;
    }
  }
  return outLit;
}

vec3 bodyColor(vec2 p, Field f, float tabLift) {
  float within = max(-f.d, 0.0);
  float halfMin = min(f.h.x, f.h.y);
  float radius = max(uOptics.w == 0.0 ? halfMin : min(f.r, halfMin), 1.0);
  float pull = rimPull(within, radius);
  float rim = pull > 0.0 ? pull / max(radius * uOptics.z, 1e-3) : 0.0;
  float spread = uParams.x * rim;
  vec2 shift = -f.n * pull;
  vec2 at = f.magnify == 1.0 ? p : f.c + (p - f.c) / max(f.magnify, 1e-3);
  vec2 green = at + shift;
  vec2 red = green;
  vec2 blue = green;
  vec3 seen;
  if (spread <= 1e-3) {
    seen = behindAt(green);
  } else {
    red = at + shift * (1.0 - spread);
    blue = at + shift * (1.0 + spread);
    if (uFrosted == 1) {
      seen = pow(vec3(frostAt(red).r, frostAt(green).g, frostAt(blue).b), vec3(uInvFrostGamma));
    } else {
      seen = vec3(sharpAt(red).r, sharpAt(green).g, sharpAt(blue).b);
    }
  }
  if (uFrosted == 1) {
    // Part of the sharp backdrop shows through the frost, most at the rim, so the bend reads.
    float share = sharpShare(rim, f.light, tabLift);
    if (share > 1e-3) {
      vec3 sharp = spread > 1e-3
        ? vec3(sharpAt(red).r, sharpAt(green).g, sharpAt(blue).b)
        : sharpAt(green);
      seen = mix(seen, sharp, share);
    }
  }
  seen = face(seen * (1.0 - uParams.y));
  // Regular glass samples both sides of the contour in its outermost point.
  if (uOptics.w == 0.0 && uFace.x > 0.0 && within < 1.0) {
    float outer = max(16.0, halfMin * 0.5) * lensProfile(within, max(16.0, halfMin * 0.4));
    seen = mix(seen, behindAt(at + f.n * outer), 0.6 * (1.0 - within));
  }
  if (uTint.a > 0.0) seen = tinted(seen, uTint);
  if (f.tint.a > 0.0) seen = tinted(seen, f.tint);
  seen += (1.0 - seen) * pressLight(f.light, tabLift);
  vec3 lit = finish(seen, f.n, f.d);
  // Keep the centre clear even on a small button. The deep interior
  // shortcut in groundAt assumes this band stays within SHADE_DEPTH.
  float depth = min(uFrosted == 1 ? 12.0 : 5.0, 0.6 * halfMin);
  if (within < depth) lit = ambientRim(lit, p, f, 1.0 - within / depth);
  // The lens compresses the bar's hairline into a much smaller footprint.
  return mix(lit, seen, 0.22 * tabLift);
}

#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
vec4 pillsAt(vec2 p, out float selected) {
  selected = 0.0;
  vec4 sum = vec4(0.0);
#if defined(GLASS_PILLS) && !defined(GLASS_COMPACT_BAR)
  const int firstPill = 1;
#else
  int firstPill = uLensEnd;
#endif
  for (int i = firstPill; i < uPillEnd; i += 1) {
    // A pill has no shadow or hairline. Its distance is at least the distance
    // outside its box, so beyond the AA ramp it contributes neither ink nor selection.
    vec2 outside = abs(p - uBox[i].xy) - uBox[i].zw;
    if (max(outside.x, outside.y) > 0.8 * uPixel + 0.0625) continue;
    float mask = coverage(shapeDistanceOnly(i, p));
    float c = mask * uShape[i].z;
    if (c <= 0.0) continue;
    // A hover pill, when present, precedes the selection. Only the selection
    // changes the ink. Its mask remains solid during the glass handoff.
    if (i == uPillEnd - 1) selected = mask;
    vec4 tint = uShapeTint[i].a > 0.0 ? uShapeTint[i] : (uOptics.x > 0.5 ? vec4(1.0, 1.0, 1.0, 0.12) : vec4(0.0, 0.0, 0.0, 0.075));
    // The same ink whether the bar's labels are in the glass or on the page, which can change hands.
    if (selectionBar() && uShapeTint[i].a == 0.0 && uOptics.x > 0.5)
      tint = vec4(0.0, 0.0, 0.0, 0.34);
    // On light glass the pill is a touch lighter at the top, like a lit groove.
    float lift = uOptics.x > 0.5 ? 1.0 : 1.0 + 0.17 * clamp(-(p.y - uBox[i].y) / max(uBox[i].w, 1.0), -1.0, 1.0);
    vec4 ink = vec4(clamp(tint.rgb * lift, 0.0, 1.0) * tint.a, tint.a) * c;
    sum = ink + sum * (1.0 - ink.a);
  }
  return sum;
}
#endif

vec3 labelOver(vec3 body, vec4 label, float selected) {
  if (uLabeled == 2) {
    vec3 ink = uSelectionColor.rgb;
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    label.rgb = mix(label.rgb, ink * label.a, selected * uSelectionColor.a);
  }
  return label.rgb + body * (1.0 - label.a);
}

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED) || defined(GLASS_COMPACT_BAR)
// The glass and the selected content each sample a different pair of
// nested displacement maps. The 36pt backdrop is fixed to the page.
vec2 tabRay(vec2 p, vec2 n, float within, float size, float lift, out float spread) {
  float curve = lensProfile(within, min(0.1 * size, 20.0) * lift);
  float inner = min(60.0, 0.15 * size) * lift * curve;
  float below = 9.0 * uLensExpansion * lensProfile(within + inner, 36.0);
  spread = 0.05 + (0.15 + 0.75 * uPixel) * curve;
  return p + n * (below * lift - inner);
}

vec2 tabContent(vec2 p, vec2 n, float within, float size, float lift, vec2 center, float magnify) {
  float material = 0.2 * size * lift * lensProfile(within, 0.16 * size);
  float content = 17.5 * lift * lensProfile(within + material, 11.2);
  return center + (p - n * (material + content) - center) / max(magnify, 1e-3);
}

// Where the lens clears the track, the far edge catches a soft reflection
// opposite the light. Leave the track and the label out of this reflection.
vec3 lensBackdrop(vec2 p, vec2 n, float tabLift) {
  float light = 0.65 * uLighting.y * tabLift * max(-dot(n, uLight), 0.0);
  return mix(sharpAt(p), vec3(1.0), light);
}
#endif

float shadowAt(vec2 p) {
  vec2 sp = p - uShadow.xy;
  float reach = uShadow.w + (uShadow.z > 0.0 ? 4.5 * uShadow.z : 0.8 * uPixel);
  float shade = 0.0;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
  vec2 so = abs(sp - uBox[0].xy) - uBox[0].zw;
  if (max(so.x, so.y) <= reach) {
    float castDistance = shapeDistanceOnly(0, sp) - uShadow.w;
    shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
  }
#else
  if (uBodyEnd == 1) {
    vec2 so = abs(sp - uBox[0].xy) - uBox[0].zw;
    if (max(so.x, so.y) <= reach) {
      float castDistance = shapeDistanceOnly(0, sp) - uShadow.w;
      shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
    }
  } else {
    vec2 sgap = max(uBodyBounds.xy - sp, sp - uBodyBounds.zw);
    if (uBodyBounds.x > uBodyBounds.z || max(sgap.x, sgap.y) <= reach) {
      float castDistance = groupDistance(0, uBodyEnd, sp) - uShadow.w;
      shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(castDistance / uShadow.z) : coverage(castDistance);
    }
  }
#endif
  return shade;
}

// The alpha of the shadow as it lies under the glass, were it whole.
float castAt(vec2 p) {
  return uParams.z > 0.0 ? uParams.z * shadowAt(p) * uShape[0].z : 0.0;
}

// Deep, opaque interiors have no pull, lighting, hairline or shadow. Labels
// and pills are still composited by groundAt at the same local sample position.
vec3 interiorAt(int core, vec2 p, float tabLift) {
  vec2 at = uShape[core].y == 1.0 ? p : uBox[core].xy + (p - uBox[core].xy) / max(uShape[core].y, 1e-3);
  vec3 body = behindAt(at);
  if (uFrosted == 1) {
    float share = sharpShare(0.0, uShapeLight[core], tabLift);
    if (share > 1e-3) body = mix(body, sharpAt(at), share);
  }
  body = face(body * (1.0 - uParams.y));
  if (uTint.a > 0.0) body = tinted(body, uTint);
  if (uShapeTint[core].a > 0.0) body = tinted(body, uShapeTint[core]);
  body += (1.0 - body) * pressLight(uShapeLight[core], tabLift);
  return body;
}

vec4 groundAt(vec2 p, bool includeLabels, float spread, float tabLift) {
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  if (uBodyEnd <= 0) return vec4(0.0);
#endif
  vec3 body = vec3(0.0);
  float cover = 0.0;
  float dark = 0.0;
  // A lone body's distance is never less than how far the point is outside its box.
  vec2 outBox = abs(p - uBox[0].xy) - uBox[0].zw;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  float safeD = max(max(SHADE_DEPTH, uOptics.y), 0.8 * uPixel + spread) + 0.0625;
#if defined(GLASS_MULTI) || defined(GLASS_EXTENDED)
  // Past all corner radii both components of c.q are negative, so d = c.edge.
  // Leave the entire AA footprint clear, including the spread of a refracted ray.
  int core = int(uInterior.x);
  vec2 inBox = uBox[core].zw - abs(p - uBox[core].xy);
  float inset = max(uInterior.y, 0.8 * uPixel + spread) + 0.0625;
  if (uShape[core].z >= 1.0 && min(inBox.x, inBox.y) > max(safeD, inset)) {
    body = interiorAt(core, p, tabLift);
    cover = 1.0;
  }
#else
  vec2 inBox = -outBox;
  if (uShape[0].z >= 1.0 && min(inBox.x, inBox.y) > safeD) {
    float rMax = max(max(uRadii[0].x, uRadii[0].y), max(uRadii[0].z, uRadii[0].w));
    float reach = rMax * (1.0 + SQUIRCLE);
    if ((inBox.x > rMax && inBox.y > rMax) || inBox.x > reach || inBox.y > reach) {
      body = interiorAt(0, p, tabLift);
      cover = 1.0;
    }
  }
#endif
#endif
  if (cover <= 0.0) {
    Field f = Field(1e6, vec2(0.0, -1.0), vec2(0.0), vec2(1.0), 0.0, 0.0, 0.0, 1.0, 0.0, vec4(0.0));
    // Beyond the hairline and the refracted footprint only the shadow remains.
    float reach = HAIRLINE_WIDTH + 2.0 * uPixel + spread + 0.0625;
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
    bool outsideBody = max(outBox.x, outBox.y) > reach;
#else
    vec2 gap = max(uBodyBounds.xy - p, p - uBodyBounds.zw);
    bool outsideBody = uBodyBounds.x <= uBodyBounds.z && max(gap.x, gap.y) > reach;
#endif
    if (outsideBody) {
      f.alpha = uShape[0].z;
    } else {
#if defined(GLASS_SINGLE) || defined(GLASS_PILLS) || defined(GLASS_BAR)
      f = shapeField(0, p);
#else
      f = groupField(0, uBodyEnd, p);
#endif
      // A refracted ray covers a wider footprint on the underlying bar. Fade
      // its silhouette across that footprint to avoid a hard RGB contour.
      float footprint = 0.8 * uPixel + spread;
      cover = (1.0 - smoothstep(-footprint, footprint, f.d)) * f.alpha;
      dark = hairline(p, f.n, f.d) * f.alpha * (uPixel / (uPixel + spread));
      dark *= 1.0 - 0.8 * tabLift;
    }
    if (uParams.z > 0.0 && cover < 1.0) {
      float shade = shadowAt(p);
      // The shadow fills the remaining area outside both the face and the hairline.
      dark += (1.0 - cover - dark) * uParams.z * shade * f.alpha;
    }
    if (cover > 0.0) body = bodyColor(p, f, tabLift);
  }
  if (cover > 0.0) {
    float selected = 0.0;
#if defined(GLASS_PILLS) || defined(GLASS_BAR) || defined(GLASS_EXTENDED)
    vec4 pill = pillsAt(p, selected);
    body = pill.rgb + body * (1.0 - pill.a);
#ifdef GLASS_COMPACT_BAR
    selected = max(selected, lensSelection);
#endif
#endif
    if (includeLabels && uLabeled > 0) {
#ifdef GLASS_COMPACT_BAR
      vec2 labelAt = lensLabelAt;
#else
      vec2 labelAt = p;
#endif
      vec4 label = textureLod(uLabels, labelAt * uLabelMap.xy + uLabelMap.zw, 0.0);
      body = labelOver(body, label, selected);
    }
  }
  return vec4(body * cover, cover + dark);
}
#endif

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
vec4 composeThumb(vec2 p) {
#ifdef GLASS_SWITCH
  const bool toggle = true;
#else
  const bool toggle = false;
#endif
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  bool skipLoneResting = false;
  if (uShape[0].x <= 0.0) {
    vec2 outLens = abs(p - uBox[0].xy) - uBox[0].zw;
    skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
  }
  if (!skipLoneResting) {
    f = shapeField(0, p);
    // The hairline sits within the measured diameter.
    f.d += 0.5;
    cover = coverage(f.d) * f.alpha;
    halfMin = max(min(f.h.x, f.h.y), 1.0);
    lift = clamp(f.lift, 0.0, 1.0);
  }

  if (lift > 0.0 && cover < 1.0) {
    float sigma = mix(1.0, 3.0, lift);
    vec2 sp = p - vec2(0.0, 8.0);
    vec2 so = abs(sp - uBox[0].xy) - uBox[0].zw;
    if (max(so.x, so.y) <= 4.5 * sigma) {
      float invSigma = 1.0 / sigma;
      float drop = shapeDistanceOnly(0, sp);
      float ring = gaussianEdge((drop + 4.0) * invSigma) - gaussianEdge(drop * invSigma);
      float strength = mix(0.15, 0.4, uOptics.x);
      shade = clamp(strength * lift * f.alpha * ring * (1.0 - cover), 0.0, 1.0);
    }
    shade += thumbHairline(p, f.n, f.d) * f.alpha * (1.0 - shade);
  }

  vec4 result = vec4(0.0, 0.0, 0.0, shade);
  if (cover <= 0.0) return result;

  float within = max(-f.d, 0.0);
  float size = 2.0 * halfMin;
  vec3 seen = vec3(0.0);
  if (f.tint.a < 1.0) {
    vec2 shift = thumbRefraction(f.n, within, size, lift, toggle);
    vec2 image = f.magnify == 1.0 ? p : f.c + (p - f.c) / max(f.magnify, 1e-3);
    vec2 at = image + shift;
    seen = sharpAt(at);
  }
  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
  seen = thumbFace(seen, f.n, within / halfMin, toggle);
  if (toggle && within < 1.2 + uPixel) {
    // Sample the local backdrop separately from the transmitted image. A
    // pixel-integrated bevel keeps the tint stable at fractional positions.
    float rawBevel = rimCoverage(-f.d, 1.2);
    if (rawBevel > 0.0) {
      float bevel = rawBevel / max(coverage(f.d), 1e-4);
      // Interpolate the light caught by the two shoulders along the flatter
      // edge. Follow the local color again as the rim turns around each end.
      float reach = max(0.28 * size * abs(f.n.y), uPixel);
      float x = p.x - f.c.x;
      float y = p.y - f.n.y * (0.135 * size);
      vec3 left = sharpAt(vec2(min(p.x, f.c.x - reach), y));
      vec3 right = sharpAt(vec2(max(p.x, f.c.x + reach), y));
      vec3 reflected = mix(left, right, smoothstep(-reach, reach, x));
      seen = mix(seen, reflected, bevel * abs(f.n.y) * lift);
    }
  }
  seen = finishThumb(seen, f.n, f.d, toggle);
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

#if defined(GLASS_BAR) || defined(GLASS_EXTENDED)
vec3 labelSample(vec3 body, vec4 label, vec3 ink, float selA) {
  if (selA > 0.0) label.rgb = mix(label.rgb, ink * label.a, selA);
  return label.rgb + body * (1.0 - label.a);
}

// The label sits above the bar. Integrate overlapping wavelength bands along
// the refracted footprint, carrying each sample's coverage with its color.
vec3 lensLabels(vec3 body, vec2 at, vec2 spread) {
  vec2 uv = at * uLabelMap.xy + uLabelMap.zw;
  vec3 ink = uSelectionColor.rgb;
  float selA = 0.0;
  if (uLabeled == 2) {
    if (uOptics.x > 0.5) ink = min(vec3(1.0), ink + 0.62 * max(body - 0.06, vec3(0.0)));
    selA = uSelectionColor.a;
  }
  vec3 center = labelSample(body, textureLod(uLabels, uv, 0.0), ink, selA);
  if (dot(spread, spread) < 0.01 * uPixel * uPixel) return center;
  // Sample a finite aperture across the spectrum. Stagger the pairs so
  // strokes perpendicular to the dispersion soften at the rim too.
  vec2 stepUV = spread * (uLabelMap.xy * (1.0 / 3.0));
  vec2 crossUV = vec2(-spread.y, spread.x) * (uLabelMap.xy * 0.19);
  vec3 lo = labelSample(body, textureLod(uLabels, uv - stepUV - crossUV, 0.0), ink, selA);
  vec3 hi = labelSample(body, textureLod(uLabels, uv + stepUV + crossUV, 0.0), ink, selA);
  vec3 amber = labelSample(body, textureLod(uLabels, uv - 2.0 * stepUV + crossUV, 0.0), ink, selA);
  vec3 cyan = labelSample(body, textureLod(uLabels, uv + 2.0 * stepUV - crossUV, 0.0), ink, selA);
  vec3 red = labelSample(body, textureLod(uLabels, uv - 3.0 * stepUV, 0.0), ink, selA);
  vec3 blue = labelSample(body, textureLod(uLabels, uv + 3.0 * stepUV, 0.0), ink, selA);
  // Average light in approximate linear space. Each channel sums to one.
  vec3 energy = red * red * vec3(0.18, 0.0, 0.0) + amber * amber * vec3(0.36, 0.06, 0.0)
              + lo * lo * vec3(0.32, 0.25, 0.01) + center * center * vec3(0.13, 0.38, 0.09)
              + hi * hi * vec3(0.01, 0.25, 0.27) + cyan * cyan * vec3(0.0, 0.06, 0.39)
              + blue * blue * vec3(0.0, 0.0, 0.24);
  return sqrt(energy);
}

// Evaluates both the underlying ground and any lens above it using a single groundAt() call site
// so HLSL/FXC compiles one copy of groundAt instead of four, while skipping the unrefracted
// ground evaluation whenever a lens covers the pixel completely and skipping refracted ground
// taps whenever an opaque thumb tint covers them completely.
vec4 composeWithLens(vec2 p) {
#ifdef GLASS_BAR
  const bool hasLens = true;
  const bool thumb = false;
  const bool toggle = false;
#else
  bool hasLens = uLensEnd > uBodyEnd;
  bool thumb = uLensKind == 1 || uLensKind == 2;
  bool toggle = uLensKind == 2;
#endif
  bool tab = uLensKind == 3;
  Field f;
  f.d = 1e6;
  f.n = vec2(0.0, -1.0);
  f.c = vec2(0.0);
  f.h = vec2(1.0);
  f.r = 0.0;
  f.alpha = 0.0;
  f.lift = 0.0;
  f.magnify = 1.0;
  f.light = 0.0;
  f.tint = vec4(0.0);
  float cover = 0.0;
  float halfMin = 1.0;

  float lift = 0.0;
  float shade = 0.0;

  if (hasLens) {
    bool skipLoneResting = false;
#ifdef GLASS_BAR
    if (uShape[1].x <= 0.0) {
      vec2 outLens = abs(p - uBox[1].xy) - uBox[1].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#else
    if (uLensEnd - uBodyEnd == 1 && uShape[uBodyEnd].x <= 0.0) {
      vec2 outLens = abs(p - uBox[uBodyEnd].xy) - uBox[uBodyEnd].zw;
      skipLoneResting = max(outLens.x, outLens.y) > HAIRLINE_WIDTH + 2.0 * uPixel + 0.0625;
    }
#endif
    if (!skipLoneResting) {
#ifdef GLASS_BAR
      f = shapeField(1, p);
#else
      f = groupField(uBodyEnd, uLensEnd, p);
      // The hairline sits within the measured diameter.
      if (thumb) f.d += 0.5;
#endif
      cover = coverage(f.d) * f.alpha;
      halfMin = max(min(f.h.x, f.h.y), 1.0);
      lift = clamp(f.lift, 0.0, 1.0);
    }
  }

  // A lifted lens casts a soft ring of shadow just past its edge, and a hairline around it so
  // it floats clear of the bar on light and dark backdrops alike. At rest (no lift) or fully
  // covered, both weigh 0.
  if (hasLens && lift > 0.0 && cover < 1.0) {
    float sigma = mix(1.0, 3.0, lift);
    vec2 shadowPos = p - vec2(0.0, 8.0);
    bool inDrop = true;
#ifdef GLASS_BAR
    vec2 so = abs(shadowPos - uBox[1].xy) - uBox[1].zw;
    inDrop = max(so.x, so.y) <= 4.5 * sigma;
#else
    if (uLensEnd - uBodyEnd == 1) {
      vec2 so = abs(shadowPos - f.c) - f.h;
      inDrop = max(so.x, so.y) <= 4.5 * sigma;
    }
#endif
    if (inDrop) {
      float invSigma = 1.0 / sigma;
#ifdef GLASS_BAR
      float drop = shapeDistanceOnly(1, shadowPos);
#else
      float drop = groupDistance(uBodyEnd, uLensEnd, shadowPos);
#endif
      float ring = gaussianEdge((drop + 4.0) * invSigma) - gaussianEdge(drop * invSigma);
      float strength = thumb ? mix(0.15, 0.4, uOptics.x) : 0.1;
      shade = clamp(strength * lift * f.alpha * ring * (1.0 - cover), 0.0, 1.0);
    }
    // The dispersion pass adds its own outer lip after sampling this hairline.
    float line = thumb ? thumbHairline(p, f.n, f.d)
                       : min((tab ? 0.3 : 1.35) * lift * hairline(p, f.n, f.d), 0.6);
    shade += line * f.alpha * (1.0 - shade);
  }

  float within = 0.0;
  float size = 2.0 * halfMin;
  vec2 image = p;
  vec2 at = p;
  float split = 0.0;
  float barEdge = 0.0;
  vec2 labelSpread = vec2(0.0);
  vec2 splitAxis = f.n;
  int taps = 0;
  if (cover > 0.0) {
    within = max(-f.d, 0.0);
    if (f.tint.a < 1.0) {
      vec2 lensShift = vec2(0.0);
      float dispersion = 0.0;
      if (!thumb && !tab) {
        // The image rolls over at the curved ends, but the flat top and
        // bottom need a shallower bend to avoid reflecting the text twice.
        float turn = smoothstep(0.0, 0.65, abs(f.n.x));
        float band = mix(0.19, 0.27, turn);
        float shoulder = max(1.0 - within / (size * band), 0.0);
        float roll = shoulder * shoulder;
        // The outermost rays curve back toward the optical centre instead
        // of continuing in a straight line along the capsule normal.
        vec2 radial = (p - f.c) / max(length(p - f.c), 1.0);
        vec2 ray = mix(f.n, radial, 0.54 * roll);
        lensShift = -ray * size * mix(0.061, 0.134, turn) * roll;
        // Fan out along the arc as well as across it. A stroke running
        // straight into the edge still splits as it wraps around the lens.
        vec2 tangent = vec2(f.n.y, -f.n.x);
        vec2 axis = tangent * (1.0 - 2.0 * smoothstep(0.1, 0.68, abs(f.n.y))) + 0.55 * f.n;
        float spread = mix(0.022, 0.044, turn) * shoulder * (0.25 + 0.75 * shoulder);
        labelSpread = axis * (size * spread * lift);
        barEdge = 1.0 - smoothstep(0.0, 0.235 * size, within);
        splitAxis = mix(f.n, tangent + f.n * dot(f.n, uLight), lift);
        dispersion = size * barEdge * (0.004 + mix(0.022, 0.032, uOptics.x) * turn);
      }
      vec2 shift = thumb ? thumbRefraction(f.n, within, size, lift, toggle) : lensShift * lift;
      split = dispersion * lift;
      image = f.magnify == 1.0 ? p : f.c + (p - f.c) / max(f.magnify, 1e-3);
      at = image + shift;
      taps = !tab && !thumb && abs(split) > 0.10 * uPixel ? 3 : 1;
    }
  }

  // At the shoulder the background passes around the lens while the nearer
  // label curls inward.
  vec2 groundPos = at;
  float groundSpread = 0.0;
  if (tab && taps > 0) {
    at = tabContent(p, f.n, within, size, lift, f.c, f.magnify);
    groundPos = tabRay(p, f.n, within, size, lift, groundSpread);
    groundSpread *= lift;
  } else if (!thumb && taps > 0) {
    float bend = barEdge * (0.055 - 0.061 * barEdge);
    groundPos = mix(at, mix(image, p, barEdge) + f.n * (bend * size), lift);
    groundSpread = barEdge * size * 0.039 * lift;
  }
  vec4 under = vec4(0.0);
  vec3 seen = vec3(0.0);
  int firstStep = cover < 1.0 ? -1 : 0;
  for (int ch = firstStep; ch < taps; ch += 1) {
    float fringe = taps == 3 ? float(ch - 1) * split : 0.0;
    vec2 base = ch < 0 ? p : groundPos + splitAxis * fringe;
    vec4 ground = groundAt(base, ch < 0 || thumb, ch < 0 ? 0.0 : groundSpread, tab && ch >= 0 ? lift : 0.0);
    if (ch < 0) {
      under = ground;
    } else {
      vec3 g = ground.rgb;
      if (ground.a < 1.0) g += lensBackdrop(base, f.n, tab ? lift : 0.0) * (1.0 - ground.a);
      if (taps == 1) seen = g;
      else if (!thumb) {
        // Overlap the three existing rays so a bright detail beyond the
        // bar cannot break up into isolated red, green and blue pixels.
        vec3 weight = ch == 0 ? vec3(0.64, 0.18, 0.04)
                    : ch == 1 ? vec3(0.32, 0.64, 0.32) : vec3(0.04, 0.18, 0.64);
        seen += g * weight;
      } else if (ch == 0) seen.r = g.r;
      else if (ch == 1) seen.g = g.g;
      else seen.b = g.b;
    }
  }

  vec4 result = vec4(under.rgb * (1.0 - shade), under.a + shade * (1.0 - under.a));
  if (cover <= 0.0) return result;

  if (!thumb && uLabeled > 0 && taps > 0) seen = lensLabels(seen, at, labelSpread);

  // A thumb's tint is its paint (a white knob at rest), so it covers rather than colors.
  if (f.tint.a > 0.0) seen = mix(seen, f.tint.rgb, f.tint.a);
  seen += (1.0 - seen) * f.light * (uOptics.x > 0.5 ? 0.18 : 0.3);
#ifndef GLASS_BAR
  if (thumb) seen = thumbFace(seen, f.n, within / halfMin, toggle);
  if (toggle && within < 1.2 + uPixel) {
    // Sample the local backdrop separately from the transmitted image. A
    // pixel-integrated bevel keeps the tint stable at fractional positions.
    float rawBevel = rimCoverage(-f.d, 1.2);
    if (rawBevel > 0.0) {
      float bevel = rawBevel / max(coverage(f.d), 1e-4);
      // Interpolate the light caught by the two shoulders along the flatter
      // edge. Follow the local color again as the rim turns around each end.
      float reach = max(0.28 * size * abs(f.n.y), uPixel);
      float x = p.x - f.c.x;
      float y = p.y - f.n.y * (0.135 * size);
      vec3 left = sharpAt(vec2(min(p.x, f.c.x - reach), y));
      vec3 right = sharpAt(vec2(max(p.x, f.c.x + reach), y));
      vec3 reflected = mix(left, right, smoothstep(-reach, reach, x));
      seen = mix(seen, reflected, bevel * abs(f.n.y) * lift);
    }
  }
#endif
  if (tab) return vec4(seen * cover, cover) + result * (1.0 - cover);
#ifndef GLASS_BAR
  if (thumb) return vec4(finishThumb(seen, f.n, f.d, toggle) * cover, cover) + result * (1.0 - cover);
#endif
  seen = finish(seen, f.n, f.d);
  // Shade the curved shoulder, leaving the flat centre and its labels clear.
  seen *= 1.0 - barEdge * lift * mix(0.05, 0.075, uOptics.x);
  float shown = smoothstep(0.0, 0.35, lift);
  if (shown > 0.0) {
    float rawRim = rimCoverage(-f.d, uPixel * 0.9);
    float rawInner = rimCoverage(-f.d - uPixel, uPixel * 0.9);
    if (rawRim > 0.0 || rawInner > 0.0) {
      float invCover = 1.0 / max(coverage(f.d), 1e-4);
      if (rawRim > 0.0) {
        float catchLight = 0.55 + 0.45 * abs(dot(f.n, uLight.xy));
        float glint = clamp(rawRim * invCover * catchLight * shown, 0.0, 1.0);
        seen += (1.0 - seen) * glint * (uOptics.x > 0.5 ? 0.22 : 0.45);
      }
      if (rawInner > 0.0) {
        seen *= 1.0 - rawInner * invCover * shown * (uOptics.x > 0.5 ? 0.23 : 0.15);
      }
    }
  }
  return vec4(seen * cover, cover) + result * (1.0 - cover);
}
#endif

void main() {
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
#if defined(GLASS_SHADOW)
  // The strips are outside every body. Keep the unshifted local position
  // live as in groundAt: folding the shadow offset into uFragToLocal changes
  // rounding on Metal, enough to flip an alpha byte at fractional scales.
  bool outside = any(greaterThan(abs(p - uBox[0].xy), uBox[0].zw));
  float dark = outside && uParams.z > 0.0 ? uParams.z * shadowAt(p) : 0.0;
  if (uCast > 0.5) dark = castAt(p);
  vec4 color = vec4(0.0, 0.0, 0.0, dark);
#elif defined(GLASS_COMPACT_BAR)
  // Keep a single ground evaluation and label read, even at the tab bevel.
  vec2 sampleAt = p;
  lensLabelAt = p;
  float spread = 0.0;
  float tabLift = 0.0;
  float cover = 0.0;
  float shade = 0.0;
  vec2 n = vec2(0.0, -1.0);
  float d = 1e6;
  if (uLensEnd == 2) {
    vec2 h = uBox[1].zw;
    float radius = min(h.x, h.y);
    d = cornerDistance(shapeCorner(1, p), uOptics.y, n);
    cover = coverage(d) * uShape[1].z;
    lensSelection = cover;
    float lift = uShape[1].x;
    float band = max(1.0, uBox[1].w * 0.45);
    float shoulder = 1.0 - smoothstep(0.0, band, -d);
    vec2 center = uBox[1].xy;
    vec2 image = center + (p - center) / max(uShape[1].y, 1e-3);
    sampleAt = mix(p, image - n * (shoulder * lift * band * 0.24), cover);
    lensLabelAt = sampleAt;
    if (uLensKind == 3 && cover > 0.0) {
      float size = max(2.0 * radius, 1.0);
      float within = max(-d, 0.0);
      vec2 ray = tabRay(p, n, within, size, lift, spread);
      lensLabelAt = mix(p, tabContent(p, n, within, size, lift, center, uShape[1].y), cover);
      tabLift = lift * cover;
      sampleAt = mix(p, ray, cover);
      spread *= tabLift;
    }
    shade = (1.0 - cover) * lift * uShape[1].z * 0.14 * (1.0 - smoothstep(0.0, band, d));
  }
  vec4 color = groundAt(sampleAt, true, spread, tabLift);
  color = vec4(color.rgb * (1.0 - shade), color.a + (1.0 - color.a) * shade);
  if (cover > 0.0) {
    vec3 seen = color.rgb;
    if (color.a < 1.0) seen += lensBackdrop(sampleAt, n, tabLift) * (1.0 - color.a);
    if (uLensKind != 3) {
      seen = finish(seen, n, d);
      seen += (1.0 - seen) * rimCoverage(-d, uPixel) * 0.36;
    }
    color = mix(color, vec4(seen, 1.0), cover);
  }
#elif defined(GLASS_SLIDER) || defined(GLASS_SWITCH)
  vec4 color = composeThumb(p);
#elif defined(GLASS_BAR) || defined(GLASS_EXTENDED)
  vec4 color = composeWithLens(p);
#else
  vec4 color = groundAt(p, true, 0.0, 0.0);
#endif
#if !defined(GLASS_SHADOW) && !defined(GLASS_SLIDER) && !defined(GLASS_SWITCH)
  // The shadow only fills what the face and the outline leave open, as if it lay behind them.
  // So it can be taken out of the whole again, also after a lens has refracted it.
  if (uCast > 0.5 && color.a < 1.0)
    color.a = max(0.0, 1.0 - (1.0 - color.a) / max(1.0 - castAt(p), 1e-3));
#endif
  outColor = color * uOpacity;
}
\`;var Pr=\`float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  float e = 1.0 - 1.0 / (t2 * t2);
  return 0.5 * (1.0 + sign(x) * e);
}

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

vec3 sharpAt(vec2 local) {
  return textureLod(uBackdrop, local * uLocalToBackdrop.xy + uLocalToBackdrop.zw, 0.0).rgb;
}

// The light comes from straight above (y is down); specular glass turns the same highlights to
// \\\`uLight\\\`, so they slide around the rim toward the pointer and stay exactly as subtle.
const vec2 LIGHT_AXIS = vec2(0.0, -1.0);
const float BEVEL = 1.2;
const float SHADE_DEPTH = 18.0;
const float SHEEN_DEPTH = 6.0;
const float SHADE = 0.019;
const float HAIRLINE_WIDTH = 0.85;

// The lighting on the face: a faint shade inside the lit edge and along the flanks, a sheen
// screen-blended just inside the top and bottom, and two thin specular rims on the bevel.
vec3 finish(vec3 seen, vec2 n, float d) {
  if (d > -SHADE_DEPTH) {
    float within = max(-d, 0.0);
    float facing = dot(n, uLight.xy);
    float alignment = abs(facing);
    float flank = 1.0 - alignment;
    float bump = within < 7.0 ? smoothstep(0.0, 7.0, within) : (1.0 - smoothstep(7.0, SHADE_DEPTH, within));
    float flankBand = within < 5.0 ? 1.0 : (within >= 17.0 ? 0.0 : 1.0 - smoothstep(5.0, 17.0, within));
    seen *= 1.0 - (SHADE * max(facing, 0.0) * bump + SHADE * flank * flankBand);
    // The caller multiplies by face coverage. Keep the highlight's weight relative to
    // the covered part of the pixel. 0.85 gives the same area as the old cos^3 bevel.
    float rawBevel = rimCoverage(-d, 0.85 * BEVEL);
    if (within < SHEEN_DEPTH || rawBevel > 0.0) {
      // Only one of the opposing lights contributes at a time.
      float shine = alignment * alignment * alignment;
      if (within < SHEEN_DEPTH) {
        float sheen = uLighting.y * shine * (1.0 - within * (1.0 / SHEEN_DEPTH));
        seen += (1.0 - seen) * sheen;
      }
      if (rawBevel > 0.0) {
        float bevel = rawBevel / max(coverage(d), 1e-4);
        seen = min(seen + uLighting.x * shine * bevel, vec3(1.0));
      }
    }
  }
  return seen;
}

// Darken only the part of the pixel occupied by the outer hairline. Bound the opacity
// before weighting it, so shades near black cannot turn a sliver into a solid dot.
float hairline(vec2 p, vec2 n, float d) {
  float dark = 0.0;
  if (uLighting.z > 0.0) {
    float band = rimCoverage(d, HAIRLINE_WIDTH);
    if (band > 0.0) {
      float flank = 1.0 - abs(dot(n, LIGHT_AXIS));
      float strength = uLighting.z * mix(uLighting.w, 1.0, flank);
      float luma = dot(sharpAt(p), LUMA);
      dark = band * min(strength / max(luma, 0.35), 0.9);
    }
  }
  return dark;
}

float thumbHairline(vec2 p, vec2 n, float d) {
  return min((1.45 + 0.6 * abs(n.y)) * hairline(p, n, d), 0.95);
}

#if defined(GLASS_SLIDER) || defined(GLASS_SWITCH) || defined(GLASS_EXTENDED) || defined(GLASS_TAB_DISPERSION)
// On a thumb the whole face catches light. Keep saturated fills vivid through
// the glass, with a soft band of shade under the lit shoulder and at the ends.
vec3 thumbFace(vec3 seen, vec2 n, float depth, bool toggle) {
  float facing = dot(n, uLight);
  float flank = 1.0 - abs(facing);
  float shoulder = depth < 0.5 ? smoothstep(0.0, 0.5, depth) : (1.0 - smoothstep(0.5, 0.94, depth));
  float shade = max(facing, 0.0) * shoulder;
  float ends = flank * (1.0 - smoothstep(0.16, 0.56, depth));
  vec3 chroma = seen - dot(seen, LUMA);
  seen = mix(seen, vec3(1.0), 0.1) + 0.1 * chroma;
  float shoulderShade = toggle ? 0.16 : 0.05;
  if (toggle) {
    // Let dark backdrops keep their reflected light between the rail and rim.
    shade *= smoothstep(0.08, 0.26, dot(seen, LUMA));
    ends *= 1.35;
  }
  seen = min(seen, vec3(1.0)) * (1.0 - shoulderShade * shade - mix(0.07, 0.145, uOptics.x) * ends);
  return max(seen - 0.032 * shade, vec3(0.0));
}

vec3 finishThumb(vec3 seen, vec2 n, float d, bool toggle) {
  seen = finish(seen, n, d);
  float rawRim = rimCoverage(-d, uPixel * 0.9);
  if (rawRim > 0.0) {
    float rim = rawRim / max(coverage(d), 1e-4);
    seen *= 1.0 - rim * mix(0.16, (toggle ? 0.4 : 0.07) * (1.0 - abs(n.y)), uOptics.x);
  }
  return seen;
}

#endif
\`;var Rr=\`#version 300 es
precision highp float;

// The input is the premultiplied bar seen through a lifted tab or segment.
// Only the transmitted image disperses. Reflections sit on the glass surface.
uniform sampler2D uBar;
uniform sampler2D uBackdrop;
uniform vec4 uFragToLocal;
uniform vec4 uLocalToBackdrop;
uniform vec2 uOrigin;
uniform vec4 uBox; // centre, half extents in local points
uniform vec4 uRadii;
uniform vec4 uSplits;
uniform float uSmoothing;
uniform vec2 uLight;
uniform vec4 uLighting;
uniform vec4 uOptics;
uniform bool uSegment;
uniform float uLift;
uniform float uOpacity;
uniform float uPixel;
// The shadow the bar casts, and its body, when that has a canvas of its own: alpha (0: it hasn't)
uniform float uCast;
uniform vec4 uShadow;
uniform vec4 uCastBox;
uniform vec4 uCastRadii;
uniform vec4 uCastSplits;
uniform float uCastSmoothing;
out vec4 outColor;

#include "corners.glsl"
#include "lighting.glsl"

vec3 readLayer(vec2 uv, vec2 background) {
  vec4 glass = textureLod(uBar, uv, 0.0);
  // A ray leaving the bar lands on the page, including any text outside it.
  if (glass.a < 1.0) glass.rgb += (1.0 - glass.a) * textureLod(uBackdrop, background, 0.0).rgb;
  return glass.rgb;
}

void main() {
  vec2 texel = gl_FragCoord.xy - uOrigin;
  vec4 base = texelFetch(uBar, ivec2(texel), 0);
  vec2 p = gl_FragCoord.xy * uFragToLocal.xy + uFragToLocal.zw;
  // Follow the same continuous shoulders as the refracted selection, even mid-stretch.
  float radius = min(uBox.z, uBox.w);
  vec2 outLens = abs(p - uBox.xy) - uBox.zw;
  float depth = -max(outLens.x, outLens.y);
  vec2 n = vec2(0.0);
  // Most of the bar is outside the lens even before rounding its corners.
  if (depth > -HAIRLINE_WIDTH - uPixel) {
    Corner lens = cornerOf(p, uBox, uRadii, uSplits, uSmoothing);
    depth = -cornerDistance(lens, 0.0, n);
  }
  const float spectralDepth = 0.4;
  const float band = 14.0;
  if (depth > 0.0 && depth < band) {
    // Rotate the sampling axis 15 degrees before exchanging x and y.
    // Across the top the red image trails to the right, along the left
    // side it trails down. The order reverses at the opposite edge.
    vec2 axis = mat2(-0.258819, 0.965926, 0.965926, 0.258819) * n;
    // At full lift the outer samples reach 1/19 of the lens diameter.
    vec2 stepLocal = axis * (2.0 * radius * uLift * (1.0 / 57.0));
    vec2 invSize = 1.0 / vec2(textureSize(uBar, 0));
    vec2 uv = texel * invSize;
    vec2 stepUV = stepLocal * invSize / uFragToLocal.xy;
    vec2 bg = p * uLocalToBackdrop.xy + uLocalToBackdrop.zw;
    vec2 stepBG = stepLocal * uLocalToBackdrop.xy;

    // Seven equally spaced images with triangular spectral responses.
    // Reuse the centre read. Both sides contribute to green; the outermost pair has 0 green weight.
    vec3 w1 = readLayer(uv + stepUV, bg + stepBG);
    vec3 c1 = readLayer(uv - stepUV, bg - stepBG);
    vec3 w2 = readLayer(uv + 2.0 * stepUV, bg + 2.0 * stepBG);
    vec3 c2 = readLayer(uv - 2.0 * stepUV, bg - 2.0 * stepBG);
    vec3 w3 = readLayer(uv + 3.0 * stepUV, bg + 3.0 * stepBG);
    vec3 c3 = readLayer(uv - 3.0 * stepUV, bg - 3.0 * stepBG);
    vec3 sum = vec3(
      w1.r + 2.0 * w2.r + 3.0 * w3.r,
      3.0 * base.g + 2.0 * (w1.g + c1.g) + (w2.g + c2.g),
      c1.b + 2.0 * c2.b + 3.0 * c3.b
    );
    // UiUi's control foreground fades across a fixed 14-point edge band.
    float falloff = depth * (1.0 / band);
    float weight = (1.0 - falloff) * smoothstep(0.0, uPixel, depth);
    base.rgb = mix(base.rgb, base.a * sum * vec3(1.0 / 6.0, 1.0 / 9.0, 1.0 / 6.0), weight * uLift);
  }
  // Tabs keep the transmitted colours. Only the segment takes the thumb's face tint.
  vec2 fade = uSegment ? vec2(0.24, 0.65) : vec2(0.16, spectralDepth);
  if (depth > -HAIRLINE_WIDTH - uPixel && depth < radius * fade.y) {
    float face = coverage(-depth);
    float t = max(depth, 0.0) / max(radius, 1.0);
    if (face > 0.0) {
      vec3 seen = base.rgb / max(base.a, 1e-4);
      vec3 lit = uSegment ? thumbFace(seen, n, t, false) : seen;
      lit = finishThumb(lit, n, -depth, false);
      float weight = face * uLift * (1.0 - smoothstep(fade.x, fade.y, t));
      base.rgb = mix(base.rgb, base.a * lit, weight);
    }
    if (face < 1.0) {
      float edge = thumbHairline(p, n, -depth) * (1.0 - face) * uLift;
      base = mix(base, vec4(0.0, 0.0, 0.0, 1.0), edge);
    }
  }
  // As in glass.frag: rays through the lens saw the shadow, but it is drawn on another canvas.
  if (uCast > 0.0 && base.a < 1.0) {
    vec2 sp = p - uShadow.xy;
    float reach = uShadow.w + (uShadow.z > 0.0 ? 4.5 * uShadow.z : 0.8 * uPixel);
    vec2 so = abs(sp - uCastBox.xy) - uCastBox.zw;
    if (max(so.x, so.y) <= reach) {
      Corner body = cornerOf(sp, uCastBox, uCastRadii, uCastSplits, uCastSmoothing);
      float d = cornerDistanceOnly(body) - uShadow.w;
      float shade = uShadow.z > 0.0 ? 1.0 - gaussianEdge(d / uShadow.z) : coverage(d);
      base.a = max(0.0, 1.0 - (1.0 - base.a) / max(1.0 - uCast * shade, 1e-3));
    }
  }
  outColor = base * uOpacity;
}
\`;var Y=8,Qn=7.33,kr=24,$n=["uFragToLocal","uLocalToBackdrop","uLocalToFrost","uPixel","uBackdrop","uFrost","uFrosted","uInvFrostGamma","uLabels","uLabeled","uLabelMap","uSelectionColor","uBodyEnd","uInterior","uBodyBounds","uLensEnd","uLensKind","uLensExpansion","uPillEnd","uBox","uRadii","uSplits","uShape","uShapeTint","uShapeLight","uSmoothing","uOptics","uParams","uFace","uLighting","uSharp","uLight","uTint","uShadow","uCast","uCastBox","uCastRadii","uCastSplits","uCastSmoothing","uOpacity","uBar","uOrigin","uSegment","uLift"],Fr=0,Ir=1,Gr=2,Cr=3,Jn=[0];function Dr(n){let e=n.shapes.length===1?n.shapes[0]:void 0;if(e&&e.role==="body"&&mt(e))return{shapes:n.shapes,bodyEnd:1,lensEnd:1,merge:Jn};let t=[],r=0,i=0;for(let l of n.shapes)l.role!=="body"||!mt(l)||(r+=1,t.length<Y&&t.push(l));for(let l of n.shapes)l.role!=="lens"&&l.role!=="thumb"&&l.role!=="slider"||!mt(l)||(i+=1,t.length<Y&&t.push(l));for(let l of n.shapes)l.role!=="pill"||!mt(l)||t.length<Y&&t.push(l);let a=Math.min(r,Y),s=Math.min(r+i,Y),o=t.map((l,c)=>{let u=c<a?0:c<s?a:s,f=0;for(let h=u;h<c;h+=1){let p=t[h];p&&(f=Math.max(f,Zn(p,l)))}return f});return{shapes:t,bodyEnd:a,lensEnd:s,merge:o}}function mt(n){return n.alpha>0&&n.rect.width>0&&n.rect.height>0}function Zn(n,e){let t=Math.min(n.merge,e.merge,kr*4);if(t<=0)return 0;let r=Qn*t/kr,i=Math.abs(n.rect.x+n.rect.width/2-(e.rect.x+e.rect.width/2))-(n.rect.width+e.rect.width)/2,a=Math.abs(n.rect.y+n.rect.height/2-(e.rect.y+e.rect.height/2))-(n.rect.height+e.rect.height)/2,s=Math.max(i,a);if(n.taperMerge&&e.taperMerge&&s>0){let l=r*.8;if(s<l)return 2*s+t*(1-s/l)**2;let c=Math.max(0,(r-s)/(r-l));return 2*l*c*c*(3-2*c)}let o=Math.min(1,Math.max(0,(r-s)/r));return t*o*o*(3-2*o)}function Or(n){let e=K;for(let r of n.shapes){let i=r.rect,a=ur(r);e=ee(e,Le(i.x-a,i.y-a,i.width+2*a,i.height+2*a))}let t=$t(n);return t>0?re(e,t):e}function $t(n){let e=0;for(let t=1;t<n.bodyEnd;t+=1){let r=n.merge[t]??0;r>e&&(e+=(r-e)**2/(4*r))}return e}var Qe=10;function Nr(n){let e=[];for(let t of n)t==="thumb"?e.push(3,2):t==="lens"&&e.push(4,1,8);return e.push(5,1,6,9),[...new Set(e)]}var Ur=[{name:"glass single",macro:"GLASS_SINGLE"},{name:"glass pills",macro:"GLASS_PILLS"},{name:"glass slider",macro:"GLASS_SLIDER"},{name:"glass switch",macro:"GLASS_SWITCH"},{name:"glass bar",macro:"GLASS_BAR"},{name:"glass multi",macro:"GLASS_MULTI"},{name:"glass extended",macro:"GLASS_EXTENDED"},{name:"glass compact bar",macro:"GLASS_COMPACT_BAR"},{name:"tab dispersion",macro:"GLASS_TAB_DISPERSION",source:Rr},{name:"glass shadow",macro:"GLASS_SHADOW"}],ei=Ur.map(({macro:n,source:e=Mr})=>e.replace(/^(#version 300 es\\r?\\n)/,\`$1#define \${n}
#define REFLECTION_REACH \${60 .toFixed(1)}
\`).replace('#include "corners.glsl"',Tr).replace('#include "lighting.glsl"',Pr));function Jt(n){let e=n.shapes.length,t=n.bodyEnd,r=n.lensEnd-t,i=e-n.lensEnd;if(r===0&&i===0)return t===1?0:5;if(t===1&&r===0&&i>0)return 1;if(t===0&&r===1&&i===0){let a=n.shapes[0]?.role;if(a==="slider")return 2;if(a==="thumb")return 3}return t===1&&r===1&&n.shapes[1]?.role==="lens"?4:6}function zr(n){return n.appearance==="dark"?.8:1.4}var _r=5e5;function ti(n){let{set:e}=n,[t,r,i,a]=n.scissor,s=(i-t)*(a-r);if(s<_r||!e.bodyEnd||e.lensEnd!==e.bodyEnd||!n.surface.material.shadow?.blur||n.cast)return null;let o=K,l=2+2*n.pixel;for(let E=0;E<e.bodyEnd;E+=1){let A=e.shapes[E];if(A.alpha<1)return null;let B=A.rect;o=ee(o,Le(B.x,B.y,B.width,B.height)),l+=(e.merge[E]??0)/4}let[c,u,f,h]=n.fragToLocal;if(!(c>0)||!u)return null;let[p,v,w,d]=re(o,l),y=Math.max(t,Math.floor((p-f)/c)),b=Math.max(r,Math.floor(((u<0?d:v)-h)/u)),L=Math.min(i,Math.ceil((w-f)/c)),S=Math.min(a,Math.ceil(((u<0?v:d)-h)/u));return y>=L||b>=S||s-(L-y)*(S-b)<_r?null:[y,b,L,S]}function ri(){return{box:new Float32Array(Y*4).fill(Number.NaN),radii:new Float32Array(Y*4).fill(Number.NaN),splits:new Float32Array(Y*4).fill(Number.NaN),shape:new Float32Array(Y*4).fill(Number.NaN),tint:new Float32Array(Y*4).fill(Number.NaN),light:new Float32Array(Y).fill(Number.NaN),smoothing:new Float32Array(Y).fill(Number.NaN),bodyEnd:Number.NaN}}function Fe(n,e,t){for(let r=0;r<t;r+=1)if(!Object.is(n[r],e[r])){for(;r<t;r+=1)n[r]=e[r];return!0}return!1}var ze=class{constructor(e,t){this.gl=e;this.completion=Pe(e),this.parallel=this.completion!==null,this.programs[0]=this.finish(t??gt(e,0)),this.empty=e.createTexture(),R(e).texture(0,this.empty),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4))}gl;programs=Array.from({length:Qe},()=>null);pending=Array.from({length:Qe},()=>null);failed=Array.from({length:Qe},()=>null);box=new Float32Array(Y*4);radii=new Float32Array(Y*4);splits=new Float32Array(Y*4);shape=new Float32Array(Y*4);tint=new Float32Array(Y*4);light=new Float32Array(Y);smoothing=new Float32Array(Y);tabScissor=[0,0,0,0];tabFragToLocal=[0,0,0,0];empty;bar=null;parallel;completion;static begin(e){return gt(e,0)}finish(e){let t=this.gl,r=de(t,e),i=ye(t,r,$n);return R(t).use(r),i.uBackdrop&&t.uniform1i(i.uBackdrop,Fr),i.uFrost&&t.uniform1i(i.uFrost,Ir),i.uLabels&&t.uniform1i(i.uLabels,Gr),i.uBar&&t.uniform1i(i.uBar,Cr),{program:r,u:i,held:ri()}}prepare(e,t=!1){t&&this.begin(9),this.begin(this.variant(e)),e.shapes[e.bodyEnd]?.selectionLens&&this.begin(8)}warmNext(e){if(this.gl.isContextLost())return!1;for(let t of e){let r=this.resolve(t);if(!(this.programs[r]||this.pending[r]||this.failed[r]))return this.begin(r),this.parallel||this.settle(),!0}return!1}settle(){let e=!1;for(let t=0;t<Qe;t+=1){let r=this.pending[t];if(r){if(!Se(this.gl,r,this.completion)){e=!0;continue}this.pending[t]=null;try{this.programs[t]=this.finish(r)}catch(i){this.failed[t]=[i]}}}return e}isLinked(e){return this.programs[this.resolve(e)]!==null}begin(e){!this.programs[e]&&!this.pending[e]&&(this.pending[e]=gt(this.gl,e))}resolve(e){return!this.parallel&&(e===1||e===4)?7:e}variant(e){return this.resolve(Jt(e))}programFor(e){let t=this.programs[e];if(t)return t;let r=this.failed[e];if(r)throw r[0];let i=this.programs[6],a=this.pending[e];return e!==8&&e!==9&&i&&this.parallel&&(!a||!Se(this.gl,a,this.completion))?(this.begin(e),i):(this.pending[e]=null,t=this.finish(a??gt(this.gl,e)),this.programs[e]=t,t)}draw(e){let[t,r,i,a]=e.scissor;if(i<=t||a<=r)return;let s=e.set.lensEnd===e.set.bodyEnd+1?e.set.shapes[e.set.bodyEnd]:null;if(s?.selectionLens&&s.lift>0&&s.alpha>0)this.drawTab(e,s);else{let o=this.programs[9],l=o&&ti(e);o&&l?(this.drawGlass({...e,scissor:l}),this.drawGlass(e,o,l)):this.drawGlass(e)}}drawCast(e){let[t,r,i,a]=e.scissor;i<=t||a<=r||this.drawGlass({...e,cast:!0},this.programFor(9))}drawTab(e,t){let r=this.gl,[i,a,s,o]=e.scissor,[l,c,u,f]=e.fragToLocal,h=t.rect,p=Math.min(t.lift,1),v=h.x+h.width/2,w=h.y+h.height/2,d=(v-u)/l,y=(w-f)/c,b=h.width/(2*Math.abs(l)),L=h.height/(2*Math.abs(c)),S=Math.min(h.width,h.height)*p/19,E=Math.ceil(S/Math.abs(l))+1,A=Math.ceil(S/Math.abs(c))+1;if(d+b+E<=i||d-b-E>=s||y+L+A<=a||y-L-A>=o)return this.drawGlass(e);let B=Math.min(i,Math.max(i-E,Math.floor(d-b)-E)),z=Math.min(a,Math.max(a-A,Math.floor(y-L)-A)),k=Math.max(s,Math.min(s+E,Math.ceil(d+b)+E))-B,H=Math.max(o,Math.min(o+A,Math.ceil(y+L)+A))-z;if(!this.bar||this.bar.width<k||this.bar.height<H){let j=Math.max(this.bar?.width??0,Math.ceil(k/64)*64),G=Math.max(this.bar?.height??0,Math.ceil(H/64)*64);q(r,this.bar),this.bar=ae(r,j,G)}let V=this.tabScissor;V[0]=0,V[1]=0,V[2]=k,V[3]=H;let C=this.tabFragToLocal;C[0]=l,C[1]=c,C[2]=u+B*l,C[3]=f+z*c;let O=R(r);O.framebuffer(this.bar.framebuffer),ce(r),this.drawGlass({...e,framebuffer:this.bar.framebuffer,targetWidth:this.bar.width,targetHeight:this.bar.height,scissor:V,fragToLocal:C,blend:!1,opacity:1,cast:!1});let P=this.programFor(8);this.bind(e,P),O.texture(Cr,this.bar.texture),O.uniform2f(P.u.uOrigin,B,z);let D=e.set.bodyEnd;P.u.uBox&&r.uniform4fv(P.u.uBox,this.box,D*4,4),P.u.uRadii&&r.uniform4fv(P.u.uRadii,this.radii,D*4,4),P.u.uSplits&&r.uniform4fv(P.u.uSplits,this.splits,D*4,4),P.u.uSmoothing&&r.uniform1fv(P.u.uSmoothing,this.smoothing,D,1),this.setLighting(P.u,e.surface.material),O.uniform1i(P.u.uSegment,t.selectionLens==="segment"?1:0),O.uniform1f(P.u.uLift,p);let N=e.cast&&D>0?e.surface.material.shadow:null;O.uniform1f(P.u.uCast,N?N.color[3]*this.shape[2]:0),N&&(this.setShadow(P.u,N),P.u.uCastBox&&r.uniform4fv(P.u.uCastBox,this.box,0,4),P.u.uCastRadii&&r.uniform4fv(P.u.uCastRadii,this.radii,0,4),P.u.uCastSplits&&r.uniform4fv(P.u.uCastSplits,this.splits,0,4),O.uniform1f(P.u.uCastSmoothing,this.smoothing[0])),O.uniform1f(P.u.uOpacity,Math.min(1,Math.max(0,e.opacity))),r.drawArrays(r.TRIANGLES,0,3)}setShadow(e,t){R(this.gl).uniform4f(e.uShadow,t?.x??0,t?.y??0,(t?.blur??0)/2,t?.spread??0)}setLighting(e,t){let r=R(this.gl);r.uniform4f(e.uOptics,t.appearance==="dark"?1:0,Math.max(0,t.bezel),Math.max(0,t.pull),t.falloff===0?0:Math.max(.5,t.falloff));let i=t.lightAngle??null;r.uniform2f(e.uLight,i===null?0:Math.cos(i),i===null?-1:Math.sin(i)),r.uniform4f(e.uLighting,t.shine,t.sheen,t.hairline,t.hairlineCap)}bind(e,t){let{surface:r}=e,{program:i,u:a}=t,[s,o,l,c]=e.scissor,u=R(this.gl);u.framebuffer(e.framebuffer),u.viewport(0,0,e.targetWidth,e.targetHeight),(e.cast||t!==this.programs[9])&&u.scissor(s,o,l-s,c-o),u.blend(e.blend),u.use(i);let f=(r.size.width>0?r.screen.width/r.size.width:1)||1,h=(r.size.height>0?r.screen.height/r.size.height:1)||1,p=r.screen.x,v=r.screen.y;u.uniform4f(a.uFragToLocal,e.fragToLocal[0],e.fragToLocal[1],e.fragToLocal[2],e.fragToLocal[3]);let w=e.viewport.width,d=e.viewport.height;if(a.uLocalToBackdrop&&u.uniform4f(a.uLocalToBackdrop,f/w,h/d,p/w,v/d),e.frost&&a.uLocalToFrost){let[y,b]=e.frost.uvScale;u.uniform4f(a.uLocalToFrost,f*y,h*b,p*y,v*b)}u.uniform1f(a.uPixel,e.pixel),u.texture(Fr,e.backdrop)}setBodyBounds(e,t){let r=1/0,i=1/0,a=-1/0,s=-1/0,o=0,l=!0,c=0,u=0,f=0,h=0;for(let w=0;w<t;w+=1){let d=4*w,y=Math.min(this.box[d+2]+Math.max(Math.abs(this.splits[d+2]),Math.abs(this.splits[d+3])),this.box[d+3]+Math.max(Math.abs(this.splits[d]),Math.abs(this.splits[d+1]))),b=this.shape[d+3];r=Math.min(r,this.box[d]-this.box[d+2]),i=Math.min(i,this.box[d+1]-this.box[d+3]),a=Math.max(a,this.box[d]+this.box[d+2]),s=Math.max(s,this.box[d+1]+this.box[d+3]),l&&=this.shape[d+2]===1,o+=b/4,y>u?(c=w,u=y,h=f+b):h=Math.max(h,y+b),f=Math.max(f,y)+b/4}let p=c*4,v=Math.max(this.radii[p],this.radii[p+1],this.radii[p+2],this.radii[p+3]);e.uInterior&&this.gl.uniform2f(e.uInterior,c,Math.max(h,v)),e.uBodyBounds&&(l?this.gl.uniform4f(e.uBodyBounds,r-o,i-o,a+o,s+o):this.gl.uniform4f(e.uBodyBounds,0,0,-1,-1))}drawGlass(e,t=this.programFor(this.variant(e.set)),r){let i=this.gl,{surface:a,set:s}=e,o=a.material;this.bind(e,t);let{u:l,held:c}=t,u=R(i);l.uFrost&&u.texture(Ir,e.frost?.texture??this.empty),u.uniform1i(l.uFrosted,e.frost?1:0),e.frost&&u.uniform1f(l.uInvFrostGamma,1/e.frost.gamma),l.uLabels&&u.texture(Gr,e.labels?.texture??this.empty);let f=s.shapes[0],h=e.labels&&f?.selectionColor,p=h?2:e.labels?1:f?.selectionColor?-1:0;h&&u.uniform4f(l.uSelectionColor,h[0],h[1],h[2],h[3]),u.uniform1i(l.uLabeled,p);let v=e.labels?.map,w=(h||f?.stretchLabels)&&f?.rect,d=v?v[0]*(w?a.size.width/w.width:1):0,y=v?v[1]*(w?a.size.height/w.height:1):0,b=v?v[2]-(w?w.x*d:0):0,L=v?v[3]-(w?w.y*y:0):0;u.uniform4f(l.uLabelMap,d,y,b,L);let S=s.shapes.length,E=this.box,A=this.radii,B=this.splits,z=this.shape,k=this.tint,H=r?0:S;for(let D=0;D<H;D+=1){let N=s.shapes[D],j=N.rect,G=D*4,he=j.width/2,ne=j.height/2;E[G]=j.x+he,E[G+1]=j.y+ne,E[G+2]=he,E[G+3]=ne;let se=N.radii,Z=se[0],oe=se[1],le=se[2],ve=se[3];A[G]=Z,A[G+1]=oe,A[G+2]=le,A[G+3]=ve;let g=Z>=.001&&Z===oe&&Z===le&&Z===ve;B[G]=g?0:ne*(2*Z/Math.max(Z+ve,.001)-1),B[G+1]=g?0:ne*(2*oe/Math.max(oe+le,.001)-1),B[G+2]=g?0:he*(2*Z/Math.max(Z+oe,.001)-1),B[G+3]=g?0:he*(2*ve/Math.max(ve+le,.001)-1),z[G]=Math.min(1,Math.max(0,N.lift)),z[G+1]=N.magnify>0?N.magnify:1,z[G+2]=Math.min(1,N.alpha),z[G+3]=s.merge[D]??0;let x=N.tint;k[G]=x?x[0]:0,k[G+1]=x?x[1]:0,k[G+2]=x?x[2]:0,k[G+3]=x?x[3]:0,this.light[D]=Math.min(1,Math.max(0,N.light)),this.smoothing[D]=Math.min(1,Math.max(0,N.smoothing??1))}let V=c.bodyEnd!==s.bodyEnd;if(V&&(u.uniform1i(l.uBodyEnd,s.bodyEnd),c.bodyEnd=s.bodyEnd),u.uniform1i(l.uLensEnd,s.lensEnd),s.lensEnd>s.bodyEnd){let D=s.lensEnd===s.bodyEnd+1?s.shapes[s.bodyEnd]:null,N=D?.role==="slider"?1:D?.role==="thumb"?2:D?.selectionLens?3:0;(N===2||N===3)&&u.uniform1f(l.uLensExpansion,D?.expansion??D?.lift??0),u.uniform1i(l.uLensKind,N)}if(u.uniform1i(l.uPillEnd,S),S>0){let D=Fe(c.box,E,S*4),N=Fe(c.radii,A,S*4),j=Fe(c.splits,B,S*4),G=Fe(c.shape,z,S*4);D&&l.uBox&&i.uniform4fv(l.uBox,E,0,S*4),N&&l.uRadii&&i.uniform4fv(l.uRadii,A,0,S*4),j&&l.uSplits&&i.uniform4fv(l.uSplits,B,0,S*4),G&&l.uShape&&i.uniform4fv(l.uShape,z,0,S*4),(l.uInterior||l.uBodyBounds)&&(s.bodyEnd>1||s.bodyEnd===1&&t===this.programs[6])&&(V||D||N||j||G)&&this.setBodyBounds(l,s.bodyEnd),Fe(c.tint,k,S*4)&&l.uShapeTint&&i.uniform4fv(l.uShapeTint,k,0,S*4),Fe(c.light,this.light,S)&&l.uShapeLight&&i.uniform1fv(l.uShapeLight,this.light,0,S),Fe(c.smoothing,this.smoothing,S)&&l.uSmoothing&&i.uniform1fv(l.uSmoothing,this.smoothing,0,S)}let C=Math.min(1,Math.max(0,e.opacity));u.uniform1f(l.uOpacity,C),this.setLighting(l,o);let O=o.shadow;u.uniform3f(l.uParams,Math.min(1,Math.max(0,o.dispersion)),Math.min(1,Math.max(0,o.dim)),O?O.color[3]:0),u.uniform2f(l.uSharp,o.sharp,o.rimSharp),u.uniform4f(l.uFace,o.lift,o.gain,o.curve,o.saturation);let P=o.tint;if(P?u.uniform4f(l.uTint,P[0],P[1],P[2],P[3]):u.uniform4f(l.uTint,0,0,0,0),this.setShadow(l,O),u.uniform1f(l.uCast,e.cast?1:0),r){let[D,N,j,G]=e.scissor,[he,ne,se,Z]=r;this.strip(D,N,j,ne),this.strip(D,Z,j,G),this.strip(D,ne,he,Z),this.strip(se,ne,j,Z)}else i.drawArrays(i.TRIANGLES,0,3)}strip(e,t,r,i){if(e>=r||t>=i)return;let a=this.gl;R(a).scissor(e,t,r-e,i-t),a.drawArrays(a.TRIANGLES,0,3)}dispose(){for(let e=0;e<Qe;e+=1){let t=this.programs[e];t&&(this.gl.deleteProgram(t.program),this.programs[e]=null);let r=this.pending[e];r&&($(this.gl,r),this.pending[e]=null)}q(this.gl,this.bar),this.gl.deleteTexture(this.empty)}};function gt(n,e){let t=Ur[e];return fe(n,t.name,ke,ei[e])}var Hr=\`#version 300 es
// What is behind one glass surface, in one texel: the mean luma of its backdrop, how much the
// luma varies (contrast), the share that is bright, and how much fine detail there is (luma
// steps between points 1.5 px apart: high over text, low over photos and flat color). The body
// box is sampled on a 16 x 16 grid, jittered per cell, which is plenty for statistics. One draw
// measures every surface over the same backdrop: texel x reads box x - uOffset.
precision highp float;
precision highp int;

uniform sampler2D uBackdrop;
uniform vec2 uViewport;
// each body's box in screen CSS px: left, top, right, bottom
uniform vec4 uBoxes[64];
// the texel of uBoxes[0]
uniform int uOffset;

out vec4 outColor;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);
const int GRID = 16;

void main() {
  vec4 box = uBoxes[int(gl_FragCoord.x) - uOffset];
  vec2 size = box.zw - box.xy;
  float sum = 0.0;
  float squares = 0.0;
  float bright = 0.0;
  float detail = 0.0;
  vec2 invViewport = 1.0 / uViewport;
  vec2 offset = 1.5 * invViewport;
  vec2 baseUv = box.xy * invViewport;
  vec2 stepUv = size / float(GRID) * invViewport;
  for (int y = 0; y < GRID; y += 1) {
    for (int x = 0; x < GRID; x += 1) {
      // A fixed jitter per cell (a cheap hash) keeps a regular grid from locking onto text lines.
      vec2 cell = vec2(float(x), float(y));
      vec2 jitter = fract(sin(vec2(dot(cell, vec2(12.9898, 78.233)), dot(cell, vec2(39.3468, 11.135)))) * 43758.5453);
      vec2 uv = baseUv + (cell + jitter) * stepUv;
      float l = dot(textureLod(uBackdrop, uv, 0.0).rgb, LUMA);
      float across = dot(textureLod(uBackdrop, uv + vec2(offset.x, 0.0), 0.0).rgb, LUMA);
      float down = dot(textureLod(uBackdrop, uv + vec2(0.0, offset.y), 0.0).rgb, LUMA);
      detail += abs(across - l) + abs(down - l);
      sum += l;
      squares += l * l;
      bright += step(0.6, l);
    }
  }
  float n = float(GRID * GRID);
  float mean = sum / n;
  float deviation = sqrt(max(squares / n - mean * mean, 0.0));
  outColor = vec4(mean, min(deviation * 2.0, 1.0), bright / n, min(detail / n * 2.0, 1.0));
}
\`;var Ie=64,ii=3,Zt=120,ai=4,si=["uBackdrop","uViewport","uBoxes","uOffset"],$e=class n{constructor(e,t){this.gl=e;this.completion=Pe(e),this.linking=t!==void 0?t:this.completion!==null?n.begin(e):null,this.target=ae(e,Ie,1);for(let r=0;r<ii;r+=1){let i=e.createBuffer();this.idle.push({buffer:i,sync:null,ids:[]})}}gl;program=null;u=null;linking;completion;linkPolledAt=-1/0;target;idle=[];pending=[];ids=[];queued=[];boxes=new Float32Array(Ie*4);bytes=new Uint8Array(Ie*4);waiting=new Map;gathering=!1;readAt=-1/0;static begin(e){return fe(e,"measure",ke,Hr)}linked(){if(this.program)return!0;let e=this.linking;if(!e){if(this.completion!==null||this.gl.isContextLost())return!1;e=n.begin(this.gl)}if(this.completion!==null){let i=performance.now();if(i-this.linkPolledAt<ai||(this.linkPolledAt=i,!Se(this.gl,e,this.completion)))return!1}this.linking=null;let t=this.gl,r=de(t,e);return this.program=r,this.u=ye(t,r,si),R(t).use(r),t.uniform1i(this.u.uBackdrop,0),!0}get busy(){return this.pending.length>0||this.waiting.size>0}nextPollMs(e){if(this.pending.length>0||this.waiting.size>0&&!this.program)return e;if(this.waiting.size>0&&this.idle.length>0){let t=Zt-(performance.now()-this.readAt);return Math.max(e,Math.ceil(t))}return-1}measure(e,t,r,i){this.measureDims(e,t,r,i.width,i.height)}measureDims(e,t,r,i,a){if(!(r[2]-r[0]<1||r[3]-r[1]<1)){if(!this.gathering){if(performance.now()-this.readAt<Zt||this.idle.length===0||!this.linked()){this.waiting.set(e,{backdrop:t,box:r,width:i,height:a});return}this.gathering=!0}if(this.ids.length>=Ie){this.waiting.set(e,{backdrop:t,box:r,width:i,height:a});return}this.waiting.delete(e),this.ids.push(e),this.queued.push({backdrop:t,box:r,width:i,height:a})}}awaits(e){return this.waiting.has(e)}forget(){let e=[...this.waiting.keys()];return this.waiting.clear(),this.queued.length=0,this.ids=[],this.gathering=!1,e}flush(){if(this.gathering=!1,!this.ids.length)return;this.readAt=performance.now();let e=this.idle.pop();if(!e){this.ids=[],this.queued.length=0;return}let t=this.gl;this.draw(),R(t).readFrom(this.target.framebuffer),t.bindBuffer(t.PIXEL_PACK_BUFFER,e.buffer),t.bufferData(t.PIXEL_PACK_BUFFER,Ie*4,t.STREAM_READ),t.readPixels(0,0,Ie,1,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),e.sync=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);let r=e.ids;r.length=0,e.ids=this.ids,this.ids=r,this.pending.push(e),t.flush()}draw(){let e=this.gl,t=this.queued,r=this.program,i=this.u;if(!r||!i){t.length=0;return}let a=R(e);a.framebuffer(this.target.framebuffer),ce(e),a.viewport(0,0,Ie,1),a.blend(!1),a.use(r);for(let s=0;s<t.length;){let o=t[s],l=s+1;for(;l<t.length;){let u=t[l];if(u.backdrop!==o.backdrop||u.width!==o.width||u.height!==o.height)break;l+=1}let c=l-s;for(let u=0;u<c;u+=1){let f=t[s+u].box,h=u*4;this.boxes[h]=f[0],this.boxes[h+1]=f[1],this.boxes[h+2]=f[2],this.boxes[h+3]=f[3]}a.scissor(s,0,c,1),a.texture(0,o.backdrop),a.uniform2f(i.uViewport,o.width,o.height),a.uniform1i(i.uOffset,s),e.uniform4fv(i.uBoxes,this.boxes,0,c*4),e.drawArrays(e.TRIANGLES,0,3),s=l}t.length=0}collect(){let e=this.gl;if(e.isContextLost())return[];if(this.waiting.size>0&&this.idle.length>0&&performance.now()-this.readAt>=Zt){let i=[...this.waiting];this.waiting.clear();for(let[a,{backdrop:s,box:o,width:l,height:c}]of i)this.measureDims(a,s,o,l,c);this.flush()}let t=[],r=this.bytes;for(;this.pending.length&&!e.isContextLost();){let i=this.pending[0],a=i.sync;if(a&&e.getSyncParameter(a,e.SYNC_STATUS)!==e.SIGNALED)break;this.pending.shift(),a&&e.deleteSync(a),i.sync=null,e.bindBuffer(e.PIXEL_PACK_BUFFER,i.buffer),e.getBufferSubData(e.PIXEL_PACK_BUFFER,0,r),e.bindBuffer(e.PIXEL_PACK_BUFFER,null);let s=i.ids;for(let o=0;o<s.length;o+=1){let l=o*4;t.push({id:s[o],luma:(r[l]??0)/255,contrast:(r[l+1]??0)/255,bright:(r[l+2]??0)/255,detail:(r[l+3]??0)/255})}s.length=0,this.idle.push(i)}return t}reset(){let e=this.gl;this.forget(),this.readAt=-1/0;for(let t of this.pending)t.sync&&e.deleteSync(t.sync),t.sync=null,t.ids=[],this.idle.push(t);this.pending.length=0}dispose(){let e=this.gl;for(let t of[...this.idle,...this.pending])t.sync&&e.deleteSync(t.sync),e.deleteBuffer(t.buffer);this.idle.length=0,this.pending.length=0,q(e,this.target),this.program&&e.deleteProgram(this.program),$(e,this.linking),this.program=null,this.linking=null}};var Vr=\`#version 300 es
// Paints one display list item: a rounded, bordered box, its outer box-shadows, or a bitmap,
// clipped by its chain of (rounded) clips. Output is premultiplied, blended ONE, 1 - SRC_ALPHA.
precision highp float;
precision highp int;

in vec4 vPos;
in vec2 vUv;
flat in vec4 vGeom;
flat in vec4 vRadii;
flat in vec4 vPaint;
flat in vec4 vExtra;
flat in vec4 vSubRadii;
flat in vec4 vInk;
flat in vec4 vClipBox;
flat in vec4 vClipRadii;
flat in vec3 vBaseSigma;
flat in ivec4 vMeta;

uniform highp sampler2D uScroll;
uniform highp sampler2D uClips;
uniform sampler2D uPage[4];

out vec4 outColor;

// Signed distance to a rounded box centred at the origin, radii clockwise from the top left
// (y grows downwards).
float roundedBox(vec2 p, vec2 halfSize, vec4 radii) {
  float radius = p.x < 0.0 ? (p.y < 0.0 ? radii.x : radii.w) : (p.y < 0.0 ? radii.y : radii.z);
  radius = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - halfSize + radius;
  return (q.x > 0.0 && q.y > 0.0 ? length(q) : max(q.x, q.y)) - radius;
}

float cover(float d) {
  return clamp(0.5 - d * vGeom.w, 0.0, 1.0);
}

// Abramowitz-Stegun erf: the share of a Gaussian blob past a straight edge.
float gaussianEdge(float x) {
  float a = abs(x) * 0.70710678;
  float t = 1.0 + a * (0.278393 + a * (0.230389 + a * (0.000972 + a * 0.078108)));
  float t2 = t * t;
  float e = 1.0 - 1.0 / (t2 * t2);
  return 0.5 * (1.0 + sign(x) * e);
}

vec2 scrollOffset(int index) {
  return texelFetch(uScroll, ivec2(index & 1023, index >> 10), 0).xy;
}

float clipCoverage(vec2 p) {
  float amount = cover(roundedBox(p - vClipBox.xy, vClipBox.zw, vClipRadii));
  if (amount <= 0.0) return 0.0;
  int index = vMeta.z;
  for (int depth = 1; depth < 8; depth += 1) {
    if (index < 0) break;
    ivec2 at = ivec2((index & 255) * 3, index >> 8);
    vec4 rect = texelFetch(uClips, at, 0);
    vec4 radii = texelFetch(uClips, at + ivec2(1, 0), 0);
    vec4 link = texelFetch(uClips, at + ivec2(2, 0), 0);
    vec2 shift = scrollOffset(int(link.x + 0.5)) - vBaseSigma.xy;
    vec2 halfC = rect.zw * 0.5;
    amount *= cover(roundedBox(p - rect.xy - shift - halfC, halfC, radii));
    if (amount <= 0.0) return 0.0;
    index = int(link.y + (link.y < 0.0 ? -0.5 : 0.5));
  }
  return amount;
}

void main() {
  vec2 halfSize = vGeom.xy;
  vec2 p = vPos.zw;
  int kind = vMeta.x;
  int flags = vMeta.w;
  vec4 color;
  if (kind == 1) {
    vec2 uv = clamp(vUv, vPaint.xy, vPaint.zw);
    // Sampler arrays require constant indices in GLSL ES 3.00. The choice is flat
    // over each quad, and every atlas page has only level zero and linear filtering.
    int page = (flags >> 2) & 3;
    if (page == 0) color = textureLod(uPage[0], uv, 0.0);
    else if (page == 1) color = textureLod(uPage[1], uv, 0.0);
    else if (page == 2) color = textureLod(uPage[2], uv, 0.0);
    else color = textureLod(uPage[3], uv, 0.0);
    if (!any(notEqual(color, vec4(0.0)))) discard;
    // Most bitmaps (text runs) are square: no rounded box to cover.
    if ((flags & 1) != 0) color *= cover(roundedBox(p, halfSize, vRadii));
  } else if (kind == 2) {
    float outer = cover(roundedBox(p, halfSize, vRadii));
    // An outer shadow only shows outside the border box it belongs to.
    if (outer >= 1.0) discard;
    float d = roundedBox(p - vExtra.xy, vExtra.zw, vSubRadii);
    float shade = (flags & 2) != 0 ? 1.0 - gaussianEdge(d * vBaseSigma.z) : cover(d);
    color = vInk * (shade * (1.0 - outer));
  } else {
    float outer = cover(roundedBox(p, halfSize, vRadii));
    if (outer <= 0.0) discard;
    vec4 fill = vPaint * outer;
    if ((flags & 2) != 0) {
      float inner = vExtra.z > 0.0 && vExtra.w > 0.0
        ? cover(roundedBox(p - vExtra.xy, vExtra.zw, vSubRadii))
        : 0.0;
      vec4 ring = vInk * max(outer - inner, 0.0);
      color = ring + fill * (1.0 - ring.a);
    } else {
      color = fill;
    }
  }
  // Empty bitmap texels and the masked centre of an outer shadow stay zero
  // under every clip. Avoid the chain of dependent texture reads there.
  float clipped = 1.0;
  if (vMeta.y != 0 && any(notEqual(color, vec4(0.0)))) clipped = clipCoverage(vPos.xy);
  outColor = color * (vGeom.z * clipped);
}
\`;var Wr=\`#version 300 es
// Display list items as instanced quads (four vertices from gl_VertexID, no vertex buffer).
// Items are captured in viewport CSS px. Each frame they shift by how far their scroller has
// moved, and items owned by a glass surface also follow that surface (anchor -> now).
precision highp float;
precision highp int;

layout(location = 0) in vec4 aRect;
layout(location = 1) in vec4 aRadii;
// box: fill; bitmap: uv rect in its atlas page (all colors premultiplied)
layout(location = 2) in vec4 aPaint;
// box: border widths (top, right, bottom, left); shadow: sigma, spread, x, y; bitmap: 1 / page size, sampler index
layout(location = 3) in vec4 aExtra;
// box: border color; shadow: color
layout(location = 4) in vec4 aInk;
// kind, clip index (-1 none), scroller index, opacity
layout(location = 5) in vec4 aMeta;
// the owner's screen origin and scale when the item was captured
layout(location = 6) in vec4 aAnchor;
// owner slot (0: the page)
layout(location = 7) in vec4 aOwner;

uniform highp sampler2D uScroll;
uniform highp sampler2D uOwners;
uniform highp sampler2D uClips;
// 0: the target is the viewport; 1: the target is one surface's own canvas space (labels)
uniform int uSpace;
// label space: where local (0, 0) of the surface lands, in CSS px (the bleed)
uniform vec2 uLocalOrigin;
// target device px per CSS px
uniform float uScale;
// target size in device px
uniform vec2 uTarget;
// target region in device px [x0, y0, x1, y1]; quads wholly outside are culled
uniform vec4 uCull;
// 1: draw only the page's items in the scrollers the scroll table marks (its third number)
uniform int uOnly;

out vec4 vPos;
out vec2 vUv;
flat out vec4 vGeom;
flat out vec4 vRadii;
flat out vec4 vPaint;
flat out vec4 vExtra;
flat out vec4 vSubRadii;
flat out vec4 vInk;
flat out vec4 vClipBox;
flat out vec4 vClipRadii;
flat out vec3 vBaseSigma;
flat out ivec4 vMeta;

// xy: how far the scroller has moved; z: 1 when it is marked (see uOnly).
vec3 scrollerAt(int index) {
  return texelFetch(uScroll, ivec2(index & 1023, index >> 10), 0).xyz;
}

// The item's clip chain against its whole quad [low, high] (item space), walked as
// items.frag's clipCoverage walks it: at most 8 clips. Returns -2 when one clip leaves every
// fragment of the quad uncovered, else the chain to apply per fragment, with the clips at its
// head that cover every fragment fully peeled off (-1 when they all do). Outputs the first
// active clip's resolved box, radii and next index so single-clip items do zero texelFetches
// in the fragment shader. \\\`margin\\\` keeps both tests at least two output pixels clear of AA.
int clipChain(
  int first,
  vec2 base,
  vec2 low,
  vec2 high,
  float margin,
  out vec4 firstBox,
  out vec4 firstRadii,
  out int firstNext
) {
  firstBox = vec4(0.0);
  firstRadii = vec4(0.0);
  firstNext = -1;
  vec4 origBox = vec4(0.0);
  vec4 origRadii = vec4(0.0);
  int origNext = -1;
  int index = first;
  int start = first;
  bool peeling = true;
  for (int depth = 0; depth < 8; depth += 1) {
    if (index < 0) return start;
    ivec2 at = ivec2((index & 255) * 3, index >> 8);
    vec4 rect = texelFetch(uClips, at, 0);
    vec4 radii = texelFetch(uClips, at + ivec2(1, 0), 0);
    vec4 link = texelFetch(uClips, at + ivec2(2, 0), 0);
    vec2 cMin = rect.xy + scrollerAt(int(link.x + 0.5)).xy - base;
    vec2 cMax = cMin + rect.zw;
    // Wholly outside: the rounded box distance is at least the margin, so cover() is 0.
    if (high.x <= cMin.x - margin || high.y <= cMin.y - margin || low.x >= cMax.x + margin || low.y >= cMax.y + margin) return -2;
    int next = int(link.y + (link.y < 0.0 ? -0.5 : 0.5));
    vec2 cHalf = rect.zw * 0.5;
    vec4 cBox = vec4(cMin + cHalf, cHalf);
    if (depth == 0) {
      origBox = cBox;
      origRadii = radii;
      origNext = next;
    }
    // Wholly inside: inside the rect shrunk by the margin and clear of every corner's square
    // (radius plus margin) the distance is at most -margin, so cover() is exactly 1.
    vec2 inLow = cMin + margin;
    vec2 inHigh = cMax - margin;
    bool inside = low.x >= inLow.x && low.y >= inLow.y && high.x <= inHigh.x && high.y <= inHigh.y
      && !(low.x < inLow.x + radii.x && low.y < inLow.y + radii.x)
      && !(high.x > inHigh.x - radii.y && low.y < inLow.y + radii.y)
      && !(high.x > inHigh.x - radii.z && high.y > inHigh.y - radii.z)
      && !(low.x < inLow.x + radii.w && high.y > inHigh.y - radii.w);
    if (peeling && inside) {
      start = next;
    } else {
      if (peeling) {
        firstBox = cBox;
        firstRadii = radii;
        firstNext = next;
      }
      peeling = false;
    }
    index = next;
  }
  // A chain longer than 8 keeps its start, so the fragment walks the same 8 clips.
  if (index >= 0) {
    firstBox = origBox;
    firstRadii = origRadii;
    firstNext = origNext;
    return first;
  }
  return start;
}

void main() {
  int kind = int(aMeta.x + 0.5);
  int slot = int(aOwner.x + 0.5);
  vec4 now = slot > 0 ? texelFetch(uOwners, ivec2(0, slot), 0) : vec4(0.0, 0.0, 1.0, 1.0);
  vec2 base = slot > 0 ? texelFetch(uOwners, ivec2(1, slot), 0).xy : vec2(0.0);
  // Item space: capture coordinates plus scrolling. An owned item moves with its surface, so
  // the scrolling the surface itself already shows (its base scroller) is taken out.
  vec3 scroller = scrollerAt(int(aMeta.z + 0.5));
  vec2 shift = scroller.xy - base;
  vec4 rect = vec4(aRect.xy + shift, aRect.zw);

  // Item space -> target CSS px is a scale and an offset.
  vec2 scale = vec2(1.0);
  vec2 offset = vec2(0.0);
  if (slot > 0) {
    vec2 anchorScale = max(aAnchor.zw, vec2(1e-4));
    if (uSpace == 1) {
      scale = 1.0 / anchorScale;
      offset = uLocalOrigin - aAnchor.xy * scale;
    } else {
      scale = now.zw / anchorScale;
      offset = now.xy - aAnchor.xy * scale;
    }
  } else if (uSpace == 1) {
    offset = uLocalOrigin;
  }
  float invPixel = uScale * min(scale.x, scale.y);
  float pixel = 1.0 / invPixel;

  float grow = 0.0;
  if (kind == 0) grow = pixel;
  if (kind == 2) grow = aExtra.y + 3.0 * aExtra.x + max(abs(aExtra.z), abs(aExtra.w)) + pixel;
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 origin = rect.xy - grow;
  vec2 span = rect.zw + 2.0 * grow;
  vec2 point = origin + corner * span;

  vec2 low = (origin * scale + offset) * uScale;
  vec2 high = ((origin + span) * scale + offset) * uScale;
  bool outside = high.x <= uCull.x || high.y <= uCull.y || low.x >= uCull.z || low.y >= uCull.w || aMeta.w <= 0.0;
  if (uOnly == 1 && (slot > 0 || scroller.z < 0.5)) outside = true;
  int clip = int(aMeta.y + (aMeta.y < 0.0 ? -0.5 : 0.5));
  vec4 firstBox = vec4(0.0);
  vec4 firstRadii = vec4(0.0);
  int firstNext = -1;
  if (!outside && clip >= 0) {
    // The fragment's point never leaves the quad by more than a pixel (multisampling); a whole
    // pixel past that, plus a float margin, both clip tests stay exact.
    clip = clipChain(clip, base, origin, origin + span, 2.0 * pixel + 0.0625, firstBox, firstRadii, firstNext);
    if (clip == -2) outside = true;
  }
  vec2 target = (point * scale + offset) * uScale;
  // Targets are stored top row first, so CSS y grows with clip-space y.
  gl_Position = outside ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(target / uTarget * 2.0 - 1.0, 0.0, 1.0);

  vec2 halfSize = rect.zw * 0.5;
  vPos = vec4(point, point - rect.xy - halfSize);
  vUv = kind == 1 ? mix(aPaint.xy, aPaint.zw, corner) : vec2(0.0);
  vGeom = vec4(halfSize, aMeta.w, invPixel);
  vRadii = aRadii;
  vInk = aInk;
  vClipBox = firstBox;
  vClipRadii = firstRadii;
  int flags = max(max(aRadii.x, aRadii.y), max(aRadii.z, aRadii.w)) > 0.0 ? 1 : 0;
  float invSigma = 0.0;
  if (kind == 1) {
    // Stay half a texel inside the source rect so filtering never reads a neighbour.
    vPaint = vec4(
      min(aPaint.xy, aPaint.zw) + aExtra.xy * 0.5,
      max(aPaint.xy, aPaint.zw) - aExtra.xy * 0.5
    );
    flags |= (int(aExtra.z + 0.5) & 3) << 2;
    vExtra = vec4(0.0);
    vSubRadii = vec4(0.0);
  } else if (kind == 2) {
    float spread = aExtra.y;
    vPaint = vec4(0.0);
    vExtra = vec4(aExtra.zw, max(halfSize + spread, vec2(0.0)));
    vSubRadii = vec4(
      aRadii.x > 0.0 ? max(aRadii.x + spread, 0.0) : 0.0,
      aRadii.y > 0.0 ? max(aRadii.y + spread, 0.0) : 0.0,
      aRadii.z > 0.0 ? max(aRadii.z + spread, 0.0) : 0.0,
      aRadii.w > 0.0 ? max(aRadii.w + spread, 0.0) : 0.0
    );
    if (aExtra.x > 0.0) {
      invSigma = 1.0 / aExtra.x;
      flags |= 2;
    }
  } else {
    vPaint = aPaint;
    if (max(max(aExtra.x, aExtra.y), max(aExtra.z, aExtra.w)) > 0.0) {
      flags |= 2;
      vec2 innerLow = vec2(aExtra.w, aExtra.x);
      vec2 innerHalf = max(rect.zw - vec2(aExtra.y + aExtra.w, aExtra.x + aExtra.z), vec2(0.0)) * 0.5;
      vExtra = vec4(innerLow + innerHalf - halfSize, innerHalf);
      vSubRadii = max(
        aRadii - vec4(max(aExtra.w, aExtra.x), max(aExtra.x, aExtra.y), max(aExtra.y, aExtra.z), max(aExtra.z, aExtra.w)),
        vec4(0.0)
      );
    } else {
      vExtra = vec4(0.0);
      vSubRadii = vec4(0.0);
    }
  }
  vBaseSigma = vec3(base, invSigma);
  vMeta = ivec4(kind, clip >= 0 ? 1 : 0, firstNext, flags);
}
\`;var ci=["uScroll","uOwners","uClips","uPage","uSpace","uLocalOrigin","uScale","uTarget","uCull","uOnly"],Je=4,er=5,tr=6,Xr=7,ui=new Float32Array(me),hi=1024,bt=1;function fi(n,e,t,r,i,a){let s=(i[0]-bt)/r,o=(i[1]-bt)/r,l=(i[2]+bt)/r,c=(i[3]+bt)/r,u=[],f=-1,h=-1,p=-1;for(let v of n)for(let w=v.start;w<v.start+v.count;w+=1){let d=w*me;if(!(e[d+23]>0))continue;let y=e[d+22]*4;if(a&&!(t[y+2]>=.5))continue;let b=e[d+20],L=0;b===Wt?L=1/r:b===qt&&(L=e[d+13]+3*e[d+12]+Math.max(Math.abs(e[d+14]),Math.abs(e[d+15]))+1/r);let S=e[d]+(t[y]??0)-L,E=e[d+1]+(t[y+1]??0)-L;if(S>=l||E>=c||S+e[d+2]+2*L<=s||E+e[d+3]+2*L<=o)continue;let A=b===Xt?v.page:-1;f>=0&&A>=0&&p>=0&&A!==p&&(u.push({start:f,count:h-f,page:p}),f=-1,p=-1),f<0&&(f=w),A>=0&&(p=A),h=w+1}return f>=0&&u.push({start:f,count:h-f,page:p}),u}var He=class n{constructor(e,t){this.gl=e;this.program=de(e,t??n.begin(e)),this.u=ye(e,this.program,ci),this.buffer=e.createBuffer(),this.scroll=new Me(e,1024,Je),this.scrollOnly=new Me(e,1024,Je),this.owners=new Me(e,2,er),this.clips=new Me(e,768,tr),this.empty=e.createTexture(),R(e).texture(0,this.empty),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),R(e).use(this.program),e.uniform1i(this.u.uScroll,Je),e.uniform1i(this.u.uOwners,er),e.uniform1i(this.u.uClips,tr),e.uniform1iv(this.u.uPage,Int32Array.from({length:je},(r,i)=>Xr+i)),this.scroll.upload(new Float32Array(4),1),this.scrollOnly.upload(new Float32Array(4),1),this.owners.upload(new Float32Array(8),2),this.clips.upload(new Float32Array(12),3)}gl;program;u;vaos=new Map;buffer;scroll;scrollOnly;owners;clips;empty;groups=new Map;data=new Float32Array(0);clipVersion=-1;frameScroll=new Float32Array(4);frameScrollVersion=Number.NaN;uploadedScrollVersion=Number.NaN;frameOwners=null;ownersStale=!1;static begin(e){return fe(e,"item",Wr,Vr)}clearVaos(){let e=this.gl;for(let t of this.vaos.values())e.deleteVertexArray(t);this.vaos.clear()}vaoFor(e){let t=this.vaos.get(e);if(t)return t;this.vaos.size>=hi&&this.clearVaos();let r=this.gl,i=r.createVertexArray(),a=me*4;r.bindVertexArray(i),r.bindBuffer(r.ARRAY_BUFFER,this.buffer);for(let s=0;s<8;s+=1)r.enableVertexAttribArray(s),r.vertexAttribDivisor(s,1),r.vertexAttribPointer(s,4,r.FLOAT,!1,a,e*a+s*16);return this.vaos.set(e,i),i}sync(e,t,r){let i=this.gl,{data:a,groups:s,rebuilt:o,dirtyStart:l,dirtyEnd:c}=e.instances(t);if(this.data=a,o?(i.bindBuffer(i.ARRAY_BUFFER,this.buffer),i.bufferData(i.ARRAY_BUFFER,a.byteLength?a:ui,i.DYNAMIC_DRAW),this.groups=s):c>l&&(i.bindBuffer(i.ARRAY_BUFFER,this.buffer),i.bufferSubData(i.ARRAY_BUFFER,l*me*4,a.subarray(l*me,c*me))),r!==this.clipVersion){let u=e.clipData();this.clips.upload(u.data,Math.max(1,u.count)*3),this.clipVersion=r}}setFrame(e,t,r){this.frameScroll=e,this.frameScrollVersion=t,this.frameOwners=r,this.ownersStale=!0}hasItems(e){return(this.groups.get(e)?.count??0)>0}paint(e,t,r,i){let a=this.groups.get(e);if(!a||a.count===0)return;let s=e===0&&r.space===0?fi(a.runs,this.data,r.only??this.frameScroll,r.scale,r.region,r.only!==void 0):a.runs;if(!s.length||!this.beginPaint(e!==0,t,r))return;let o=this.gl;for(let l of s)this.drawRun(l,i);o.bindVertexArray(null)}paintMany(e,t,r,i){if(!e.length||!this.beginPaint(!0,t,r))return;let a=this.gl;for(let s=0;s<e.length;s+=1){let o=this.groups.get(e[s]);if(!(!o||o.count===0))for(let l of o.runs)this.drawRun(l,i)}a.bindVertexArray(null)}drawRun(e,t){let r=this.gl,i=R(r),a=Math.max(0,e.page);for(let s=0;s<je;s+=1)i.texture(Xr+s,t.texture(a+s)??this.empty);r.bindVertexArray(this.vaoFor(e.start)),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,e.count)}reset(){this.clearVaos(),this.groups=new Map,this.clipVersion=-1,this.frameScrollVersion=Number.NaN,this.uploadedScrollVersion=Number.NaN,this.frameOwners=null,this.ownersStale=!1}dispose(){let e=this.gl;this.clearVaos(),e.deleteBuffer(this.buffer),e.deleteTexture(this.empty),this.scroll.dispose(),this.scrollOnly.dispose(),this.owners.dispose(),this.clips.dispose(),e.deleteProgram(this.program)}beginPaint(e,t,r){let i=this.gl,[a,s,o,l]=r.region;if(o<=a||l<=s)return!1;if(!r.only&&this.uploadedScrollVersion!==this.frameScrollVersion){let f=this.frameScroll;this.scroll.upload(f,Math.max(1,f.length/4)),this.uploadedScrollVersion=this.frameScrollVersion}if(e&&this.ownersStale&&this.frameOwners){let f=this.frameOwners();this.owners.upload(f,Math.max(2,f.length/4)),this.ownersStale=!1}let c=R(i);c.framebuffer(t.framebuffer),c.viewport(0,0,t.width,t.height),c.scissor(a,s,o-a,l-s),c.blend(!0),c.use(this.program);let u=this.u;return c.uniform1i(u.uSpace,r.space),c.uniform2f(u.uLocalOrigin,r.localOrigin[0],r.localOrigin[1]),c.uniform1f(u.uScale,r.scale),c.uniform2f(u.uTarget,t.width,t.height),c.uniform4f(u.uCull,a,s,o,l),c.uniform1i(u.uOnly,r.only?1:0),r.only?(this.scrollOnly.upload(r.only,Math.max(1,r.only.length/4)),c.texture(Je,this.scrollOnly.texture)):c.texture(Je,this.scroll.texture),c.texture(er,this.owners.texture),c.texture(tr,this.clips.texture),!0}};var Ve=64,xt=128,Ge=60,di=12,pi=400,qr=400,mi=50,gi=.5,St=class{constructor(e,t,r){this.canvas=e;this.gl=t;this.onPage=r;this.atlas=new ot(t),this.maxTexture=t.getParameter(t.MAX_TEXTURE_SIZE);let i=t.getParameter(t.MAX_VIEWPORT_DIMS);this.maxCanvas=Math.min(this.maxTexture,i[0]??4096,i[1]??4096,8192);let a=Pe(t)!==null;this.starting=Kr(t,a),a||this.start()}canvas;gl;onPage;list=new dt;atlas;gpu=null;starting=null;slots=new Map;kept=new Map;facts=new Map;page={target:null,signature:"",valid:[],usedAt:0,paintedAt:-1/0};layers=[];sceneWidth=0;sceneHeight=0;scrollVersion=0;lastOffsets=new Float32Array(0);frameIndex=0;compactedAt=-1/0;recentWidths=new Float64Array(Ge);recentHeights=new Float64Array(Ge);recentCount=0;recentNext=0;maxTexture;maxCanvas;planned=new Set;regions=new Map;active=new Set;spots=new Map;frostNeed=new Map;frosts=new Map;drawn=[];jobs=[];sortedJobs=[];textureOrder=new Map;ownerById=new Map;ownerBuf=new Float32Array(0);viewBuf=[0,0,0,0];viewportBuf={width:0,height:0};plansBuf=[];waitingBuf=[];dirtyBuf=[];drawnBuf=[];unmeasuredBuf=[];castsBuf=[];placeItems=[];packPrimary=new et(0,0);packDry=new et(0,0);packOverflow=new et(0,0);layerOwners=[];start(){if(this.gpu)return!0;let e=this.starting;if(!e||this.gl.isContextLost())return!1;let t=Pe(this.gl);return!Se(this.gl,e.item,t)||!Se(this.gl,e.glass,t)?!1:(this.starting=null,this.gpu=jr(this.gl,e),!0)}warm(e){let t=this.gpu?.glass;return!t||this.gl.isContextLost()?!1:t.settle()?!0:!!t.warmNext(Nr(e))}get startPending(){return this.starting!==null&&!this.gl.isContextLost()}get linksInBackground(){return this.gpu?.glass.parallel??!1}attach(e,t,r=!1){let i=Li(e,t,r);if(r){let a=this.slots.get(e);a&&(a.cast={...i,lo:NaN,hi:NaN});return}this.detach(e),this.slots.set(e,{...i,cast:null,signatureLo:NaN,signatureHi:NaN,stillLo:NaN,stillHi:NaN,drawnAt:-1/0,seenFrame:NaN,seenAt:-1/0,under:new Map,labels:null,labelSigLo:NaN,labelSigHi:NaN,shown:null})}detach(e){this.kept.delete(e),this.facts.delete(e);let t=this.slots.get(e);t&&(q(this.gl,t.labels),this.slots.delete(e))}complete(e){let t=e.surfaces,r=0;for(let a of t){let s=this.kept.get(a.id),o=a.material??s?.material,l=a.shapes??s?.shapes;if(!o||!l){r+=1;continue}s?(s.material=o,s.shapes=l):this.kept.set(a.id,{material:o,shapes:l}),a.material=o,a.shapes=l}let i=r?e.surfaces.filter(a=>a.material&&a.shapes):e.surfaces;return{...e,surfaces:i}}display(e){this.list.apply(e,this.atlas);let t=performance.now();t-this.compactedAt>1e3&&this.atlas.compact()&&(this.compactedAt=t);for(let r of this.atlas.dropped)console.warn(\`liquid-glass: bitmap \${r} does not fit the texture atlas and is not drawn\`);this.atlas.dropped.clear()}lose(){this.starting=null,this.gpu=null}restore(e){Dt(e),this.gl=e,this.atlas.restore(e),this.list.invalidate(),this.page={target:null,signature:"",valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0;for(let r of this.slots.values())vt(r),r.labels=null,r.labelSigLo=NaN,r.labelSigHi=NaN;this.starting=Kr(e,!1);let t=this.starting;this.starting=null,this.gpu=jr(e,t)}get measuring(){return this.gpu?.meter.busy??!1}nextReadingPollMs(e){return this.gpu?.meter.nextPollMs(e)??-1}readings(){let e=this.gpu;return!e||this.gl.isContextLost()?[]:e.meter.collect()}get ready(){return this.gpu?.backlog.ready(performance.now())??!0}get lost(){return this.gpu===null||this.gl.isContextLost()}render(e,t=!0){let r=this.draw(e,t);return this.onPage||(r.copy+=this.present(t)),r}present(e){if(!this.drawn.length)return 0;let t=e?performance.now():0;for(let{bitmap:r,copies:i}of this.drawn){for(let a of i)this.copy(r,a);r.close()}return this.drawn.length=0,e?performance.now()-t:0}takePictures(){return this.drawn.splice(0).map(({bitmap:e,copies:t})=>({bitmap:e,parts:t.map(({slot:r,...i})=>({...i,surface:r.surface,cast:r.shadow}))}))}discard(){for(let{bitmap:e}of this.drawn)e.close();this.drawn.length=0}draw(e,t){this.discard();let r={underlay:0,frost:0,glass:0,copy:0,surfaces:0,partial:0,pixels:0,held:0},i=this.gpu;if(!i||this.gl.isContextLost())return r;let a=this.gl;this.frameIndex+=1,i.frost.beginFrame();let{width:s,height:o,dpr:l}=e.viewport;if(s<=0||o<=0)return r;let c=Math.min(l,this.maxTexture/s,this.maxTexture/o),u=Math.max(1,Math.round(s*c)),f=Math.max(1,Math.round(o*c));(u!==this.sceneWidth||f!==this.sceneHeight)&&this.resizeScene(u,f);let h=this.viewBuf;h[0]=0,h[1]=0,h[2]=s,h[3]=o;let p=performance.now(),v=p,w=this.viewportBuf;w.width=s,w.height=o;let d=this.list.scrollOffsets(e.scroll);Oi(d,this.lastOffsets)||(this.scrollVersion+=1,this.lastOffsets.length!==d.length&&(this.lastOffsets=new Float32Array(d.length)),this.lastOffsets.set(d));let y=this.lastOffsets;this.list.assignAnchors(e.surfaces,y),this.list.assignAnchors(e.offscreen,y);let b=this.plansBuf;b.length=0;let L=this.planned;L.clear();let S=null,E=1/0;for(let g of e.surfaces){let x=this.slots.get(g.id);if(!x)continue;let M=this.factsFor(g),T=bi(g,M,this.list.ownerSpan(g.id),h,l);if(!(I(T.shows)&&I(T.paint))){if(L.add(g.id),Ce(T)&&!Number.isNaN(x.signatureLo)){if(x.seenFrame===e.sequence)continue;S&&S.slot.seenAt<=x.seenAt?E=Math.min(E,x.seenAt):(S&&(E=Math.min(E,S.slot.seenAt)),S={plan:T,slot:x});continue}x.seenFrame=e.sequence,x.seenAt=p,b.push(T)}}S&&(S.slot.seenAt+qr<=p?(S.slot.seenFrame=e.sequence,S.slot.seenAt=p,b.push(S.plan)):E=S.slot.seenAt);let A=E===1/0?0:Math.max(mi,E+qr-p);for(let[g,x]of this.slots)L.has(g)||vt(x);b.sort(Ti);for(let g=0;g<b.length;g+=1){let x=b[g],{material:M,shapes:T}=x.facts;m.begin(),Ci(m,x.surface,T.lo,T.hi,M.lo,M.hi),m.exact(this.list.ownerVersion(x.surface.id)),this.hashOwnerScroll(x.surface.id),m.finish(),x.selfLo=m.lo,x.selfHi=m.hi}let B=[];for(let g=0;g<b.length;g+=1){let x=b[g],M=0,T=x.surface.rank;for(let _=0;_<g;_+=1){let J=b[_];if(J.surface.rank>=T)break;Ce(J)||J.level<M||(te(J.ink,x.paint)||te(x.ink,J.paint))&&(M=J.level+1)}x.level=M;let U=B[M];U||(U=[],B[M]=U),U.push(x)}let z=B.map(()=>[]);for(let g=B.length-1;g>=0;g-=1){let x=z[g+1]??[];for(let M of B[g]??[])x=Ot(x,X(M.paint,h));z[g]=x}let k=[];for(let g=0;g<B.length;g+=1){let x=k[g-1];if(!x){m.begin(),m.exact(this.list.pageVersion),m.exact(this.scrollVersion),m.exact(u),m.exact(f),m.finish(),k.push({key:"page",signature:\`\${this.list.pageVersion}:\${this.scrollVersion}:\${u}x\${f}\`,lo:m.lo,hi:m.hi,layer:this.page});continue}let M=(B[g-1]??[]).filter(_=>!Ce(_)),T=z[g]??[];if(!M.some(_=>T.some(J=>te(_.ink,J)))){k.push(x);continue}let U=this.layers[g]??={target:null,signature:"",valid:[],usedAt:0,paintedAt:-1/0};m.begin(),m.pair(x.lo,x.hi);for(let _ of M)$r(_.ink,U.valid,T)&&m.pair(_.selfLo,_.selfHi);m.finish(),k.push({key:\`layer\${g}\`,signature:\`\${m.lo}:\${m.hi}\`,lo:m.lo,hi:m.hi,layer:U})}for(let g of b){let x=g.surface.screen;m.begin(),m.exact(this.list.pageStamp(g.paint,y));let M=this.list.pageMovers(g.paint,h,y);m.exact(M.flat.length);for(let Q of M.flat)m.exact(Q);for(let Q of M.scrollers)m.exact(this.list.scrollerId(Q)),m.exact(ge(((y[Q*4]??0)-x.x)*c)),m.exact(ge(((y[Q*4+1]??0)-x.y)*c));m.exact(ge(x.x*c)&ir-1),m.exact(ge(x.y*c)&ir-1);let{reach:T}=g;m.exact(T[0]<0?ge(-x.x*c):NaN),m.exact(T[1]<0?ge(-x.y*c):NaN),m.exact(T[2]>s?ge((s-x.x)*c):NaN),m.exact(T[3]>o?ge((o-x.y)*c):NaN),m.exact(u/s),m.exact(f/o),m.exact(x.width),m.exact(x.height),m.finish();let U=m.lo,_=m.hi;this.onPage&&g.sigma>0&&(m.begin(),m.pair(U,_),this.hashOwn(g),m.finish(),g.stillLo=m.lo,g.stillHi=m.hi),m.begin(),m.pair(U,_);let J=g.surface.rank;for(let Q=0;Q<b.length;Q+=1){let ie=b[Q];if(ie===g||ie.surface.rank>=J)break;Ze(ie,g)&&(m.pair(ie.lo,ie.hi),m.exact(ge((ie.surface.screen.x-x.x)*c)),m.exact(ge((ie.surface.screen.y-x.y)*c)))}m.finish(),g.backdropLo=m.lo,g.backdropHi=m.hi,m.begin(),m.pair(g.backdropLo,g.backdropHi),this.hashOwn(g),m.finish(),g.lo=m.lo,g.hi=m.hi}let H=this.waitingBuf;H.length=0;let V=this.dirtyBuf;V.length=0;for(let g=0;g<b.length;g+=1){let x=b[g],M=this.slots.get(x.surface.id);if(M){if(I(x.footprint)){vt(M);continue}if(!(M.signatureLo===x.lo&&M.signatureHi===x.hi)){if(!this.onPage||Ce(x)||x.sigma<=0||M.stillLo!==x.stillLo||M.stillHi!==x.stillHi){V.push(x);continue}if(xi(x,b,M.under)>gi){V.push(x);continue}H.push({plan:x,slot:M})}}}if(H.length){H.sort(Mi);let g=x=>x.drawnAt+pi-p;g(H[0].slot)<=0&&V.push(H.shift().plan),H[0]&&(r.held=Math.max(1,g(H[0].slot))),H.length=0}A&&(r.held=r.held?Math.min(r.held,A):A);let C=this.regions;C.clear();let O=this.drawnBuf;O.length=0;for(let g=0;g<V.length;g+=1){let x=V[g],M=this.slots.get(x.surface.id);if(!M)continue;let T=this.changedRegion(x,M);if(I(T)){M.signatureLo=x.lo,M.signatureHi=x.hi;continue}O.push(x),C.set(x,T)}V.length=0;let P=this.castsDue(b);if(r.surfaces=O.length,e.trace&&(r.redrawn=O.map(g=>g.surface.id)),!O.length&&!P.length)return b.length=0,this.sweep(i),r;let D=this.unmeasuredBuf;D.length=0;for(let g=0;g<b.length;g+=1){let x=b[g];!C.has(x)&&i.meter.awaits(x.surface.id)&&D.push(x)}let N=B.map(()=>[]),j=this.frostNeed;j.clear();let G=this.active;G.clear();for(let g of O)G.add(g);for(let g of D)G.add(g);for(let g=B.length-1;g>=0;g-=1){let x=N[g+1]??[],M=x;for(let T of B[g]??[]){if(!(!Ce(T)&&$r(T.ink,[],x))&&!G.has(T))continue;M=Ot(M,T.paint);let _=k[g];if(!_||T.sigma<=0)continue;let J=en(_,T.sigma,T.gamma),Q=j.get(J);Q?Q.push(T.read):j.set(J,[T.read])}N[g]=M}for(let g of O)g.set.shapes.length&&i.glass.prepare(g.set);i.painter.sync(this.list,this.atlas,this.list.clipVersion),i.painter.setFrame(y,this.scrollVersion,()=>this.ownerTable(e.surfaces,y));let he=this.place(O,C,P),ne=this.packOverflow;ne.reset(this.canvas.width,this.canvas.height);let se=this.frosts;se.clear();let Z=(g,x)=>{if(g.sigma<=0)return null;let M=en(x,g.sigma,g.gamma),T=se.get(M);if(!T){let U=t?performance.now():0,_=x.layer.target;if(!_)return null;T=i.frost.ensure(x.key,{target:_,signature:x.signature,valid:x.layer.valid},g.sigma,g.gamma,j.get(M)??[g.read],w),se.set(M,T),t&&(r.frost+=performance.now()-U)}return T},oe=[],le=this.jobs;le.length=0,this.textureOrder.clear();for(let g of P){let{cast:x,width:M,height:T}=g;if(g.spot=he.get(g)??ne.place(M,T),!g.spot)continue;let[U,_]=g.spot;oe.push({slot:x,x:U,y:_,width:M,height:T,dx:0,dy:0,canvasWidth:M,canvasHeight:T})}let ve=-1;for(let g of G)ve=Math.max(ve,g.level);for(let g=0;g<=ve;g+=1){let x=k[g],M=B[g];if(!(!x||!M)){t&&(v=performance.now()),g===0?this.ensurePage(i,x,N[0]??[],c,h):x.key!==k[g-1]?.key&&this.ensureLayer(i,x,k[g-1],B[g-1]??[],N[g]??[],c,h,w,Z),x.layer.usedAt=this.frameIndex,t&&(r.underlay+=performance.now()-v);for(let T of M){let U=C.get(T),_=this.slots.get(T.surface.id);if(!U||!_)continue;let J=x.layer.target;if(!J)continue;let Q=U[2]-U[0],ie=U[3]-U[1];(Q!==T.width||ie!==T.height)&&(r.partial+=1),r.pixels+=Q*ie;let Ft=Z(T,x);t&&(v=performance.now());let Te=he.get(T)??ne.place(Q,ie);if(Te||(this.drawJobs(i,le,P.splice(0),w),le.length=0,r.copy+=this.take(oe,t),oe=[],ne.reset(),Te=ne.place(Q,ie)),!Te)continue;let xn=this.labelsFor(i,T,_,c),vn={plan:T,x:Te[0]-U[0],y:Te[1]-U[1],region:U,backdrop:J,frost:Ft,labels:xn,backdropKey:this.textureKey(J.texture),frostKey:Ft?this.textureKey(Ft.texture):-1};if(_.signatureLo=T.lo,_.signatureHi=T.hi,_.stillLo=T.stillLo,_.stillHi=T.stillHi,_.drawnAt=p,this.onPage&&T.sigma>0){_.under.clear();let yn=T.surface.rank;for(let It=0;It<b.length;It+=1){let it=b[It];if(it.surface.rank>=yn)break;Ze(it,T)&&_.under.set(it.surface.id,nn(T,it))}}le.push(vn),oe.push({slot:_,x:Te[0],y:Te[1],width:Q,height:ie,dx:U[0],dy:U[1],canvasWidth:T.width,canvasHeight:T.height}),t&&(r.glass+=performance.now()-v)}}}this.drawJobs(i,le,P,w),le.length=0;for(let g of D){let x=k[g.level]?.layer.target;x&&this.measure(i,g,x,w)}return G.clear(),C.clear(),he.clear(),se.clear(),j.clear(),b.length=0,O.length=0,D.length=0,P.length=0,R(a).unclip(),r.copy+=this.take(oe,t),i.meter.flush(),R(a).unclip(),i.backlog.add(t?performance.now():p),this.sweep(i),r}reset(){let e=this.gl;this.discard();for(let t of this.slots.values())q(e,t.labels);this.slots.clear(),this.kept.clear(),this.facts.clear(),q(e,this.page.target);for(let t of this.layers)q(e,t?.target);this.page={target:null,signature:"",valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=0,this.sceneHeight=0,this.scrollVersion=0,this.lastOffsets=new Float32Array(0),this.frameIndex=0,this.compactedAt=-1/0,this.recentCount=0,this.recentNext=0,this.list.reset(),this.atlas.reset(),Dt(e),this.gpu&&(this.gpu.painter.reset(),this.gpu.frost.reset(),this.gpu.meter.reset(),this.gpu.backlog.clear())}dispose(){let e=this.gl;if(this.discard(),this.gpu&&(this.gpu.painter.dispose(),this.gpu.frost.dispose(),this.gpu.glass.dispose(),this.gpu.meter.dispose(),this.gpu.backlog.clear()),this.starting){let{item:t,frost:r,glass:i,measure:a}=this.starting;$(e,t),r&&($(e,r.down),$(e,r.blur)),$(e,i),a&&$(e,a),this.starting=null}q(e,this.page.target);for(let t of this.layers)q(e,t?.target);for(let t of this.slots.values())q(e,t.labels);this.atlas.dispose(),this.slots.clear(),e.getExtension("WEBGL_lose_context")?.loseContext()}resizeScene(e,t){this.forgetMeasurements(this.gpu),q(this.gl,this.page.target);for(let r of this.layers)q(this.gl,r?.target);this.page={target:null,signature:"",valid:[],usedAt:0,paintedAt:-1/0},this.layers=[],this.sceneWidth=e,this.sceneHeight=t}factsFor(e){let t=this.facts.get(e.id);if(t&&t.material.material===e.material&&t.shapes.shapes===e.shapes)return t;let r=t&&t.material.material===e.material?t.material:vi(e.material),i=t&&t.shapes.shapes===e.shapes?t.shapes:Si(e),a=t!==void 0&&t.shapes===i&&t.material.shadowReach===r.shadowReach,s={material:r,shapes:i,draw:a?t.draw:Ei(i.set,r.shadowReach),boxes:a?t.boxes:Ai(i.set,r.shadowReach)};return this.facts.set(e.id,s),s}textureKey(e){let t=this.textureOrder.get(e);return t===void 0&&(t=this.textureOrder.size,this.textureOrder.set(e,t)),t}ownerTable(e,t){let r=this.list.ownerSlots(),i=Math.max(1,r.size)*8;this.ownerBuf.length!==i?this.ownerBuf=new Float32Array(i):this.ownerBuf.fill(0);let a=this.ownerBuf,s=this.ownerById;s.clear();for(let o of e)s.set(o.id,o);for(let[o,l]of r){if(o===0)continue;let c=s.get(o),u=this.list.ownerBaseScroller(o),f=l*8;if(c){let[h,p]=pt(c);a[f]=c.screen.x,a[f+1]=c.screen.y,a[f+2]=h,a[f+3]=p}else a[f+2]=1,a[f+3]=1;a[f+4]=t[u*4]??0,a[f+5]=t[u*4+1]??0}return s.clear(),a}changedRegion(e,t){let r=e.surface,i=e.set,{material:a,boxes:s}=e.facts,o=e.facts.shapes.hashes,l=[0,0,e.width,e.height],c=i.shapes.length;m.begin(),m.exact(e.width),m.exact(e.height),m.exact(e.dpr),m.exact(r.bleed.length);for(let L of r.bleed)m.exact(L);m.exact(r.size.width),m.exact(r.size.height),r.cast&&i.lensEnd===i.bodyEnd?(m.text(e.surface.material.kind),m.text(e.surface.material.appearance)):m.pair(a.wholeLo,a.wholeHi),m.flag(r.cast!==void 0),m.flag(r.labelsInGlass),r.labelsInGlass&&(m.exact(this.list.ownerVersion(r.id)),this.hashOwnerScroll(r.id)),m.exact(i.bodyEnd),m.exact(i.lensEnd),m.exact(c),m.finish();let u=m.lo,f=m.hi;m.begin(),m.pair(e.backdropLo,e.backdropHi),m.pair(a.lo,a.hi),m.finish();let h=m.lo,p=m.hi,v=t.shown;if(t.shown={wholeLo:u,wholeHi:f,insideLo:h,insideHi:p,shapes:o,boxes:s},!v||v.wholeLo!==u||v.wholeHi!==f)return l;let w=v.insideLo!==h||v.insideHi!==p?e.facts.shapes.inside:K;if(v.shapes!==o||v.boxes!==s)for(let L=0;L<c;L+=1)o[L*2]===v.shapes[L*2]&&o[L*2+1]===v.shapes[L*2+1]||(w=ee(w,ee(s[L]??K,v.boxes[L]??K)));if(I(w))return K;for(let L=!0;L;){L=!1;for(let S=i.bodyEnd;S<i.lensEnd;S+=1){let E=s[S];!E||Ne(w,E)||!te(w,E)||(w=ee(w,E),L=!0)}}let[d,,,y]=r.bleed,b=Re(re([w[0]+y,w[1]+d,w[2]+y,w[3]+d],1/e.dpr),e.dpr,e.width,e.height);return Qr(b)>.7*Qr(l)?l:b}marginFor(e,t){if(t)return Ve;let r=this.frameIndex-e.paintedAt<=2;return e.paintedAt=this.frameIndex,r?0:Ve}ensurePage(e,t,r,i,a){let s=t.layer,o=s.signature===t.signature&&s.target!==null,l=o?r.filter(y=>!Nt(s.valid,y)):r;if(!l.length)return;let c=this.marginFor(s,o),u=this.gl;s.target??=ae(u,this.sceneWidth,this.sceneHeight);let f=R(u);o||(f.framebuffer(s.target.framebuffer),ce(u));let h=[],[p,v,w,d]=this.list.backdrop;for(let y of l){let b=Re(X(re(y,c),a),i,this.sceneWidth,this.sceneHeight);I(b)||(f.framebuffer(s.target.framebuffer),f.viewport(0,0,this.sceneWidth,this.sceneHeight),f.scissor(b[0],b[1],b[2]-b[0],b[3]-b[1]),f.clear(p*d,v*d,w*d,d),e.painter.paint(0,s.target,{space:0,localOrigin:[0,0],scale:i,region:b},this.atlas),h.push(tn(b,i)))}s.valid=Ut(o?s.valid:[],h),s.signature=t.signature}ensureLayer(e,t,r,i,a,s,o,l,c){let u=t.layer,f=r?.layer.target;if(!r||!f)return;let h=u.signature===t.signature&&u.target!==null,p=h?a.filter(A=>!Nt(u.valid,A)):a;if(!p.length)return;let v=this.marginFor(u,h),w=this.gl,d=u.target??=ae(w,this.sceneWidth,this.sceneHeight),y=[],b=[];for(let A of p){let B=X(X(re(A,v),ut(r.layer.valid,A)),o),z=Re(B,s,this.sceneWidth,this.sceneHeight);I(z)||b.push({region:B,pixels:z})}let L=[];for(let A of i){if(Ce(A))continue;let B=!1;for(let k=0;k<b.length;k+=1)if(te(A.ink,b[k].region)){B=!0;break}if(!B)continue;let z=this.slots.get(A.surface.id);L.push({plan:A,labels:z?this.labelsFor(e,A,z,s):null,frost:c(A,r)})}let S=R(w);!h&&b.length>0&&(S.framebuffer(d.framebuffer),ce(w));let E=this.layerOwners;for(let{region:A,pixels:B}of b){S.unclip(),S.framebuffer(d.framebuffer),S.readFrom(f.framebuffer),w.blitFramebuffer(B[0],B[1],B[2],B[3],B[0],B[1],B[2],B[3],w.COLOR_BUFFER_BIT,w.NEAREST);let z=!0;for(let k=0;k<L.length&&z;k+=1){let H=L[k].plan.ink;if(te(H,A))for(let V=k+1;V<L.length;V+=1){let C=L[V].plan.ink;if(te(C,A)&&te(H,C)){z=!1;break}}}if(z){E.length=0;for(let{plan:k,labels:H,frost:V}of L){if(!te(k.ink,A))continue;let C=k.surface,[O,P]=k.scale;e.glass.draw({surface:C,set:k.set,framebuffer:d.framebuffer,targetWidth:this.sceneWidth,targetHeight:this.sceneHeight,scissor:Re(X(k.ink,A),s,this.sceneWidth,this.sceneHeight),fragToLocal:[1/(s*O),1/(s*P),-C.screen.x/O,-C.screen.y/P],pixel:1/(s*Math.min(O,P)),backdrop:f.texture,viewport:l,frost:V,labels:H,blend:!0,opacity:C.opacity}),!(C.labelsInGlass&&H)&&e.painter.hasItems(C.id)&&E.push(C.id)}E.length&&(e.painter.paintMany(E,d,{space:0,localOrigin:[0,0],scale:s,region:B},this.atlas),E.length=0)}else for(let{plan:k,labels:H,frost:V}of L){if(!te(k.ink,A))continue;let C=k.surface,[O,P]=k.scale;e.glass.draw({surface:C,set:k.set,framebuffer:d.framebuffer,targetWidth:this.sceneWidth,targetHeight:this.sceneHeight,scissor:Re(X(k.ink,A),s,this.sceneWidth,this.sceneHeight),fragToLocal:[1/(s*O),1/(s*P),-C.screen.x/O,-C.screen.y/P],pixel:1/(s*Math.min(O,P)),backdrop:f.texture,viewport:l,frost:V,labels:H,blend:!0,opacity:C.opacity}),!(C.labelsInGlass&&H)&&e.painter.hasItems(C.id)&&e.painter.paint(C.id,d,{space:0,localOrigin:[0,0],scale:s,region:B},this.atlas)}y.push(tn(B,s))}u.valid=Ut(h?u.valid:[],y),u.signature=t.signature}labelsFor(e,t,r,i){let a=t.surface;if(!a.labelsInGlass||!e.painter.hasItems(a.id))return null;let s=this.gl,o=t.set.shapes[0]?.selectionColor&&t.dpr<2&&Math.max(t.width,t.height)*2<=this.maxTexture,l=t.dpr*(o?2:1),c=o?1:a.bleed[0],u=o?1:a.bleed[3],f=o?Math.ceil((a.size.width+2)*l):t.width,h=o?Math.ceil((a.size.height+2)*l):t.height;if((!r.labels||r.labels.width!==f||r.labels.height!==h)&&(q(s,r.labels),r.labels=ae(s,f,h),r.labelSigLo=NaN,r.labelSigHi=NaN),m.begin(),m.exact(this.list.ownerVersion(a.id)),this.hashOwnerScroll(a.id),m.numbers(a.bleed),m.exact(l),m.exact(i),m.finish(),r.labelSigLo!==m.lo||r.labelSigHi!==m.hi){let p=R(s);p.framebuffer(r.labels.framebuffer),p.unclip(),p.clear(0,0,0,0),e.painter.paint(a.id,r.labels,{space:1,localOrigin:[u,c],scale:l,region:[0,0,f,h]},this.atlas),r.labelSigLo=m.lo,r.labelSigHi=m.hi}return{texture:r.labels.texture,map:[l/f,l/h,u*l/f,c*l/h]}}drawJobs(e,t,r,i){if(!t.length&&!r.length)return;let a=this.gl,s=R(a);s.framebuffer(null),s.viewport(0,0,this.canvas.width,this.canvas.height),s.unclip(),s.clear(0,0,0,0);let o=this.sortedJobs;o.length=0;for(let l of t)o.push(l);o.sort(Ri);for(let l of o)this.drawPlaceholder(e,l,i);o.length=0;for(let l of r)this.drawCast(e,l,i);for(let{plan:l,backdrop:c}of t)this.measure(e,l,c,i)}measure(e,t,r,i){let a=Bi(t);I(a)||e.meter.measure(t.surface.id,r.texture,a,i)}forgetMeasurements(e){if(e)for(let t of e.meter.forget()){let r=this.slots.get(t);r&&vt(r)}}hashOwn({surface:e,facts:t,dpr:r}){let{material:i,shapes:a}=t;on(m,e,a.lo,a.hi,i.lo,i.hi),m.exact(this.list.ownerVersion(e.id)),this.hashOwnerScroll(e.id),m.exact(r)}hashOwnerScroll(e){let t=this.list.ownerScrollers(e);if(!t.length)return;let r=this.lastOffsets,i=this.list.ownerBaseScroller(e);for(let a of t)m.exact(this.list.scrollerId(a)),m.exact(Math.fround((r[a*4]??0)-(r[i*4]??0))),m.exact(Math.fround((r[a*4+1]??0)-(r[i*4+1]??0)))}drawPlaceholder(e,{plan:t,x:r,y:i,region:a,backdrop:s,frost:o,labels:l},c){let u=t.surface,{width:f,height:h,dpr:p}=t,[v,w,d,y]=u.bleed,b=this.canvas.height;if(t.set.shapes.length===0)return;let L=X(t.facts.draw,[-y,-v,u.size.width+w,u.size.height+d]),S=X(Re([L[0]+y,L[1]+v,L[2]+y,L[3]+v],p,f,h),a);I(S)||e.glass.draw({surface:u,set:t.set,framebuffer:null,targetWidth:this.canvas.width,targetHeight:b,scissor:[r+S[0],b-i-S[3],r+S[2],b-i-S[1]],fragToLocal:[1/p,-1/p,-r/p-y,(b-i)/p-v],pixel:1/p,backdrop:s.texture,viewport:c,frost:o,labels:l,blend:!1,opacity:1,cast:u.cast!==void 0})}castsDue(e){let t=this.castsBuf;t.length=0;for(let r of e){let{cast:i,size:a,material:s}=r.surface,o=this.slots.get(r.surface.id)?.cast;if(!o||!i)continue;let{shadow:l}=s,{bodyEnd:c}=r.set;m.begin(),m.numbers(i),m.exact(a.width),m.exact(a.height),m.exact(r.dpr),m.exact(c);for(let y=0;y<c*2;y+=1)m.exact(r.facts.shapes.hashes[y]);if(m.flag(l!==null),l&&(m.exact(l.x),m.exact(l.y),m.exact(l.blur),m.exact(l.spread),m.exact(l.color[3])),m.finish(),o.lo===m.lo&&o.hi===m.hi)continue;o.lo=m.lo,o.hi=m.hi;let u=Math.max(1/r.dpr,(l?.blur??0)/2/4),[f,h,p,v]=i,w=Math.max(1,Math.ceil((a.width+v+h)/u)),d=Math.max(1,Math.ceil((a.height+f+p)/u));t.push({cast:o,plan:r,width:w,height:d,spot:null})}return t}drawCast(e,{plan:t,width:r,height:i,spot:a},s){let{surface:o,set:l}=t;if(!a||!o.cast||!o.material.shadow||!l.bodyEnd)return;let[c,u]=a,[f,h,p,v]=o.cast,w=(o.size.width+v+h)/r,d=(o.size.height+f+p)/i,y=this.canvas.height-u;e.glass.drawCast({surface:o,set:{...l,shapes:l.shapes.slice(0,l.bodyEnd),lensEnd:l.bodyEnd},framebuffer:null,targetWidth:this.canvas.width,targetHeight:this.canvas.height,scissor:[c,y-i,c+r,y],fragToLocal:[w,-d,-c*w-v,y*d-f],pixel:Math.max(w,d),backdrop:e.glass.empty,viewport:s,frost:null,labels:null,blend:!1,opacity:1})}take(e,t){if(!e.length)return 0;let r=t?performance.now():0;return this.drawn.push({bitmap:this.canvas.transferToImageBitmap(),copies:e}),t?performance.now()-r:0}copy(e,t){let{slot:r,x:i,y:a,width:s,height:o,dx:l,dy:c,canvasWidth:u,canvasHeight:f}=t,{canvas:h,context:p}=r;!h||!p||((h.width!==u||h.height!==f)&&(h.width=u,h.height=f,r.compositeOp="source-over"),s===u&&o===f?r.compositeOp!=="copy"&&(p.globalCompositeOperation="copy",r.compositeOp="copy"):(r.compositeOp!=="source-over"&&(p.globalCompositeOperation="source-over",r.compositeOp="source-over"),p.clearRect(l,c,s,o)),p.drawImage(e,i,a,s,o,l,c,s,o))}place(e,t,r){let i=this.spots;i.clear();let a=this.placeItems;a.length=0;let s=0,o=0;for(let y=0;y<e.length;y+=1){let b=e[y],L=t.get(b),S=L?L[2]-L[0]:b.width,E=L?L[3]-L[1]:b.height;a.push({what:b,w:S,h:E}),s+=S*E,S>o&&(o=S)}for(let y=0;y<r.length;y+=1){let b=r[y];a.push({what:b,w:b.width,h:b.height}),s+=b.width*b.height,b.width>o&&(o=b.width)}a.sort(Pi);let l=this.packPrimary,c=(y,b)=>{i.clear(),l.reset(y,b);for(let L=0;L<a.length;L+=1){let S=a[L],E=l.place(S.w,S.h);if(!E)return!1;i.set(S.what,E)}return!0},u=Math.min(this.maxCanvas,rn(Math.max(o,Math.sqrt(s)*1.25,xt),xt)),f=this.packDry;f.reset(u,this.maxCanvas);for(let y=0;y<a.length;y+=1){let b=a[y];f.place(b.w,b.h)}let h=Math.min(this.maxCanvas,rn(Math.max(f.used,xt),xt));this.recentWidths[this.recentNext]=u,this.recentHeights[this.recentNext]=h,this.recentNext=(this.recentNext+1)%Ge,this.recentCount=Math.min(this.recentCount+1,Ge);let p=0,v=0,w=this.canvas.width*this.canvas.height,d=!1;for(let y=1;y<=this.recentCount;y+=1){let b=(this.recentNext+Ge-y)%Ge;if(p=Math.max(p,this.recentWidths[b]??0),v=Math.max(v,this.recentHeights[b]??0),this.onPage&&y===di&&w>2*p*v){this.recentCount=y,d=!0;break}}return d||=this.recentCount>=Ge&&w>2*p*v,!d&&c(this.canvas.width,this.canvas.height)?(a.length=0,i):(this.canvas.width=Math.max(u,p),this.canvas.height=Math.max(h,v),c(this.canvas.width,this.canvas.height)||i.clear(),a.length=0,i)}sweep(e){e.frost.sweep();for(let t=0;t<this.layers.length;t+=1){let r=this.layers[t];r?.target&&this.frameIndex-r.usedAt>120&&(this.forgetMeasurements(e),q(this.gl,r.target),r.target=null,r.signature="",r.valid=[])}}};function Kr(n,e){return e?{item:He.begin(n),frost:Ye.begin(n),glass:ze.begin(n),measure:$e.begin(n)}:{item:He.begin(n),glass:ze.begin(n)}}function jr(n,e){let{item:t,frost:r,glass:i,measure:a}=e,s=null,o=null,l=null;try{s=new He(n,t),o=new Ye(n,r),l=new ze(n,i);let c=new $e(n,a);return{painter:s,frost:o,glass:l,meter:c,backlog:new lt(n)}}catch(c){throw s?s.dispose():$(n,t),o?o.dispose():r&&($(n,r.down),$(n,r.blur)),l?l.dispose():$(n,i),a&&$(n,a),c}}function bi(n,e,t,r,i){let a=pt(n),s=wt(n,a,e.shapes.read),o=X(s,r),{sigma:l,gamma:c,frostReach:u}=e.material,f=l>0?X(re(o,u),r):o,h=l>0?re(s,u):s,[p,v,w,d]=n.bleed,y=([S,E,A,B])=>X(wt(n,a,[-B,-S,n.size.width+E,n.size.height+A]),r),b=y(n.bleed),L=n.cast?ee(b,y(n.cast)):b;return{ink:t?X(wt(n,a,ee(e.draw,t)),L):L,shows:L,surface:n,facts:e,set:e.shapes.set,scale:a,read:o,paint:f,reach:h,footprint:b,sigma:l,gamma:c,width:Yr(n.size.width+d+v,i),height:Yr(n.size.height+p+w,i),dpr:i,level:0,selfLo:0,selfHi:0,lo:0,hi:0,backdropLo:0,backdropHi:0,stillLo:0,stillHi:0}}var Ce=n=>n.surface.opacity<=0,Ze=(n,e)=>!Ce(n)&&n.surface.rank<e.surface.rank&&te(n.ink,e.paint),nr=({surface:n,scale:e,facts:t})=>wt(n,e,t.shapes.inside),nn=({surface:n},e)=>{let{x:t,y:r}=n.screen,[i,a,s,o]=nr(e);return[i-t,a-r,s-t,o-r]};function xi(n,e,t){let r=nr(n),i=0,a=0;for(let s of e){if(!Ze(s,n))continue;a+=1;let o=t.get(s.surface.id);if(!o)return 1/0;let l=nn(n,s),c=n.sigma;for(let u of e)u.sigma>c&&Ze(s,u)&&Ze(u,n)&&Ne(nr(u),r)&&(c=u.sigma);for(let u=0;u<4;u+=1)i=Math.max(i,Math.abs(l[u]-o[u])/c)}return a===t.size?i:1/0}function wt(n,e,t){return I(t)?K:[n.screen.x+t[0]*e[0],n.screen.y+t[1]*e[1],n.screen.x+t[2]*e[0],n.screen.y+t[3]*e[1]]}function vi(n){W.begin(),Di(W,n),W.finish();let e=W.lo,t=W.hi;W.begin(),W.text(n.kind),W.text(n.appearance),cn(W,n.shadow),W.finish();let r=n.frost>=.5?Math.round(n.frost*2)/2:0,i=n.shadow;return{material:n,lo:e,hi:t,wholeLo:W.lo,wholeHi:W.hi,sigma:r,gamma:zr(n),frostReach:Er(r),shadowReach:i&&i.color[3]>0?wi(i)+Math.max(Math.abs(i.x),Math.abs(i.y))+Math.max(0,i.spread):0}}var yi=.25/255;function wi(n){let e=n.blur/2,t=i=>{let a=i*Math.SQRT1_2,s=1+a*(.278393+a*(.230389+a*(972e-6+a*.078108)));return .5/(s*s*s*s)},r=0;for(;r<3&&n.color[3]*t(r)>yi;)r+=.125;return r*e}function Si(n){let e=Dr(n),t=e.merge.reduce((s,o)=>Math.max(s,o),0),r=K,i=K,a=[];return e.shapes.forEach((s,o)=>{let l=an(s.rect);o<e.bodyEnd&&(r=ee(r,l)),i=ee(i,re(l,t+3)),W.begin(),ln(W,s),W.exact(e.merge[o]??NaN),W.finish(),a.push(W.lo,W.hi)}),W.begin(),_i(W,n.shapes),W.finish(),{shapes:n.shapes,set:e,variant:Jt(e),read:Or(e),body:r,inside:i,lo:W.lo,hi:W.hi,hashes:a}}var Li=(n,e,t)=>{let r=e?.getContext("2d",{alpha:!0})??null;if(e&&!r)throw new Error("Cannot present glass without a worker 2D canvas");return{surface:n,shadow:t,canvas:e,context:r,compositeOp:"source-over"}},Yr=(n,e)=>Math.min(8192,Math.max(1,Math.ceil(n*e)));function vt(n){n.signatureLo=NaN,n.signatureHi=NaN,n.stillLo=NaN,n.stillHi=NaN,n.shown=null,n.cast&&(n.cast.lo=n.cast.hi=NaN)}function an(n){return Le(n.x,n.y,n.width,n.height)}function Ai(n,e){let t=n.merge.reduce((r,i)=>Math.max(r,i),0);return n.shapes.map((r,i)=>{let a=i<n.bodyEnd?e+3:i<n.lensEnd?Gt(r)+3:3;return re(an(r.rect),a+t)})}function Ei(n,e){let t=Math.max(3,e)+$t(n),r=K;return n.shapes.forEach((i,a)=>{let s=t;a>=n.bodyEnd&&a<n.lensEnd&&(s=Math.max(s,Gt(i))),r=ee(r,re(Le(i.rect.x,i.rect.y,i.rect.width,i.rect.height),s))}),r}function Bi(n){let e=n.facts.shapes.body;if(I(e))return K;let{screen:t}=n.surface,[r,i]=n.scale;return X(n.read,[t.x+e[0]*r,t.y+e[1]*i,t.x+e[2]*r,t.y+e[3]*i])}function Qr(n){return(n[2]-n[0])*(n[3]-n[1])}function Ti(n,e){return n.surface.rank-e.surface.rank||n.surface.id-e.surface.id}function Mi(n,e){return n.slot.drawnAt-e.slot.drawnAt}function Pi(n,e){return e.h-n.h||e.w-n.w}function Ri(n,e){let t=n.plan.facts.material,r=e.plan.facts.material;return n.plan.facts.shapes.variant-e.plan.facts.shapes.variant||n.backdropKey-e.backdropKey||n.frostKey-e.frostKey||t.lo-r.lo||t.hi-r.hi}function $r(n,e,t){if(I(n))return!1;for(let r of e)if(te(n,r))return!0;for(let r of t)if(!I(r)&&n[0]<r[2]+Ve&&r[0]-Ve<n[2]&&n[1]<r[3]+Ve&&r[1]-Ve<n[3])return!0;return!1}var sn=new Float64Array(1),Jr=new Uint32Array(sn.buffer),yt=2146435073,rr=2146435074,ki=2146435075,Fi=2146435076,Ii=2146435077,Gi=2146435078,Lt=class{lo=0;hi=0;begin(){this.lo=625341585,this.hi=2654435769}finish(){this.lo=Zr(this.lo),this.hi=Zr(this.hi^1540483477)}json(e){Number.isFinite(e)?this.number(e):this.token(yt)}exact(e){e!==e?this.token(Gi):this.number(e)}optional(e){e===void 0?this.token(rr):e===null?this.token(yt):this.json(e)}flag(e){this.token(e===void 0?rr:e?ki:Fi)}text(e){this.exact(e.length);for(let t=0;t<e.length;t+=1)this.word(e.charCodeAt(t))}numbers(e){if(e===void 0)return this.token(rr);if(e===null)return this.token(yt);this.exact(e.length);for(let t of e)typeof t=="number"?this.json(t):this.token(yt)}pair(e,t){this.word(e),this.word(t)}present(){this.token(Ii)}number(e){sn[0]=e+0,this.word(Jr[0]??0),this.word(Jr[1]??0)}token(e){this.word(e),this.word(e)}word(e){let t=Math.imul(e,3432918353);t=t<<15|t>>>17;let r=this.lo^Math.imul(t,461845907);r=r<<13|r>>>19,this.lo=Math.imul(r,5)+3864292196|0;let i=this.hi^Math.imul(e^e>>>15,2246822507);i=Math.imul(i^i>>>13,3266489909),this.hi=i^i>>>16}};function Zr(n){let e=n^n>>>16;return e=Math.imul(e,2246822507),e^=e>>>13,e=Math.imul(e,3266489909),(e^e>>>16)>>>0}var m=new Lt,W=new Lt;function Ci(n,e,t,r,i,a){n.json(e.screen.x),n.json(e.screen.y),on(n,e,t,r,i,a)}function on(n,e,t,r,i,a){n.json(e.id),n.json(e.rank),n.json(e.screen.width),n.json(e.screen.height),n.json(e.size.width),n.json(e.size.height),n.pair(t,r),n.pair(i,a),n.json(e.opacity),n.numbers(e.bleed),n.flag(e.cast!==void 0),e.cast&&n.numbers(e.cast),n.flag(e.labelsInGlass)}function _i(n,e){n.exact(e.length);for(let t of e)ln(n,t)}function ln(n,e){n.text(e.role),n.json(e.rect.x),n.json(e.rect.y),n.json(e.rect.width),n.json(e.rect.height),n.numbers(e.radii),n.optional(e.smoothing),n.json(e.lift),n.optional(e.expansion),n.json(e.magnify),n.json(e.alpha),n.json(e.merge),n.flag(!!e.taperMerge),n.numbers(e.tint),e.selectionColor&&n.numbers(e.selectionColor),n.text(e.selectionLens??""),n.flag(!!e.stretchLabels),n.json(e.light)}function Di(n,e){n.text(e.kind),n.text(e.appearance),n.json(e.frost),n.json(e.bezel),n.json(e.pull),n.json(e.falloff),n.json(e.dispersion),n.json(e.sharp),n.json(e.rimSharp),n.json(e.lift),n.json(e.gain),n.json(e.curve),n.json(e.saturation),n.json(e.shine),n.json(e.sheen),n.json(e.hairline),n.json(e.hairlineCap),n.numbers(e.tint),n.json(e.dim),cn(n,e.shadow),n.optional(e.lightAngle)}function cn(n,e){if(e===void 0)return n.optional(void 0);if(e===null)return n.optional(null);n.present(),n.json(e.x),n.json(e.y),n.json(e.blur),n.json(e.spread),n.numbers(e.color)}function en(n,e,t){return\`\${n.key}|\${e}|\${t}\`}var ir=64;function ge(n){return Math.round(n*ir)}function tn(n,e){return[n[0]/e,n[1]/e,n[2]/e,n[3]/e]}function Oi(n,e){if(n.length!==e.length)return!1;for(let t=0;t<n.length;t+=1)if(n[t]!==e[t])return!1;return!0}function rn(n,e){return Math.ceil(n/e)*e}var et=class{constructor(e,t){this.width=e;this.height=t}width;height;x=0;y=0;row=0;used=0;place(e,t){if(e>this.width||t>this.height||(this.x+e>this.width&&(this.y+=this.row,this.x=0,this.row=0),this.y+t>this.height))return null;let r=[this.x,this.y];return this.x+=e,this.row=Math.max(this.row,t),this.used=Math.max(this.used,this.y+this.row),r}reset(e,t){e!==void 0&&(this.width=e),t!==void 0&&(this.height=t),this.x=0,this.y=0,this.row=0,this.used=0}};var rt=globalThis,Ni=6.25,Ui=256*1024*1024,zi=250,Hi=2,Vi=32,sr=16,ar=300,un={antialias:!1,alpha:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance",depth:!1,stencil:!1},F=null,_e=null,tt=!1,Xe=!1,or=null,be=0,De=null,xe,Tt,kt=-1/0,Mt,ue,nt=!1,cr=[],At=null;function Wi(){At||(At=new MessageChannel,At.port1.onmessage=n=>{Xe&&Ae("worker.commit",performance.now()-n.data)}),At.port2.postMessage(performance.now())}var lr=new Set,We=new Map,Ee,Xi=1,qi=4,Et=.02,Be,Pt=new Map;function fn(){if(Be!==void 0||!F||F.lost)return;let n=F.nextReadingPollMs(qi);n>=0&&(Be=setTimeout(Ki,n))}function Ki(){if(Be=void 0,!F||F.lost)return;let n;try{n=F.readings()}catch(t){we(Oe(t));return}let e=[];for(let t of n){let r=Pt.get(t.id);r&&Math.abs(r.luma-t.luma)<Et&&Math.abs(r.contrast-t.contrast)<Et&&Math.abs(r.bright-t.bright)<Et&&Math.abs(r.detail-t.detail)<Et||(Pt.set(t.id,t),e.push(t))}e.length&&qe({type:"backdrop",readings:e,epoch:be}),fn()}function qe(n){rt.postMessage(n)}function we(n){lr.has(n)||(lr.add(n),qe({type:"error",message:n,epoch:be}))}function ji(n){if(tt=n.pictures,Xe=n.telemetry,be=n.epoch??0,typeof OffscreenCanvas>"u"){we("OffscreenCanvas is not available in workers here, so glass cannot be drawn");return}if(tt&&!or)try{or=new ArrayBuffer(Ui)}catch{}_e=new OffscreenCanvas(256,256);let e=_e.getContext("webgl2",{...un,desynchronized:tt});if(!e){we("WebGL2 is not available in workers here, so glass cannot be drawn");return}_e.addEventListener("webglcontextlost",t=>{t.preventDefault(),F?.lose(),nt=!1,ue&&clearTimeout(ue),ue=void 0,qe({type:"lost",epoch:be})}),_e.addEventListener("webglcontextrestored",()=>{let t=_e?.getContext("webgl2",{...un,desynchronized:tt})??null;if(!(!F||!t)){try{F.restore(t)}catch(r){we(Oe(r));return}qe({type:"ready",epoch:be})}});try{F=new St(_e,e,tt)}catch(t){we(Oe(t));return}dn()}function dn(){Mt=void 0;let n=F;if(!n)return;let e;try{e=n.start()}catch(t){F=null,n.dispose(),we(Oe(t));return}if(!e){n.startPending&&(Mt=setTimeout(dn,Hi));return}qe({type:"ready",epoch:be})}function Rt(n){ue!==void 0||!nt||!F||F.lost||(ue=setTimeout(Yi,n))}function Yi(){if(ue=void 0,!F||F.lost)return;if(!F.linksInBackground){let e=performance.now()-kt;if(De||xe!==void 0||e<ar){Rt(Math.max(sr,ar-e));return}}let n;try{n=F.warm(cr)}catch(e){we(Oe(e));return}n&&Rt(F.linksInBackground?sr:ar)}function Qi(n){be=n,xe&&clearTimeout(xe),xe=void 0,clearTimeout(Tt),Be&&clearTimeout(Be),Be=void 0,De=null,kt=-1/0,ue&&clearTimeout(ue),ue=void 0,nt=!1,cr=[],Pt.clear(),lr.clear(),bn(!1),F?.reset()}var hn=[],Bt={type:"presented",sequence:0,at:0,epoch:0};function pn(){xe=void 0,gn()}function mn(){if(xe)return;let n=kt+Ni-performance.now();if(n<=0){gn();return}xe=setTimeout(pn,n)}function gn(){if(!De)return;if(F&&!F.lost&&!F.ready){xe=setTimeout(pn,Xi);return}let n=De;De=null,clearTimeout(Tt);let e=performance.now();kt=e;let t=null;if(F&&!F.lost)try{t=F.render(n,Xe)}catch(a){we(Oe(a))}if(fn(),!t||F?.lost)return;t.held&&(Tt=setTimeout(()=>{De??=n,mn()},t.held));let r=F?.takePictures()??[],i=performance.timeOrigin+performance.now();if(!t.redrawn&&!r.length)Bt.sequence=n.sequence,Bt.at=i,Bt.epoch=be,rt.postMessage(Bt,hn);else{let a={type:"presented",sequence:n.sequence,at:i,...t.redrawn&&{redrawn:t.redrawn},...r.length&&{pictures:r},epoch:be},s=r.length?r.map(({bitmap:o})=>o):hn;rt.postMessage(a,s)}nt||(nt=!0,Rt(Vi)),Xe&&(Wi(),Ae("worker.present",performance.now()-e),Ae("worker.underlay",t.underlay),Ae("worker.frost",t.frost),Ae("worker.glass",t.glass,t.surfaces),Ae("worker.copy",t.copy,t.surfaces),t.partial&&Ae("worker.partial",0,t.partial),Ae("worker.kpx",0,Math.round(t.pixels/1e3)),Ee||(Ee=setTimeout($i,zi)))}function Ae(n,e,t=1){let r=We.get(n);r?(r.count+=t,r.ms+=e):We.set(n,{count:t,ms:e})}function $i(){if(Ee=void 0,!We.size)return;let n={};for(let[e,t]of We)n[e]={count:t.count,ms:t.ms};We.clear(),qe({type:"telemetry",counters:n,epoch:be})}function bn(n){n!==Xe&&(Xe=n,!n&&(We.clear(),Ee&&clearTimeout(Ee),Ee=void 0))}function Ji(){xe&&clearTimeout(xe),clearTimeout(Tt),Mt&&clearTimeout(Mt),ue&&clearTimeout(ue),Ee&&clearTimeout(Ee),Be&&clearTimeout(Be),F?.dispose(),F=null,_e=null,or=null,rt.close()}function Oe(n){return n instanceof Error?n.message:String(n)}function Zi(n){switch(n.type){case"start":ji(n);return;case"attach":F?.attach(n.surface,n.canvas,n.cast);return;case"detach":F?.detach(n.surface),Pt.delete(n.surface);return;case"display":if(F)F.display(n.patch);else for(let e of n.patch.bitmaps)e.image.close();return;case"frame":if(!F)return;De=F.complete(n),mn();return;case"telemetry":bn(n.enabled);return;case"prepare":cr=n.motion,Rt(sr);return;case"reset":Qi(n.epoch);return;case"dispose":Ji();return}}rt.addEventListener("message",n=>{try{Zi(n.data)}catch(e){we(Oe(e))}});})();
`],{type:"text/javascript"})),xr=class{constructor(t){return new Worker(Jd,t&&{name:t.name})}}});var zl={};la(zl,{createRenderClient:()=>rh,warmRenderWorker:()=>th});function Nl(){if(!Et)return;let t=Et;Et=null,t.idleTimer!==void 0&&clearTimeout(t.idleTimer),t.detach();let e={type:"dispose"};t.worker.postMessage(e,[])}function Dl(){Il||typeof window>"u"||(Il=!0,window.addEventListener("pagehide",Nl,{passive:!0}))}function th(){if(Et||!Ol())return;let t=br();try{let e=new xr({name:"liquid-glass"}),n=o=>{o.data.type==="error"&&(a.failure=o.data.message),o.data.type==="lost"&&(a.ready=!1),o.data.type==="ready"&&(a.ready=!0,_l())},r=o=>{o.preventDefault(),a.failure=o.message||"The glass worker failed to start"},i=Va++,a={worker:e,pictures:t,ready:!1,epoch:i,failure:null,detach:()=>{e.removeEventListener("message",n),e.removeEventListener("error",r)}};e.addEventListener("message",n),e.addEventListener("error",r);let s={type:"start",pictures:t,telemetry:!1,epoch:i};e.postMessage(s,[]),Et=a,Dl()}catch{}}function Fl(t){if(t.type==="presented")for(let{bitmap:e}of t.pictures??[])e.close()}function nh(t,e){for(let{bitmap:n,parts:r}of t){for(let i of r){let a=e.get(i.surface)?.[i.cast?"cast":"glass"];if(!a)continue;let{canvas:s}=a,{width:o,height:l,canvasWidth:c,canvasHeight:u,dx:f,dy:g}=i;(s.width!==c||s.height!==u)&&(s.width!==c&&(s.width=c),s.height!==u&&(s.height=u),a.compositeOp=null);let m=a.context??=s.getContext("2d");if(!m)continue;let x=o===c&&l===u,b=x?"copy":"source-over";a.compositeOp!==b&&(m.globalCompositeOperation=b,a.compositeOp=b),x||m.clearRect(f,g,o,l),m.drawImage(n,i.x,i.y,o,l,f,g,o,l)}n.close()}}function rh(t){let e=new Set,n=new Set,r=[],i=null,a=!1,s=!1,o=0,l=null,c=null,u,f=0,g=new Map,m=()=>{u!==void 0&&(clearTimeout(u),u=void 0)},x=v=>{a||(a=!0,m(),r.length=0,c?.(),c=null,i?.terminate(),i=null,t.onError(v))},b=()=>{if(u=void 0,a||s&&!r.length)return;let v=f+Bl-performance.now();if(v<=0){x("The glass worker stopped responding");return}u=setTimeout(b,v)},p=()=>{f=performance.now(),u===void 0&&(u=setTimeout(b,Bl))},y=(v,h=[])=>{if(!i||a)return!1;try{return i.postMessage(v,h),!0}catch(M){return x(M instanceof Error?M.message:String(M)),!1}};if(!Ol())queueMicrotask(()=>x("This browser cannot hand canvases to a worker (OffscreenCanvas), so glass cannot be drawn"));else try{let v=null;if(Et){let C=Et;Et=null,C.idleTimer!==void 0&&clearTimeout(C.idleTimer),C.detach(),C.pictures===t.pictures?v=C:C.worker.terminate()}let h=v?.worker??new xr({name:"liquid-glass"});i=h,s=v?.ready??!1,s||p(),o=v?v.epoch:Va++,v?.failure&&queueMicrotask(()=>x(v.failure??""));let M=C=>{let P=C.data;if(P.epoch!==void 0&&P.epoch!==o)return Fl(P);switch(P.type){case"presented":{for(P.pictures&&nh(P.pictures,g);r.length&&(r[0]??1/0)<=P.sequence;)r.shift();r.length?p():m();let R=P.at-performance.timeOrigin;for(let I of e)I(P.sequence,R);P.redrawn&&t.telemetry.frame(R,P.redrawn);return}case"backdrop":for(let R of n)R(P.readings);return;case"telemetry":t.telemetry.merge(P.counters);return;case"error":x(P.message);return;case"lost":s=!1,r.length=0,p(),t.onLost();return;case"ready":m(),s=!0,_l(),t.onReady();return}},S=C=>{C.preventDefault(),x(C.message||"The glass worker failed to start")};h.addEventListener("message",M),h.addEventListener("error",S),c=()=>{h.removeEventListener("message",M),h.removeEventListener("error",S)};let k=t.telemetry;y(v?{type:"telemetry",enabled:k.workerWanted}:{type:"start",pictures:t.pictures,telemetry:k.workerWanted,epoch:o}),l=k.watchWorkerWanted(C=>y({type:"telemetry",enabled:C}))}catch(v){queueMicrotask(()=>x(v instanceof Error?v.message:String(v)))}let w=v=>({canvas:v,context:null,compositeOp:null});return{attach(v,h,M=!1){if(!i||a)return;if(t.pictures){let k=g.get(v);M?g.set(v,{glass:k?.glass??null,cast:w(h)}):g.set(v,{glass:w(h),cast:null}),y({type:"attach",surface:v,canvas:null,cast:M});return}let S;try{S=h.transferControlToOffscreen()}catch(k){x(k instanceof Error?k.message:String(k));return}y({type:"attach",surface:v,canvas:S,cast:M},[S])},detach(v){g.delete(v),y({type:"detach",surface:v})},display(v,h){if(!y({type:"display",patch:v},h))for(let M of v.bitmaps)M.image.close()},frame(v){let h={type:"frame",...v};y(t.telemetry.tracing?{...h,trace:!0}:h)&&(r.length||p(),r.push(v.sequence))},prepare(v){y({type:"prepare",motion:v})},inFlight(){return s&&!a?r.length:Number.POSITIVE_INFINITY},onPresented(v){return e.add(v),()=>e.delete(v)},onBackdrop(v){return n.add(v),()=>n.delete(v)},dispose(){m();let v=i,h=v!==null&&!a&&s&&Et===null;if(c?.(),c=null,l?.(),l=null,i=null,a=!0,r.length=0,e.clear(),n.clear(),g.clear(),h){let M=Va++,S=R=>{if(R.data.epoch!==void 0&&R.data.epoch!==M)return Fl(R.data);R.data.type==="error"&&(C.failure=R.data.message),R.data.type==="lost"&&(C.ready=!1),R.data.type==="ready"&&(C.ready=!0)},k=R=>{R.preventDefault(),C.failure=R.message||"The glass worker failed"},C={worker:v,pictures:t.pictures,ready:!0,epoch:M,failure:null,detach:()=>{v.removeEventListener("message",S),v.removeEventListener("error",k)},idleTimer:setTimeout(()=>{Et===C&&Nl()},eh)};v.addEventListener("message",S),v.addEventListener("error",k);let P={type:"reset",epoch:M};v.postMessage(P,[]),Et=C,Dl();return}if(v){let M={type:"dispose"};v.postMessage(M,[]),s||setTimeout(()=>v.terminate(),2e3)}}}}var Ol,Et,eh,Bl,Va,Il,Pl,_l,Hl=Be(()=>{"use strict";Oa();Cl();Ol=()=>typeof Worker<"u"&&typeof OffscreenCanvas<"u"&&typeof HTMLCanvasElement<"u"&&"transferControlToOffscreen"in HTMLCanvasElement.prototype,Et=null,eh=15e3,Bl=15e3,Va=1,Il=!1;Pl=!1,_l=()=>{Pl||(Pl=!0,typeof performance<"u"&&typeof performance.mark=="function"&&performance.mark("liquid-glass:worker"))}});function Vt(t){let e=t.transferToImageBitmap();return Gl.add(e),t.width*t.height>ih&&(t.width=0,t.height=0),e}function Wl(t){return Gl.has(t)}var Gl,ih,Pn=Be(()=>{"use strict";Gl=new WeakSet,ih=256*256});var Ul,Vl,ci,$l=Be(()=>{"use strict";Pn();Ul=8*1024*1024,Vl=512,ci=class{constructor(e){this.onReady=e}onReady;byKey=new Map;imagesBySrc=new Map;idle=new Set;idleDrawn=new Set;drawn=new WeakSet;idlePixels=0;nextId=1;uploads=new Map;releases=[];sent=new Set;disposed=!1;producing=0;get(e){let n=this.byKey.get(e);return n&&this.wake(n),n}findReadyImage(e,n,r,i){let a=this.imagesBySrc.get(e);if(!a)return;let s=n*i,o=r*i,l,c=Number.POSITIVE_INFINITY;for(let u of a){if(u.state!=="ready"||u.width<n||u.height<r||u.width>s||u.height>o)continue;let f=u.width*u.height;f<c&&(l=u,c=f)}return l&&this.wake(l),l}wake(e){(this.idle.delete(e)||this.idleDrawn.delete(e))&&(this.idlePixels-=e.width*e.height)}create(e,n,r){let i={key:e,keep:r,bitmap:this.nextId++,state:"pending",width:0,height:0,refs:0,waiting:new Set,owned:n,meta:null,generation:0};return n||this.byKey.set(e,i),i}putSync(e,n){let r=this.create(e,!1,!0);return this.drawn.add(r),this.ready(r,n),r}putAsync(e,n){let r=this.create(e,!1,!0);return this.producing+=1,n().then(i=>{if(this.producing-=1,!i)return this.fail(r);if(this.disposed||this.byKey.get(e)!==r){i.close();return}this.ready(r,i),this.onReady(r)},()=>{this.producing-=1,this.fail(r)}),r}get busy(){return this.producing>0}owned(e){return this.create(e,!0,!1)}replace(e,n){if(this.disposed){n.close();return}let r=e.state==="ready",i=e.width!==n.width||e.height!==n.height;this.ready(e,n),i&&r&&(e.generation+=1),(!r||i)&&this.onReady(e)}ready(e,n){let r=this.idle.has(e)||this.idleDrawn.has(e);r&&(this.idlePixels-=e.width*e.height),e.state="ready",e.width=n.width,e.height=n.height,r&&(this.idlePixels+=e.width*e.height);let i=this.uploads.get(e.bitmap);if(i&&i!==n&&i.close(),this.uploads.set(e.bitmap,n),!e.owned&&e.key.startsWith("img|")){let a=e.key.indexOf("|",4);if(a>4){let s=e.key.slice(a+1),o=this.imagesBySrc.get(s);o||(o=new Set,this.imagesBySrc.set(s,o)),o.add(e)}}r&&this.trim(Ul,Vl)}fail(e){e.state="failed",e.waiting.clear(),!this.disposed&&e.refs&&this.onReady(e)}acquire(e){e.refs+=1,e.refs===1&&this.wake(e)}release(e){if(e.refs-=1,!(e.refs>0||e.owned)){if(e.refs=0,e.state==="failed"){this.byKey.delete(e.key);return}if(!e.keep){this.free(e);return}(this.drawn.has(e)?this.idleDrawn:this.idle).add(e),this.idlePixels+=e.width*e.height,this.trim(Ul,Vl)}}trim(e,n){if(!(this.idlePixels<=e&&this.idle.size+this.idleDrawn.size<=n)){for(let r of this.idleDrawn){if(this.idlePixels<=e&&this.idle.size+this.idleDrawn.size<=n)return;this.idleDrawn.delete(r),this.idlePixels-=r.width*r.height,this.free(r)}for(let r of this.idle){if(this.idlePixels<=e&&this.idle.size+this.idleDrawn.size<=n)return;this.idle.delete(r),this.idlePixels-=r.width*r.height,this.free(r)}}}drop(e){this.free(e)}free(e){if(this.byKey.get(e.key)===e&&this.byKey.delete(e.key),!e.owned&&e.key.startsWith("img|")){let r=e.key.indexOf("|",4);if(r>4){let i=e.key.slice(r+1),a=this.imagesBySrc.get(i);a&&(a.delete(e),a.size===0&&this.imagesBySrc.delete(i))}}e.waiting.clear();let n=this.uploads.get(e.bitmap);n&&(n.close(),this.uploads.delete(e.bitmap)),this.sent.delete(e.bitmap)&&this.releases.push(e.bitmap),e.state="failed"}hasPending(){return this.uploads.size>0||this.releases.length>0}take(){let e=[],n=[];for(let[i,a]of this.uploads)e.push({id:i,image:a,snapshot:Wl(a)}),n.push(a),this.sent.add(i);this.uploads.clear();let r=this.releases;return this.releases=[],{bitmaps:e,transfer:n,releases:r}}dispose(){this.disposed=!0;for(let e of this.uploads.values())e.close();this.uploads.clear(),this.byKey.clear(),this.imagesBySrc.clear(),this.idle.clear(),this.idleDrawn.clear()}}});function xt(t,e){let n=[],r=0,i="",a=0;for(let o=0;o<t.length;o+=1){let l=t[o];if(i){l===i&&(i="");continue}if(l==='"'||l==="'")i=l;else if(l==="(")r+=1;else if(l===")")r-=1;else if(r===0&&(e===" "?l===" "||l===`
`||l==="	":l===e)){let c=t.slice(a,o).trim();c&&n.push(c),a=o+1}}let s=t.slice(a).trim();return s&&n.push(s),n}function Rt(t,e){if(t==="0px"||t==="0"||t==="0%")return 0;if(t==="100%")return e;if(t==="50%")return e*.5;let n=ah.exec(t);if(!n)return null;let r=Number.parseFloat(n[1]??"");return Number.isFinite(r)?n[2]==="%"?r/100*e:r:null}function yr(t,e){if(t==="0px"||t==="")return 0;let n=t.indexOf(" "),r=n<0?t:t.slice(0,n);return Math.max(0,Rt(r,e)??Me(r))}function vr(t,e){if(t==="0px"||t==="")return 0;let n=t.indexOf(" "),r=n<0?t:t.slice(n+1);return Math.max(0,Rt(r,e)??Me(r))}function $a(t,e,n,r){let i=t.borderTopLeftRadius,a=t.borderTopRightRadius,s=t.borderBottomRightRadius,o=t.borderBottomLeftRadius;if(i==="0px"&&a==="0px"&&s==="0px"&&o==="0px")return yt;if(i===a&&a===s&&s===o){let S=yr(i,e),k=vr(i,n),C=1,P=S+S;P>e&&P>0&&(C=Math.min(C,e/P));let R=k+k;R>n&&R>0&&(C=Math.min(C,n/R));let I=Math.min(S,k)*C*r;return[I,I,I,I]}let l=yr(i,e),c=vr(i,n),u=yr(a,e),f=vr(a,n),g=yr(s,e),m=vr(s,n),x=yr(o,e),b=vr(o,n),p=1,y=l+u;y>e&&y>0&&(p=Math.min(p,e/y));let w=x+g;w>e&&w>0&&(p=Math.min(p,e/w));let v=c+b;v>n&&v>0&&(p=Math.min(p,n/v));let h=f+m;h>n&&h>0&&(p=Math.min(p,n/h));let M=p*r;return[Math.min(l,c)*M,Math.min(u,f)*M,Math.min(g,m)*M,Math.min(x,b)*M]}function ui(t,e,n,r,i){return t===yt||e===0&&n===0&&r===0&&i===0?t:[Math.max(0,t[0]-Math.max(e,i)),Math.max(0,t[1]-Math.max(e,n)),Math.max(0,t[2]-Math.max(r,n)),Math.max(0,t[3]-Math.max(r,i))]}function Mr(t,e,n,r,i){return e===0&&n===0&&r===0&&i===0&&t.width>=0&&t.height>=0?t:{x:t.x+i,y:t.y+e,width:Math.max(0,t.width-i-n),height:Math.max(0,t.height-e-r)}}function Kl(t,e){if(t==="none"||t==="")return Fn;let n=wr.get(t);if(n===void 0){let i=[];for(let a of xt(t,",")){let s=xt(a," ");if(s.includes("inset"))continue;let o=[],l="";for(let u of s)Xl(u)?o.push(Me(u)):l=l?`${l} ${u}`:u;let c=it(l||"currentcolor");!c||c[3]<=0||o.length<2||i.push({x:o[0]??0,y:o[1]??0,blur:Math.max(0,o[2]??0),spread:o[3]??0,color:c})}if(n=i.length?i:Fn,wr.size>=Yl){let a=wr.keys().next().value;a!==void 0&&wr.delete(a)}wr.set(t,n)}if(e===1||n.length===0)return n;let r=[];for(let i=0;i<n.length;i+=1){let a=n[i];r.push({x:a.x*e,y:a.y*e,blur:Math.max(0,a.blur*e),spread:a.spread*e,color:a.color})}return r}function jl(t){if(t==="none"||t==="")return ql;let e=Sr.get(t);if(e!==void 0)return e;let n=[];for(let i of xt(t,",")){let a=[],s="";for(let l of xt(i," "))Xl(l)?a.push(Me(l)):s=s?`${s} ${l}`:l;let o=it(s||"currentcolor");if(!(!o||o[3]<=0)&&(n.push([a[0]??0,a[1]??0,Math.max(0,a[2]??0),s]),n.length===4))break}let r=n.length?n:ql;if(Sr.size>=Yl){let i=Sr.keys().next().value;i!==void 0&&Sr.delete(i)}return Sr.set(t,r),r}function qa(t,e,n){let r=1;if(t!=="none"){let i=oh.exec(t);if(i)r=Math.hypot(Number(i[1]),Number(i[2]))||1;else{let a=lh.exec(t);a&&(r=Math.hypot(Number(a[1]),Number(a[2]))||1)}}if(e!=="none"&&e!==""){let i=Number.parseFloat(e);Number.isFinite(i)&&i>0&&(r*=e.trim().split(/\s+/)[0]?.endsWith("%")?i/100:i)}if(n&&n!=="1"&&n!=="normal"){let i=Number.parseFloat(n);Number.isFinite(i)&&i>0&&(r*=n.endsWith("%")?i/100:i)}return r}var yt,hn,Fn,ql,Me,ah,sh,Xl,Yl,wr,Sr,oh,lh,vt,at,Xa,dt,tn,fn=Be(()=>{"use strict";Cn();yt=[0,0,0,0],hn=[0,0,0,0],Fn=[],ql=[],Me=t=>{if(t==="0px"||t==="")return 0;let e=Number.parseFloat(t);return Number.isFinite(e)?e:0};ah=/^(-?[\d.]+(?:e-?\d+)?)(px|%)?$/i;sh=/^-?[\d.]+(?:e-?\d+)?(px)?$/i,Xl=t=>sh.test(t),Yl=512,wr=new Map,Sr=new Map;oh=/^matrix\(([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),/,lh=/^matrix3d\(([^,]+),\s*([^,]+),\s*([^,]+),\s*[^,]+,\s*([^,]+),\s*([^,]+),/;vt=(t,e,n=.01)=>Math.abs(t.x-e.x)<n&&Math.abs(t.y-e.y)<n&&Math.abs(t.width-e.width)<n&&Math.abs(t.height-e.height)<n,at=(t,e)=>t.x<e.x+e.width&&e.x<t.x+t.width&&t.y<e.y+e.height&&e.y<t.y+t.height,Xa=(t,e)=>e.x>=t.x&&e.y>=t.y&&e.x+e.width<=t.x+t.width&&e.y+e.height<=t.y+t.height,dt=(t,e,n)=>({x:t.x-e,y:t.y-n,width:t.width+e*2,height:t.height+n*2}),tn=(t,e,n)=>({x:t.x+e,y:t.y+n,width:t.width,height:t.height})});var Ue,wt,ch,di,Ya=Be(()=>{"use strict";fn();Ue=0,wt=1,ch=(t,e)=>t===e||t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3],di=class{scrollers=new Map;viewport;scrollerOf=new WeakMap;clips=new Map;clipOf=new WeakMap;nextScroller=2;nextClip=1;changedScrollers=new Set;changedClips=new Set;chains=new Map;constructor(){this.viewport=this.state(Ue,null,-1,1),this.scrollers.set(Ue,this.viewport),this.scrollers.set(wt,this.state(wt,null,Ue,1)),this.changedScrollers.add(wt)}state(e,n,r,i){let a=n?{x:n.scrollLeft,y:n.scrollTop}:e===Ue?{x:scrollX,y:scrollY}:{x:0,y:0};return{id:e,el:n,parent:r,baseX:a.x,baseY:a.y,zoom:i,cull:null,clip:0,sticky:new Set,moved:!1}}begin(){this.chains.clear()}own(e){let n=this.scrollers.get(e);if(!n)return{x:0,y:0};if(e===Ue)return{x:scrollX-n.baseX,y:scrollY-n.baseY};if(e===wt){let i=this.own(Ue);return{x:-i.x,y:-i.y}}let r=n.el;return r?{x:(r.scrollLeft-n.baseX)*n.zoom,y:(r.scrollTop-n.baseY)*n.zoom}:{x:0,y:0}}chain(e){let n=this.chains.get(e);if(n)return n;let r=0,i=0,a=0;for(let o=e;o>=0&&a<64;a+=1){if(o!==e){let c=this.chains.get(o);if(c){r+=c.x,i+=c.y;break}}let l=this.scrollers.get(o);if(!l)break;o===Ue?(r+=scrollX-l.baseX,i+=scrollY-l.baseY):o===wt?(r+=this.viewport.baseX-scrollX,i+=this.viewport.baseY-scrollY):l.el&&(r+=(l.el.scrollLeft-l.baseX)*l.zoom,i+=(l.el.scrollTop-l.baseY)*l.zoom),o=l.parent}let s={x:r,y:i};return this.chains.set(e,s),s}normalise(e,n){let r=this.chain(n);return{x:e.left+r.x,y:e.top+r.y,width:e.width,height:e.height}}scrollerFor(e){let n=this.scrollerOf.get(e);return n===void 0?void 0:this.scrollers.get(n)}ensureScroller(e,n,r,i){let a=this.scrollerOf.get(e),s=a===void 0?void 0:this.scrollers.get(a);return s?s.parent!==n&&(s.parent=n,this.changedScrollers.add(s.id),this.chains.clear()):(s=this.state(this.nextScroller++,e,n,r),this.scrollers.set(s.id,s),this.scrollerOf.set(e,s.id),this.changedScrollers.add(s.id)),s.zoom=r,s.clip=i,s}ensureClip(e,n,r,i,a){let s=this.clipOf.get(e),o=s===void 0?void 0:this.clips.get(s);if(o)return(o.parent!==n||o.scroller!==r||!vt(o.rect,i)||!ch(o.radii,a))&&(o.parent=n,o.scroller=r,o.rect=i,o.radii=a,this.changedClips.add(o.id)),o.id;let l=this.nextClip++;return this.clips.set(l,{id:l,el:e,parent:n,scroller:r,rect:i,radii:a}),this.clipOf.set(e,l),this.changedClips.add(l),l}clipRect(e){return this.clips.get(e)?.rect??null}clipScroller(e){return this.clips.get(e)?.scroller??Ue}shiftClip(e,n,r){let i=this.clips.get(e);i&&(i.rect={x:i.rect.x+n,y:i.rect.y+r,width:i.rect.width,height:i.rect.height},this.changedClips.add(e))}deltas(){let e=new Float32Array(this.scrollers.size*3);return this.fillDeltas(e),e}movedFrom(e){if(e.length!==this.scrollers.size*3)return!0;let n=scrollX,r=scrollY,i=this.viewport,a=0;for(let s of this.scrollers.values()){let o,l;if(s.id===Ue?(o=n-s.baseX,l=r-s.baseY):s.id===wt?(o=i.baseX-n,l=i.baseY-r):s.el?(o=(s.el.scrollLeft-s.baseX)*s.zoom,l=(s.el.scrollTop-s.baseY)*s.zoom):(o=0,l=0),e[a]!==s.id||e[a+1]!==Math.fround(o)||e[a+2]!==Math.fround(l))return!0;a+=3}return!1}fillDeltas(e){let n=scrollX,r=scrollY,i=this.viewport,a=0;for(let s of this.scrollers.values()){let o,l;s.id===Ue?(o=n-s.baseX,l=r-s.baseY):s.id===wt?(o=i.baseX-n,l=i.baseY-r):s.el?(o=(s.el.scrollLeft-s.baseX)*s.zoom,l=(s.el.scrollTop-s.baseY)*s.zoom):(o=0,l=0),e[a]=s.id,e[a+1]=o,e[a+2]=l,a+=3}}prune(){for(let[e,n]of this.scrollers)n.el&&!n.el.isConnected&&(this.scrollers.delete(e),this.scrollerOf.delete(n.el));for(let[e,n]of this.clips)n.el.isConnected||(this.clips.delete(e),this.clipOf.delete(n.el),this.changedClips.delete(e))}hasChanges(){return this.changedScrollers.size>0||this.changedClips.size>0}take(e){let n=[],r=[],i=e?this.scrollers.keys():this.changedScrollers.values();for(let s of i){let o=this.scrollers.get(s);o&&s!==Ue&&n.push({id:s,parent:o.parent})}let a=e?this.clips.keys():this.changedClips.values();for(let s of a){let o=this.clips.get(s);o&&r.push({id:s,parent:o.parent,scroller:o.scroller,rect:o.rect,radii:o.radii})}return this.changedScrollers.clear(),this.changedClips.clear(),{scrollers:n,clips:r}}}});function ec(t){let e=[],n=[];Ka(t,e,n);for(let r=0;r<n.length;r+=1){let i=n[r];i&&Ka(i,e,n)}return e}function Ka(t,e,n){for(let s of t.drafts)e.push(s);let r=[],i=[];Qa(t,i,r,n),r.length>1&&r.sort((s,o)=>s.z-o.z);let a=0;for(;a<r.length&&(r[a]?.z??0)<0;a+=1)Ql(r[a],e,n);for(let s of i)e.push(s);for(;a<r.length;a+=1)Ql(r[a],e,n)}function Ql(t,e,n){if(t.context){Ka(t,e,n);return}for(let r of t.drafts)e.push(r);Qa(t,e,null,n)}function Qa(t,e,n,r){for(let i of t.children){if(i.kind==="text"){for(let a of i.drafts)e.push(a);continue}if(i.state==="drawn"){if(i.top){r.push(i);continue}if(i.layered){n&&(n.push(i),i.context||ja(i,n));continue}for(let a of i.drafts)e.push(a);Qa(i,e,n,r)}}}function ja(t,e){for(let n of t.children)n.kind==="text"||n.state!=="drawn"||n.top||(n.layered?(e.push(n),n.context||ja(n,e)):ja(n,e))}function tc(t,e){let n=t.length;if(n===0)return;let r=Number.NEGATIVE_INFINITY,i=!0;for(let m=0;m<n;m+=1){let x=t[m]?.order??Number.NaN;if(!Number.isFinite(x)||Math.abs(x)>Zl||x<=r){i=!1;break}r=x}if(i)return;if(hi.length<n){let m=hi.length;for(;m<n;)m*=2;hi=new Int32Array(m),Jl=new Uint8Array(m)}let a=hi,s=Jl;a.fill(-1,0,n),s.fill(0,0,n);let o=dh;o.length=0;for(let m=0;m<n;m+=1){let x=t[m]?.order??Number.NaN;if(!Number.isFinite(x)||Math.abs(x)>Zl)continue;let b=0,p=o.length;for(;b<p;){let y=b+p>>1;(t[o[y]??0]?.order??0)<x?b=y+1:p=y}b>0&&(a[m]=o[b-1]??-1),o[b]=m}for(let m=o.length?o[o.length-1]??-1:-1;m>=0;m=a[m]??-1)s[m]=1;o.length=0;let l=(m,x)=>{m.order!==x&&(m.order=x,e(m))},c=(m,x,b,p)=>{let y=x-m;if(y<=0)return!0;let w,v;if(!Number.isFinite(b)&&!Number.isFinite(p))w=0,v=kr;else if(!Number.isFinite(b))w=p-kr*(y+1),v=kr;else if(!Number.isFinite(p))w=b,v=kr;else if(v=(p-b)/(y+1),w=b,v<uh)return!1;for(let h=0;h<y;h+=1){let M=t[m+h];M&&l(M,w+v*(h+1))}return!0},u=!0,f=-1,g=Number.NEGATIVE_INFINITY;for(let m=0;m<n&&u;m+=1){if(!s[m])continue;let x=t[m]?.order??0;u=c(f+1,m,g,x),f=m,g=x}if(u&&(u=c(f+1,n,g,Number.POSITIVE_INFINITY)),!u)for(let m=0;m<n;m+=1){let x=t[m];x&&l(x,(m+1)*kr)}}var kr,uh,Zl,hi,Jl,dh,nc=Be(()=>{"use strict";kr=1024,uh=1e-4,Zl=1e12,hi=new Int32Array(256),Jl=new Uint8Array(256),dh=[]});function hh(t){return t.kind==="box"?{kind:"box",key:t.key,owner:t.owner,order:t.order,scroller:t.scroller,clip:t.clip,opacity:t.opacity,rect:t.rect,radii:t.radii,fill:t.fill,border:t.border,borderColor:t.borderColor,shadows:t.shadows}:{kind:"bitmap",key:t.key,owner:t.owner,order:t.order,scroller:t.scroller,clip:t.clip,opacity:t.opacity,rect:t.rect,radii:t.radii,bitmap:t.res.bitmap,source:t.source}}function fh(t,e){if(t.kind!==e.kind||t.owner!==e.owner||t.order!==e.order||t.scroller!==e.scroller||t.clip!==e.clip||!Ze(t.opacity,e.opacity)||!Ze(t.rect.x,e.rect.x)||!Ze(t.rect.y,e.rect.y)||!Ze(t.rect.width,e.rect.width)||!Ze(t.rect.height,e.rect.height))return!1;let n=t.radii,r=e.radii;if(n!==r&&(!Ze(n[0],r[0])||!Ze(n[1],r[1])||!Ze(n[2],r[2])||!Ze(n[3],r[3])))return!1;if(t.kind==="bitmap"&&e.kind==="bitmap")return t.bitmap===e.res.bitmap&&Ze(t.source.x,e.source.x)&&Ze(t.source.y,e.source.y)&&Ze(t.source.width,e.source.width)&&Ze(t.source.height,e.source.height);if(t.kind==="box"&&e.kind==="box"){let i=t.fill,a=e.fill;if(i!==a&&(i[0]!==a[0]||i[1]!==a[1]||i[2]!==a[2]||i[3]!==a[3]))return!1;let s=t.borderColor,o=e.borderColor;if(s!==o&&(s[0]!==o[0]||s[1]!==o[1]||s[2]!==o[2]||s[3]!==o[3]))return!1;let l=t.border,c=e.border;if(l!==c&&(!Ze(l[0],c[0])||!Ze(l[1],c[1])||!Ze(l[2],c[2])||!Ze(l[3],c[3])))return!1;let u=t.shadows,f=e.shadows;if(u===f)return!0;if(u.length!==f.length)return!1;for(let g=0;g<u.length;g+=1){let m=u[g],x=f[g];if(m.x!==x.x||m.y!==x.y||m.blur!==x.blur||m.spread!==x.spread||m.color[0]!==x.color[0]||m.color[1]!==x.color[1]||m.color[2]!==x.color[2]||m.color[3]!==x.color[3])return!1}return!0}return!1}var fi,Ze,rc=Be(()=>{"use strict";nc();fi=class{constructor(e){this.store=e}store;live=new Map;sent=new Map;touched=new Map;retired=new Set;released=[];structural=!1;upserts=new Map;removes=new Set;adopt(e){let n=this.touched.get(e.key)??this.live.get(e.key);n&&!Number.isFinite(e.order)&&(e.order=n.order),this.touched.set(e.key,e),e.kind==="bitmap"&&this.store.acquire(e.res),(!n||!Number.isFinite(e.order))&&(this.structural=!0)}retire(e){this.touched.get(e.key)===e&&this.touched.delete(e.key),this.retired.add(e.key),e.kind==="bitmap"&&this.released.push(e.res)}markStructural(){this.structural=!0}touch(e){this.touched.set(e.key,e)}get pending(){return this.touched.size>0||this.retired.size>0||this.upserts.size>0||this.removes.size>0}commit(e){this.structural&&e&&tc(ec(e),n=>this.touched.set(n.key,n));for(let n of this.retired)this.touched.has(n)||!this.live.has(n)||(this.live.delete(n),this.upserts.delete(n),this.sent.delete(n)&&this.removes.add(n));for(let n of this.touched.values())this.live.set(n.key,n),this.emit(n);for(let n of this.released)this.store.release(n);this.touched.clear(),this.retired.clear(),this.released.length=0,this.structural=!1}ready(e){if(e.waiting.size===0)return;let n=[...e.waiting];e.waiting.clear();for(let r of n){let i=this.live.get(r);i&&i.kind==="bitmap"&&i.res===e&&this.emit(i)}}emit(e){if(!Number.isFinite(e.order))return;if(e.kind==="bitmap"&&e.res.state!=="ready"){e.res.state==="pending"&&e.res.waiting.add(e.key);return}let n=this.sent.get(e.key);if(n&&fh(n,e))return;let r=hh(e);this.sent.set(e.key,r),this.upserts.set(e.key,r),this.removes.delete(e.key)}take(){let e=this.upserts.size?[...this.upserts.values()]:[],n=this.removes.size?[...this.removes]:[];return this.upserts.clear(),this.removes.clear(),{upsert:e,remove:n}}clearSent(){this.sent.clear(),this.upserts.clear(),this.removes.clear()}};Ze=(t,e)=>Math.abs(t-e)<.001});function Za(t){if(On??=new OffscreenCanvas(1,1).getContext("2d",{willReadFrequently:!0}),!On)return!1;try{return On.clearRect(0,0,1,1),On.drawImage(t,0,0,1,1,0,0,1,1),On.getImageData(0,0,1,1),!0}catch{return On=void 0,!1}}function es(t,e){if(Ja(e)&&!gh(e)||t.crossOrigin!==null&&ph(e))return!0;let n=`${t.crossOrigin??""}|${e}`,r=pi.get(n);if(r!==void 0)return r;let i=Za(t);return pi.size>2048&&pi.clear(),pi.set(n,i),i}function gi(t){if(t.srcObject)return!0;let e=t.currentSrc||t.src;return e?Ja(e)||t.crossOrigin!==null:!1}function mi(t){return!lc.has(t)}function ic(t,e,n){if(!t)return e/2;switch(t){case"left":case"top":return 0;case"right":case"bottom":return e;case"center":return e/2}let r=/^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(t);if(r){let i=Number(r[3])*n;return Number(r[1])/100*e+(r[2]==="-"?-i:i)}return t.endsWith("%")?Number.parseFloat(t)/100*e:(Rt(t,e)??e/2)*(t.endsWith("px")?n:1)}function bi(t,e,n,r,i){let a=r.width,s=r.height;if(!(a>0&&s>0&&n.width>0&&n.height>0))return null;let o=n.width,l=n.height,c=Math.min(n.width/a,n.height/s),u=Math.max(n.width/a,n.height/s);switch(t){case"contain":o=a*c,l=s*c;break;case"cover":o=a*u,l=s*u;break;case"none":o=a*i,l=s*i;break;case"scale-down":{let v=Math.min(c,i);o=a*v,l=s*v;break}}let f,g;if(e==="50% 50%")f=n.x+(n.width-o)*.5,g=n.y+(n.height-l)*.5;else{let[v="50%",h="50%"]=xt(e," ");f=n.x+ic(v,n.width-o,i),g=n.y+ic(h,n.height-l,i)}let m=Math.max(n.x,f),x=Math.max(n.y,g),b=Math.min(n.x+n.width,f+o),p=Math.min(n.y+n.height,g+l);if(b<=m||p<=x)return null;let y=a/o,w=s/l;return{dest:{x:m,y:x,width:b-m,height:p-x},source:{x:(m-f)*y,y:(x-g)*w,width:(b-m)*y,height:(p-x)*w},object:{width:o,height:l}}}function Er(t,e,n,r){let i=Math.max(1,e.width*n),a=r?i/t.width:Math.min(1,i/t.width);return a=Math.min(a,ac/t.width,ac/t.height),{width:Math.max(1,Math.round(t.width*a)),height:Math.max(1,Math.round(t.height*a))}}function cc(t,e){let n=t.currentSrc||t.src,r=mh(n);return t.naturalWidth>0&&t.naturalHeight>0?{width:t.naturalWidth,height:t.naturalHeight,vector:r}:{width:Math.max(1,e.width),height:Math.max(1,e.height),vector:!0}}function xh(t,e,n){return t instanceof HTMLImageElement?t.naturalWidth===e&&t.naturalHeight===n:t instanceof HTMLVideoElement?t.videoWidth===e&&t.videoHeight===n:t.width===e&&t.height===n}async function pn(t,e,n){try{let r=await createImageBitmap(t,xh(t,e,n)?bh:{resizeWidth:e,resizeHeight:n,resizeQuality:"high",premultiplyAlpha:"premultiply"});return t instanceof HTMLImageElement||Za(r)?r:(r.close(),t instanceof HTMLCanvasElement&&lc.add(t),null)}catch{try{Nn?(Nn.width=e,Nn.height=n):(Nn=new OffscreenCanvas(e,n),sc=Nn.getContext("2d"));let r=sc;if(!r)return null;r.drawImage(t,0,0,e,n);let i=Vt(Nn);return Za(i)?i:(i.close(),null)}catch{return null}}}function Rr(t,e,n){let r=Dn.get(t);if(!r){if(Dn.size>=oc){for(let[s,o]of Dn)if(o.state!=="loading"&&(Dn.delete(s),Dn.size<oc))break}let i=new Image;Ja(t)||(i.crossOrigin="anonymous"),i.decoding="async";let a={image:i,state:"loading",waiting:new Map};r=a,Dn.set(t,a),i.src=t,i.decode().then(()=>{a.state=es(i,t)?"ready":"failed";for(let[s,o]of a.waiting)o(s);a.waiting.clear()},()=>{a.state="failed",a.waiting.clear()})}return r.state==="ready"?r.image:(r.state==="loading"&&r.waiting.set(e,n),null)}var pi,On,Ja,ph,gh,lc,ac,mh,Nn,sc,bh,oc,Dn,xi=Be(()=>{"use strict";fn();Pn();pi=new Map;Ja=t=>{if(t.startsWith("data:")||t.startsWith("blob:")||t.startsWith("/")&&!t.startsWith("//"))return!0;let e=typeof location<"u"?location.origin:"";if(e&&e!=="null"&&t.startsWith(e)){let n=t.charCodeAt(e.length);if(t.length===e.length||n===47||n===63||n===35)return!0}try{return new URL(t,location.href).origin===location.origin}catch{return!1}},ph=t=>/\.(?:jpe?g|png|webp|avif|gif)(?:[?#]|$)/i.test(t),gh=t=>/^data:image\/svg\+xml[;,]/i.test(t);lc=new WeakSet;ac=4096;mh=t=>/\.svgz?(\?|#|$)/i.test(t)||t.startsWith("data:image/svg");Nn=null,sc=null,bh={premultiplyAlpha:"premultiply"};oc=512,Dn=new Map});var yi,uc=Be(()=>{"use strict";xi();yi=class{constructor(e,n,r){this.store=e;this.onFrame=n;this.invalidate=r}store;onFrame;invalidate;bindings=new Map;next=1;resourceOf(e,n){let r=this.bindings.get(e);return r?(n&&(r.size=n),r.resume(),r.resource):null}add(e){let n=this.bindings.get(e);if(n)return()=>this.remove(e,n);let r=this.store.owned(`source|${this.next++}`),i=!1,a=[],s={element:e,resource:r,size:null,busy:!1,resume:()=>{},stop:()=>{i=!0;for(let l of a)l()}};this.bindings.set(e,s);let o=()=>{if(i||s.busy||r.state==="ready"&&r.refs===0)return;let l=e instanceof HTMLVideoElement?e:null,c=l?{width:l.videoWidth,height:l.videoHeight}:{width:e.width,height:e.height};if(!(c.width>0&&c.height>0)||(l?!gi(l)||l.readyState<2:!mi(e)))return;let u=s.size??c;s.busy=!0,pn(e,u.width,u.height).then(f=>{if(s.busy=!1,!f)return;if(i){f.close();return}let g=r.state==="ready"&&(r.width!==f.width||r.height!==f.height),m=r.state!=="ready";this.store.replace(r,f),(g||m)&&this.invalidate(e),this.onFrame()},()=>{s.busy=!1})};if(e instanceof HTMLVideoElement){if(typeof e.requestVideoFrameCallback=="function"){let c=0,u=()=>{i||(c=e.requestVideoFrameCallback(u),o())};c=e.requestVideoFrameCallback(u),a.push(()=>e.cancelVideoFrameCallback(c))}else{let c=0,u=()=>{c=0,!(i||e.paused||e.ended)&&(r.state==="ready"&&r.refs===0||(o(),c=requestAnimationFrame(u)))},f=()=>{!i&&!c&&!e.paused&&!e.ended&&(c=requestAnimationFrame(u))};s.resume=f,e.addEventListener("play",f),a.push(()=>{e.removeEventListener("play",f),cancelAnimationFrame(c)}),f()}let l=()=>o();e.addEventListener("seeked",l),e.addEventListener("loadeddata",l),a.push(()=>{e.removeEventListener("seeked",l),e.removeEventListener("loadeddata",l)})}else{let l=0,c=!0,u=()=>{l=0,!(i||!c)&&(r.state==="ready"&&r.refs===0||(o(),l=requestAnimationFrame(u)))};s.resume=()=>{!i&&c&&!l&&(l=requestAnimationFrame(u))};let f=typeof IntersectionObserver<"u"?new IntersectionObserver(g=>{c=g.some(m=>m.isIntersecting),c&&!l&&(r.state!=="ready"||r.refs>0)&&(l=requestAnimationFrame(u))}):null;f?.observe(e),a.push(()=>{f?.disconnect(),cancelAnimationFrame(l)}),l=requestAnimationFrame(u)}return o(),this.invalidate(e),()=>this.remove(e,s)}remove(e,n){this.bindings.get(e)===n&&(n.stop(),this.bindings.delete(e),this.store.drop(n.resource),this.invalidate(e))}dispose(){for(let e of this.bindings.values())e.stop();this.bindings.clear()}}});function vi(t){ns.set(t,(ns.get(t)??0)+1)}function fc(t,e,n,r){let i=`${ns.get(t)??0}|${e.color}|${e.fill}|${e.stroke}|${e.strokeWidth}|${e.opacity}|${Math.round(n*100)}|${Math.round(r*100)}`,a=dc.get(t);if(a&&a.signature===i)return a.markup;let s=t.cloneNode(!0),o=t.querySelectorAll("*"),l=s.querySelectorAll("*"),c=o.length+1,u=!1,f=!1;for(let m=0;m<o.length;m+=1){let x=o[m].localName;if(x==="use"){f=!0,u=!0;break}(x==="text"||x==="tspan"||x==="textPath"||x==="textpath")&&(u=!0)}for(let m=0;m<c;m+=1){let x=m===0?t:o[m-1],b=m===0?s:l[m-1];if(!x||!b||!(b instanceof SVGElement))continue;let p=m===0?e:getComputedStyle(x);if(p.display==="none"){b.setAttribute("display","none");continue}let y=m===0?"":x.getAttribute("style")??"";y&&!y.trimEnd().endsWith(";")&&(y+=";");let w=!f&&m>0&&x.childElementCount===0,v=p.getPropertyValue("fill");if(v&&(y+=`fill:${v};`),!w||v!=="none")for(let S of vh){let k=p.getPropertyValue(S);k&&(y+=`${S}:${k};`)}let h=p.getPropertyValue("stroke");if(h&&(y+=`stroke:${h};`),!w||h!=="none")for(let S of wh){let k=p.getPropertyValue(S);k&&(y+=`${S}:${k};`)}for(let S of yh){let k=p.getPropertyValue(S);k&&(y+=`${S}:${k};`)}let M=x.localName;if(M==="stop")for(let S of Sh){let k=p.getPropertyValue(S);k&&(y+=`${S}:${k};`)}else if(M==="feFlood"||M==="feflood"||M==="feDropShadow"||M==="fedropshadow")for(let S of Mh){let k=p.getPropertyValue(S);k&&(y+=`${S}:${k};`)}if(u)for(let S of kh){let k=p.getPropertyValue(S);k&&(y+=`${S}:${k};`)}if(m>0&&!x.hasAttribute("transform")){let S=p.transform;S!=="none"&&(y+=`transform:${S};transform-origin:${p.transformOrigin};transform-box:${p.transformBox};`)}b.setAttribute("style",y)}s.setAttribute("xmlns","http://www.w3.org/2000/svg"),s.setAttribute("width",`${n}`),s.setAttribute("height",`${r}`),s.removeAttribute("class"),ts??=new XMLSerializer;let g=ts.serializeToString(s);if(f||g.includes("url(")){let m=new Set;if(f)for(let x=0;x<l.length;x+=1){let b=l[x];if(b.localName!=="use")continue;let p=b.getAttribute("href")??b.getAttribute("xlink:href")??"";p.startsWith("#")&&m.add(p.slice(1))}if(g.includes("url("))for(let x of g.matchAll(Eh))x[1]&&m.add(x[1]);if(m.size){let x=[];for(let b of m){if(s.querySelector(`#${CSS.escape(b)}`))continue;let p=t.ownerDocument.getElementById(b);p&&p!==t&&!p.contains(t)&&x.push(p.cloneNode(!0))}if(x.length){let b=t.ownerDocument.createElementNS("http://www.w3.org/2000/svg","defs");for(let p of x)b.appendChild(p);s.insertBefore(b,s.firstChild),g=ts.serializeToString(s)}}}return dc.set(t,{signature:i,markup:g}),g}async function pc(t,e,n){let r=new Image;r.decoding="async",r.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(t)}`;try{await r.decode()}catch{return null}_n?(_n.width=e,_n.height=n):(_n=new OffscreenCanvas(e,n),hc=_n.getContext("2d"));let i=hc;return i?(i.drawImage(r,0,0,e,n),Vt(_n)):null}var yh,vh,wh,Sh,Mh,kh,ns,dc,ts,_n,hc,Eh,rs=Be(()=>{"use strict";Pn();yh=["opacity","color","clip-rule","paint-order","vector-effect","visibility","font-size"],vh=["fill-opacity","fill-rule"],wh=["stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","stroke-miterlimit"],Sh=["stop-color","stop-opacity"],Mh=["flood-color","flood-opacity"],kh=["font-family","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing"],ns=new WeakMap,dc=new WeakMap,ts=null,_n=null,hc=null;Eh=/url\(\s*["']?#([^"')\s]+)["']?\s*\)/g});function Si(t){return t.fontKey??`${t.font}|${t.letterSpacing}|${t.wordSpacing}|${t.stretch}|${t.caps}|${t.kerning}`}function ls(t){let e=0;for(let n=0;n<t.length;n+=1){let r=t.charCodeAt(n);if(r>=55296&&r<=56319&&n+1<t.length){let i=t.charCodeAt(n+1);i>=56320&&i<=57343&&(n+=1)}e+=1}return e}function Lr(t,e){let n=t.webkitTextFillColor||t.color,r=it(n);if(!r||r[3]<=0)return null;let i=Me(t.fontSize);if(!(i>0))return null;let a=t.fontStyle,s=a.startsWith("oblique")?"oblique":a,o=t.fontVariantCaps||"normal",l=t.fontStretch,c=Rh[l]??(l.endsWith("%")?"normal":l||"normal"),u=t.fontWeight,g=`${s} ${o==="small-caps"?"small-caps ":""}${u} ${i}px ${t.fontFamily}`,m=t.letterSpacing,x=m==="normal"?0:Me(m),b=t.wordSpacing,p=b==="normal"?0:Me(b),y=t.textAlign,w=y==="justify",v=t.whiteSpace,h=t.textTransform,M=t.direction==="rtl"?"rtl":"ltr",S=t.fontKerning||"auto",k=jl(t.textShadow),C=Number.parseFloat(t.tabSize)||8,P="";for(let F=0;F<e.length;F+=1){let _=e[F];F>0&&(P+=";"),P+=`${_.underline?"u":""}${_.overline?"o":""}${_.lineThrough?"s":""}${_.color}/${_.thickness}/${_.offset}`}let R="";for(let F=0;F<k.length;F+=1){let _=k[F];F>0&&(R+=","),R+=`${_[0]} ${_[1]} ${_[2]} ${_[3]}`}let I=`${g}|${x}|${p}|${c}|${o}|${S}`,G=`${g}|${n}|${M}|${x}|${p}|${c}|${o}|${S}|${R}|${P}`;return{font:g,size:i,color:n,direction:M,letterSpacing:x,wordSpacing:p,justify:w,align:y,whiteSpace:v,transform:h,stretch:c,caps:o,kerning:S,shadows:k,decorations:e,tabSize:C,key:G,fontKey:I}}function cs(){return is||(is=new OffscreenCanvas(1,1).getContext("2d")),is}function xc(t,e){t.font=e.font,t.fontKerning=e.kerning==="none"?"none":e.kerning==="normal"?"normal":"auto",t.fontStretch=e.stretch,e.caps!=="small-caps"&&(t.fontVariantCaps=e.caps),t.letterSpacing=`${e.letterSpacing}px`,t.wordSpacing=`${e.wordSpacing}px`}function Ar(t){let e=zn.get(t.font);if(e)return e;let n=cs(),r={ascent:t.size*.8,descent:t.size*.2,xHeight:t.size*.5};if(n){n.font=t.font,Mi="";let i=n.measureText("Hxg"),a=n.measureText("x"),s=i.fontBoundingBoxAscent,o=i.fontBoundingBoxDescent;r={ascent:Number.isFinite(s)&&s>0?s:i.actualBoundingBoxAscent||t.size*.8,descent:Number.isFinite(o)&&o>=0?o:i.actualBoundingBoxDescent||t.size*.2,xHeight:a.actualBoundingBoxAscent||t.size*.5}}if(zn.size>=512){let i=zn.keys().next().value;i!==void 0&&zn.delete(i)}return zn.set(t.font,r),r}function St(t,e){let n=cs();if(!n)return t.length*e.size*.5;let r=Si(e);Mi!==r&&(xc(n,e),Mi=r);let i=n.measureText(t).width;return wi()||e.letterSpacing===0?i:i+e.letterSpacing*ls(t)}function yc(){zn.clear(),Mi=""}function us(t){let e=[],n=null;for(let r=0;r<t.length;r+=1){let i=t[r];if(!(!i||i.width<=0||i.height<=0)){if(n&&Math.min(n.bottom,i.bottom)-Math.max(n.top,i.top)>Math.min(n.bottom-n.top,i.height)*.5){n.left=Math.min(n.left,i.left),n.right=Math.max(n.right,i.right),n.top=Math.min(n.top,i.top),n.bottom=Math.max(n.bottom,i.bottom);continue}n={left:i.left,right:i.right,top:i.top,bottom:i.bottom},e.push(n)}}return e}function Hn(t){return t<=32?t===32||t>=9&&t<=13:t===160||t===5760||t>=8192&&t<=8202||t===8232||t===8233||t===8239||t===8287||t===12288||t===65279}function Th(t){let e=[];for(let n=0;n<t.length;n+=1){let r=t.charCodeAt(n);if(!Hn(r)&&(e.push(n),r>=55296&&r<=56319)){let i=t.charCodeAt(n+1);i>=56320&&i<=57343&&(n+=1)}}return e}function vc(t,e,n,r,i){let a=e.data,s=n.length,o=new Array(s+1).fill(-1);if(o[0]=0,o[s]=a.length,s<=1)return o;let l=i==="pre"?Ch(a,n.length):null;if(l)return l;let c=Th(a),u=c.length,f=new Map,g=h=>{let M=0,S=s-1;for(;M<S;){let k=M+S+1>>1;(n[k]?.top??0)<=h?M=k:S=k-1}return M},m=h=>{let M=f.get(h);if(M!==void 0)return M;let S=c[h]??a.length,k=a.codePointAt(S)??0;t.setStart(e,S),t.setEnd(e,Math.min(a.length,S+(k>65535?2:1)));let C=t.getClientRects(),P=-1;for(let R=0;R<C.length;R+=1){let I=C[R];if(I&&I.height>0){P=g((I.top+I.bottom)/2);break}}return f.set(h,P),P},x=(h,M,S)=>{let k=M,C=u;if(k>=u)return u;let P=Math.min(u-1,Math.max(k,S));if(m(P)>=h){C=P;for(let R=1;;R*=2){let I=P-R;if(I<k)break;if(m(I)<h){k=I+1;break}C=I,P=I}}else{k=P+1;for(let R=1;;R*=2){let I=P+R;if(I>=u)break;if(m(I)>=h){C=I;break}k=I+1,P=I}}for(;k<C;){let R=k+C>>1;m(R)>=h?C=R:k=R+1}return k},b=u/s,p=!0;for(let h=1;h<r.length;h+=1)if(r[h]<=r[h-1]){p=!1;break}let y;if(p){y=[];let h=-1;for(let M=0;M<r.length;M+=1){let S=r[M];S>0&&S!==h&&(y.push(S),h=S),S+1<s&&S+1!==h&&(y.push(S+1),h=S+1)}}else{let h=new Set;for(let M of r)M>0&&h.add(M),M+1<s&&h.add(M+1);y=[...h].sort((M,S)=>M-S)}let w=0,v=0;for(let h of y){let M=w+Math.round(b*(h-v)),S=x(h,w,M);o[h]=S<u?c[S]??a.length:a.length,w=S,v=h}return o}function Ch(t,e){if(!t.includes(`
`))return null;let n=[],r=0;for(let i of t.split(`
`))i.length>0&&n.push(r),r+=i.length+1;return n.length!==e?null:(n.push(t.length),n)}function ds(t,e,n){t.setStart(e,n),t.setEnd(e,n+1);let r=t.getClientRects();for(let i=0;i<r.length;i+=1)if((r[i]?.width??0)>.5)return!0;return!1}function Ih(t){let e=!1;for(let n=0;n<t.length;n+=1){let r=t.charCodeAt(n);if(r===32){if(e)return!0;e=!0}else{if(r===9||r===10||r===13||r===12)return!0;e=!1}}return!1}function hs(t,e,n,r){let i=t,a=e.whiteSpace;a==="pre"||a==="pre-wrap"||a==="break-spaces"?((i.includes(`
`)||i.includes("\r"))&&(i=i.replace(/\r?\n/g,"")),i.includes("	")&&(i=Ph(i,e.tabSize))):(Ih(i)&&(i=i.replace(Bh," ")),!n&&i.startsWith(" ")&&(i=i.slice(1)));let o=i.length;for(;o>0&&Hn(i.charCodeAt(o-1));)o-=1;if(o<i.length&&(i=i.slice(0,o)),i.includes("\xAD")){let l=!r&&i.endsWith("\xAD");i=i.replaceAll("\xAD","")+(l?"-":"")}return gs(i,e.transform)}function Ph(t,e){let n="",r=0;for(let i of t)if(i==="	"){let a=e-r%e;n+=" ".repeat(a),r+=a}else n+=i,r+=1;return n}function Tr(t,e,n){if(St(t,e)<=n+.5)return t;let r=!1;for(let o=0;o<t.length;o+=1){let l=t.charCodeAt(o);if(l>=55296&&l<=56319){r=!0;break}}if(!r){let o=0,l=t.length;for(;o<l;){let c=o+l+1>>1;St(`${t.slice(0,c)}\u2026`,e)<=n+.5?o=c:l=c-1}return`${t.slice(0,o)}\u2026`}let i=[0];for(let o=0;o<t.length;o+=1){let l=t.charCodeAt(o);if(l>=55296&&l<=56319&&o+1<t.length){let c=t.charCodeAt(o+1);c>=56320&&c<=57343&&(o+=1)}i.push(o+1)}let a=0,s=i.length-1;for(;a<s;){let o=a+s+1>>1;St(`${t.slice(0,i[o])}\u2026`,e)<=n+.5?a=o:s=o-1}return`${t.slice(0,i[a])}\u2026`}function Gn(t,e){let n=Math.abs(t-1)<.01?1:Math.min(4,Math.max(.125,Math.round(t*8)/8));return e*n}function Sc(t){let e=Gn(t.zoom,t.dpr),n=Math.round(t.box.width/t.zoom*4),r=Math.round(t.box.height/t.zoom*4),i=wc(t);return`t|${t.text}|${t.style.key}|${e}|${n}x${r}|${i}|${t.fill?1:0}`}function ps(t){let{style:e,zoom:n}=t,r=Gn(n,t.dpr),i=t.box.width/n,a=t.box.height/n,s=Ar(e),o=a*(s.ascent/(s.ascent+s.descent||1)),l=0,c=0,u=0,f=0;for(let[S,k,C]of e.shadows)l=Math.max(l,C-S),c=Math.max(c,C+S),u=Math.max(u,C-k),f=Math.max(f,C+k);let g=e.size*.35,m=e.size*.3+u,x=e.size*.4+f;(i+g*2+l+c)*r>as&&(r=as/(i+g*2+l+c));let b=Math.ceil((g+l)*r),p=Math.ceil(m*r),y=wc(t),w=Math.max(1,b+Math.ceil(i*r+y)+Math.ceil((g+c)*r)),v=p+Math.round(o*r),h=Math.max(1,v+Math.ceil((a-o+x)*r));if(h>as)return null;let M=(b+y)/r;return{scale:r,width:i,height:a,left:b,phase:y,baseline:v,ascent:o,pixelWidth:w,pixelHeight:h,meta:{left:M,baseline:v,ascent:o,scale:r}}}function Mc(t,e,n,r,i,a,s){let{style:o}=e,{scale:l,width:c,baseline:u,pixelWidth:f,pixelHeight:g}=n,m=s&&o.shadows.length>0;m&&(t.save(),t.setTransform(1,0,0,1,0,0),t.beginPath(),t.rect(r,i,f,g),t.clip()),t.setTransform(l,0,0,l,r,i);let x=Si(o);(m||a!==x)&&(xc(t,o),t.textBaseline="alphabetic",t.textAlign="start",a=x),t.direction=o.direction,t.fillStyle=o.color;let b=n.meta.left,p=u/l,y=o.direction==="rtl",w=y?b+c:b,v=e.text,h=0;if(e.fill&&v.includes(" ")){let S=St(v,o),k=v.split(" ").length-1;c-S>.5&&k>0&&(h=(c-S)/k)}let M=S=>{if(h>0&&!wi()){Nh(t,v,o,w+S,p,h,y);return}if(h>0&&(t.wordSpacing=`${o.wordSpacing+h}px`),o.letterSpacing!==0&&!wi()&&!y){Dh(t,v,o,w+S,p);return}t.fillText(v,w+S,p)};if(o.shadows.length){for(let k=o.shadows.length-1;k>=0;k-=1){let C=o.shadows[k];C&&(t.shadowColor=C[3],t.shadowBlur=C[2]*l,t.shadowOffsetX=(C[0]+4096)*l,t.shadowOffsetY=C[1]*l,M(-4096))}t.shadowColor="transparent",t.shadowBlur=0,t.shadowOffsetX=0,t.shadowOffsetY=0}if(M(0),h>0&&wi()&&(t.wordSpacing=`${o.wordSpacing}px`),o.decorations.length){let S=Ar(o);for(let k of o.decorations){t.fillStyle=k.color;let C=k.thickness>0?k.thickness:Math.max(1/l,o.size/14),P=b;if(k.underline){let R=p+Math.max(1/l,o.size*.09)+k.offset;t.fillRect(P,ss(R,l),c,os(C,l))}k.overline&&t.fillRect(P,ss(p-S.ascent,l),c,os(C,l)),k.lineThrough&&t.fillRect(P,ss(p-S.xHeight/2-C/2,l),c,os(C,l))}}return m?(t.restore(),""):a}function kc(t,e){if(typeof OffscreenCanvas>"u")return null;let n=e??ps(t);if(!n)return null;gn?(gn.width=n.pixelWidth,gn.height=n.pixelHeight):(gn=new OffscreenCanvas(n.pixelWidth,n.pixelHeight),gc=gn.getContext("2d"));let r=gc;return!gn||!r?null:(Mc(r,t,n,0,0,"",!1),{image:Vt(gn),meta:n.meta})}function Ec(t,e,n){if(typeof OffscreenCanvas>"u"||!t.length)return null;mn?(mn.width=e,mn.height=n):(mn=new OffscreenCanvas(e,n),mc=mn.getContext("2d"));let r=mc;if(!mn||!r)return null;let i=t.length>1?[...t].sort(Oh):t,a="";for(let s=0;s<i.length;s+=1){let o=i[s];a=Mc(r,o.run,o.layout,o.x,o.y,a,!0)}return Vt(mn)}function Oh(t,e){let n=Si(t.run.style),r=Si(e.run.style);if(n!==r)return n<r?-1:1;let i=t.run.style.key,a=e.run.style.key;return i<a?-1:i>a?1:0}function Nh(t,e,n,r,i,a,s){let o=e.split(" "),l=St(" ",n)+a,c=r;for(let u of o){u&&t.fillText(u,c,i);let f=St(u,n)+l;c+=s?-f:f}}function Dh(t,e,n,r,i){let a=bc?Array.from(bc.segment(e),o=>o.segment):[...e],s=r;for(let o of a)t.fillText(o,s,i),s+=St(o,n)}function ki(t,e,n,r,i){let a=e/r.scale,s=t.x-r.left*e,o=t.y+r.ascent*e-r.baseline*a;return Math.abs(e-1)<.01&&(s=Math.round(s*n)/n,o=Math.round((t.y+r.ascent)*n)/n-r.baseline/r.scale),{x:s,y:o,width:i.width*a,height:i.height*a}}function gs(t,e){switch(e){case"uppercase":return t.toUpperCase();case"lowercase":return t.toLowerCase();case"capitalize":return t.replace(/(^|[\s\p{P}])(\p{Ll})/gu,(n,r,i)=>r+i.toUpperCase());default:return t}}var Rh,is,Mi,Lh,Ah,wi,zn,Bh,fs,Fh,wc,gn,gc,mn,mc,as,ss,os,bc,Ei=Be(()=>{"use strict";Cn();fn();Pn();Rh={"50%":"ultra-condensed","62.5%":"extra-condensed","75%":"condensed","87.5%":"semi-condensed","100%":"normal","112.5%":"semi-expanded","125%":"expanded","150%":"extra-expanded","200%":"ultra-expanded"};is=null,Mi="";Lh=()=>{let t=cs();return!!t&&"letterSpacing"in t&&"wordSpacing"in t},Ah=null,wi=()=>Ah??=Lh(),zn=new Map;Bh=/[\t\n\r\f ]+/g;fs=t=>{for(let e=0;e<t.length;e+=1)if(!Hn(t.charCodeAt(e)))return!0;return!1};Fh=(t,e)=>{let n=t*e;return Math.round((n-Math.floor(n))*4)/4},wc=t=>t.subpixel!==!1&&Math.abs(t.zoom-1)<.01?Fh(t.box.x,t.dpr):0;gn=null,gc=null,mn=null,mc=null,as=8192;ss=(t,e)=>Math.round(t*e)/e,os=(t,e)=>Math.max(1,Math.round(t*e))/e;bc=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null});function Pc(t,e,n,r,i,a,s,o,l){if(!(r>0&&i>0))return null;let c=xt(n,",");if(!c.length)return null;let u=e.backgroundSize,f=e.backgroundPositionX,g=e.backgroundPositionY,m=e.backgroundRepeat,x=e.backgroundOrigin,b=e.backgroundClip,p=Vn(u),y=Vn(f),w=Vn(g),v=Vn(m),h=Vn(x),M=Vn(b),S=[],k="",C=!1,P=!0;for(let z=0;z<c.length;z+=1){let $=c[z]??"none",ae=Wn(M,z)||"border-box";if($==="none"||ae==="text")continue;let ue=null,he=null,Re=_h.exec($);if(Re){if(ue=(Re[1]??Re[2]??Re[3]??"").replace(/\\(.)/g,"$1").trim(),!ue||(he=Rr(ue,t,l),!he))continue;k+=`${he.naturalWidth}x${he.naturalHeight};`,P=!1}else if(Ic.test($))$.startsWith("repeating-")&&(P=!1);else continue;let Ye=Wn(h,z)||"padding-box";(Ye==="content-box"||ae==="content-box")&&(C=!0),S.push({text:$,url:ue,image:he,size:Wn(p,z)||"auto",x:Wn(y,z)||"0%",y:Wn(w,z)||"0%",repeat:Wn(v,z)||"repeat",origin:Ye,clip:ae})}if(!S.length)return null;let R=s===1?r:r/s,I=s===1?i:i/s,G=s===1?a[0]:a[0]/s,F=s===1?a[1]:a[1]/s,_=s===1?a[2]:a[2]/s,V=s===1?a[3]:a[3]/s,ne=C?Me(e.paddingTop):0,oe=C?Me(e.paddingRight):0,Ae=C?Me(e.paddingBottom):0,we=C?Me(e.paddingLeft):0,q=Gn(s,o);if(P){let z=Math.max(R,I);z*q>Lc&&(q=Lc/z)}R*I*q*q>Rc&&(q=Math.sqrt(Rc/(R*I))),q=Math.min(q,4096/R,4096/I);let ie=C?`${ne},${oe},${Ae},${we}`:"";return{key:`bg|${n}|${k}|${u}|${f}|${g}|${m}|${x}|${b}|${Math.round(R*4)}|${Math.round(I*4)}|${G},${F},${_},${V}|${ie}|${q.toFixed(3)}`,draw:()=>{let z=Math.max(1,Math.ceil(R*q)),$=Math.max(1,Math.ceil(I*q));Un?(Un.width=z,Un.height=$):(Un=new OffscreenCanvas(z,$),Ac=Un.getContext("2d"));let ae=Un,ue=Ac;if(!ue)return null;ue.scale(q,q);for(let he=S.length-1;he>=0;he-=1){let Re=S[he];Re&&Hh(ue,Re,Tc(Re.origin,R,I,G,F,_,V,ne,oe,Ae,we),Tc(Re.clip,R,I,G,F,_,V,ne,oe,Ae,we),q)}return Vt(ae)}}}function Ai(t,e){let n=t.split(" ");if(n.length===2){let i=Rt(n[1]??"",e)??0;return n[0]==="right"||n[0]==="bottom"?e-i:i}switch(t){case"left":case"top":return 0;case"right":case"bottom":return e;case"center":return e/2}let r=/^calc\(\s*(-?[\d.]+)%\s*([+-])\s*(-?[\d.]+)px\s*\)$/.exec(t);return r?Number(r[1])/100*e+(r[2]==="-"?-1:1)*Number(r[3]):Rt(t,e)??0}function zh(t,e,n){if(t==="cover"||t==="contain"){if(!n)return{width:e.width,height:e.height};let o=t==="cover"?Math.max(e.width/n.width,e.height/n.height):Math.min(e.width/n.width,e.height/n.height);return{width:n.width*o,height:n.height*o}}let[r="auto",i="auto"]=t.split(" "),a=r==="auto"?null:Rt(r,e.width),s=i==="auto"?null:Rt(i,e.height);return n?a===null&&s===null?{width:n.width,height:n.height}:(a===null&&(a=(s??0)*n.width/n.height),s===null&&(s=a*n.height/n.width),{width:a,height:s}):{width:a??e.width,height:s??e.height}}function Hh(t,e,n,r,i){if(r.width<=0||r.height<=0)return;let a=e.image?{width:e.image.naturalWidth||1,height:e.image.naturalHeight||1}:null,s=zh(e.size,n,a);if(!(s.width>0&&s.height>0))return;let o=n.x+Ai(e.x,n.width-s.width),l=n.y+Ai(e.y,n.height-s.height),[c,u]=Gh(e.repeat);if(t.save(),t.beginPath(),t.rect(r.x,r.y,r.width,r.height),t.clip(),!c&&!u){e.image?t.drawImage(e.image,o,l,s.width,s.height):(t.translate(o,l),Bc(t,e.text,s.width,s.height)),t.restore();return}let f=e.image,g=a?.width??1,m=a?.height??1;if(!f){if(g=Math.max(1,Math.round(s.width*i)),m=Math.max(1,Math.round(s.height*i)),$t?($t.width=g,$t.height=m):($t=new OffscreenCanvas(g,m),Ri=$t.getContext("2d")),!Ri){t.restore();return}Ri.scale(g/s.width,m/s.height),Bc(Ri,e.text,s.width,s.height),f=$t}let x=t.createPattern(f,c&&u?"repeat":c?"repeat-x":"repeat-y");x&&(x.setTransform(new DOMMatrix().translateSelf(o,l).scaleSelf(s.width/g,s.height/m)),t.fillStyle=x,t.fillRect(r.x,r.y,r.width,r.height)),t.restore(),!e.image&&$t&&($t.width=0,$t.height=0)}function Gh(t){switch(t){case"no-repeat":return[!1,!1];case"repeat-x":return[!0,!1];case"repeat-y":return[!1,!0]}let[e="repeat",n=e]=t.split(" ");return[e!=="no-repeat",n!=="no-repeat"]}function Ss(t){let e=/^(-?[\d.]+(?:e-?\d+)?)(deg|rad|grad|turn)?$/i.exec(t);if(!e)return null;let n=Number(e[1]);switch((e[2]??"deg").toLowerCase()){case"rad":return n;case"grad":return n*Math.PI/200;case"turn":return n*Math.PI*2;default:return n*Math.PI/180}}function Uh(t,e){if(t.endsWith("%"))return Number.parseFloat(t)/100;if(t.endsWith("px"))return e>0?Number.parseFloat(t)/e:0;let n=Ss(t);if(n!==null&&/[a-z]$/i.test(t))return n/(Math.PI*2);let r=Number.parseFloat(t);return Number.isFinite(r)&&r===0?0:null}function ms(t,e){let n=[];for(let r of t){let i=xt(r," "),a=[];for(;i.length>1&&Ti.test(i[i.length-1]??"");)a.unshift(i.pop()??"");if(i.length===1&&Ti.test(i[0]??""))continue;let s=it(i.join(" "));if(s){a.length||n.push({color:s,pos:null});for(let o of a)n.push({color:s,pos:Uh(o,e)})}}return n}function bs(t){if(!t.length)return[];let e=t[0],n=t[t.length-1];e&&e.pos===null&&(e.pos=0),n&&n.pos===null&&(n.pos=1);let r=Number.NEGATIVE_INFINITY;for(let a of t)a.pos!==null&&(a.pos=Math.max(a.pos,r),r=a.pos);let i=0;for(let a=1;a<t.length;a+=1)if(t[a]?.pos!==null){let s=t[i]?.pos??0,o=t[a]?.pos??s;for(let l=i+1;l<a;l+=1){let c=t[l];c&&(c.pos=s+(o-s)*(l-i)/(a-i))}i=a}return t.map(a=>({color:a.color,pos:a.pos??0}))}function xs(t,e,n){let r=t[0]?.pos??0,a=(t[t.length-1]?.pos??0)-r;if(!(a>1e-6))return t;let s=Math.floor((e-r)/a),o=Math.ceil((n-r)/a),l=[];for(let c=s;c<=o&&l.length<2048;c+=1)for(let u of t)l.push({color:u.color,pos:u.pos+c*a});return l}function Cc([t,e,n]){let r=ys(t),i=ys(e),a=ys(n),s=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*a),o=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*a),l=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*a);return[.2104542553*s+.793617785*o-.0040720468*l,1.9779984951*s-2.428592205*o+.4505937099*l,.0259040371*s+.7827717662*o-.808675766*l]}function Vh([t,e,n]){let r=(t+.3963377774*e+.2158037573*n)**3,i=(t-.1055613458*e-.0638541728*n)**3,a=(t-.0894841775*e-1.291485548*n)**3;return[vs(4.0767416621*r-3.3077115913*i+.2309699292*a),vs(-1.2684380046*r+2.6097574011*i-.3413193965*a),vs(-.0041960863*r-.7034186147*i+1.707614701*a)]}function $h(t,e,n){let r=t[3],i=e[3],a=r+(i-r)*n;return a<=0?[0,0,0,0]:[(t[0]*r+(e[0]*i-t[0]*r)*n)/a,(t[1]*r+(e[1]*i-t[1]*r)*n)/a,(t[2]*r+(e[2]*i-t[2]*r)*n)/a,a]}function qh(t,e,n,r,i){let a=e+(r-e)*i;if(a<=0)return[0,0,0,0];let[s,o,l]=Vh([(t[0]*e+(n[0]*r-t[0]*e)*i)/a,(t[1]*e+(n[1]*r-t[1]*e)*i)/a,(t[2]*e+(n[2]*r-t[2]*e)*i)/a]);return[s,o,l,a]}function ws(t,e,n,r,i){let a=r-n||1,s=o=>Math.min(1,Math.max(0,(o-n)/a));for(let o=0;o<e.length;o+=1){let l=e[o];if(!l)continue;t.addColorStop(s(l.pos),Ur(l.color));let c=e[o+1];if(!c||c.pos<=l.pos||Xh(l.color,c.color)||l.pos<n&&c.pos<n||l.pos>r&&c.pos>r)continue;let u=c.pos-l.pos;if(i){let f=Cc(l.color),g=Cc(c.color),m=l.color[3],x=c.color[3];for(let b=1;b<Li;b+=1){let p=b/Li;t.addColorStop(s(l.pos+u*p),Ur(qh(f,m,g,x,p)))}}else for(let f=1;f<Li;f+=1){let g=f/Li;t.addColorStop(s(l.pos+u*g),Ur($h(l.color,c.color,g)))}}}function Yh(t){let e=t.indexOf("in");if(e<0)return!1;let n=t[e+1]??"",r=e+2;return t[r+1]==="hue"&&(r+=2),t.splice(e,r-e),n==="oklab"||n==="oklch"}function Bc(t,e,n,r){let i=Ic.exec(e);if(!i)return;let a=!!i[1],s=i[2],o=e.slice(i[0].length,e.lastIndexOf(")")),l=xt(o,","),c=xt(l[0]??""," "),u=Wh.has(c[0]??"")||Ti.test(c[0]??""),f=u?c:[],g=u?l.slice(1):l,m=Yh(f);if(s==="linear"){let te=Math.PI;if(f[0]==="to"){let Ie=new Set(f.slice(1)),Pe=Ie.has("right")?1:Ie.has("left")?-1:0,st=Ie.has("bottom")?1:Ie.has("top")?-1:0;Pe&&st?te=Math.atan2(Pe*r,-(st*n)):te=Pe>0?Math.PI/2:Pe<0?-Math.PI/2:st<0?0:Math.PI}else f[0]&&(te=Ss(f[0])??Math.PI);let z=Math.sin(te),$=Math.cos(te),ae=Math.abs(n*z)+Math.abs(r*$),ue=bs(ms(g,ae));if(!ue.length)return;a&&(ue=xs(ue,0,1));let he=ue[0]?.pos??0,Re=ue[ue.length-1]?.pos??1;Re-he<1e-6&&(Re=he+1e-6);let Ye=n/2,Je=r/2,xe=Ie=>[Ye+z*ae*(Ie-.5),Je-$*ae*(Ie-.5)],[Te,Fe]=xe(he),[Ke,rt]=xe(Re),Qe=t.createLinearGradient(Te,Fe,Ke,rt);ws(Qe,ue,he,Re,m),t.fillStyle=Qe,t.fillRect(0,0,n,r);return}let x=f.indexOf("at"),b=n/2,p=r/2;if(x>=0){let[te="center",z="center"]=f.slice(x+1);(te==="top"||te==="bottom"||z==="left"||z==="right")&&([te,z]=[z,te]),b=Ai(te,n),p=Ai(z,r)}let y=x>=0?f.slice(0,x):f;if(s==="conic"){let te=y.indexOf("from"),z=te>=0?Ss(y[te+1]??"0")??0:0,$=bs(ms(g,1));if(!$.length)return;a&&($=xs($,0,1));let ae=t.createConicGradient(z-Math.PI/2,b,p);ws(ae,$,0,1,m),t.fillStyle=ae,t.fillRect(0,0,n,r);return}let w=[],v=!1,h=!1,M="farthest-corner";for(let te=0;te<y.length;te+=1){let z=y[te];z==="circle"?v=!0:z==="ellipse"?h=!0:z.startsWith("closest-")||z.startsWith("farthest-")?M=z:Ti.test(z)&&w.push(z)}let S=v||!h&&w.length===1,k=Math.abs(b),C=Math.abs(n-b),P=Math.abs(p),R=Math.abs(r-p),I=Math.min(k,C),G=Math.min(P,R),F=Math.max(k,C),_=Math.max(P,R),V,ne;if(w.length)V=Rt(w[0]??"0",n)??0,ne=S?V:Rt(w[1]??w[0]??"0",r)??V;else{let te=M.endsWith("side"),z=M.startsWith("closest")?I:F,$=M.startsWith("closest")?G:_;S?(V=ne=te?Math.min(z,$):Math.hypot(z,$),te&&M.startsWith("farthest")&&(V=ne=Math.max(z,$))):te?(V=z,ne=$):(V=z*Math.SQRT2,ne=$*Math.SQRT2)}V=Math.max(V,.001),ne=Math.max(ne,.001);let oe=bs(ms(g,V));if(!oe.length)return;for(let te of oe)te.pos=Math.max(0,te.pos);if(a){let te=-b/V,z=(n-b)/V,$=-p/ne,ae=(r-p)/ne,ue=Math.max(Math.hypot(te,$),Math.hypot(te,ae),Math.hypot(z,$),Math.hypot(z,ae));oe=xs(oe,0,ue)}let Ae=oe[0]?.pos??0,we=oe[oe.length-1]?.pos??1;we-Ae<1e-6&&(we=Ae+1e-6);let q=t.createRadialGradient(b,p,Ae*V,b,p,we*V);ws(q,oe,Ae,we,m);let ie=ne/V;t.save(),t.translate(0,p),t.scale(1,ie),t.translate(0,-p),t.fillStyle=q,t.fillRect(0,p-p/ie,n,r/ie),t.restore()}var _h,Ic,Rc,Lc,Wn,Un,Ac,$t,Ri,Vn,Tc,Wh,Ti,ys,vs,Li,Xh,Fc=Be(()=>{"use strict";Cn();fn();xi();Pn();Ei();_h=/^url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([^)]*))\s*\)$/,Ic=/^(repeating-)?(linear|radial|conic)-gradient\(/,Rc=4*1024*1024,Lc=384,Wn=(t,e)=>t[e]??t[e%Math.max(1,t.length)]??"",Un=null,Ac=null,$t=null,Ri=null,Vn=t=>t.includes(",")?xt(t,","):[t],Tc=(t,e,n,r,i,a,s,o,l,c,u)=>{if(t==="border-box")return{x:0,y:0,width:e,height:n};let f=t==="content-box"?r+o:r,g=t==="content-box"?i+l:i,m=t==="content-box"?a+c:a,x=t==="content-box"?s+u:s;return{x,y:f,width:Math.max(0,e-g-x),height:Math.max(0,n-f-m)}};Wh=new Set(["to","at","from","in","circle","ellipse","closest-side","closest-corner","farthest-side","farthest-corner"]),Ti=/^-?[\d.]+(?:e-?\d+)?(deg|rad|grad|turn|px|%)?$/i;ys=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4,vs=t=>t<=.0031308?t*12.92:1.055*Math.max(0,t)**(1/2.4)-.055;Li=8,Xh=(t,e)=>t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3]});function zc(t,e){try{return t.matches(e)}catch{return!1}}function of(t,e){if(t===e)return!0;if(t.owner!==e.owner||t.flow.scroller!==e.flow.scroller||t.flow.clip!==e.flow.clip||t.abs.scroller!==e.abs.scroller||t.abs.clip!==e.abs.clip||t.fixed.scroller!==e.fixed.scroller||t.fixed.clip!==e.fixed.clip||Math.abs(t.opacity-e.opacity)>=1e-4||Math.abs(t.zoom-e.zoom)>=1e-4||t.flexItem!==e.flexItem)return!1;if(t.decorations!==e.decorations){if(t.decorations.length!==e.decorations.length)return!1;for(let n=0;n<t.decorations.length;n+=1){let r=t.decorations[n],i=e.decorations[n];if(r.underline!==i.underline||r.overline!==i.overline||r.lineThrough!==i.lineThrough||r.color!==i.color||r.thickness!==i.thickness||r.offset!==i.offset)return!1}}return t.ellipsis===e.ellipsis||!!t.ellipsis&&!!e.ellipsis&&t.ellipsis.left===e.ellipsis.left&&t.ellipsis.right===e.ellipsis.right}function Ls(t){let e=1;for(let n=t.parentElement;n;n=n.parentElement){let r=getComputedStyle(n);e*=qa(r.transform,r.scale,r.zoom)}return e}function Vc(t,e=Ls(t)){let n={scroller:Ue,clip:0};return{owner:0,flow:n,abs:n,fixed:Wc,opacity:1,zoom:e,decorations:Uc,ellipsis:null,flexItem:!1}}function lf(t){if(t.shadowRoot)return t.shadowRoot.childNodes;if(t instanceof HTMLSlotElement){let e=t.assignedNodes({flatten:!0});return e.length?e:t.childNodes}return t.childNodes}function $c(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n+=1)if(t[n].key!==e[n].key)return!1;return!0}function cf(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n+=1){let r=t[n],i=e[n];if(r.kind!==i.kind)return!1;if(r.kind==="element"){if(r!==i)return!1}else if(i.kind==="text"&&(r.node!==i.node||!$c(r.drafts,i.drafts)))return!1}return!0}function uf(t){let n=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,{acceptNode:r=>fs(r.data)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}).nextNode();return n instanceof Text?n:null}function Hc(t,e){let n="",r=t;for(;r>0;)r-=1,n=String.fromCharCode(97+r%26)+n,r=Math.floor(r/26);return e?n.toUpperCase():n}function Gc(t,e){if(t<=0||t>=4e3)return`${t}`;let n=[[1e3,"m"],[900,"cm"],[500,"d"],[400,"cd"],[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]],r="",i=t;for(let[a,s]of n)for(;i>=a;)r+=s,i-=a;return e?r.toUpperCase():r}function df(t){let e=t.parentElement;if(t instanceof HTMLLIElement&&t.hasAttribute("value"))return t.value;if(!e)return 1;let n=[...e.children].filter(a=>a.tagName==="LI"),r=e instanceof HTMLOListElement&&e.reversed,i=e instanceof HTMLOListElement&&e.hasAttribute("start")?e.start:r?n.length:1;for(let a of n){if(a instanceof HTMLLIElement&&a.hasAttribute("value")&&(i=a.value),a===t)return i;i+=r?-1:1}return i}function hf(t,e){switch(e){case"disc":return"\u2022";case"circle":return"\u25E6";case"square":return"\u25AA";case"disclosure-closed":return"\u25B8";case"disclosure-open":return"\u25BE"}if(e.startsWith('"')||e.startsWith("'"))return e.slice(1,-1);let n=df(t);switch(e){case"decimal-leading-zero":return`${n<10&&n>=0?"0":""}${n}.`;case"lower-alpha":case"lower-latin":return`${Hc(n,!1)}.`;case"upper-alpha":case"upper-latin":return`${Hc(n,!0)}.`;case"lower-roman":return`${Gc(n,!1)}.`;case"upper-roman":return`${Gc(n,!0)}.`;default:return`${n}.`}}function ff(t,e,n){let r=[];for(let i of t.split(/\r?\n/)){if(!i){r.push("");continue}let a="";for(let s of i.split(/(?<=\s)/)){let o=a+s;a&&St(o.trimEnd(),e)>n?(r.push(a.trimEnd()),a=s):a=o}if(r.push(a.trimEnd()),r.length>500)break}return r}var Kh,jh,Qh,Zh,Jh,Wc,Uc,Ms,ks,Ci,Oc,ef,Nc,Dc,_c,Bi,Cr,Es,Rs,tf,nf,rf,$n,af,sf,Ii,qc=Be(()=>{"use strict";Cn();Fc();fn();Ya();xi();rs();Ei();Kh=new Set(["SCRIPT","STYLE","LINK","META","TITLE","HEAD","BASE","NOSCRIPT","TEMPLATE","SOURCE","TRACK","PARAM","AREA","MAP","DATALIST","BR","WBR","AUDIO","OPTION","OPTGROUP"]),jh=new Set(["checkbox","radio","range","color","file","hidden","image"]),Qh=new Set(["button","submit","reset"]),Zh=new Set(["DIV","SPAN","P","A","LI","UL","OL","SECTION","ARTICLE","HEADER","FOOTER","NAV","MAIN","ASIDE","H1","H2","H3","H4","H5","H6","BUTTON","LABEL","STRONG","EM","B","I","SMALL","FORM","TABLE","THEAD","TBODY","TFOOT","TR","TD","TH","FIGURE","FIGCAPTION","DL","DT","DD","PRE","CODE","BLOCKQUOTE","HR","BODY","HTML"]),Jh=[.5,.5,.5,.18],Wc={scroller:wt,clip:0},Uc=[],Ms={x:0,y:0,width:0,height:0},ks=t=>!!t&&t!=="none",Ci=1e7,Oc="data-lg-labels",ef="data-lg-ink",Nc="data-lg-lifted",Dc=1024,_c=512,Bi=1,Cr={key:"",bitmap:0,state:"pending",width:0,height:0,refs:0,waiting:new Set,owned:!0,keep:!1,meta:null,generation:0},Es={...Cr,state:"failed",waiting:new Set},Rs=0,tf=1,nf=2,rf=t=>t===0?Rs:4+t*2,$n=t=>3+t*2,af=t=>t.nodeType===1,sf=t=>t.nodeType===3;Ii=class{constructor(e,n,r,i,a){this.root=e;this.frames=n;this.store=r;this.ledger=i;this.host=a}root;frames;store;ledger;host;records=new Map;labelHosts=new Set;forms=new Set;keys=new WeakMap;textCache=new Map;pendingText=new Map;nextSheet=1;nextKey=1;range=document.createRange();lifted=[];snapshots=new WeakMap;currentRadii=null;draftBase={owner:0,scroller:0,clip:0,opacity:1};rootZoom=1;dpr=1;epoch=0;bumpEpoch(){this.epoch+=1,this.textCache.clear()}refreshCull(){let e=this.frames.scrollers.get(Ue),n=this.frames.scrollers.get(wt);if(e){let r=this.frames.chain(Ue),i=innerWidth,a=innerHeight;e.cull=dt({x:r.x,y:r.y,width:i,height:a},i,a)}n&&(n.cull=dt({x:0,y:0,width:innerWidth,height:innerHeight},innerWidth/4,innerHeight/4))}liftTargets(e){if(this.host.surfaces)for(let n of this.host.surfaces())!n.isConnected||this.labelHosts.has(n)||this.host.surfaceOf(n)?.labelsInGlass&&this.labelHosts.add(n);for(let n of this.labelHosts){if(!n.isConnected){this.labelHosts.delete(n);continue}for(let r=0;r<e.length;r+=1){let i=e[r];if(n.contains(i)||i.contains(n)){this.lift(n);break}}}}begin(e,n){this.dpr=devicePixelRatio||1,this.frames.begin(),this.liftTargets(e);let r=this.frames.scrollers.get(Ue),i=this.frames.scrollers.get(wt);if(n||r&&!r.cull||i&&!i.cull){if(r&&(n||!r.cull)){let a=this.frames.chain(Ue),s=innerWidth,o=innerHeight;r.cull=dt({x:a.x,y:a.y,width:s,height:o},s,o)}i&&(n||!i.cull)&&(i.cull=dt({x:0,y:0,width:innerWidth,height:innerHeight},innerWidth/4,innerHeight/4))}}end(){this.pendingText.clear();for(let{host:e,attribute:n}of this.lifted)e.setAttribute(n,""),e.removeAttribute(Nc);this.lifted=[]}flushText(){if(!this.pendingText.size)return;let e=[],n=[];for(let r of this.pendingText.values()){let i=r.waiters,a=0;for(let s=0;s<i.length;s+=1){let o=i[s];o.draft.res===Cr&&(a!==s&&(i[a]=o),a+=1)}i.length=a,a!==0&&(r.layout.pixelWidth<=Dc&&r.layout.pixelHeight<=_c?n.push(r):e.push(r))}this.pendingText.clear(),n.length===1&&e.push(n.pop());for(let r of e){let i=kc(r.run,r.layout);if(!i){this.discardPending(r);continue}let a=this.store.putSync(r.cacheKey,i.image);a.meta=i.meta;let s={x:0,y:0,width:a.width,height:a.height};for(let{draft:o}of r.waiters)o.res=a,o.source=s,this.ledger.adopt(o)}if(n.length){n.sort((c,u)=>u.layout.pixelHeight-c.layout.pixelHeight);let r=(c,u,f)=>{if(!c.length)return;let g=Ec(c,u,f);if(!g){for(let{group:x}of c)this.discardPending(x);return}let m=this.store.putSync(`ts|${this.epoch}|${this.nextSheet++}`,g);for(let{group:x,x:b,y:p}of c){let y={x:b,y:p,width:x.layout.pixelWidth,height:x.layout.pixelHeight};this.textCache.set(x.cacheKey,{res:m,source:y,meta:x.layout.meta});for(let{draft:w}of x.waiters)w.res=m,w.source=y,this.ledger.adopt(w)}},i=[],a=0,s=0,o=0,l=0;for(let c of n){let u=c.layout.pixelWidth,f=c.layout.pixelHeight;a>0&&a+u>Dc&&(s+=o+Bi,a=0,o=0),s+f>_c&&i.length>0&&(r(i,l,s+o),i=[],a=0,s=0,o=0,l=0),i.push({group:c,run:c.run,layout:c.layout,x:a,y:s}),a+=u+Bi,a-Bi>l&&(l=a-Bi),f>o&&(o=f)}if(i.length&&r(i,l,s+o),this.textCache.size>1024)for(let[c,u]of this.textCache)u.res.state!=="ready"&&this.textCache.delete(c)}}discardPending(e){for(let{draft:n,record:r}of e.waiters){n.res=Es;let i=r.drafts.indexOf(n);i>=0&&r.drafts.splice(i,1)}this.ledger.markStructural()}lift(e){let n=e.hasAttribute(Oc)?Oc:ef;e.hasAttribute(n)&&(e.setAttribute(Nc,""),e.removeAttribute(n),this.lifted.push({host:e,attribute:n}))}key(e,n){let r=this.keys.get(e);r||this.keys.set(e,r=[]);let i=r[n];return i===void 0&&(i=this.nextKey++,r[n]=i),i}cullOf(e){return this.frames.scrollers.get(e)?.cull??null}visible(e,n){let r=this.cullOf(n.scroller);if(r&&!at(e,r))return!1;if(n.clip&&this.frames.clipScroller(n.clip)===n.scroller){let i=this.frames.clipRect(n.clip);if(i&&!at(e,i))return!1}return!0}walk(e,n,r,i){let a=this.records.get(e),s=!a,o=a?a.children:null,l=a?.state,c=a?.layered,u=a?.context,f=a?.z,g=a?.top,m=a?a.drafts:null;a?(this.retireOwn(a),a.parent=r,a.input=n):(a={kind:"element",el:e,parent:r,input:n,state:"hidden",rect:Ms,boxScroller:Ue,drafts:[],children:[],layered:!1,context:!1,z:0,top:!1,fixed:!1,scroller:0,clip:0,value:null},this.records.set(e,a)),a.drafts=[],a.children=[],a.layered=!1,a.context=!1,a.z=0,a.top=!1,a.fixed=!1,a.scroller=0,a.clip=0,a.value=null,this.fill(a,i);let x=s||l!==a.state||c!==a.layered||u!==a.context||f!==a.z||g!==a.top||!$c(m,a.drafts)||!cf(o,a.children);if(o&&o.length){let b=a.children;if(b.length===0)for(let p=0;p<o.length;p+=1){let y=o[p];y.kind==="element"&&y.parent!==a||this.drop(y)}else if(x)if(b.length<=8)for(let p=0;p<o.length;p+=1){let y=o[p];b.includes(y)||y.kind==="element"&&y.parent!==a||this.drop(y)}else{let p=new Set(b);for(let y=0;y<o.length;y+=1){let w=o[y];p.has(w)||w.kind==="element"&&w.parent!==a||this.drop(w)}}else for(let p=0;p<o.length;p+=1){let y=o[p];y.kind==="text"&&this.drop(y)}}return x&&this.ledger.markStructural(),a}reconcile(e){if(e.state==="hidden")return;let n=e.el.getBoundingClientRect(),r=this.frames.normalise(n,e.boxScroller);if(e.state==="culled"){let i=this.cullOf(e.boxScroller);!i||at(r,i)?this.walk(e.el,e.input,e.parent,!0):e.rect=r;return}if(!vt(r,e.rect)){if(Math.abs(r.width-e.rect.width)<.01&&Math.abs(r.height-e.rect.height)<.01){this.translate(e,r.x-e.rect.x,r.y-e.rect.y);return}this.walk(e.el,e.input,e.parent,!1)}}translate(e,n,r){e.rect=tn(e.rect,n,r);for(let s of e.drafts)this.move(s,n,r);if(e.clip&&this.frames.shiftClip(e.clip,n,r),e.scroller){let s=this.frames.scrollers.get(e.scroller);s?.cull&&(s.cull=tn(s.cull,n,r))}let i=!1,a=this.cullOf(e.boxScroller);for(let s of e.children)if(s.kind==="text"){for(let o of s.drafts)this.move(o,n,r);if(s.covered){let o=s.covered.top+r,l=s.covered.bottom+r;s.covered={top:o,bottom:l},a&&(o>a.y||l<a.y+a.height)&&(i=!0)}}else{if(s.top)continue;if(s.fixed)this.reconcile(s);else if(s.state==="culled"){s.rect=tn(s.rect,n,r);let o=this.cullOf(s.boxScroller);(!o||at(s.rect,o))&&this.walk(s.el,s.input,s.parent,!0)}else this.translate(s,n,r)}i&&this.walk(e.el,e.input,e.parent,!1)}move(e,n,r){e.rect=tn(e.rect,n,r),this.ledger.touch(e)}retireDraft(e){if(e.kind==="bitmap"){if(e.res===Cr){e.res=Es;return}if(e.res===Es)return}this.ledger.retire(e)}retireOwn(e){for(let n of e.drafts)this.retireDraft(n);e.drafts=[],this.frames.scrollers.get(e.boxScroller)?.sticky.delete(e),this.forms.delete(e)}drop(e){if(e.kind==="text"){for(let n of e.drafts)this.retireDraft(n);e.drafts=[];return}this.records.get(e.el)===e&&this.records.delete(e.el),this.retireOwn(e);for(let n of e.children)n.kind==="element"&&n.parent!==e||this.drop(n);e.children=[]}adopt(e,n){n.drafts.push(e),!(e.kind==="bitmap"&&e.res===Cr)&&this.ledger.adopt(e)}radiiFor(e,n,r){return this.currentRadii??=$a(e,n.width/r,n.height/r,r)}fill(e,n){let r=e.el,i=e.input;r===this.root&&(this.rootZoom=i.zoom);let a=this.host.surfaceOf(r);a?.labelsInGlass&&(this.labelHosts.add(r),this.lift(r));let s=getComputedStyle(r),o=s.display;if(o==="none"){e.state="hidden",e.rect=Ms;return}let l=s.position,c=r.tagName;e.top=c==="DIALOG"&&zc(r,":modal")||r.hasAttribute("popover")&&zc(r,":popover-open");let u=e.top?Wc:l==="absolute"?i.abs:l==="fixed"?i.fixed:i.flow;e.boxScroller=u.scroller,e.fixed=l==="fixed"||e.top;let f=r.getBoundingClientRect(),g=this.frames.normalise(f,u.scroller);if(e.rect=g,f.width>0&&f.height>0&&!this.visible(g,u)){e.state="culled";return}let m=s.visibility,x=s.opacity,b=x==="1"?1:Number.parseFloat(x);if(m!=="visible"||s.contentVisibility==="hidden"||!(b>0)){e.state="hidden";return}e.state="drawn";let p=s.transform,y=s.scale,w=i.zoom*qa(p,y,s.zoom),v=l!=="static",h=null;if(v||i.flexItem){let xe=s.zIndex;xe!=="auto"&&(h=Number.parseInt(xe,10)||0)}let M=p!=="none"||ks(y)||ks(s.rotate)||ks(s.translate),S=s.filter,k=s.contain,C=k!=="none"&&/paint|strict|content|layout/.test(k);e.context=r===this.root||h!==null||l==="fixed"||l==="sticky"||b<1||M||S!=="none"||s.isolation==="isolate"||s.mixBlendMode!=="normal"||C,e.layered=r!==this.root&&(v||e.context),e.z=h??0,l==="sticky"&&this.frames.scrollers.get(u.scroller)?.sticky.add(e);let P=i.opacity*b,R=this.draftBase;R.owner=i.owner,R.scroller=u.scroller,R.clip=u.clip,R.opacity=P;let I=s.borderTopWidth,G=s.borderRightWidth,F=s.borderBottomWidth,_=s.borderLeftWidth,V=I==="0px"&&G==="0px"&&F==="0px"&&_==="0px"?hn:[Me(I)*w,Me(G)*w,Me(F)*w,Me(_)*w];this.currentRadii=null;let ne=r===document.documentElement||r===document.body;if(!a?.body){this.box(e,s,g,V,R,o,w,ne);let xe=s.backgroundImage;xe!=="none"&&!ne&&this.background(e,s,xe,g,V,R,w)}let oe=a?a.id:i.owner;if(o==="list-item"&&this.marker(e,s,g,V,{...R,owner:oe},w),this.content(e,s,c,g,V,R,w))return;let we=u,q=s.overflowX,ie=s.overflowY,te=o==="inline"?i.ellipsis:null;if((q!=="visible"||ie!=="visible")&&!ne){let xe=Mr(g,V[0],V[1],V[2],V[3]),Te={x:q==="visible"?xe.x-Ci:xe.x,y:ie==="visible"?xe.y-Ci:xe.y,width:q==="visible"?xe.width+Ci*2:xe.width,height:ie==="visible"?xe.height+Ci*2:xe.height},Fe=this.frames.ensureClip(r,u.clip,u.scroller,Te,ui(this.radiiFor(s,g,w),V[0],V[1],V[2],V[3]));e.clip=Fe;let Ke=q==="auto"||q==="scroll"||ie==="auto"||ie==="scroll",rt=(q==="hidden"||ie==="hidden")&&(r.scrollTop!==0||r.scrollLeft!==0||!!this.frames.scrollerFor(r));if(Ke||rt){let Qe=this.frames.ensureScroller(r,u.scroller,w,Fe);e.scroller=Qe.id;let Ie=this.frames.chain(u.scroller),Pe=this.frames.chain(Qe.id),st=tn(xe,Pe.x-Ie.x,Pe.y-Ie.y);Qe.cull=dt(st,Math.max(st.width,256),Math.max(st.height,256)),we={scroller:Qe.id,clip:Fe},this.host.watch(r)}else if(we={scroller:u.scroller,clip:Fe},s.textOverflow==="ellipsis"&&q!=="visible"){let Qe=Mr(xe,Me(s.paddingTop)*w,Me(s.paddingRight)*w,Me(s.paddingBottom)*w,Me(s.paddingLeft)*w);te={scroller:u.scroller,left:Qe.x,right:Qe.x+Qe.width}}}let z=r.shadowRoot;if(!z&&r.childNodes.length===0&&c!=="SLOT"&&c!=="slot")return;let $=s.textDecorationLine,ue=o.startsWith("inline-")||l==="absolute"||l==="fixed"?Uc:i.decorations;if($&&$!=="none"){let xe=s.textDecorationThickness,Te=s.textUnderlineOffset,Fe={underline:$.includes("underline"),overline:$.includes("overline"),lineThrough:$.includes("line-through"),color:s.textDecorationColor,thickness:xe.endsWith("px")?Me(xe):0,offset:Te.endsWith("px")?Me(Te):0};ue=ue.length?[...ue,Fe]:[Fe]}let he=v||e.top?we:i.abs,Re=M||S!=="none"||C||e.top?we:i.fixed,Ye=o.includes("flex")||o.includes("grid"),Je=oe===i.owner&&we===i.flow&&he===i.abs&&Re===i.fixed&&P===i.opacity&&w===i.zoom&&ue===i.decorations&&te===i.ellipsis&&Ye===i.flexItem?i:{owner:oe,flow:we,abs:he,fixed:Re,opacity:P,zoom:w,decorations:ue,ellipsis:te,flexItem:Ye};z&&this.host.shadow(z),this.children(e,s,Je,n)}children(e,n,r,i){let a=lf(e.el),s,o=0;for(let l=0;l<a.length;l+=1){let c=a[l];if(!c)continue;if(sf(c)){if(!fs(c.data)||(s===void 0&&(s=Lr(n,r.decorations),s&&(o=this.labelDpr(e.el,r.owner))),!s))continue;e.children.push(this.text(c,s,r,o));continue}if(!af(c)||Kh.has(c.tagName)||c.hasAttribute("data-lg-ignore")||c.hasAttribute("data-lg-canvas"))continue;let u=this.records.get(c);!i&&u&&u.parent===e&&of(u.input,r)?(this.reconcile(u),e.children.push(u)):e.children.push(this.walk(c,r,e,!0))}}box(e,n,r,i,a,s,o,l){let c=n.backgroundColor,u=c==="rgba(0, 0, 0, 0)"||c==="transparent"?lt:it(c)??lt,f=lt;if(i!==hn)for(let b=0;b<4;b+=1){if((i[b]??0)<=0)continue;let p=b===0?n.borderTopColor:b===1?n.borderRightColor:b===2?n.borderBottomColor:n.borderLeftColor;f=it(p)??lt;break}let g=f[3]>0,m=l?Fn:Kl(n.boxShadow,o);if(u[3]<=0&&!g&&!m.length)return;let x=g?i:hn;if(l){if(u[3]<=0)return;this.adopt({kind:"box",key:this.key(e.el,Rs),owner:a.owner,scroller:wt,clip:0,opacity:a.opacity,order:Number.NaN,rect:{x:0,y:0,width:innerWidth,height:innerHeight},radii:yt,fill:u,border:hn,borderColor:f,shadows:m},e);return}if(s==="inline"){let b=e.el.getClientRects();if(b.length>1){for(let p=0;p<b.length;p+=1){let y=b[p];if(!y||y.width<=0||y.height<=0)continue;let w=this.frames.normalise(y,a.scroller);this.adopt({kind:"box",key:this.key(e.el,rf(p)),owner:a.owner,scroller:a.scroller,clip:a.clip,opacity:a.opacity,order:Number.NaN,rect:w,radii:$a(n,w.width/o,w.height/o,o),fill:u,border:x,borderColor:f,shadows:m},e)}return}}r.width<=0||r.height<=0||this.adopt({kind:"box",key:this.key(e.el,Rs),owner:a.owner,scroller:a.scroller,clip:a.clip,opacity:a.opacity,order:Number.NaN,rect:r,radii:this.radiiFor(n,r,o),fill:u,border:x,borderColor:f,shadows:m},e)}background(e,n,r,i,a,s,o){if(i.width<=0||i.height<=0)return;let l=Pc(e.el,n,r,i.width,i.height,a,o,this.dpr,u=>this.host.loaded(u));if(!l)return;let c=this.store.get(l.key);if(!c){let u=l.draw();if(!u)return;c=this.store.putSync(l.key,u)}this.adopt(this.bitmap(this.key(e.el,tf),s,i,this.radiiFor(n,i,o),c),e)}bitmap(e,n,r,i,a,s){return{kind:"bitmap",key:e,...n,order:Number.NaN,rect:r,radii:i,res:a,source:s??{x:0,y:0,width:a.width,height:a.height}}}text(e,n,r,i){let a=r.flow,s={kind:"text",node:e,drafts:[],covered:null,scroller:a.scroller},o=this.range;o.selectNodeContents(e);let l=us(o.getClientRects());if(!l.length)return s;let c=this.frames.chain(a.scroller),u=this.cullOf(a.scroller),f=a.clip&&this.frames.clipScroller(a.clip)===a.scroller?this.frames.clipRect(a.clip):null,g=n.whiteSpace,m=g!=="pre"&&g!=="pre-wrap"&&g!=="break-spaces",x={owner:r.owner,scroller:a.scroller,clip:a.clip,opacity:r.opacity},b=e.data;if(l.length===1){let v=l[0],h={x:v.left+c.x,y:v.top+c.y,width:v.right-v.left,height:v.bottom-v.top};if(u&&!at(h,u)||f&&!at(h,f))return u&&(s.covered={top:u.y,bottom:u.y+u.height}),s;let M=m&&b.length>0&&Hn(b.charCodeAt(0))&&ds(o,e,0),S=hs(b,n,M,!0);if(!S)return s;let k=r.ellipsis;if(k&&k.scroller===a.scroller){if(n.direction==="ltr"&&h.x+h.width>k.right+.5){let P=Math.max(0,k.right-h.x);S=Tr(S,n,P/r.zoom),h={x:h.x,y:h.y,width:P,height:h.height}}else if(n.direction==="rtl"&&h.x<k.left-.5){let P=Math.max(0,h.x+h.width-k.left);S=Tr(S,n,P/r.zoom),h={x:k.left,y:h.y,width:P,height:h.height}}}let C=this.run(this.key(e,0),S,n,h,r.zoom,x,!1,s,i);return C&&this.adopt(C,s),s}let p=[],y=[];for(let v=0;v<l.length;v+=1){let h=l[v];if(!h)continue;let M={x:h.left+c.x,y:h.top+c.y,width:h.right-h.left,height:h.bottom-h.top};p.push(M),(!u||at(M,u))&&(!f||at(M,f))&&y.push(v)}if(y.length<l.length&&u&&(s.covered={top:u.y,bottom:u.y+u.height}),!y.length)return s;let w=vc(o,e,l,y,g);for(let v of y){let h=w[v]??-1,M=w[v+1]??-1,S=p[v];if(h<0||M<=h||!S)continue;let k=b.slice(h,M),C=m&&k.length>0&&Hn(k.charCodeAt(0))&&ds(o,e,h),P=hs(k,n,C,v===l.length-1);if(!P)continue;let R=r.ellipsis;if(R&&R.scroller===a.scroller){if(n.direction==="ltr"&&S.x+S.width>R.right+.5){let F=Math.max(0,R.right-S.x);P=Tr(P,n,F/r.zoom),S={...S,width:F}}else if(n.direction==="rtl"&&S.x<R.left-.5){let F=Math.max(0,S.x+S.width-R.left);P=Tr(P,n,F/r.zoom),S={...S,x:R.left,width:F}}}let I=n.justify&&v<l.length-1,G=this.run(this.key(e,v),P,n,S,r.zoom,x,I,s,i);G&&this.adopt(G,s)}return s}labelDpr(e,n){return n&&this.dpr<2&&e?.closest("[data-lg-segmented]:not([data-lg-native-labels])")?this.dpr*2:this.dpr}run(e,n,r,i,a,s,o,l,c=this.dpr){if(i.width<=0||i.height<=0)return null;let u={text:n,style:r,box:i,zoom:a,dpr:c,fill:o,subpixel:s.owner!==0},f=`${this.epoch}${Sc(u)}`,g=this.textCache.get(f);if(g){if(g.res.state==="ready")return this.store.get(g.res.key),this.bitmap(e,s,ki(i,a,c,g.meta,g.source),yt,g.res,g.source);this.textCache.delete(f)}let m=this.store.get(f);if(m?.meta)return this.bitmap(e,s,ki(i,a,c,m.meta,m),yt,m);let x=ps(u);if(!x)return null;let b={width:x.pixelWidth,height:x.pixelHeight},p=this.bitmap(e,s,ki(i,a,c,x.meta,b),yt,Cr,Ms),y=this.pendingText.get(f);return y||(y={cacheKey:f,run:u,layout:x,waiters:[]},this.pendingText.set(f,y)),y.waiters.push({draft:p,record:l}),p}marker(e,n,r,i,a,s){let o=n.listStyleType;if(o==="none")return;let l=Lr(getComputedStyle(e.el,"::marker"),[])??Lr(n,[]);if(!l)return;let c=Ar(l),u=r.y+i[0]+Me(n.paddingTop)*s,f=(c.ascent+c.descent)*s,g=uf(e.el);if(g){this.range.selectNodeContents(g);let k=us(this.range.getClientRects())[0];k&&(u=k.top+this.frames.chain(a.scroller).y,f=k.bottom-k.top)}let m=n.listStylePosition==="inside",x=n.direction==="rtl",b=r.x+i[3]+Me(n.paddingLeft)*s,p=r.x+r.width-i[1]-Me(n.paddingRight)*s,y=this.key(e.el,nf);if(o==="disc"||o==="circle"||o==="square"){let k=c.ascent,C=(k*2/3+1)/2,P=u+f*(k/(k+c.descent||1)),R=l.size*.78,I=C*s,G=x?m?p-I:p+R*s:m?b:b-(C+R)*s,F=P-k/2*s,_=it(l.color)??lt,V=o==="circle",ne=Math.max(1,C/5)*s;this.adopt({kind:"box",key:y,...a,order:Number.NaN,rect:{x:G,y:F,width:I,height:I},radii:o==="square"?yt:[I/2,I/2,I/2,I/2],fill:V?lt:_,border:V?[ne,ne,ne,ne]:hn,borderColor:V?_:lt,shadows:Fn},e);return}let w=hf(e.el,o);if(!w)return;let v=St(w,l)*s,h=St(" ",l)*s,M=x?m?p-v:p+h:m?b:b-h-v,S=this.run(y,w,l,{x:M,y:u,width:v,height:f},s,a,!1,e);S&&this.adopt(S,e)}content(e,n,r,i,a,s,o){let l=e.el;if(Zh.has(r)&&l instanceof HTMLElement)return!1;if(l instanceof HTMLImageElement){let c=l.currentSrc||l.src;if(!c||!l.complete)return!0;let u=this.contentBox(n,i,a,o);return this.image(e,l,c,n,i,u,s,o),!0}if(l instanceof SVGSVGElement)return this.svg(e,l,n,i,s,o),!0;if(l instanceof HTMLVideoElement||l instanceof HTMLCanvasElement){let c=this.contentBox(n,i,a,o);return this.media(e,l,n,i,c,s,o),!0}if(l instanceof HTMLInputElement||l instanceof HTMLTextAreaElement||l instanceof HTMLSelectElement){let c=this.contentBox(n,i,a,o);return this.form(e,l,n,i,a,c,s,o),!0}return r==="IFRAME"||r==="OBJECT"||r==="EMBED"||l instanceof SVGElement}contentBox(e,n,r,i){return Mr(n,r[0]+Me(e.paddingTop)*i,r[1]+Me(e.paddingRight)*i,r[2]+Me(e.paddingBottom)*i,r[3]+Me(e.paddingLeft)*i)}contentRadii(e,n,r,i){return ui(this.radiiFor(e,n,i),r.y-n.y,n.x+n.width-r.x-r.width,n.y+n.height-r.y-r.height,r.x-n.x)}placeholder(e,n,r,i){this.host.tainted(),this.adopt({kind:"box",key:this.key(e.el,$n(0)),...i,order:Number.NaN,rect:n,radii:r,fill:Jh,border:hn,borderColor:lt,shadows:Fn},e)}image(e,n,r,i,a,s,o,l){let c=cc(n,s);if(n.naturalWidth===0&&!c.vector)return;let u=bi(i.objectFit,i.objectPosition,s,c,l);if(!u)return;let f=vt(u.dest,s)?this.contentRadii(i,a,s,l):yt,g=es(n,r)?n:Rr(r,n,h=>this.host.loaded(h));if(!g){this.placeholder(e,u.dest,f,o);return}let m=Er(c,u.object,this.dpr,c.vector),x=`img|${m.width}x${m.height}|${r}`,b=this.store.get(x),p=m.width;if(!b&&!c.vector){let h=this.rootZoom>0?l/this.rootZoom:l;if(Math.abs(h-1)>.01&&(b=this.store.findReadyImage(r,m.width,m.height,2.5),!b&&h<1&&h>=.15)){let M=Math.round(u.object.width/h*2)/2,S=Math.round(u.object.height/h*2)/2,k=Er(c,{width:M,height:S},this.dpr,!1),C=`img|${k.width}x${k.height}|${r}`;p=k.width,b=this.store.get(C)??this.store.putAsync(C,()=>pn(g,k.width,k.height))}}b??=this.store.putAsync(x,()=>pn(g,m.width,m.height));let w=(b.state==="ready"?b.width:p)/c.width,v={x:u.source.x*w,y:u.source.y*w,width:u.source.width*w,height:u.source.height*w};this.adopt(this.bitmap(this.key(n,$n(0)),o,u.dest,f,b,v),e)}svg(e,n,r,i,a,s){let o=i.width/s,l=i.height/s;if(!(o>0&&l>0))return;let c=Math.min(Gn(s,this.labelDpr(n,a.owner)),4096/o,4096/l),u=Math.max(1,Math.round(o*c)),f=Math.max(1,Math.round(l*c)),g=Math.round(o*100)/100,m=Math.round(l*100)/100,x=fc(n,r,g,m),b=`svg|${u}x${f}|${x}`,p=this.store.get(b)??this.store.putAsync(b,()=>pc(x,u,f)),y={x:0,y:0,width:u,height:f};this.adopt(this.bitmap(this.key(n,$n(0)),a,i,yt,p,y),e)}media(e,n,r,i,a,s,o){let l=n instanceof HTMLVideoElement?n:null,c=l?{width:l.videoWidth,height:l.videoHeight}:{width:n.width,height:n.height};if(!(c.width>0&&c.height>0)){l?.poster&&this.poster(e,l,r,i,a,s,o);return}let u=bi(r.objectFit,r.objectPosition,a,c,o);if(!u)return;let f=vt(u.dest,a)?this.contentRadii(r,i,a,o):yt,g=this.key(n,$n(0)),m=Er(c,u.object,this.dpr,!1),x=this.host.sourceOf(n,m);if(x){let h=x.state==="ready"?x.width/c.width:0,M={x:u.source.x*h,y:u.source.y*h,width:u.source.width*h,height:u.source.height*h};this.adopt(this.bitmap(g,s,u.dest,f,x,M),e);return}if(!(l?gi(l)&&l.readyState>=2:mi(n))){l?.poster?this.poster(e,l,r,i,a,s,o):l&&this.placeholder(e,u.dest,f,s);return}let p=(this.snapshots.get(n)??0)+1;this.snapshots.set(n,p);let y=this.store.putAsync(`still|${g}|${p}`,()=>pn(n,m.width,m.height)),w=m.width/c.width,v={x:u.source.x*w,y:u.source.y*w,width:u.source.width*w,height:u.source.height*w};this.adopt(this.bitmap(g,s,u.dest,f,y,v),e)}poster(e,n,r,i,a,s,o){let l=Rr(n.poster,n,y=>this.host.loaded(y));if(!l)return;let c={width:l.naturalWidth,height:l.naturalHeight},u=bi(r.objectFit,r.objectPosition,a,c,o);if(!u)return;let f=Er(c,u.object,this.dpr,!1),g=`img|${f.width}x${f.height}|${n.poster}`,m=this.store.get(g)??this.store.putAsync(g,()=>pn(l,f.width,f.height)),x=f.width/c.width,b={x:u.source.x*x,y:u.source.y*x,width:u.source.width*x,height:u.source.height*x},p=vt(u.dest,a)?this.contentRadii(r,i,a,o):yt;this.adopt(this.bitmap(this.key(n,$n(0)),s,u.dest,p,m,b),e)}form(e,n,r,i,a,s,o,l){let c;if(n instanceof HTMLSelectElement)c=n.selectedOptions[0]?.text??"";else if(n instanceof HTMLInputElement){if(jh.has(n.type))return;c=n.value,Qh.has(n.type)&&!c?c=n.type==="reset"?"Reset":n.type==="submit"?"Submit":"":n.type==="password"&&(c="\u2022".repeat(ls(c)))}else c=n.value;e.value=n instanceof HTMLSelectElement?`${n.selectedIndex}`:n.value,this.forms.add(e);let u=!c&&!(n instanceof HTMLSelectElement)?n.placeholder:"",f=c||u;if(!f)return;let g=Lr(u?getComputedStyle(n,"::placeholder"):r,[]);if(!g)return;let m=Mr(i,a[0],a[1],a[2],a[3]),x=this.frames.ensureClip(n,o.clip,o.scroller,m,ui(this.radiiFor(r,i,l),a[0],a[1],a[2],a[3]));e.clip=x;let b={...o,clip:x},p=Ar(g),y=(p.ascent+p.descent)*l,w=g.direction==="rtl",v=g.align,h=(P,R,I)=>{let G=St(P,g)*l,_=v==="center"?s.x+(s.width-G)/2:v==="right"||v==="end"&&!w||v==="start"&&w?s.x+s.width-G:s.x;_-=n.scrollLeft*l;let V=this.run(this.key(n,$n(I)),P,g,{x:_,y:R,width:G,height:y},l,b,!1,e);V&&this.adopt(V,e)},M=gs(f,g.transform);if(!(n instanceof HTMLTextAreaElement)){h(M.replace(/[\r\n]+/g," "),s.y+(s.height-y)/2,0);return}let S=(r.lineHeight==="normal"?g.size*1.2:Me(r.lineHeight))*l,k=ff(M,g,s.width/l),C=s.y-n.scrollTop*l+(S-y)/2;for(let P=0;P<k.length;P+=1){let R=C+P*S;if(R>s.y+s.height)break;R+y<s.y||h(k[P]??"",R,P)}}recull(e,n){let r=this.cullOf(n);if(!r)return;let i=dt(r,r.width/3,r.height/3),a=s=>{for(let o of s.children)if(o.kind!=="text"){if(o.boxScroller===n){if(o.state==="culled"&&at(o.rect,r)){this.walk(o.el,o.input,o.parent,!0);continue}if(o.state==="drawn"&&o.rect.width>0&&o.rect.height>0&&!at(o.rect,i)){this.release(o);continue}if(o.state==="drawn"&&this.partial(o,r)){this.walk(o.el,o.input,o.parent,!1);continue}}o.state==="drawn"&&a(o)}};this.partial(e,r)&&this.walk(e.el,e.input,e.parent,!1),a(e)}partial(e,n){for(let r of e.children)if(!(r.kind!=="text"||!r.covered)&&(r.covered.top>n.y||r.covered.bottom<n.y+n.height))return!0;return!1}release(e){for(let n of e.children)n.kind==="element"&&n.parent!==e||this.drop(n);this.retireOwn(e),e.children=[],e.state="culled",this.ledger.markStructural()}}});var Yc={};la(Yc,{createCapture:()=>bf});function As(t){if(!(t instanceof SVGElement))return null;let e=t instanceof SVGSVGElement?t:t.ownerSVGElement;for(;e?.ownerSVGElement;)e=e.ownerSVGElement;return e}function bf(t,e,n){let r=e.telemetry,i=n.backdrop,a=!1,s=!0,o=new di,l=new ci(L=>{c.ready(L),e.requestFrame()}),c=new fi(l),u=new yi(l,()=>e.requestFrame(),L=>on(L)),f=new Map,g=new Set,m=new Set,x=new Set,b=new Set,p=new WeakSet,y=new WeakSet,w=new WeakSet,v=new AbortController,h=v.signal,M=new Ii(t,o,l,c,{surfaceOf:L=>e.surfaceOf(L),surfaces:()=>e.surfaces(),sourceOf:(L,B)=>u.resourceOf(L,B),loaded:L=>{S(L,"deep"),P()},shadow:L=>{w.has(L)||(w.add(L),ie.observe(L,I),$(L,"scroll",rt))},watch:L=>{p.has(L)||(p.add(L),z?.observe(L))},tainted:()=>r.tick("page.capture.tainted")});function S(L,B){if(a||!L)return null;let O=L.nodeType===1?L:L instanceof ShadowRoot?L.host:L.parentElement,X=B;for(;O&&!M.records.has(O);)O=nn(O),X="shallow";return O?(Xc(X)>Xc(f.get(O))&&f.set(O,X),O):M.records.has(t)?null:(f.set(t,"deep"),t)}let k=null,C=typeof requestIdleCallback=="function";function P(){a||k!==null||(k=C?requestIdleCallback(Oe,{timeout:250}):window.setTimeout(Oe,50))}function R(){k!==null&&(C?cancelIdleCallback(k):clearTimeout(k),k=null)}let I={subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0,characterData:!0},G=L=>L.nodeType===1?L.hasAttribute("data-lg-canvas")||L.hasAttribute("data-lg-ignore"):L.nodeType===8,F=new WeakMap,_=0,V=new WeakMap;function ne(L){let B=V.get(L);if(B?.generation===_)return B.value;let O=L.drafts.length===0;for(let X of L.children){if(!O)break;X.kind!=="element"?O=!1:e.surfaceOf(X.el)?O=X.drafts.length===0:O=ne(X)}return B?(B.generation=_,B.value=O):V.set(L,{generation:_,value:O}),O}let oe=new Set;function Ae(){for(let L of oe){let B=L.el;if(M.records.get(B)===L&&L.state==="culled"){let O=o.scrollers.get(L.boxScroller)?.cull,X=B.getBoundingClientRect();if(O&&X.width>0&&X.height>0){let Z=o.normalise(X,L.boxScroller);if(!at(Z,O)){L.rect=Z;continue}}}S(B,"deep")&&P()}oe.clear()}function we(L,B,O){if(!(L instanceof HTMLElement))return!1;let X=M.records.get(L);if(!X)return!1;if(O==="style"&&X.state!=="hidden"&&ne(X)&&In(B,L.getAttribute("style"))){if(X.state==="culled")return oe.add(X),!0;if(F.has(L))return!0}if(X.state!=="drawn"||!ne(X))return!1;let Z=getComputedStyle(L),J=[Z.display,Z.visibility,Z.opacity,Z.backgroundColor,Z.backgroundImage,Z.borderTopWidth,Z.borderRightWidth,Z.borderBottomWidth,Z.borderLeftWidth,Z.borderTopColor,Z.boxShadow,Z.outlineStyle,Z.filter,Z.clipPath,Z.overflow,Z.zIndex,Z.position,L.offsetWidth,L.offsetHeight].join("|"),W=F.get(L);return F.set(L,J),W===J}let q=L=>{for(let B=0;B<L.length;B+=1)if(!G(L[B]))return!1;return!0},ie=new MutationObserver(L=>{let B=!1,O=L.length>1?new Map:null,X=Z=>{let J=Z.nodeType===1?Z:Z.parentElement;if(!J)return!1;if(!O)return!!J.closest("[data-lg-ignore],[data-lg-canvas]");let W=O.get(J);if(W!==void 0)return W;let me=!!J.closest("[data-lg-ignore],[data-lg-canvas]");return O.set(J,me),me};for(let Z=0;Z<L.length;Z+=1){let J=L[Z],W=J.target;if(!X(W))if(J.type==="attributes"){let me=J.attributeName??"";if(me.startsWith("data-lg-")||ri(J)||(me==="style"||me==="class")&&we(W,J.oldValue,me))continue;let Ce=As(W);Ce&&vi(Ce);let _e="deep";!Ce&&me==="style"&&W instanceof Element&&M.records.get(W)?.state==="drawn"&&In(J.oldValue,W.getAttribute("style"))&&(_e="transform"),B=S(Ce??W,_e)!==null||B}else if(J.type==="characterData"){let me=As(W.parentElement);me&&vi(me),B=S(me??W.parentElement,me?"deep":"shallow")!==null||B}else{let me=J.addedNodes,Ce=J.removedNodes;if((me.length||Ce.length)&&q(me)&&q(Ce))continue;let _e=As(W);_e&&vi(_e),B=S(_e??W,_e?"deep":"shallow")!==null||B}}B&&P()});ie.observe(t,I);let te=new MutationObserver(()=>{S(t,"deep"),P()});for(let L of[document.documentElement,document.body])L&&!t.contains(L)&&L!==t&&te.observe(L,{attributes:!0,attributeFilter:mf});let z=typeof ResizeObserver<"u"?new ResizeObserver(L=>{let B=!1;for(let O of L){if(!y.has(O.target)){y.add(O.target);continue}B=S(O.target,O.target===t?"deep":"shallow")!==null||B}B&&P()}):null;p.add(t),z?.observe(t);let $=(L,B,O)=>L.addEventListener(B,O,{capture:!0,passive:!0,signal:h}),ae=L=>{let B=L.composedPath()[0]??L.target;return B instanceof Element?B:null},ue=L=>!!L.closest("[data-lg-ignore]"),he=L=>{let B=ae(L);B&&!ue(B)&&S(B,"deep")&&P()};for(let L of["load","error","input","change","toggle","focusin","focusout"])$(t,L,he);let Re=L=>{!L||ue(L)||(x.add(L),e.requestFrame())},Ye=L=>{if(!L||!x.delete(L))return;let B=S(L,"deep");B&&(m.add(B),P(),e.requestFrame())};$(t,"transitionrun",L=>Re(ae(L))),$(t,"animationstart",L=>Re(ae(L)));for(let L of["transitionend","transitioncancel","animationend","animationcancel"])$(t,L,B=>Ye(ae(B)));let Je=new WeakSet;function xe(){let L=e.scriptedAnimations?e.scriptedAnimations():null;if(L===null&&typeof t.getAnimations!="function")return;let B=L??t.getAnimations({subtree:!0});for(let O of B){if(!Pa(O)||Je.has(O)||O.playState!=="running")continue;let X=O.effect instanceof KeyframeEffect?O.effect.target:null;if(L!==null&&X&&t!==document.body&&!t.contains(X)||(Je.add(O),!X||ue(X)))continue;Re(X);let Z=()=>Ye(X);O.addEventListener("finish",Z,{once:!0,signal:h}),O.addEventListener("cancel",Z,{once:!0,signal:h}),O.addEventListener("remove",Z,{once:!0,signal:h})}}let Te=L=>{let B=ae(L);if(!B||ue(B))return;let O=L.relatedTarget,X=B;if(O instanceof Node){let Z=0;for(let J=nn(B);J&&J!==t&&!J.contains(O)&&Z<gf;J=nn(J))X=J,Z+=1}S(X,"deep")&&P()};$(t,"pointerover",Te),$(t,"pointerout",Te);let Fe=!1,Ke=L=>{L.moved=!0,Fe=!0;for(let B of L.sticky)b.add(B);e.onScrolled?e.onScrolled():e.requestFrame()},rt=L=>{let B=L.target;if(B===document||B===document.documentElement||B===document.body||!(B instanceof Element)||ue(B))return;let O=o.scrollerFor(B);O?Ke(O):M.records.has(B)&&S(B,"deep")&&(g.add(B),e.onScrolled?e.onScrolled():e.requestFrame())};$(t,"scroll",rt);let Qe=()=>{let L=o.scrollers.get(Ue);L&&Ke(L)};window.addEventListener("scroll",Qe,{passive:!0,signal:h}),window.visualViewport?.addEventListener("scroll",()=>e.requestFrame(),{passive:!0,signal:h}),window.visualViewport?.addEventListener("resize",()=>e.requestFrame(),{passive:!0,signal:h}),window.addEventListener("resize",()=>{S(t,"deep"),P()},{passive:!0,signal:h}),document.addEventListener?.("visibilitychange",()=>{a||document.visibilityState!=="hidden"||(l.trim(0,0),sn())},{passive:!0,signal:h});let Ie=()=>{if(typeof matchMedia!="function")return;matchMedia(`(resolution: ${devicePixelRatio}dppx)`)?.addEventListener?.("change",()=>{M.bumpEpoch(),S(t,"deep"),g.add(t),e.requestFrame(),Ie()},{once:!0,signal:h})};Ie(),document.fonts?.addEventListener("loadingdone",()=>{M.bumpEpoch(),yc(),S(t,"deep"),P()},{signal:h});let Pe=null;function st(){if(Pe)return Pe;Pe=[];let L={x:0,y:0,width:innerWidth,height:innerHeight};for(let B of e.surfaces()){if(!B.isConnected)continue;let O=e.surfaceOf(B);if(!O)continue;let X=e.surfaceRect?.(B),Z;if(X){if(X.width<=0||X.height<=0)continue;Z=dt(X,Pi,Pi)}else{let J=B.getBoundingClientRect();if(J.width<=0||J.height<=0)continue;Z=dt({x:J.left,y:J.top,width:J.width,height:J.height},Pi,Pi)}Pe.push({id:O.id,labelsInGlass:O.labelsInGlass,rank:O.rank,rect:Z,onScreen:at(Z,L)})}return Pe}function et(L){let B=M.records.get(L);for(let ce=L;!B&&ce;ce=nn(ce))B=M.records.get(ce);if(!B)return!1;let O=e.surfaceOf(B.el),X=O?O.id:B.input.owner,Z=st(),J;if(X!==0){if(O?.labelsInGlass)return!0;for(let ce=0;ce<Z.length;ce+=1){let le=Z[ce];if(le.id===X){if(le.labelsInGlass)return!0;J=le.rank;break}}}if(Z.length===0)return!1;let W=B.rect,me=B.boxScroller;for(let ce=B.parent;(W.width<=0||W.height<=0)&&ce;ce=ce.parent)W=ce.rect,me=ce.boxScroller;let Ce=o.chain(me),_e=W.x-Ce.x,ze=W.y-Ce.y,He=_e+W.width,ye=ze+W.height;if(X===0){for(let ce=0;ce<Z.length;ce+=1){let le=Z[ce];if(!le.onScreen)continue;let Ve=le.rect;if(Ve.x<He&&_e<Ve.x+Ve.width&&Ve.y<ye&&ze<Ve.y+Ve.height)return!0}return!1}for(let ce=0;ce<Z.length;ce+=1){let le=Z[ce];if(!le.onScreen||le.id===X||J!==void 0&&le.rank!==void 0&&le.rank<=J)continue;let Ve=le.rect;if(Ve.x<He&&_e<Ve.x+Ve.width&&Ve.y<ye&&ze<Ve.y+Ve.height)return!0}return!1}let rn=L=>{let B=0;for(let O=nn(L);O;O=nn(O))B+=1;return B};function xn(L){let B=o.chain(L.id);if(L.id===Ue)return{x:B.x,y:B.y,width:innerWidth,height:innerHeight};let O=o.clipRect(L.clip);if(!O)return null;let X=o.chain(L.parent);return tn(O,B.x-X.x,B.y-X.y)}function Xt(L){let B=xn(L);if(!B||!L.cull)return 0;let O=Math.max(B.width,256),X=Math.max(B.height,256);return Xa(dt(L.cull,-O*.5,-X*.5),B)?Xa(dt(L.cull,-O*.85,-X*.85),B)?0:1:2}function an(L){let B=xn(L),O=L.id===Ue?M.records.get(t):L.el?M.records.get(L.el):void 0;!B||!O||(L.cull=dt(B,Math.max(B.width,256),Math.max(B.height,256)),M.recull(O,L.id))}let Mt=1,yn=Number.NaN;function Xn(){let{width:L}=t.getBoundingClientRect();if(L===yn)return!1;yn=L;let B=Mt;return Mt=Ls(t),Math.abs(Mt-B)>.001}function zt(L,B,O){r.time("page.capture",()=>{let X=!M.records.has(t),Z=X,J=[];for(let W=0;W<L.length;W+=1){let me=L[W];J.push(me[0]),me[0]===t&&me[1]==="deep"&&(Z=!0)}for(let W=0;W<B.length;W+=1)J.push(B[W].el??t);for(let W=0;W<O.length;W+=1)J.push(O[W].el);M.begin(J,Z);try{let W=Xn(),me=W||X;if(W&&!Z&&(M.liftTargets([t]),M.refreshCull()),me)M.walk(t,Vc(t,Mt),null,!0);else if(L.length===1){let[Ce,_e]=L[0],ze=M.records.get(Ce);if(ze){let He=ze.rect;if(M.walk(Ce,ze.input,ze.parent,_e==="deep"),_e!=="transform"&&ze.parent&&!vt(He,ze.rect))for(let ye=ze.parent;ye&&M.records.get(ye.el)===ye;ye=ye.parent){let ce=ye.rect;if(M.walk(ye.el,ye.input,ye.parent,!1),vt(ce,ye.rect))break}}}else if(L.length>1){let Ce=L.map(([He,ye])=>({element:He,mode:ye,depth:rn(He)}));Ce.sort((He,ye)=>He.depth-ye.depth);let _e=new Set,ze=new Set;for(let{element:He,mode:ye}of Ce){let ce=!1;for(let ln=nn(He);ln&&!ce;ln=nn(ln))ce=_e.has(ln);if(ce)continue;let le=M.records.get(He);if(!le)continue;let Ve=le.rect;M.walk(He,le.input,le.parent,ye==="deep"),ye==="deep"&&_e.add(He),ye!=="transform"&&le.parent&&!vt(Ve,le.rect)&&ze.add(le.parent)}if(ze.size){let He=[...ze].map(ce=>({record:ce,depth:rn(ce.el)}));He.length>1&&He.sort((ce,le)=>le.depth-ce.depth);let ye=new Set;for(let{record:ce}of He)for(let le=ce;le&&!ye.has(le)&&(ye.add(le),M.records.get(le.el)===le);le=le.parent){let Ve=le.rect;if(M.walk(le.el,le.input,le.parent,!1),vt(Ve,le.rect))break}}}for(let Ce of O)M.records.get(Ce.el)===Ce&&Ce.state!=="hidden"&&M.reconcile(Ce);for(let Ce of B)an(Ce);M.flushText(),c.commit(M.records.get(t)??null)}finally{M.end(),_+=1}})}function sn(){if(!M.records.has(t)||!s&&!c.pending&&!l.hasPending()&&!o.hasChanges())return!1;let{upsert:L,remove:B}=c.take(),{bitmaps:O,transfer:X,releases:Z}=l.take(),{scrollers:J,clips:W}=o.take(s);if(!s&&!L.length&&!B.length&&!O.length&&!Z.length&&!J.length&&!W.length)return!1;let me={reset:s,scrollers:J,clips:W,upsert:L,remove:B,bitmaps:O,releaseBitmaps:Z,backdrop:i};return s=!1,r.tick("page.capture.items",L.length),e.send(me,X),!0}let ft=-1/0,pt=[],Yn=[],Yt=[];function Oe(){if(k=null,a)return;if(M.records.has(t)&&e.busy?.()){let X=performance.now();if(ft===-1/0&&(ft=X),X-ft<pf){P();return}}ft=-1/0,Pe=null,o.begin(),oe.size&&Ae();let L=f.size?[...f]:pt;f.clear(),g.clear(),m.clear();let B=null;if(Fe){Fe=!1;for(let X of o.scrollers.values())X.moved&&(X.moved=!1,Xt(X)>0&&(B??=[]).push(X))}let O=Yt;b.size&&(O=[...b],b.clear()),(L.length||B||O.length)&&zt(L,B??Yn,O),o.prune(),sn()&&e.requestFrame()}function Le(){if(a)return;if(Pe=null,o.begin(),oe.size&&Ae(),M.forms.size)for(let J of M.forms){let W=J.el;if(!W.isConnected||M.records.get(W)!==J){M.forms.delete(J);continue}(W instanceof HTMLSelectElement?`${W.selectedIndex}`:W.value)!==J.value&&S(W,"deep")&&(et(W)&&g.add(W),P())}xe();let L=!1;if(x.size)for(let J of x){if(!J.isConnected){x.delete(J);continue}if(!et(J))continue;let W=S(J,"deep");W&&(g.add(W),L=!0)}let B=null;if(f.size){let J=!M.records.has(t);for(let[W,me]of f){if(W===t&&J){(B??=[]).push([W,me]);continue}(g.has(W)||et(W))&&(B??=[]).push([W,me])}if(B)for(let W=0;W<B.length;W+=1){let me=B[W][0];f.delete(me),g.delete(me)}}m.clear();let O=null,X=!1;if(Fe){let J=!1;for(let W of o.scrollers.values()){if(!W.moved)continue;let me=Xt(W);me===2?(W.moved=!1,(O??=[]).push(W)):me===1?(X=!0,J=!0):W.moved=!1}Fe=J}let Z=Yt;b.size&&(Z=[...b],b.clear()),(B||O||Z.length)&&zt(B??pt,O??Yn,Z),(X||f.size)&&P(),sn(),L&&e.requestFrame()}function on(L){if(a)return;_+=1;let B=S(L??t,"deep");B&&g.add(B),P(),e.requestFrame()}return f.set(t,"deep"),g.add(t),P(),{scrollDeltas:()=>o.deltas(),scrolledFrom:L=>o.movedFrom(L),invalidate:on,flush:Le,addSource:L=>u.add(L),scrollerOf:L=>o.scrollerFor(L)?.id??null,settled(L){if(L===void 0)return M.records.has(t)&&g.size===0&&m.size===0&&!l.busy;if(l.busy){for(let B of c.live.values())if(B.owner===L&&B.kind==="bitmap"&&!B.res.owned&&B.res.state==="pending")return!1}return!0},destroy(){a||(a=!0,R(),v.abort(),ie.disconnect(),te.disconnect(),z?.disconnect(),u.dispose(),l.dispose(),f.clear(),g.clear(),m.clear(),x.clear(),b.clear(),oe.clear())}}}var Xc,Pi,pf,gf,mf,nn,Kc=Be(()=>{"use strict";Fa();ii();za();$l();fn();Ya();rc();uc();rs();Ei();qc();Xc=t=>t==="deep"?3:t==="shallow"?2:t==="transform"?1:0,Pi=100,pf=1e3,gf=3,mf=["class","style","dir","lang","data-theme","data-mode","data-color-scheme"];nn=t=>{if(t.assignedSlot)return t.assignedSlot;if(t.parentElement)return t.parentElement;let e=t.parentNode;return e instanceof ShadowRoot?e.host:null}});var Wf={};la(Wf,{TelemetryCounter:()=>kt,capsuleRadii:()=>hr,clamped:()=>Zo,concentricRadii:()=>Qr,createGlassScene:()=>uu,createHighlightMachine:()=>Ru,createLensMachine:()=>Su,createPressMachine:()=>_i,createSliderMachine:()=>Cu,createSpring:()=>ke,createSwitchMachine:()=>Tu,createThumbMachine:()=>qn,cubicBezier:()=>el,fitRadii:()=>Ht,fromBox:()=>Co,highlightShapes:()=>Lu,lensRoom:()=>ku,lensShapes:()=>Mu,mixRect:()=>Io,outset:()=>Bo,pressScale:()=>fu,pressShapes:()=>gu,resolveRadii:()=>ct,rubberBand:()=>_t,rubberBandInverse:()=>mu,rubberBandPull:()=>bu,sameShapes:()=>du,scaleRect:()=>dr,shape:()=>ht,snapValue:()=>Wi,solveSpring:()=>Jo,springSet:()=>ge,springTo:()=>Se,stepSpring:()=>Ee,thumbLensRect:()=>Os,thumbShapes:()=>Au,toBox:()=>To,uniformRadii:()=>wa,valueAt:()=>Ds,valueFraction:()=>Ns});Cn();var sd=.45;function ga(t){if(!t||t[3]<sd)return null;let e=.2126*t[0]+.7152*t[1]+.0722*t[2];return e<.52?"dark":e>.78?"light":null}var od={light:[.34,.48],dark:[.46,.63]},ld=.35,cd=.25,ud=3,dd=1.5,hd=.5,fd=.29,pd=.55,gd=.35,md=.06,bd=1,xd=88;function ma(t){return{target:null,heard:null,shown:null,tone:t,mix:t==="dark"?1:0,labels:t==="dark"?1:0,pending:null,pendingFor:0}}function wo(t,e,n){return n?!1:Math.min(t,e)<=xd}function So(t){return{luma:t.luma,contrast:t.contrast,bright:t.bright,detail:t.detail}}function fa(t,e,n){if(t.tintTone)return t.tintTone;if(!e)return t.kind==="clear"?vo(t.appearance,null):t.appearance;if(t.kind==="clear")return vo(n,e);if(!t.flips)return t.appearance;let[r,i]=od[t.appearance];return e.luma>i?"light":e.luma<r?"dark":n}function vo(t,e){if(!e)return t;let n=e.luma>.7&&e.contrast<.22,r=e.luma<.6||e.contrast>.32;return t==="light"?r?"dark":"light":n?"light":"dark"}function yd(t,e,n,r){if(!n||fa(t,r,e)!==fa(t,n,e))return!0;if(t.kind==="clear"){let i=pa(n),a=pa(r);return Math.abs(a.dim-i.dim)>=md||Math.abs(a.frost-i.frost)>=bd}return Math.abs(r.luma-n.luma)>$r||Math.abs(r.contrast-n.contrast)>$r||Math.abs(r.bright-n.bright)>$r||Math.abs(r.detail-n.detail)>$r}var $r=.03,vd=.45;function Mo(t,e,n){let r=e.kind==="clear"?vd:1;if(!t.heard||r>=1)return{...t,heard:n};let i=t.heard;return{...t,heard:{luma:i.luma+(n.luma-i.luma)*r,contrast:i.contrast+(n.contrast-i.contrast)*r,bright:i.bright+(n.bright-i.bright)*r,detail:i.detail+(n.detail-i.detail)*r}}}function ba(t,e,n){return yd(e,t.tone,t.target,n)?{state:{...t,target:n},changed:!0}:{state:t,changed:!1}}var ko=t=>ur(.1,.4,t.detail);function pa(t){let e=ko(t),n=Math.max(t.luma,2*t.bright);return{dim:ld*ur(.3,.75,n)+cd*e*ur(.03,.2,t.bright),frost:ud*e}}function Eo(t,e,n,r){let i=Math.max(0,Math.min(n,.1)),a=t.target,s=t.shown,o=!1;if(a){if(!s||r)s=a;else if(s!==a){let h=1-Math.exp(-i/(e.kind==="clear"?pd:fd)),M=s.luma+(a.luma-s.luma)*h,S=s.contrast+(a.contrast-s.contrast)*h,k=s.bright+(a.bright-s.bright)*h,C=s.detail+(a.detail-s.detail)*h;Math.abs(M-a.luma)>.004||Math.abs(S-a.contrast)>.004||Math.abs(k-a.bright)>.004||Math.abs(C-a.detail)>.004?(s={luma:M,contrast:S,bright:k,detail:C},o=!0):s=a}}let l=fa(e,a??s,t.tone),c=t.tone,u=null,f=0;l!==t.tone&&(f=(t.pending===l?t.pendingFor:0)+i,!t.shown||e.tintTone||f>=gd?(c=l,f=0):(u=l,o=!0));let m=(e.kind==="clear"||!e.flips?e.appearance:c)==="dark"?1:0,x=i/.5,b=(h,M)=>M>h?Math.min(M,h+x):Math.max(M,h-x),p=t.mix;r||!e.flips||!t.shown?p=m:p!==m&&(p=b(p,m),p!==m&&(o=!0));let y=c==="dark"?1:0,w=t.labels;return r||!t.shown?w=y:w!==y&&(w=b(w,y),w!==y&&(o=!0)),s===t.shown&&c===t.tone&&p===t.mix&&w===t.labels&&u===t.pending&&f===t.pendingFor?{state:t,moving:o}:{state:{...t,target:a,shown:s,tone:c,mix:p,labels:w,pending:u,pendingFor:f},moving:o}}function Ro(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=n*n*(3-2*n),i=(s,o)=>s+(o-s)*r,a=t.shadow&&e.shadow?{x:i(t.shadow.x,e.shadow.x),y:i(t.shadow.y,e.shadow.y),blur:i(t.shadow.blur,e.shadow.blur),spread:i(t.shadow.spread,e.shadow.spread),color:[0,0,0,i(t.shadow.color[3],e.shadow.color[3])]}:r<.5?t.shadow:e.shadow;return{...r<.5?t:e,frost:i(t.frost,e.frost),bezel:i(t.bezel,e.bezel),pull:i(t.pull,e.pull),falloff:i(t.falloff,e.falloff),sharp:i(t.sharp,e.sharp),rimSharp:i(t.rimSharp,e.rimSharp),lift:i(t.lift,e.lift),gain:i(t.gain,e.gain),curve:i(t.curve,e.curve),saturation:i(t.saturation,e.saturation),shine:i(t.shine,e.shine),sheen:i(t.sheen,e.sheen),hairline:i(t.hairline,e.hairline),hairlineCap:i(t.hairlineCap,e.hairlineCap),dim:i(t.dim,e.dim),shadow:a}}function xa(t,e,n,r=n==="dark"?1:0){if(!e)return t;let i=ko(e),a=t.shadow;if(t.kind==="clear"){let u=pa(e),f=Math.max(t.frost,wd(u.frost)),g=r*r*(3-2*r),m=qr(u.dim*g),x=a?{...a,color:[0,0,0,qr(a.color[3])]}:null;return{...t,frost:f,dim:m,shadow:x}}let s=Math.round(i*12)/64,o=qr(t.dim),l=null;if(a){let u=e.luma*(1-i)*(1-ur(.1,.4,e.contrast)),f=(1+dd*i)*(1-hd*ur(.6,.95,u));l={...a,color:[0,0,0,qr(Math.min(1,a.color[3]*f))]}}if(s===0)return{...t,dim:o,shadow:l};let c=1-s;return{...t,lift:t.lift*c+(1-r)*s,gain:t.gain*c,curve:t.curve*c,saturation:t.saturation*c,dim:o,shadow:l}}function qr(t){return Math.round(t*128)/128}function wd(t){return Math.round(t/1.5)*1.5}function ur(t,e,n){let r=Math.min(1,Math.max(0,(n-t)/(e-t)));return r*r*(3-2*r)}var Xr=t=>Math.min(1,Math.max(0,t)),en=(t,e,n)=>t+(e-t)*n;function Sd(t){return t==="clear"?0:t==="tinted"?1:t===void 0||t==="default"||!Number.isFinite(t)?.5:Xr(t)}var Md=3;function kd(t){return Xr((t-64)/96)}var Ed={light:{sharp:0,rimSharp:0},dark:{sharp:0,rimSharp:0}},Rd={light:{shine:.165,sheen:.099,hairline:.34,hairlineCap:.3},dark:{shine:.22,sheen:.0825,hairline:.34,hairlineCap:0}},Ld={light:{frost:10,lift:128/255,gain:.55,curve:.06,saturation:1.2},dark:{frost:10,lift:30/255,gain:.83,curve:.405,saturation:1.3}};function ya(t){let{kind:e,appearance:n,tint:r}=t,i=n==="dark",a=Math.max(1,Math.min(t.width,t.height)),s=t.floating?1:kd(a),o=Rd[n],l=Xr(t.shadowLift??0),c=t.floating?Ao(i):l>0?Id(Lo(s),Ao(i),l):Lo(s);if(e==="clear")return{kind:e,appearance:n,frost:t.floating?Md:0,bezel:Math.min(20,a*.36),pull:Math.min(1.3,120/a),falloff:0,dispersion:.22,sharp:0,rimSharp:0,lift:0,gain:1,curve:0,saturation:1,shine:o.shine,sheen:o.sheen,hairline:o.hairline,hairlineCap:o.hairlineCap,tint:r,dim:0,shadow:c};let u=Sd(t.tintAmount),f=Ld[n],g=Ed[n],m=u-.5,x=1-(i?.3:.5)*m;return{kind:e,appearance:n,frost:f.frost*(1+.8*m),bezel:Math.min(20,a*.25),pull:Math.min(1,120/a),falloff:0,dispersion:0,sharp:g.sharp,rimSharp:g.rimSharp,lift:i?f.lift:Xr(f.lift*(1+.5*m)),gain:f.gain*x,curve:f.curve*x,saturation:f.saturation*(1-.4*m),shine:i?.275:.198,sheen:o.sheen,hairline:i?.46:.38,hairlineCap:o.hairlineCap,tint:r,dim:0,shadow:c}}var Ad={x:0,y:7,blur:4.4,spread:0,color:[0,0,0,.012]},Td={x:0,y:8,blur:24,spread:0,color:[0,0,0,.06]},Cd={x:0,y:8,blur:48,spread:0,color:[0,0,0,.12]},Bd={x:0,y:8,blur:48,spread:0,color:[0,0,0,.18]};function Lo(t){if(t<=0)return Ad;if(t>=1)return Td;let e=en(2.2,12,t);return{x:0,y:en(7,8,t),blur:e*2,spread:0,color:[0,0,0,en(.012,.06,t)]}}function Id(t,e,n){return{x:en(t.x,e.x,n),y:en(t.y,e.y,n),blur:en(t.blur,e.blur,n),spread:en(t.spread,e.spread,n),color:[0,0,0,en(t.color[3],e.color[3],n)]}}function Ao(t){return t?Bd:Cd}function va(t,e=0){let n=2,r=t.shadow;if(r&&r.color[3]>0){let i=r.blur/2;n=Math.max(n,2.5*i+Math.max(Math.abs(r.x),Math.abs(r.y))+Math.max(0,r.spread))}if(e>0){let i=Math.min(1.5,Math.max(.25,e/2/42));n=Math.max(n,2.5*9*i+6*i)}return Math.ceil(n)}ut();Fa();ii();Oa();fr();gr();var Ut={extent:4e5,period:120,idleMs:150,haltFrames:1};function Vd(t,e){let n=t.scrollLeft,r=t.scrollTop;t.style.overflow="hidden",t.scrollLeft=n,t.scrollTop=r;let i=a=>requestAnimationFrame(()=>{a>1?i(a-1):t.style.overflow=""});i(e)}function al(t,e,n){let r=document.createElement("div");r.className=Ea,r.setAttribute("aria-hidden","true"),r.setAttribute("data-lg-ignore","");let i=document.createElement("div");i.className=Bn,i.dir="ltr";let a=document.createElement("div");a.style.width=`${Ut.extent}px`,a.style.height=`${Ut.extent}px`,i.append(a),r.append(i),t.append(r);let s=Ut.extent/2-Ut.extent/2%Ut.period,o=new AbortController,l={passive:!0,signal:o.signal},c=1,u=-1,f=-1,g=-1,m=0,x=0,b=null,p=!1,y=0,w=0,v=0,h=0,M=NaN,S=NaN,k=null,C=!1,P=()=>{let q=Math.max(1,window.devicePixelRatio||1),ie=t.clientWidth,te=t.clientHeight;ie===u&&te===f&&q===g||(c=g=q,u=ie,f=te,i.style.width=`${ie*c}px`,i.style.height=`${te*c}px`,i.style.transform=`scale(${1/c})`)},R=(q=!1)=>{if(!q&&(y>0||b||p))return;let ie=i.scrollLeft,te=i.scrollTop,z=ie-s,$=z-z%Ut.period,ae=te-s,ue=ae-ae%Ut.period;if($===0&&ue===0)return;i.scrollLeft=ie-$,i.scrollTop=te-ue;let he=i.scrollLeft,Re=i.scrollTop;m+=ie-he,x+=te-Re,M=he,S=Re},I=()=>{window.clearTimeout(w),w=window.setTimeout(()=>{p&&(p=!1,k?.(),k=null,b=null,e.rest?.()),R()},Ut.idleMs)},G=()=>{if(n.telemetry.tick(kt.inputSample),!b)return;let q=i.scrollLeft+m,ie=i.scrollTop+x;if(q===v&&ie===h)return;v=q,h=ie,n.telemetry.tick(kt.inputUnique);let te={x:b.x-(q-b.left)/c,y:b.y-(ie-b.top)/c};p?e.coast?.(te):e.move(te)},F=q=>{window.clearTimeout(w),p=!1,b||R(!0);let ie=i.scrollLeft+m,te=i.scrollTop+x;b={x:q.x,y:q.y,left:ie,top:te},v=ie,h=te,k??=n.addSampler(G),n.wake()},_=q=>{if(C){if(C=!1,q&&G(),e.up(q),q&&e.coast){p=!0,I();return}b=null,k?.(),k=null,Vd(i,Ut.haltFrames),I()}},V=q=>{let ie=t.getBoundingClientRect(),te=t.offsetWidth/(ie.width||1),z=t.offsetHeight/(ie.height||1);return{x:(q.clientX-ie.left)*te,y:(q.clientY-ie.top)*z}};i.addEventListener("pointerdown",q=>{if(q.pointerType!=="touch"||C)return;let ie=V(q);e.down(ie)&&(C=!0,F(ie))},l);let ne=q=>{y=q.targetTouches.length,y===0&&(_(q.type==="touchend"),I())};i.addEventListener("touchstart",q=>{y=q.targetTouches.length,n.wake()},l),i.addEventListener("touchend",ne,l),i.addEventListener("touchcancel",ne,l),i.addEventListener("scroll",()=>{if(!C&&!p&&y===0&&i.scrollLeft===M&&i.scrollTop===S){M=NaN,S=NaN;return}I(),(C||p||y>0)&&n.wake()},l),i.addEventListener("contextmenu",q=>q.preventDefault(),{signal:o.signal});let oe=typeof ResizeObserver<"u"?new ResizeObserver(P):null;oe?.observe(t);let Ae=typeof matchMedia=="function"?matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`):null,we=()=>{Ae?.removeEventListener?.("change",we),Ae=typeof matchMedia=="function"?matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`):null,Ae?.addEventListener?.("change",we),P()};return Ae?.addEventListener?.("change",we),P(),R(!0),{element:r,get active(){return C},destroy(){o.abort(),oe?.disconnect(),Ae?.removeEventListener?.("change",we),window.clearTimeout(w),k?.(),r.remove()}}}Ba();gr();function sl(t){let e=t.ownerDocument,n=e.createElement("div");n.className=Ma,n.setAttribute("aria-hidden","true"),n.setAttribute("data-lg-ignore",""),t.append(n);let r=e.createElement("span");return r.className=ka,{hold(){r.isConnected||n.append(r)},release(){r.isConnected&&r.remove()},destroy(){n.remove()}}}Da();var Ot={restPx:30,lensPx:{x:18,y:12},worthPx:16,holdMs:1e3},$d={x:Ot.restPx,y:Ot.restPx};function cl(t){if(t<=0)return $d;let e=Na({role:"lens",rect:{width:t,height:t}});return{x:Math.ceil(e)+Ot.lensPx.x,y:Math.ceil(e)+Ot.lensPx.y}}function ul(){let t=null,e={x:0,y:0},n=-1/0;return{get until(){return n},wants(r,i,a,s,o){return r!==t&&(e=ll(r,i)),t=r,(e.x+a>s.x||e.y+a>s.y)&&(n=o+Ot.holdMs),o<n}}}Ta();za();gr();Da();ut();function li(t,e,n){let r=t.trim();if(!r||r==="0px"||r==="0")return 0;if(r.indexOf(" ")<0&&r.indexOf("	")<0){let f=parseFloat(r);return Number.isFinite(f)?r.endsWith("%")?f/100*Math.min(e,n):f:0}let i=r.split(/\s+/),a=i[0],s=a?parseFloat(a):0,o=Number.isFinite(s)?a?.endsWith("%")?s/100*e:s:0,l=i[1],c=l?parseFloat(l):0,u=Number.isFinite(c)?l?.endsWith("%")?c/100*n:c:0;return Math.min(o,u)}function yl(t,e,n){return Ht([li(t.borderTopLeftRadius,e,n),li(t.borderTopRightRadius,e,n),li(t.borderBottomRightRadius,e,n),li(t.borderBottomLeftRadius,e,n)],{width:e,height:n})}function vl(t,e){return!(e.visibility!=="visible"||e.contentVisibility==="hidden"||typeof t.checkVisibility=="function"&&!t.checkVisibility({visibilityProperty:!0,contentVisibilityAuto:!0}))}var ml=new WeakMap;function bl(t){let e=ml.get(t);return e||(e=getComputedStyle(t),ml.set(t,e)),e}var xl=t=>{let e=t.opacity;if(e==="1"||e==="")return 1;if(e==="0")return 0;let n=parseFloat(e);return Number.isFinite(n)?n:1},Qd=[];function Ha(t,e,n){let r=e.get(t);if(r!==void 0)return r;let i=t.parentElement,a=i?e.get(i):1;if(a!==void 0){let l=a*xl(n??bl(t));return e.set(t,l),l}let s=Qd;s.length=0;let o=1;for(let l=t;l;l=l.parentElement){let c=e.get(l);if(c!==void 0){o=c;break}s.push(l)}for(let l=s.length-1;l>=0;l-=1){let c=s[l];o*=xl(l===0&&n?n:bl(c)),e.set(c,o)}return s.length=0,o}function Ga(t){let e=t.createElement("canvas");return e.width=e.height=1,e.setAttribute("data-lg-canvas",""),e.setAttribute("aria-hidden","true"),e.setAttribute("data-lg-ignore",""),e.tabIndex=-1,e}function wl(t,e,n,r,i,a){let s=(e.width>0?t.width/e.width:1)||1,o=(e.height>0?t.height/e.height:1)||1,[l,c,u,f]=n,g=-f,m=-l,x=e.width+c,b=e.height+u,p=i>=.5?i+.5:0,y=p>0?2.5*p+Math.max(4,p)+2:0;for(let w of r){let v=w.rect,h=ol(w)+y;g=Math.min(g,v.x-h),m=Math.min(m,v.y-h),x=Math.max(x,v.x+v.width+h),b=Math.max(b,v.y+v.height+h)}return t.x+g*s-1<a.width&&t.x+x*s+1>0&&t.y+m*o-1<a.height&&t.y+b*o+1>0}function Sl(t){return t.overflowX!=="visible"||t.overflowY!=="visible"}function Ml(t,e,n){n==="child"?(t.parentNode!==e||e.firstChild!==t)&&e.prepend(t):t.nextSibling!==e&&e.before(t)}var Zd=["position","zIndex","transform","transformOrigin","opacity","visibility"];function kl(t){for(let e of Zd)t.style[e]=""}function El(t,e,n,r){let i=t.width,a=t.height;for(let l=e.length-1;l>=0;l-=1){let c=e[l].pixels;if(Math.abs(i-c.width)<=1&&Math.abs(a-c.height)<=1)return l}let{width:s,height:o}=t.style;if(Math.abs(i-parseFloat(s)*r)<=1&&Math.abs(a-parseFloat(o)*r)<=1)return-1;for(let l=e.length-1;l>=0;l-=1)if(e[l].frame<=n)return l;return-1}function Rl(t,e,n){let r=t.translate,i=t.rotate,a=t.scale,s=t.transform,o=!!(r&&r!=="none"),l=!!(i&&i!=="none"),c=!!(a&&a!=="none"),u;if(!o&&!l&&!c)u=s&&s!=="none"?s:"";else{let w=[];if(o){let[v="0px",h="0px",M="0px"]=r.split(/\s+/),S=v.endsWith("%")?`${parseFloat(v)/100*e.width}px`:v,k=h.endsWith("%")?`${parseFloat(h)/100*e.height}px`:h;w.push(`translate3d(${S}, ${k}, ${M})`)}if(l){let v=i.split(/\s+/),h=v[0];v.length===1?w.push(`rotate(${h})`):h==="x"?w.push(`rotate3d(1, 0, 0, ${v[1]})`):h==="y"?w.push(`rotate3d(0, 1, 0, ${v[1]})`):h==="z"?w.push(`rotate3d(0, 0, 1, ${v[1]})`):w.push(`rotate3d(${v.join(", ")})`)}if(c){let v=a.split(/\s+/);w.push(`scale3d(${v[0]??"1"}, ${v[1]??"1"}, ${v[2]??"1"})`)}s&&s!=="none"&&w.push(s),u=w.join(" ")}let f=t.transformOrigin,g=f.indexOf(" "),m,x,b;if(g<0)m=f||"0px",x="0px",b="0px";else{m=f.slice(0,g);let w=f.indexOf(" ",g+1);w<0?(x=f.slice(g+1)||"0px",b="0px"):(x=f.slice(g+1,w)||"0px",b=f.slice(w+1)||"0px")}let[p,,,y]=n;return{position:t.position==="fixed"?"fixed":"absolute",zIndex:t.zIndex,transform:u,transformOrigin:`${parseFloat(m)+y}px ${parseFloat(x)+p}px ${b}`,opacity:t.opacity,visibility:t.visibility}}fr();var Wa=new WeakMap;function Ll(t,e){let n=Wa.get(t);if(!n){let i={},a=new Set,s=()=>{for(let h of a)h()},o={x:0,y:0},l={x:0,y:0},c=NaN,u=NaN,f=h=>{if(h.pointerType==="touch"&&h.type==="pointermove"&&!h.buttons)return;let M=h.clientX,S=h.clientY;i.pointer&&o.x===M&&o.y===S||(o.x=M,o.y=S,i.pointer=o,s())},g=()=>{i.pointer!==void 0&&(i.pointer=void 0,s())},m=h=>{h.pointerType==="touch"&&g()},x=h=>{h.relatedTarget||g()},b,p=h=>{if(h.beta===null||h.gamma===null)return;b??={beta:h.beta,gamma:h.gamma},b.beta+=(h.beta-b.beta)*.02,b.gamma+=(h.gamma-b.gamma)*.02;let M=h.gamma-b.gamma,S=h.beta-b.beta;l.x=M,l.y=S,i.tilt=l,!i.pointer&&(Math.abs(M-c)<=.01&&Math.abs(S-u)<=.01||(c=M,u=S,s()))},y={capture:!0,passive:!0};t.addEventListener("pointermove",f,y),t.addEventListener("pointerdown",f,y),t.addEventListener("pointerup",m,y),t.addEventListener("pointercancel",m,y),t.document.addEventListener("mouseout",x,y),t.addEventListener("blur",g);let v=typeof t.DeviceOrientationEvent?.requestPermission!="function"&&"DeviceOrientationEvent"in t;v&&t.addEventListener("deviceorientation",p,{passive:!0}),n={light:i,wakes:a,dispose(){t.removeEventListener("pointermove",f,y),t.removeEventListener("pointerdown",f,y),t.removeEventListener("pointerup",m,y),t.removeEventListener("pointercancel",m,y),t.document.removeEventListener("mouseout",x,y),t.removeEventListener("blur",g),v&&t.removeEventListener("deviceorientation",p)}},Wa.set(t,n)}let r=n;return r.wakes.add(e),{light:r.light,release(){r.wakes.delete(e),r.wakes.size===0&&(r.dispose(),Wa.delete(t))}}}var Ua=-3*Math.PI/4;function Al(t,e,n){if(t.pointer){let r=t.pointer.x-e,i=t.pointer.y-n;if(r*r+i*i>1)return Math.atan2(i,r)}if(t.tilt){let r=-Math.SQRT1_2+t.tilt.x/40,i=-Math.SQRT1_2+t.tilt.y/40;if(r*r+i*i>.0025)return Math.atan2(i,r)}return Ua}function Tl(t,e,n,r=.09){let i=(e-t)%Math.PI;return i>Math.PI/2&&(i-=Math.PI),i<-Math.PI/2&&(i+=Math.PI),Math.abs(i)<.002?{angle:t+i,moving:!1}:{angle:t+i*(1-Math.exp(-Math.max(0,n)/r)),moving:!0}}var jc=t=>t===void 0||!Number.isFinite(t)?1:Math.min(1,Math.max(0,t)),lu=(t,e)=>t===e||t!==null&&e!==null&&t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3],xf=(t,e)=>{if(t===e)return!0;if(t.kind!==e.kind||t.appearance!==e.appearance||t.frost!==e.frost||t.bezel!==e.bezel||t.pull!==e.pull||t.falloff!==e.falloff||t.dispersion!==e.dispersion||t.sharp!==e.sharp||t.rimSharp!==e.rimSharp||t.lift!==e.lift||t.gain!==e.gain||t.curve!==e.curve||t.saturation!==e.saturation||t.shine!==e.shine||t.sheen!==e.sheen||t.hairline!==e.hairline||t.hairlineCap!==e.hairlineCap||t.dim!==e.dim||t.lightAngle!==e.lightAngle||!lu(t.tint,e.tint))return!1;let n=t.shadow,r=e.shadow;return n===r||n!==null&&r!==null&&n.x===r.x&&n.y===r.y&&n.blur===r.blur&&n.spread===r.spread&&n.color[0]===r.color[0]&&n.color[1]===r.color[1]&&n.color[2]===r.color[2]&&n.color[3]===r.color[3]},Qc=(t,e)=>t===e||t!==null&&e!==null&&t.position===e.position&&t.zIndex===e.zIndex&&t.transform===e.transform&&t.transformOrigin===e.transformOrigin&&t.opacity===e.opacity&&t.visibility===e.visibility,Zc=(t,e,n)=>t&&{...t,left:t.left+e,top:t.top+n},yf=(t,e,n)=>({...Zc(t,e,n),cast:Zc(t.cast,e,n)}),Is=(t,e)=>{t.style.left=`${e.left}px`,t.style.top=`${e.top}px`,t.style.width=`${e.width}px`,t.style.height=`${e.height}px`},Jc=(t,e)=>{Is(t.canvas,e),t.cast&&e.cast&&Is(t.cast.canvas,e.cast)},eu=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2],t[3]+e[3]],tu=(t,e,n,r,i)=>t!==null&&t[0]>=e-1&&t[1]>=n-1&&t[2]>=r-1&&t[3]>=i-1?t:null,nu=(t,e)=>{t.room=eu(t.room??t.placedBleed,e);let{cast:n}=t;n&&(n.room=eu(n.room??n.bleed,e))},Br=(t,e)=>{let n=e?"":"none";t.canvas.style.display=n,t.cast&&(t.cast.canvas.style.display=n)},ru=t=>{t.canvas.remove(),t.cast?.canvas.remove(),t.cast=null},vf=16,wf={x:0,y:0,width:0,height:0},Sf={},iu=300,Mf=7,Ts=24,kf=120,Ef=[0,0,0,1],Rf=[1,1,1,1],Lf={luma:0,contrast:1,bright:0,detail:1},Af={shadow:null},au=[!0,!1],Tf=(t,e)=>t===e||Array.isArray(t)&&Array.isArray(e)&&t[0]===e[0]&&t[1]===e[1]&&t[2]===e[2]&&t[3]===e[3],Cf=t=>!t||t[3]===0,su=/var\(|currentcolor|light-dark\(|color-mix\(/i,cu=t=>t.hasAttribute("data-lg-menu-popup")||t.hasAttribute("data-lg-popover")||t.hasAttribute("data-lg-dialog-popup"),Bf=3,Cs=(t,e)=>e&&!cu(t),ou={matches:!1},Bs=t=>typeof matchMedia=="function"?matchMedia(t)??ou:ou,If=(t,e,n)=>t?ga(Vr(t,e,n??void 0)):null,Fi=null;function Pf(t,e){Fi={createRenderClient:t,createCapture:e}}function uu(t={}){let e=t.root??document.body,n=e.ownerDocument;Uo(n);let r=il(),i=No({enabled:t.telemetry??!1});i.mark("liquid-glass:scene");let a=Bs("(prefers-color-scheme: dark)"),s=Bs("(prefers-reduced-motion: reduce)"),o=Bs("(pointer: coarse)"),l=t.appearance??"auto",c=t.material??"regular",u=t.tintAmount,f=t.backdrop,g=t.adaptive??!0,m=t.specular??!1,x=d=>d.options.specular??m,b=()=>l==="auto"?a.matches?"dark":"light":l,p=d=>d.options.appearance??b(),y=d=>d.options.adaptive??g,w=d=>(d.options.material??c)==="regular"&&d.options.appearance===null&&d.options.tint===null&&d.options.body&&wo(d.size.width,d.size.height,d.options.floating),v=0,h=d=>{let A=d.options.tint,T=d.tintCache;if(!A)return T.raw!==null&&(T.raw=null,T.dynamic=!1,T.rgba=null,T.tone=null),T;if(T.raw===A&&(!T.dynamic||T.frame===v))return T;let H=su.test(A),D=Vr(A,d.element,d.computedStyle??void 0);return T.raw=A,T.dynamic=H,T.rgba=D,T.tone=ga(D),T.frame=v,T},M={kind:"regular",appearance:"light",flips:!1,tintTone:null},S=d=>(M.kind=d.options.material??c,M.appearance=p(d),M.flips=w(d),M.tintTone=h(d).tone,M),k=null,C=(d=!1)=>{if(ae||$||!Le||!on)return;let A=G();k!==null&&A[0]===k[0]&&A[1]===k[1]&&A[2]===k[2]&&A[3]===k[3]&&!d||(k=A,Le.destroy(),Le=on(e,Z,{backdrop:A}))},P=[],R=null,I=null,G=()=>{let d=null;if(f&&I?.option===f?d=I.color:f&&(R??=getComputedStyle(e),d=Vr(f,e,R),su.test(f)||(I={option:f,color:d})),d)return d;let A=0;for(let T=e;T;T=T.parentElement,A+=1){let H=P[A];if(H?.node!==T){P.length=A;let j=T===e?R??=getComputedStyle(T):getComputedStyle(T);H={node:T,style:j,text:"",color:null},P.push(H)}let D=H.style.backgroundColor;D!==H.text&&(H.text=D,H.color=it(D));let K=H.color;if(K&&!Cf(K))return K}return b()==="dark"?Ef:Rf},F=new Map,_=new Map,V=[],ne=[],oe=(d,A)=>d.screen.x-A.screen.x,Ae=(d,A)=>A.screen.width*A.screen.height-d.screen.width*d.screen.height||d.id-A.id,we=d=>{let A=V;A.length=0;for(let D of F.values()){let{body:K,floating:j}=D.options;!D.visible||!K||j||!y(D)||d(D)||D.screen.width<=0||D.screen.height<=0||A.push(D)}if(_.clear(),A.length<2){A.length=0;return}A.sort(oe);let T=_,H=ne;for(let D=0;D<A.length;D+=1){let K=A[D],j=K.screen,de=K.options.material??c,ve=p(K),fe=j.x+j.width,ee=j.y+j.height;for(let U=D+1;U<A.length;U+=1){let Y=A[U],re=Y.screen;if(re.x-fe>Ts)break;if((Y.options.material??c)!==de||p(Y)!==ve||Math.max(j.x-(re.x+re.width),re.x-fe)>Ts||Math.max(j.y-(re.y+re.height),re.y-ee)>Ts)continue;let se=T.get(K),be=T.get(Y);if(se&&be){if(se===be)continue;for(let N=0;N<be.length;N+=1){let ot=be[N];se.push(ot),T.set(ot,se)}be.length=0}else if(se)se.push(Y),T.set(Y,se);else if(be)be.push(K),T.set(K,be);else{let N=[K,Y];H.push(N),T.set(K,N),T.set(Y,N)}}}for(let D=0;D<H.length;D+=1)H[D].sort(Ae);H.length=0,A.length=0},q=new Map,ie=new Set,te=1,z=0,$=!1,ae=null,ue=0,he=new Set,Re=new Set,Ye=new Set,Je={draw:!1,awake:!1},xe=!0,Te=!0,Fe=!0,Ke=!0,rt=!0,Qe="",Ie=!1,Pe=!1,st=!1,et=0,rn=window.innerWidth,xn=window.innerHeight,Xt={width:rn,height:xn,dpr:window.devicePixelRatio||1},an=!1,Mt=-1/0,yn=-1/0,Xn=new Float32Array(0),zt=!1,sn=[],ft=0,pt=0,Yn=-1/0,Yt=()=>{ft=0,!$&&!ae&&i.mark("liquid-glass:drawn");let d=sn.splice(0);d.length&&requestAnimationFrame(()=>d.forEach(A=>A()))},Oe=null,Le=null,on=null,L=new Set,B=null,O=null,X=new Map,Z={surfaceOf(d){let A=d instanceof HTMLElement?F.get(d):void 0;return A?{id:A.id,labelsInGlass:A.options.labelsInGlass,body:A.options.body,rank:A.rank||void 0}:null},surfaces:()=>F.keys(),surfaceRect(d){if(!st)return null;let A=d instanceof HTMLElement?F.get(d):void 0;return A?A.visible?A.measured?A.screen:null:wf:null},scriptedAnimations:()=>e.getRootNode()===n?ye.scriptedAnimations():null,onScrolled(){Mt=performance.now(),Te=!0,Ne.requestFrame()},send(d,A){if(Oe)Oe.display(d,A);else for(let T of d.bitmaps)T.image.close()},requestFrame(){Ne.requestFrame()},busy:()=>Ie||Pe||ye.active,telemetry:i},J=(d,A)=>{if(!($||ae)){i.mark("liquid-glass:engine"),on=A,Oe=d({pictures:br(),telemetry:i,onError:T=>queueMicrotask(()=>Yi(T)),onLost:()=>{Ve(),ft=0,he.clear();for(let T of F.values())T.enterFrom=0,T.enterPolls=0,T.labelsFrom=0,T.labelsShown=!1,T.pendingGeometry=T.turn=null,Br(T,!1),T.placed=null,T.element.removeAttribute("data-lg-entered"),T.element.removeAttribute("data-lg-labels"),T.element.toggleAttribute("data-lg-fallback",Cs(T.element,T.options.body))},onReady:()=>{$||ae||(xe=!0,ce.drawNow())}}),B=Oe.onPresented(Bu),O=Oe.onBackdrop(T=>{i.mark("liquid-glass:first-reading"),v+=1;let H=!1;Re.clear();for(let D=0;D<T.length;D+=1){let K=T[D],j=X.get(K.id);j&&(j.adapt=Mo(j.adapt,S(j),So(K)),Re.add(j))}Ye.clear();for(let D of Re){let K=_.get(D);if(!K||K.length<=1){let re=D.adapt.heard;if(!re||Ye.has(D))continue;Ye.add(D);let se=ba(D.adapt,S(D),re);D.adapt=se.state,se.changed&&(H=!0);continue}let j=0,de=0,ve=0,fe=0,ee=0;for(let re=0;re<K.length;re+=1){let se=K[re],be=se.adapt.heard;if(!be)continue;let N=se.screen.width*se.screen.height;N>0&&(j+=N,de+=be.luma*N,ve+=be.contrast*N,fe+=be.bright*N,ee+=be.detail*N)}if(j<=0)continue;let U=1/j,Y={luma:de*U,contrast:ve*U,bright:fe*U,detail:ee*U};for(let re=0;re<K.length;re+=1){let se=K[re];if(Ye.has(se))continue;Ye.add(se);let be=ba(se.adapt,S(se),Y);se.adapt=be.state,be.changed&&(H=!0)}}Re.clear(),Ye.clear(),H&&Ne.requestFrame()});for(let T of F.values())Oe.attach(T.id,T.canvas);k=G(),Le=on(e,Z,{backdrop:k});for(let T of L)T.stop=Le.addSource(T.element);xe=!0,Te=!0,Fe=!0,rt=!0,Qe="",Oe.inFlight()<2&&ce.drawNow()}},W=!1,me=()=>{W||$||ae||(W=!0,queueMicrotask(()=>{W=!1,!($||ae||!xe||!Oe||!Le)&&Oe.inFlight()<2&&ce.drawNow()}))},Ce=r&&n.defaultView?jo(n.defaultView,d=>{$||ae||d.closest("[data-lg-ignore]")||(Te=!0,Ne.invalidate(d))}):mr,_e=NaN,ze=r?n.createElement("div"):null;ze&&(ze.className=La,ze.setAttribute("aria-hidden","true"),ze.setAttribute("data-lg-ignore",""),n.body.append(ze));let He=r?sl(n.body):null,ye=rl(n,()=>{Te=!0,Ne.requestFrame()}),ce=qo({gesture:r,telemetry:i,sample(){for(let d of ie)d()},wants(d){if(ae)return Je.draw=xe||Ie,Je.awake=an,Je;if((xe||Ie)&&(Te||Pe))return zt=!0,Je.draw=!0,Je.awake=!0,Je;let A=ye.peek();(xe||Ie||A)&&(Te||Pe||A)?zt=!0:r||an||d-yn>=80?(yn=d,zt=!1,Le?.scrolledFrom(Xn)&&(xe=!0,Te=!0,Mt=d)):zt=!0;let T=xe||Ie||A||ye.check(!0);return Je.draw=T,Je.awake=T||an||d-Mt<kf,Je},inFlight:()=>Oe?.inFlight()??0,draw(d,A){let T=zu(d,A);return T&&He?.hold(),T},step(d,A){eo(d,A),xe=!0},park(){He?.release(),Ie=!1,Pe=!1}}),le=0,Ve=()=>{le&&(cancelAnimationFrame(le),le=0)},ln=(d,A)=>{let T=d.pendingGeometry;if(!T)return!1;let{boxes:H}=T,D=T.polls>A?H.length-1:El(d.canvas,H,pt,window.devicePixelRatio||1);return D>=0&&(Jc(d,H[D].box),H.splice(0,D+1),T.polls=0),H.length?!0:(d.pendingGeometry=null,!1)},_s=d=>d.pendingGeometry===null&&d.turn===null&&d.enterFrom<=0&&(d.labelsShown===d.options.labelsInGlass||d.labelsFrom===0),Ui=()=>{if(le=0,$||ae)return;let d=!1,A=o.matches?40:12;for(let T of he)T.enterFrom>0&&pt>=T.enterFrom?(T.enterPolls+=1,!$i(T)&&T.enterPolls<12&&(d=!0)):Vi(T)&&(T.labelsPolls+=1,$i(T)||(d=!0)),T.pendingGeometry&&(T.pendingGeometry.polls+=1),ln(T,A)&&(d=!0),_s(T)&&he.delete(T);d?le=requestAnimationFrame(Ui):ft!==0&&pt>=ft&&Yt()},zs=()=>{if(!Oe||!Le||Ie||ye.active||!Le.settled())return!1;for(let d of F.values())if(d.pendingGeometry||d.turn||r&&ni.has(d.element))return!1;for(let d of F.values())if(d.visible&&!d.culled&&y(d)&&d.adapt.shown===null)return!1;return!0},Vi=d=>d.options.steady&&d.options.labelsInGlass&&!d.labelsShown&&d.labelsFrom>0&&pt>=d.labelsFrom&&d.labelsPolls<Mf&&o.matches;function $i(d){if(d.enterFrom>0&&pt>=d.enterFrom){if(d.canvas.width===1&&d.canvas.height===1)return!1;d.enterFrom=-1,d.element.removeAttribute("data-lg-fallback"),d.element.setAttribute("data-lg-entered",""),d.options.labelsInGlass&&Le?.invalidate(d.element)}return Vi(d)?!1:(d.labelsShown!==d.options.labelsInGlass&&d.labelsFrom>0&&pt>=d.labelsFrom&&(d.labelsShown=d.options.labelsInGlass,d.element.toggleAttribute("data-lg-labels",d.labelsShown),d.element.removeAttribute("data-lg-ink")),!0)}function Bu(d){if(i.mark("liquid-glass:first-present"),pt=d,he.size>0)for(let A of he)r&&A.pendingGeometry&&ln(A,1/0),A.turn&&d>=A.turn.frame&&(Br(A,A.turn.shown),A.turn=null),!$i(A)&&(A.enterPolls<12||Vi(A))&&!le&&(le=requestAnimationFrame(Ui)),_s(A)&&he.delete(A);ft!==0&&d>=ft&&!le&&Yt()}let Iu=d=>d instanceof Element&&(d.hasAttribute("data-lg-canvas")||d.closest("[data-lg-ignore]")!==null),Hs=new MutationObserver(d=>{let A=!1,T=!1,H=null,D=!1;for(let K=0;K<d.length;K+=1){let j=d[K],de=j.target,ve;if(de===H?ve=D:(H=de,ve=D=Iu(de)),!(ve||ri(j))){if(j.attributeName==="data-lg-press"&&de instanceof HTMLElement){let fe=F.get(de);fe&&(Fe=!0,fe.styleDirty=!0,A=!0);continue}if(!(j.type==="attributes"&&(j.attributeName?.startsWith("data-lg-")??!1))&&!(r&&j.attributeName==="style"&&de instanceof HTMLElement&&(de.hasAttribute("data-lg-slider-fill")||de.hasAttribute("data-lg-slider-track"))&&In(j.oldValue,de.getAttribute("style"))))if(A=!0,j.type==="childList")et+=1,Fe=!0,T=!0;else if(de instanceof HTMLElement){if(j.attributeName==="style"&&In(j.oldValue,de.getAttribute("style")))continue;et+=1;let fe=F.get(de);fe?(fe.cssRadii=null,fe.styleDirty=!0):!T&&F.size>0&&de.childElementCount!==0&&de.querySelector("[data-lg-surface]")&&(Fe=!0,T=!0)}else et+=1}}if(A){if(ye.hint(),T)for(let K of F.values())K.styleDirty=!0;Te=!0,Ne.requestFrame()}});Hs.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0});let vn=[],Pr=typeof ResizeObserver<"u"?new ResizeObserver(d=>{et+=1;for(let A=0;A<d.length;A+=1){let T=d[A],H=T.target instanceof HTMLElement?F.get(T.target):void 0;H&&(H.cssRadii=null,H.styleDirty=!0,Ks(H,D=>vn.push(D)))}if(vn.length>0){for(let A=0;A<vn.length;A+=1)vn[A]();vn.length=0}Te=!0,Ne.requestFrame()}):null;Pr?.observe(e);let Gs=e.getBoundingClientRect().width,Ws=new MutationObserver(()=>{let{width:d}=e.getBoundingClientRect();d!==Gs&&Le?.invalidate(),Gs=d,et+=1,Te=!0,Ne.requestFrame()});for(let d=e.parentElement;d;d=d.parentElement)Ws.observe(d,{attributes:!0});let Us=new AbortController,Kt={passive:!0,capture:!0,signal:Us.signal},Pu=typeof ContentVisibilityAutoStateChangeEvent<"u",Vs=d=>{Ho(d)||(Pu||(et+=1),Mt=performance.now(),Te=!0,Ne.requestFrame())},$s=()=>{et+=1,Mt=performance.now(),Te=!0,Ne.requestFrame()};window.addEventListener("scroll",Vs,Kt);let Fu=()=>{et+=1};for(let d of["contentvisibilityautostatechange","change","focusin","focusout","hashchange","toggle","transitionend","transitioncancel","animationend","animationcancel"])window.addEventListener(d,Fu,Kt);window.addEventListener("resize",$s,Kt),window.visualViewport?.addEventListener("resize",$s,Kt),window.visualViewport?.addEventListener("scroll",Vs,Kt),window.addEventListener("touchstart",()=>{an=!0,ce.wake()},Kt);let qs=d=>{d.touches.length>0||(an=!1,ce.wake())};window.addEventListener("touchend",qs,Kt),window.addEventListener("touchcancel",qs,Kt);let Xs=()=>{if(l==="auto"){for(let d of F.values())d.element.setAttribute("data-lg-appearance",p(d));Ke=!0,Ne.requestFrame()}};a.addEventListener?.("change",Xs);let Ou=(d,A)=>{let{size:T}=d;return d.options.radius!==null?ct(d.options.radius,T):(d.cssRadii??=yl(A??getComputedStyle(d.element),T.width,T.height),d.cssRadii)},Ys=(d,A)=>{let{element:T}=d;if(!T.isConnected){d.computedStyle=null,d.visible=!1,d.styleDirty=!0;return}let H=T.offsetWidth,D=T.offsetHeight;if(H<=0||D<=0){d.visible=!1,d.styleDirty=!0;return}let K=d.computedStyle??=getComputedStyle(T),j=!d.visible||d.styleDirty||d.visibilityChecked!==et;if(j&&(d.visibilityChecked=et),!vl(j?T:Sf,K)){d.visible=!1,d.styleDirty=!0;return}let de=d.measured;d.visible=!0;let ve=H!==d.size.width||D!==d.size.height;ve&&(d.options.steady&&d.placed&&nu(d,[0,d.size.width-H,d.size.height-D,0]),d.size={width:H,height:D},d.cssRadii=null,d.styleDirty=!0);let fe=d.border,ee=T.clientLeft,U=T.clientTop;(fe.left!==ee||fe.top!==U)&&(d.border={left:ee,top:U});let Y=r?ni.get(T):void 0,re=d.surfaceParent?.element,se=r&&re?ni.get(re):void 0;if(Y)d.screen=Y;else if(se&&re)d.screen=tl(T.getBoundingClientRect(),re.getBoundingClientRect(),se);else{let Ge=T.getBoundingClientRect(),qe=d.screen;(!de||Ge.x!==qe.x||Ge.y!==qe.y||Ge.width!==qe.width||Ge.height!==qe.height)&&(d.screen=Kr(Ge))}let be=o.matches||d.options.steady;if((d.styleDirty||d.host==="sibling")&&(d.styleDirty=!1,d.host=Sl(K)&&K.position!=="sticky"?"sibling":"child",d.style=d.host==="sibling"?K:null,!be)){let Ge=T.offsetLeft,qe=T.offsetTop;(Ge!==d.offset.left||qe!==d.offset.top)&&(d.offset={left:Ge,top:qe})}if(be){let Ge=T.offsetLeft,qe=T.offsetTop;ve&&Ks(d,jt=>gt.push(jt),Ge,qe),(Ge!==d.offset.left||qe!==d.offset.top)&&(d.offset={left:Ge,top:qe})}let N=d.screen,ot=iu+d.reach,pe=iu+d.reachY;if(d.opacity=N.x+N.width<-ot||N.y+N.height<-pe||N.x>rn+ot||N.y>xn+pe?NaN:Y?1:Ha(T,A,K),ve||!de||d.options.radius===null){let Ge=Ou(d,K),qe=d.radii;(ve||Ge[0]!==qe[0]||Ge[1]!==qe[1]||Ge[2]!==qe[2]||Ge[3]!==qe[3])&&(d.radii=Ge,d.shapes=null)}de||(d.measured=!0,ue-=1)},Ks=(d,A,T,H)=>{let{canvas:D,cast:K,element:j,offset:de}=d;if(!o.matches&&!d.options.steady||d.host!=="child"||!d.placed)return;let ve=T??j.offsetLeft,fe=H??j.offsetTop,ee=ve-de.left,U=fe-de.top;!ee&&!U||(d.offset={left:ve,top:fe},d.options.steady&&nu(d,[U,-ee,-U,ee]),d.placed={...d.placed,box:{...d.placed.box,left:NaN}},A(()=>{let Y=d.pendingGeometry;if(Y){let re=Y.boxes;for(let se=0;se<re.length;se+=1){let be=re[se];re[se]={...be,box:yf(be.box,-ee,-U)}}}D.style.left=`${parseFloat(D.style.left)-ee}px`,D.style.top=`${parseFloat(D.style.top)-U}px`,K&&(K.canvas.style.left=`${parseFloat(K.canvas.style.left)-ee}px`,K.canvas.style.top=`${parseFloat(K.canvas.style.top)-U}px`)}))},Nu=d=>{let A=d.options.material??c,T=p(d),H=Math.round(d.size.width),D=Math.round(d.size.height),K=h(d).rgba,{floating:j,overhang:de,lensHeight:ve,shadowLift:fe}=d.options,ee=j&&d.element.hasAttribute("inert")&&cu(d.element),U=y(d),{mix:Y,shown:re,tone:se,labels:be}=d.adapt,N=U?re:null,ot=U&&w(d.adaptParent??d),pe=d.materialInputs,Ge=pe.kind===A&&pe.tintAmount===u&&pe.look===T&&pe.width===H&&pe.height===D&&lu(pe.tint,K)&&pe.floating===j&&pe.exiting===ee&&pe.flipping===ot&&pe.mix===Y&&(pe.levels===N||pe.levels!==null&&N!==null&&pe.levels.luma===N.luma&&pe.levels.contrast===N.contrast&&pe.levels.bright===N.bright&&pe.levels.detail===N.detail)&&pe.tone===se&&pe.adapts===U&&pe.labels===be&&pe.shadowLift===fe;if(d.material&&Ge)return d.material;pe.kind=A,pe.tintAmount=u,pe.look=T,pe.width=H,pe.height=D,pe.tint=K,pe.floating=j,pe.exiting=ee,pe.flipping=ot,pe.mix=Y,pe.levels=N,pe.tone=se,pe.adapts=U,pe.labels=be,pe.shadowLift=fe;let qe=N?`${N.luma.toFixed(3)},${N.contrast.toFixed(3)},${N.bright.toFixed(3)},${N.detail.toFixed(3)}`:"",jt=`${A}|${String(u)}|${T}|${H}|${D}|${K?.join(",")??""}|${j}|${ee}|${ot?Y.toFixed(3):""}|${qe}|${se}|${U?be.toFixed(3):""}|${fe.toFixed(3)}`;if(!d.material||jt!==d.materialKey){let cn=nt=>ya({kind:A,appearance:nt,width:H,height:D,tint:K,floating:j,tintAmount:u,shadowLift:fe}),un=ot?Ro(cn("light"),cn("dark"),Y):cn(T),E=xa(un,N,se,U?be:void 0),je=ee?{...E,shadow:null}:E;(!d.material||!xf(d.material,je))&&(d.material=je),d.materialKey=jt,d.options.shadowLift>0&&(d.lifted=!0);let tt=Math.ceil(de),Qt=Math.ceil(d.options.overhangY??de),mt=va(Af,ve);if(d.glassReach=mt+tt,d.glassReachY=mt+Qt,d.options.bleed!==null)d.reach=d.options.bleed,d.reachY=d.options.bleed;else{let nt=d.lifted?ya({kind:A,appearance:T,width:H,height:D,tint:K,floating:!0,tintAmount:u}):un,At=U?xa(nt,Lf,se):nt,Qn=va(At,ve);d.reach=Qn+tt,d.reachY=Qn+Qt}}return d.material},Du=d=>{if(d.shapes)return d.shapes;let A=d.options.smoothing,T=[],H=!1;if(d.layers.size>0)for(let D of d.layers.values())for(let K=0;K<D.length;K+=1){let j=D[K];j.role==="body"&&(H=!0),T.push(j.smoothing===void 0?{...j,smoothing:A}:j)}return d.options.body&&!H&&T.unshift({role:"body",rect:{x:0,y:0,width:d.size.width,height:d.size.height},radii:d.radii,smoothing:A,lift:0,magnify:1,alpha:1,merge:0,tint:null,light:0}),d.shapes=T,T},gt=[],js=0,Qs=0,wn=null,qi=!1,Zs=1/60,Fr=()=>{let d=!1;for(let A of F.values())if(x(A)){d=!0;break}d&&!wn?wn=Ll(window,()=>Ne.requestFrame()):!d&&wn&&(wn.release(),wn=null)},Xi=!1,Js=!1,eo=(d,A)=>{if(q.size===0)return Ie=!1,Pe=!1,!1;Js=ye.peek(),Xi=!0;let T=!1,H=!1;_e=d;for(let D=0;D<au.length;D+=1){let K=au[D];for(let[j,de]of q)if(de===K)try{j(d,A)&&(T=!0,de&&(H=!0,Pe=!0))}catch(ve){console.error(ve)}}return _e=NaN,Xi=!1,Ie=T,Pe=H,H},to=d=>{let A=d.surfaceParent;return A?.visible&&y(A)?A:null},Kn=new Map,Or=new Set,no=(d,A)=>{if(Or.has(d))return;Or.add(d);let T=_.get(d)?.[0];d.adaptParent=to(d)??(T&&T!==d?T:null),d.adaptParent&&no(d.adaptParent,A);let H=S(d),D=H.tintTone??H.appearance,K=y(d);if(!K)(d.adapt.tone!==D||d.adapt.shown)&&(d.adapt={...ma(H.appearance),tone:D,labels:D==="dark"?1:0});else{let ve=Eo(d.adapt,H,A,s.matches),fe=d.adaptParent?.adapt,ee=ve.state;d.adapt=fe&&(ee.tone!==fe.tone||ee.mix!==fe.mix||ee.labels!==fe.labels||ee.pending!==fe.pending||ee.pendingFor!==fe.pendingFor)?{...ee,tone:fe.tone,mix:fe.mix,labels:fe.labels,pending:fe.pending,pendingFor:fe.pendingFor}:ee,ve.moving&&(Ie=!0)}let j=K?d.adapt.tone:D,de=K&&d.adapt.labels!==(j==="dark"?1:0);de!==d.fading&&(d.fading=de,gt.push(()=>{de?d.element.setAttribute("data-lg-fading",""):(d.element.removeAttribute("data-lg-fading"),Le?.invalidate(d.element))})),j!==d.tone&&(d.tone=j,gt.push(()=>{d.element.setAttribute("data-lg-tone",j),Le?.invalidate(d.element);for(let ve of d.toneListeners)ve(j)}))},Sn=0,_u=()=>{Sn=0,Ne.requestFrame()},jn=[0,0,0,0],zu=(d,A)=>{if(Zs=A,v+=1,qi=!1,ue>0){Kn.clear();for(let E of F.values())E.measured||Ys(E,Kn);Kn.clear()}let T=Pe,H=eo(d,A);if(xe=!1,ae||$||!Oe||!Le)return!1;if(Fe){Fe=!1,Ke=!0;let E=[];for(let tt of F.keys())tt.isConnected&&E.push(tt);let je=gl(E);for(let tt of F.values()){tt.rank=je.get(tt.element)??0;let Qt=tt.element.parentElement?.closest("[data-lg-surface]");tt.surfaceParent=(Qt instanceof HTMLElement?F.get(Qt):void 0)??null}}if(rt){rt=!1;let E=Of(F.values()),je=E.join();je!==Qe&&(Qe=je,Oe.prepare(E))}let D=ye.peek()||!(Te||T||H)&&ye.active;D&&(et+=1);let K=Te||T||H||D;Te=!1;let j=Kn;j.clear();let de=!1;if(K||ue>0){let E=i.enabled?performance.now():-1;try{for(let je of F.values())!K&&je.measured||(Ys(je,j),de=!0)}finally{E>=0&&i.tick(kt.measure,performance.now()-E)}}else i.enabled&&i.tick(kt.measure,0);(de||Ke)&&(Ke=!1,we(to));let ve=Or;ve.clear();for(let E of F.values())E.visible&&no(E,A);C(),st=!0;try{Le.flush()}catch(E){return gt.length=0,Yi(`Could not capture the glass backdrop: ${E instanceof Error?E.message:String(E)}`),!1}finally{st=!1}i.mark("liquid-glass:first-capture");let fe=Le.scrollDeltas();yn=d,zt&&!Nf(fe,Xn)&&(Mt=d,K||(Te=!0,Ne.requestFrame())),zt=!1,Xn=fe;let ee=[],U=[],Y=window.innerWidth,re=window.innerHeight,se=window.devicePixelRatio||1;(Y!==Xt.width||re!==Xt.height||se!==Xt.dpr)&&(Xt={width:Y,height:re,dpr:se});let be=Xt;if(Y!==rn)for(let E of F.values())E.room=null,E.cast&&(E.cast.room=null);rn=Y,xn=re;let N=n.documentElement,ot=F.size>0?N.clientWidth:0,pe=F.size>0?N.clientHeight:0,Ge=F.size>0&&N.scrollWidth-ot<=js+1,qe=F.size>0&&N.scrollHeight-pe<=Qs+1,jt=0,cn=0,un=1/0;for(let E of F.values()){let je=E.element.hasAttribute("data-lg-hidden");if(!E.visible||je){(je||E.host==="sibling")&&E.canvas.style.display!=="none"&&E.turn?.shown!==!1&&(r&&je?(E.turn={shown:!1,frame:z+1},he.add(E)):gt.push(()=>Br(E,!1)),E.placed=null);continue}let tt=E.surfaceParent,Qt=r&&!!tt&&tt.element.hasAttribute("data-lg-revealing");if(Qt&&E.enterFrom===0){let Q=z+1-Math.max(Yn,tt.enterFrom);if(tt.enterFrom===0||Q<Bf)continue;Yn=z+1}let mt=Nu(E);if(Qt&&E.placed&&!E.pendingGeometry&&E.sentShapes===E.shapes&&(E.sentMaterial===mt||E.specular!==null&&E.specular.base===mt&&E.sentMaterial===E.specular.material)&&!E.culled&&(E.enterFrom===-1||E.enterFrom>0&&E.enterPolls<2)){let Q=E.steadyPlace;(!Q||Q.screen!==E.screen||Q.size!==E.size)&&(Q=E.steadyPlace={id:E.id,screen:E.screen,size:E.size}),U.push(Q);continue}if(x(E)){let Q=E.screen,De=Tl(E.lightAngle,Al(wn?.light??{},Q.x+Q.width/2,Q.y+Q.height/2),Zs);E.lightAngle=De.angle,De.moving&&(qi=!0);let Jt=Math.round(De.angle*1e3)/1e3,Bt=E.specular;(!Bt||Bt.base!==mt||Bt.material.lightAngle!==Jt)&&(Bt=E.specular={base:mt,material:{...mt,lightAngle:Jt}}),mt=Bt.material}let{reach:nt,reachY:At}=E,Qn=E.size.width>0?E.screen.width/E.size.width:1,io=E.size.height>0?E.screen.height/E.size.height:1,Mn=nt,kn=At;if(E.style?.position!=="fixed"){let Q=(ot-(E.screen.x+E.screen.width))/(Qn||1);Ge&&(Mn=Math.min(nt,Math.max(0,Math.floor(Q)))),jt=Math.max(jt,(nt-Math.max(0,Q))*Qn);let De=(pe-(E.screen.y+E.screen.height))/(io||1);qe&&(kn=Math.min(At,Math.max(0,Math.floor(De)))),cn=Math.max(cn,(At-Math.max(0,De))*io)}let{host:Tt,options:En}=E,Ki=r&&Tt==="child"&&!En.floating&&En.bleed===null;if(!Ki&&E.cast){let{canvas:Q}=E.cast;E.cast=null,gt.push(()=>Q.remove())}if(Ki&&!E.cast&&En.body&&nt-E.glassReach>=vf){let Q=Ga(n);Q.style.zIndex="-2",E.cast={canvas:Q,bleed:[At,Mn,kn,nt],room:null},Oe.attach(E.id,Q,!0)}let{cast:Xe}=E;if(Xe){let Q=tu(Xe.room,At,Mn,kn,nt);if(Xe.room=Q,Q)Xe.bleed=Q;else{let De=Xe.bleed;(De[0]!==At||De[1]!==Mn||De[2]!==kn||De[3]!==nt)&&(Xe.bleed=[At,Mn,kn,nt])}}let Nr=Du(E),Zn=At,Jn=Mn,er=kn,tr=nt;Xe&&(Zn=Math.min(Zn,E.glassReachY),Jn=Math.min(Jn,E.glassReach),er=Math.min(er,E.glassReachY),tr=Math.min(tr,E.glassReach));let ji=Zn,Qi=Jn,Zi=er,Ji=tr,ea=!0;if(Ki){let Q=cl(En.lensHeight),De=Math.min(Zn,Q.y),Jt=Math.min(Jn,Q.x),Bt=Math.min(er,Q.y),An=Math.min(tr,Q.x);ea=Zn-De<Ot.worthPx&&Jn-Jt<Ot.worthPx&&er-Bt<Ot.worthPx&&tr-An<Ot.worthPx||E.watch.wants(Nr,E.size,Xe?0:nt-E.glassReach,Q,d),ea||(ji=De,Qi=Jt,Zi=Bt,Ji=An)}let Ct=tu(E.room,ji,Qi,Zi,Ji);E.room=Ct;let nr=Ct?Ct[0]:ji,Dr=Ct?Ct[1]:Qi,_r=Ct?Ct[2]:Zi,rr=Ct?Ct[3]:Ji,zr=E.bleed;(nr!==zr[0]||Dr!==zr[1]||_r!==zr[2]||rr!==zr[3])&&(E.bleed=Ct??[nr,Dr,_r,rr]);let ir=E.placedBleed,Hr=Xe?.bleed??ir;if(jn[0]=Math.max(nr,ir[0],Hr[0]),jn[1]=Math.max(Dr,ir[1],Hr[1]),jn[2]=Math.max(_r,ir[2],Hr[2]),jn[3]=Math.max(rr,ir[3],Hr[3]),E.culled=E.pendingGeometry===null&&!wl(E.screen,E.size,jn,Nr,mt.frost,be),E.culled){Tt==="sibling"&&E.canvas.style.display!=="none"&&(gt.push(()=>Br(E,!1)),E.placed=null);let Q=E.steadyPlace;(!Q||Q.screen!==E.screen||Q.size!==E.size)&&(Q=E.steadyPlace={id:E.id,screen:E.screen,size:E.size}),U.push(Q);continue}E.enterFrom===0&&(E.enterFrom=z+1,he.add(E));let Gr=En.labelsInGlass&&(!En.steady||E.labelsFrom>0||Le.settled(E.id));Gr!==E.labelsShown&&!E.labelsFrom&&(E.labelsFrom=z+1,E.labelsPolls=0,he.add(E)),Number.isNaN(E.opacity)&&(E.opacity=Ha(E.element,j)),E.placedBleed=E.bleed,ea&&E.watch.until>d&&(un=Math.min(un,E.watch.until));let ao=Nr!==E.sentShapes,so=mt!==E.sentMaterial,ar=Xe?Xe.bleed:void 0;if(ao||so){let Q={id:E.id,rank:E.rank,screen:E.screen,size:E.size,opacity:E.opacity,bleed:E.bleed,...ar&&{cast:ar},labelsInGlass:Gr};ao&&(Q.shapes=E.sentShapes=Nr),so&&(Q.material=E.sentMaterial=mt),E.steadyUpdate=null,ee.push(Q)}else{let Q=E.steadyUpdate;(!Q||Q.rank!==E.rank||Q.screen!==E.screen||Q.size!==E.size||Q.opacity!==E.opacity||Q.bleed!==E.bleed||Q.cast!==ar||Q.labelsInGlass!==Gr)&&(Q=E.steadyUpdate={id:E.id,rank:E.rank,screen:E.screen,size:E.size,opacity:E.opacity,bleed:E.bleed,...ar&&{cast:ar},labelsInGlass:Gr}),ee.push(Q)}let{canvas:dn,element:sr}=E,oo=Tt==="child"?-E.border.left:E.offset.left,lo=Tt==="child"?-E.border.top:E.offset.top,co=oo-rr,uo=lo-nr,ho=E.size.width+rr+Dr,fo=E.size.height+nr+_r,ta=0,na=0,ra=0,ia=0;if(Xe){let Q=Xe.bleed;ta=oo-Q[3],na=lo-Q[0],ra=E.size.width+Q[3]+Q[1],ia=E.size.height+Q[0]+Q[2]}let or=E.style?Rl(E.style,E.size,E.bleed):null,Zt=E.placed,Rn=Zt?.box??null,Ln=Rn?.cast??null,aa=Rn===null||Rn.left!==co||Rn.top!==uo||Rn.width!==ho||Rn.height!==fo||Xe!==null!=(Ln!==null)||Xe!==null&&Ln!==null&&(Ln.left!==ta||Ln.top!==na||Ln.width!==ra||Ln.height!==ia),lr=Tt==="child"?dn.parentNode!==sr||sr.firstChild!==dn:dn.nextSibling!==sr,po=Xe!==null&&Xe.canvas.parentNode!==sr;if(aa||Zt===null||Zt.host!==Tt||!Qc(Zt.mirrored,or)||lr||po){let Q=Xe?{left:ta,top:na,width:ra,height:ia}:null;if(po&&Q){let De=Xe.canvas;gt.push(()=>{Is(De,Q),E.canvas.after(De)})}if(aa||Zt===null||Zt.host!==Tt||!Qc(Zt.mirrored,or)||lr){let De={left:co,top:uo,width:ho,height:fo,cast:Q},Jt=dn.style.display!=="none",Bt=(Zt!==null||E.turn?.shown===!1)&&!lr&&Jt,An=r&&!Jt&&!lr&&E.enterFrom===-1;An?E.turn?.shown||(E.turn={shown:!0,frame:z+1},he.add(E)):E.turn=null,E.placed={host:Tt,box:De,mirrored:or};let go=be.dpr;gt.push(()=>{if(lr&&(Ml(dn,sr,Tt),Tt==="child"&&kl(dn)),or&&Object.assign(dn.style,or),An||Br(E,!0),(Bt||An)&&aa){let sa=E.pendingGeometry??={boxes:[],polls:0};sa.boxes.length>=12&&sa.boxes.shift(),sa.boxes.push({box:De,frame:z,pixels:{width:Math.min(8192,Math.max(1,Math.ceil(De.width*go))),height:Math.min(8192,Math.max(1,Math.ceil(De.height*go)))}}),he.add(E),le||(le=requestAnimationFrame(Ui))}else E.pendingGeometry=null,Jc(E,De)})}}}if(js=jt,Qs=cn,Sn&&(window.clearTimeout(Sn),Sn=0),Number.isFinite(un)&&(Sn=window.setTimeout(_u,Math.max(1,un-d+1))),z+=1,Oe.frame({sequence:z,time:d,viewport:be,scroll:fe,surfaces:ee,offscreen:U}),gt.length>0){let E=gt.splice(0);for(let je=0;je<E.length;je+=1)E[je]()}return j.clear(),ve.clear(),qi&&(Ie=!0),sn.length&&zs()&&(ft=z),!0},ro=d=>{ru(d),d.element.removeAttribute("data-lg-entered"),d.element.removeAttribute("data-lg-labels"),d.options.body&&d.element.setAttribute("data-lg-fallback","")};function Yi(d){if(!(ae||$)){ae=d,console.warn(`Liquid Glass is unavailable, surfaces fall back to a translucent background: ${d}`),Ve(),Le?.destroy(),Le=null,B?.(),O?.(),Oe?.dispose(),Oe=null;for(let A of F.values())ro(A);Ne.requestFrame(),Yt()}}let Ne={root:e,telemetry:i,get material(){return c},get appearance(){return b()},get reducedMotion(){return s.matches},controllers:r,get error(){return ae},addSurface:(d,A={})=>{let T=F.get(d);if(T)return T.handle.update(A),T.handle;let H=te++,D=Ff.has(d.style.position)?null:getComputedStyle(d),K=D!==null&&D.position==="static",j=d.style.isolation,de=Ga(n);d.prepend(de),K&&(d.style.position="relative"),j||(d.style.isolation="isolate"),d.setAttribute("data-lg-surface",""),d.setAttribute("data-lg-appearance",A.appearance??b());let ve=If(A.tint??null,d,D)??A.appearance??b();d.setAttribute("data-lg-tone",ve);let fe={id:H,element:d,get size(){return ee.size},get radii(){return ee.radii},get smoothing(){return ee.options.smoothing},get tone(){return ee.tone},onTone(U){return ee.toneListeners.add(U),()=>{ee.toneListeners.delete(U)}},setShapes(U,Y=""){if(U.length===0){if(!ee.layers.delete(Y))return}else{if(ee.layers.get(Y)===U)return;ee.layers.set(Y,U)}ee.shapes=null,Ne.requestFrame()},update(U){let Y=ee.options,re=!1,se=!1,be=!1;if("radius"in U){let N=U.radius??null;Tf(N,Y.radius)||(Y.radius=N,ee.cssRadii=null,ee.styleDirty=!0,ee.measured&&(ee.measured=!1,ue+=1),be=!0,re=!0)}if("smoothing"in U){let N=jc(U.smoothing);N!==Y.smoothing&&(Y.smoothing=N,be=!0,re=!0)}if("material"in U){let N=U.material??null;N!==Y.material&&(Y.material=N,se=!0,Ke=!0,re=!0)}if("tint"in U){let N=U.tint??null;N!==Y.tint&&(Y.tint=N,se=!0,Ke=!0,re=!0)}if("bleed"in U){let N=U.bleed??null;N!==Y.bleed&&(Y.bleed=N,se=!0,re=!0)}if("overhang"in U){let N=U.overhang??0;N!==Y.overhang&&(Y.overhang=N,se=!0,re=!0)}if("overhangY"in U&&U.overhangY!==Y.overhangY&&(Y.overhangY=U.overhangY,se=!0,re=!0),"lensHeight"in U){let N=U.lensHeight??0;N!==Y.lensHeight&&(Y.lensHeight=N,rt=!0,se=!0,re=!0)}if("floating"in U){let N=U.floating??!1;N!==Y.floating&&(Y.floating=N,se=!0,Ke=!0,re=!0)}if("appearance"in U){let N=U.appearance??null;N!==Y.appearance&&(Y.appearance=N,d.setAttribute("data-lg-appearance",p(ee)),se=!0,Ke=!0,re=!0)}if("body"in U){let N=U.body??!0;N!==Y.body&&(Y.body=N,rt=!0,be=!0,Ke=!0,re=!0,d.toggleAttribute("data-lg-fallback",Y.body&&(!!ae||ee.enterFrom!==-1&&Cs(d,!0))),Le?.invalidate(d))}if("adaptive"in U){let N=U.adaptive??null;N!==Y.adaptive&&(Y.adaptive=N,se=!0,Ke=!0,re=!0)}if("shadowLift"in U){let N=U.shadowLift??0;N!==Y.shadowLift&&(Y.shadowLift=N,re=!0)}if("steady"in U){let N=U.steady??!1;N!==Y.steady&&(Y.steady=N,re=!0)}if("specular"in U){let N=U.specular??null;N!==Y.specular&&(Y.specular=N,Fr(),re=!0)}if("labelsInGlass"in U){let N=U.labelsInGlass??!1;N!==Y.labelsInGlass&&(Y.labelsInGlass=N,ee.labelsFrom=0,(!Y.steady||Y.labelsInGlass)&&(ee.labelsShown=!1,d.removeAttribute("data-lg-labels")),d.toggleAttribute("data-lg-ink",Y.labelsInGlass&&(o.matches||Y.steady)),Le?.invalidate(d),re=!0)}re&&(se&&(ee.material=null),be&&(ee.shapes=null),Ne.requestFrame())},remove(){if(F.has(d)){F.delete(d),ee.measured||(ue-=1),he.delete(ee),rt=!0,Fr(),X.delete(H),ee.toneListeners.clear(),ee.computedStyle=null,Pr?.unobserve(d),!ae&&!$&&Oe?.detach(H),ru(ee),j||(d.style.isolation=""),K&&(d.style.position="");for(let U of["data-lg-surface","data-lg-labels","data-lg-ink","data-lg-entered","data-lg-fallback","data-lg-appearance","data-lg-tone","data-lg-fading"])d.removeAttribute(U);Fe=!0,$||Le?.invalidate(d),Ne.requestFrame()}}},ee={id:H,element:d,canvas:de,options:{radius:A.radius??null,smoothing:jc(A.smoothing),material:A.material??null,tint:A.tint??null,labelsInGlass:A.labelsInGlass??!1,bleed:A.bleed??null,overhang:A.overhang??0,overhangY:A.overhangY,lensHeight:A.lensHeight??0,floating:A.floating??!1,appearance:A.appearance??null,body:A.body??!0,adaptive:A.adaptive??null,shadowLift:A.shadowLift??0,steady:A.steady??!1,specular:A.specular??null},lightAngle:Ua,specular:null,sentMaterial:null,sentShapes:null,steadyUpdate:null,steadyPlace:null,lifted:A.liftable??!1,adapt:{...ma(A.appearance??b()),tone:ve,labels:ve==="dark"?1:0},tone:ve,adaptParent:null,fading:!1,toneListeners:new Set,layers:new Map,shapes:null,cssRadii:null,styleDirty:!0,surfaceParent:null,radii:hr({width:0,height:0}),size:{width:0,height:0},border:{left:0,top:0},screen:{x:0,y:0,width:0,height:0},opacity:1,visible:!1,culled:!1,measured:!1,material:null,materialKey:"",materialInputs:{kind:null,tintAmount:void 0,look:null,width:Number.NaN,height:Number.NaN,tint:null,floating:!1,exiting:!1,flipping:!1,mix:Number.NaN,levels:null,tone:null,adapts:!1,labels:Number.NaN,shadowLift:Number.NaN},tintCache:{raw:null,dynamic:!1,rgba:null,tone:null,frame:-1},reach:0,reachY:0,glassReach:0,glassReachY:0,bleed:[0,0,0,0],placedBleed:[0,0,0,0],room:null,cast:null,watch:ul(),turn:null,host:"child",offset:{left:0,top:0},style:null,computedStyle:D,visibilityChecked:-1,placed:null,pendingGeometry:null,enterFrom:0,enterPolls:0,labelsShown:!1,labelsFrom:0,labelsPolls:0,rank:0,handle:fe};return F.set(d,ee),ue+=1,Fr(),X.set(H,ee),Pr?.observe(d,{box:"border-box"}),Fe=!0,rt=!0,ae?ro(ee):(Cs(d,ee.options.body)&&d.setAttribute("data-lg-fallback",""),Oe?.attach(H,de),Le?.invalidate(d)),Ne.requestFrame(),Oe&&Le&&me(),fe},surfaceOf(d){return d instanceof HTMLElement?F.get(d)?.handle??null:null},animate(d,A){return q.set(d,A?.movesLayout??!0),Ne.requestFrame(),()=>{q.delete(d)}},addSource(d){if(Le)return Le.addSource(d);if($||ae)return()=>{};let A={element:d,stop:null};return L.add(A),()=>{L.delete(A),A.stop?.()}},invalidate(d){r&&d instanceof HTMLElement&&F.has(d)&&(Te=!0),Le?.invalidate(d),Ne.requestFrame()},requestFrame(){$||(xe=!0,ce.wake())},get layoutChanged(){return Te||Pe||(Xi?Js:ye.peek())},frameOf(d){let A=F.get(d)?.pendingGeometry;return{next:z+1,shown:A?-1:pt}},glide(d,A,T){if(s.matches&&Ce!==mr){Ce.set(d,null,0),mr.set(d,A,0);return}Ce.set(d,A,Number.isNaN(_e)?performance.now():_e,T)},drawn(){return $||ae?Promise.resolve():new Promise(d=>{sn.push(d),z>0&&pt>=z&&zs()?Yt():Ne.requestFrame()})},configure(d){let A=!1,T=!1,H=!1;if(d.material!==void 0&&d.material!==c&&(c=d.material,A=!0,H=!0),"tintAmount"in d&&d.tintAmount!==u&&(u=d.tintAmount,A=!0,H=!0),d.appearance!==void 0&&d.appearance!==l&&(l=d.appearance,T=!0,A=!0,H=!0),d.telemetry!==void 0&&d.telemetry!==i.enabled&&i.setEnabled(d.telemetry),d.adaptive!==void 0&&d.adaptive!==g&&(g=d.adaptive,A=!0,H=!0),d.specular!==void 0&&d.specular!==m&&(m=d.specular,Fr(),H=!0),A||T){for(let D of F.values())A&&(D.material=null),T&&D.element.setAttribute("data-lg-appearance",p(D));Ke=!0}"backdrop"in d&&d.backdrop!==f&&(f=d.backdrop,C(!0),H=!0),H&&Ne.requestFrame()},createDragPad(d,A){return r?al(d,A,{addSampler(T){return ie.add(T),()=>ie.delete(T)},wake:()=>ce.wake(),telemetry:i}):null},destroy(){if(!$){$=!0,window.clearTimeout(Sn),Ve(),Yt();for(let d of F.values())d.handle.remove();ce.destroy(),ae||Le?.destroy(),B?.(),O?.(),Oe?.dispose(),Hs.disconnect(),Ws.disconnect(),Pr?.disconnect(),ye.destroy(),Us.abort(),a.removeEventListener?.("change",Xs),ze?.remove(),He?.destroy(),Ce.destroy(),q.clear(),ie.clear(),L.clear(),P.length=0,R=null,_.clear(),gt.length=0,vn.length=0,Kn.clear(),Or.clear(),he.clear(),Re.clear(),Ye.clear(),ue=0,X.clear()}}};return ce.wake(),Fi?J(Fi.createRenderClient,Fi.createCapture):Promise.all([Promise.resolve().then(()=>(Hl(),zl)),Promise.resolve().then(()=>(Kc(),Yc))]).then(([d,A])=>{Pf(d.createRenderClient,A.createCapture),J(d.createRenderClient,A.createCapture)},d=>Yi(`The glass engine failed to load: ${d instanceof Error?d.message:String(d)}`)),Ne}var Ff=new Set(["relative","absolute","fixed","sticky"]);function Of(t){let e=!1,n=!1;for(let{options:i}of t)i.lensHeight>0&&(i.body?n=!0:e=!0);let r=[];return e&&r.push("thumb"),n&&r.push("lens"),r}function Nf(t,e){if(t.length!==e.length)return!1;for(let n=0;n<t.length;n+=1)if(t[n]!==e[n])return!1;return!0}fr();ut();Wt();var Ps={pullLimit:32,actionLimit:4},qt={settle:{dampingRatio:.85,response:.4},follow:{dampingRatio:.85,response:.2},size:{dampingRatio:1,response:.25},releaseDistance:8},Oi={fade:{dampingRatio:1,response:.16},slide:{dampingRatio:.9,response:.15},ink:.48},Lt={fade:{dampingRatio:1,response:.28},slide:{dampingRatio:.9,response:.15},leadSeconds:.012,maxLead:.18},Dt={follow:{dampingRatio:1,response:.4},seek:{dampingRatio:.8,response:.4},pullLimit:12,trackSqueeze:4/6,stretch:.73,drift:.77,projection:.099,minimumProjection:10},bn={travel:{dampingRatio:1,response:.3},wellOn:{dampingRatio:1,response:.68},wellOff:{dampingRatio:1,response:.4},pullLimit:12,tapSlop:6,dragCommit:25};function ht(t,e,n,r){let i={role:t,rect:e,radii:n,lift:r?.lift??0,magnify:r?.magnify??1,alpha:r?.alpha??1,merge:r?.merge??0,tint:r?.tint??null,light:r?.light??0};return r&&(r.expansion!==void 0&&(i.expansion=r.expansion),r.stretchLabels&&(i.stretchLabels=!0),r.selectionColor&&(i.selectionColor=r.selectionColor),r.selectionLens&&(i.selectionLens=r.selectionLens),r.smoothing!==void 0&&(i.smoothing=r.smoothing)),i}function du(t,e,n=.001){if(t.length!==e.length)return!1;for(let r=0;r<t.length;r+=1){let i=t[r],a=e[r];if(!i||!a||i.role!==a.role||i.tint!==a.tint||i.selectionColor!==a.selectionColor||i.selectionLens!==a.selectionLens||i.stretchLabels!==a.stretchLabels||i.taperMerge!==a.taperMerge||i.smoothing!==a.smoothing||Math.abs(i.rect.x-a.rect.x)>n||Math.abs(i.rect.y-a.rect.y)>n||Math.abs(i.rect.width-a.rect.width)>n||Math.abs(i.rect.height-a.rect.height)>n||Math.abs(i.radii[0]-a.radii[0])>n||Math.abs(i.radii[1]-a.radii[1])>n||Math.abs(i.radii[2]-a.radii[2])>n||Math.abs(i.radii[3]-a.radii[3])>n||Math.abs(i.lift-a.lift)>n||Math.abs((i.expansion??i.lift)-(a.expansion??a.lift))>n||Math.abs(i.magnify-a.magnify)>n||Math.abs(i.alpha-a.alpha)>n||Math.abs(i.merge-a.merge)>n||Math.abs(i.light-a.light)>n)return!1}return!0}var Df={response:.1,dampingRatio:1},_f={response:.5,dampingRatio:1};function hu(t,e,n,r,i){let a=t-e,s=We(t,0,n)-We(e,0,n);return Math.sign(a)*Math.min(r/Math.max(1,n),(Math.abs(a)-.75*Math.abs(s))/i)}function Ni(t,e){Math.abs(t.value-t.target)*e<.01&&Math.abs(t.velocity)*e<.2&&ge(t,t.target)}function Di(t,e){let n=Math.max(t,e),r=n<120,i=r?0:We((Math.min(t,e)-44)/116,0,1),a=r?0:We((n-44)/116,0,1);return{scale:n>0?1+(16-12*i)/n:1,threshold:r?2e3:6e3+18e3*i,tracking:{response:.262+.052*a,dampingRatio:.625},release:{response:.4-.04*a,dampingRatio:.375+.225*a}}}function fu(t,e=0){return Di(t,e).scale}function pu(t,e,n,r){let{scale:i,threshold:a}=Di(t,e),s=c=>Math.min(Ps.pullLimit/Math.max(1,c),r/a),o=s(e),l=1+1.25*(i-1+o)+.25*s(t);return(n+1.25*o*e)*l}function _i(t={}){let e=0,n=0,r=Di(e,n),i=!1,a=!1,s=0,o=0,l=0,c=ke(1),u=ke(),f=ke(),g=ke(),m=ke(),x=[c,u,f,g,m],b=t.pullLimit??Ps.pullLimit,p=()=>t.reducedMotion?.()??!1;function y(w,v=s,h=o){let M=w?r.tracking:r.release,S=hu(v,s,e,b,r.threshold),k=hu(h,o,n,b,r.threshold);Se(c,w?t.scale??r.scale:1,M),Se(u,S*e,M),Se(f,k*n,M),Se(g,Math.abs(S)-Math.abs(k),M),Se(m,Number(w),w?Df:_f)}return{get pressed(){return i},get revision(){return l},save(){let w=Ft(x),v=a;return()=>{w(),a=v}},size(w,v){e===w&&n===v||(l+=1,e=w,n=v,r=Di(w,v),i&&y(!0))},press(w){l+=1,s=w?w.x:e/2,o=w?w.y:n/2,a=!1,i=!0,y(!0)},move(w){!i||p()||(l+=1,y(!0,w.x,w.y))},release(){i&&(l+=1,i=!1,(a||p())&&y(!1))},advance(w){if(p()?(ge(c,1),ge(u,0),ge(f,0),ge(g,0),ge(m,Number(i))):(Ee(c,w),Ee(u,w),Ee(f,w),Ee(g,w),Ee(m,w),!a&&w>0&&(a=!0,!i&&m.target&&y(!1))),!i&&a){let R=Math.max(e,n);Ni(u,1),Ni(f,1),Ni(c,R),Ni(g,R)}let v=c.value,h=Math.max(.01,v+g.value),M=Math.max(.01,v-g.value),S=e*h,k=n*M,C={x:e/2+u.value*h-S/2,y:n/2+f.value*M-k/2,width:S,height:k},P=Math.min(e,n);return{body:C,scale:v,radiusScale:P>0?Math.min(S,k)/P:1,light:m.value,moving:c.active||u.active||f.active||g.active||m.active}}}}var gu=(t,e)=>[ht("body",t.body,Ht(jr(e,t.radiusScale??t.scale),t.body),{light:t.light,stretchLabels:!0})];ut();Wt();function _t(t,e,n=.55){if(!(e>0)||t===0)return 0;let r=Math.abs(t);return Math.sign(t)*(1-1/(r*n/e+1))*e}function mu(t,e,n=.55){if(!(e>0)||t===0)return 0;let r=Math.abs(t);return r>=e?Math.sign(t)*(1/0):Math.sign(t)*r/(n*(1-r/e))}function bu(t,e,n,r,i=n){let a=t.x<e.x?t.x-e.x:t.x>e.x+e.width?t.x-e.x-e.width:0,s=t.y<e.y?t.y-e.y:t.y>e.y+e.height?t.y-e.y-e.height:0;return{x:_t(a,n,r),y:_t(s,i,r)}}ut();Wt();function xu(t,e,n){let r=We(t,e,n),i=(n-e)/3;return i>0?r+i*Math.tanh(.55*(t-r)/i):r}function zi(){let t=ke(1),e=ke(1),n=ke(),r=[t,e,n],i=null,a=0,s=0,o=!1,l=0,c=-1,u={response:.444,dampingRatio:.56};function f(){i=null,o=!1,a=s=l=0,ge(t,1),ge(e,1),ge(n,0)}function g(m,x,b,p){if(b<=0||p<=0)return f();l+=m;let y=x+n.value*t.value;if(i===null||l>.05+1e-9)o=!1,i=y,a=s=l=0;else if(l>=.4/120){let G=i+.3*(y-i),F=o?.3:1,_=a+F*((G-i)/l-a),V=(Math.abs(_)-Math.abs(a))/l;s+=F*(V-s),a=_,i=G,o=!0,l=0}Ee(t,m),Ee(e,m),Ee(n,m);let w=We((Math.min(b,p)-37)/33,0,1),v=10+90*w,h=.9-.15*w,M=1.1+.05*w,S=Math.abs(s)<.001?0:s/(2e3+500*w),k=Math.min(M,1+v/b),C=Math.max(h,1-v/p),P=xu(1+S*(k-1),Math.max(h,1-v/b),k),R=xu(1+S*(C-1),C,Math.min(M,1+v/p)),I=(1-P)*b/2*(a<-.001?-1:1);w!==c&&(c=w,u={response:.444+.056*w,dampingRatio:.56+.34*w}),(t.target!==P||t.active)&&Se(t,P,u),(e.target!==R||e.active)&&Se(e,R,u),(n.target!==I||n.active)&&Se(n,I,u)}return{advance:g,reset:f,save(){let m=Ft(r),x={position:i,velocity:a,acceleration:s,sampled:o,elapsed:l};return()=>{m(),{position:i,velocity:a,acceleration:s,sampled:o,elapsed:l}=x}},get sx(){return t.value},get sy(){return e.value},get offset(){return n.value*t.value},get moving(){return t.active||e.active||n.active}}}ut();Wt();var Fs={response:.25,dampingRatio:1,impulse:0},yu={response:.27,dampingRatio:.625,impulse:.032},zf={response:.5,dampingRatio:.7,impulse:.016},Hf={response:.4,dampingRatio:1,impulse:0};function Hi(t,e,n){let r=(e-t.target)*(2*Math.PI/n.response)**2*n.impulse;Se(t,e,n,t.velocity+r)}function Gi(t){let e=ke(),n=ke(),r=0,i=0,a=null;function s(l){let c=Math.max(0,l-r)/1e3;Ee(e,c),Ee(n,c),r=Math.max(r,l)}function o(l){a!==null&&l>=a&&(s(a),a=null,Hi(e,0,t?zf:Fs),Hi(n,0,Hf)),s(l)}return{press(l){o(l),a=null,i=l,e.target!==1&&(Hi(e,1,t?yu:Fs),Hi(n,1,t?yu:Fs))},release(l){e.target===1&&(a=Math.max(l,i+220)),o(l)},reset(l){a=null,ge(e,Number(l)),ge(n,Number(l))},advance:o,save(){let l=Ft([e,n]),c={time:r,raisedAt:i,lowerAt:a};return()=>{l(),{time:r,raisedAt:i,lowerAt:a}=c}},get raised(){return e.target===1},get expansion(){return e.value},get progress(){return We(n.value,0,1)},get moving(){return a!==null||e.active||n.active}}}function vu(t,e,n){let r=t[e];if(r&&n>=r.x&&n<r.x+r.width)return e;for(let i=0;i<t.length;i+=1){let a=t[i];if(n>=a.x&&n<a.x+a.width)return i}return-1}function Su(t,e,n={}){let r=t,i=()=>n.reducedMotion?.()??!1,a=n.profile==="segmented",s=Gi(!1),o=zi(),l=_i(n);l.size(r.bar.width,r.bar.height);let c=a?24:16,u=R=>{let I=r.segments[We(R,0,Math.max(0,r.segments.length-1))];return I?I.x+I.width/2:r.bar.x+r.bar.width/2},f=!1,g=0,m=0,x=()=>{let R=r.segments.length;f=R>1&&u(0)>u(R-1),g=u(f?R-1:0),m=u(f?0:R-1)};x();let b={width:0,height:0,y:0},p=R=>{let I=r.segments,G=I.length;if(G===0)return b.width=r.bar.height,b.height=r.bar.height,b.y=r.bar.y+r.bar.height/2,b;let F=I[f?G-1:0],_=F.x+F.width/2,V=F.width,ne=F.height,oe=F.y+F.height/2;if(R<=_||G===1)return b.width=V,b.height=ne,b.y=oe,b;for(let Ae=1;Ae<G;Ae+=1){let we=I[f?G-1-Ae:Ae],q=we.x+we.width/2,ie=we.width,te=we.height,z=we.y+we.height/2;if(R<=q){let $=q>_?(R-_)/(q-_):0;return b.width=V+(ie-V)*$,b.height=ne+(te-ne)*$,b.y=oe+(z-oe)*$,b}_=q,V=ie,ne=te,oe=z}return b.width=V,b.height=ne,b.y=oe,b},y=ke(u(e)),w=ke(p(y.value).width),v={index:null,alpha:ke(),x:ke(y.value)},h=null,M=!1;function S(R,I,G,F=!0){let _=r.segments[R]?.width??w.value;!F||i()?(ge(y,I),ge(w,_)):((y.target!==I||y.active)&&Se(y,I,G),w.target!==_&&Se(w,_,qt.size))}function k(R){if(!a)return vu(r.segments,e,R);let I=e,G=1/0,F=r.segments;for(let _=0;_<F.length;_+=1){let V=F[_],ne=Math.max(V.x-R,R-V.x-V.width);ne<G&&(I=_,G=ne)}return I}let C=()=>{let R=v.index;return!a||R===null||h||s.progress>.001||R===e||R<0||R>=r.segments.length||r.disabled?.[R]?null:R},P=R=>{let{alpha:I,x:G}=v,F=C();if(F!==null){let V=u(F);i()||I.value<=.001?ge(G,V):G.target!==V&&Se(G,V,Oi.slide)}let _=F===null?0:1;i()?ge(I,_):I.target!==_&&Se(I,_,Oi.fade),Ee(I,R),Ee(G,R)};return{get selected(){return e},get touching(){return!!h},get dragging(){return h?.dragged??!1},layout(R){r=R,x(),l.size(R.bar.width,R.bar.height),e=We(e,0,Math.max(0,R.segments.length-1)),h&&!R.segments[h.index]&&(h=null,l.release(),s.reset(!1),o.reset()),h||S(e,u(e),qt.settle,y.active||w.active)},hover(R){v.index=R},press(R,I,G=performance.now()){r.disabled?.[R]||!r.segments[R]||(M=!1,h={index:R,origin:I.x,highlighted:R,dragged:!1},ge(v.alpha,0),!a&&!i()&&l.press({x:I.x-r.bar.x,y:I.y-r.bar.y}),!(a&&e!==R&&!i())&&(S(R,u(R),qt.settle),i()||s.press(G)))},move(R){if(!h)return;let{bar:I}=r,G=R.x-h.origin,F=k(R.x);if(a&&h.index!==e&&(R.x<I.x-70||R.x>=I.x+I.width+70||R.y<I.y-70||R.y>=I.y+I.height+70)){h.highlighted=-1;return}if(F>=0&&(h.highlighted=F),a&&h.index!==e&&!i()||(!a&&!i()&&l.move({x:R.x-I.x,y:R.y-I.y}),G===0&&!h.dragged))return;h.dragged=!0;let _=u(h.index)+G,V=We(_,g,m),ne=w.target/2,oe=a?V+(g===m||i()?0:_t(_-V,12)):We(_,I.x+ne,Math.max(I.x+ne,I.x+I.width-ne));S(h.highlighted,oe,qt.follow)},release(R,I=performance.now()){if(!h)return e;let{highlighted:G}=h;return h=null,a||l.release(),R&&!r.disabled?.[G]&&r.segments[G]&&(a&&e!==G&&!s.raised&&!i()&&s.press(I),e=G),S(e,u(e),qt.settle),M=!a&&s.raised&&Math.abs(y.value-y.target)>=qt.releaseDistance,M||s.release(I),e},select(R,I=!0){h||(e=R,S(R,u(R),qt.settle,I),(!I||i())&&(M=!1,s.reset(!1),o.reset()))},advance(R,I){i()&&(M=!1,s.reset(!1),ge(y,y.target),ge(w,w.target)),Ee(y,R),Ee(w,R),M&&Math.abs(y.value-y.target)<qt.releaseDistance&&(M=!1,s.release(I)),s.advance(I),P(R);let G=r.bar,F=a?null:l.advance(R),_=F?{...F.body,x:G.x+F.body.x,y:G.y+F.body.y}:G,V=G.width?_.width/G.width:1,ne=G.height?_.height/G.height:1,oe=p(y.value),Ae=oe.height,we=oe.y,q=s.raised?1:0;s.raised||s.moving?o.advance(R,_.x+(y.value-G.x)*V,w.target+c*q,Ae+16*q):o.reset();let ie=(w.value+c*s.expansion)*o.sx*V,te=(Ae+16*s.expansion)*o.sy*ne,z={x:_.x+(y.value-G.x+o.offset)*V-ie/2,y:_.y+(we-G.y)*ne-te/2,width:ie,height:te},$=s.progress,ae=We(v.alpha.value,0,1),ue=null;if(ae>.001){let he=p(v.x.value);ue={x:v.x.value-he.width/2,y:he.y-he.height/2,width:he.width,height:he.height}}return{bar:_,barLight:F?.light??0,pill:z,lens:z,pillAlpha:1-$<1/512?0:1-$,lensAlpha:$<1/512?0:Math.min(1,4*$),lift:$,expansion:s.expansion,magnify:1+(a?.19:.16)*s.expansion,hoverPill:ue,hoverAlpha:ae,selected:e,moving:!!F?.moving||y.active||w.active||s.moving||o.moving||M||v.alpha.active||v.x.active}}}}function Mu(t,e){let n=e.bar==="capsule"?ct("capsule",t.bar):Ht(jr(ct(e.bar,e.restBar),Math.min(t.bar.width,t.bar.height)/Math.max(1,Math.min(e.restBar.width,e.restBar.height))),t.bar),r=[ht("body",t.bar,n,{light:e.tabBar?0:t.barLight,selectionColor:e.selectionColor})];return t.hoverPill&&t.hoverAlpha>.001&&r.push(ht("pill",t.hoverPill,wu(t.bar,t.hoverPill,n,e.segment),{alpha:t.hoverAlpha*Oi.ink})),t.pillAlpha>.001&&r.push(ht("pill",t.pill,wu(t.bar,t.pill,n,e.segment),{alpha:t.pillAlpha})),t.lensAlpha>.001&&r.push(ht("lens",t.lens,ct("capsule",t.lens),{alpha:t.lensAlpha,lift:t.lift,expansion:t.expansion,magnify:t.magnify,selectionLens:e.tabBar?"tab":"segment"})),r}function wu(t,e,n,r){if(r!==null)return ct(r,e);let i=Math.max(0,Math.min(e.y-t.y,t.y+t.height-e.y-e.height)),a=Math.min(e.width,e.height)/2;return[Math.min(a,Math.max(0,n[0]-i)),Math.min(a,Math.max(0,n[1]-i)),Math.min(a,Math.max(0,n[2]-i)),Math.min(a,Math.max(0,n[3]-i))]}function ku(t,e,n=1/0){let r=t.bar,i=e==="tabBar",a=r.y+r.height/2,s=0,o=0,l=r.height/2;for(let g=0;g<t.segments.length;g+=1){let m=t.segments[g];m.height>s&&(s=m.height),m.width>o&&(o=m.width);let x=Math.abs(m.y+m.height/2-a)+(m.height+16)*.7;x>l&&(l=x)}let c=s+16;i&&(l=pu(r.width,r.height,l,n));let u=o+(i?16:24),f=Math.max((c*1.4-r.height)/2,u*.26+12);return{lensHeight:Math.ceil(c),overhangY:Math.ceil(l-r.height/2),overhang:Math.ceil(f+(i?66:12))}}ut();Wt();function Eu(t,e){let n=t.target-t.value;return t.velocity*n<=0?0:Math.sign(n)*Math.min(Math.abs(n),Math.abs(t.velocity)*Lt.leadSeconds,e*Lt.maxLead)}function Ru(t={}){let e=ke(),n=ke(),r=ke(),i=ke(),a=ke(0),s,o=!1,l=(c,u)=>{u?(Se(e,c.x,Lt.slide),Se(n,c.y,Lt.slide),Se(r,c.width,Lt.slide),Se(i,c.height,Lt.slide)):(ge(e,c.x),ge(n,c.y),ge(r,c.width),ge(i,c.height))};return{target(c,u){if(!c){o&&Se(a,0,Lt.fade),o=!1,s=void 0;return}let f=t.reducedMotion?.()??!1;if(a.value<.01&&!o)l(c,!1);else if(u!==void 0&&u===s){let g=c.x-e.target,m=c.y-n.target;(g!==0||m!==0||c.width!==r.target||c.height!==i.target)&&(e.value+=g,n.value+=m,e.target=c.x,n.target=c.y,e.active||ge(e,c.x),n.active||ge(n,c.y),Se(r,c.width,Lt.slide),Se(i,c.height,Lt.slide),f&&l(c,!1))}else l(c,!f);s=u,o||Se(a,1,Lt.fade),o=!0},advance(c){let u=Ee(e,c);u=Ee(n,c)||u,u=Ee(r,c)||u,u=Ee(i,c)||u,u=Ee(a,c)||u;let f=Eu(e,r.value),g=Eu(n,i.value);return{rect:{x:e.value+Math.min(f,0),y:n.value+Math.min(g,0),width:r.value+Math.abs(f),height:i.value+Math.abs(g)},alpha:Math.max(0,Math.min(1,a.value)),moving:u}}}}var Lu=(t,e,n=null,r=null)=>{if(t.alpha<=.001)return[];let i=ct(e,t.rect),a=r?Qr(t.rect,r.size,r.radii,i):i;return[ht("pill",t.rect,a,{alpha:t.alpha,tint:n})]};ut();var Gf={width:37,height:24};function qn(t={}){let e=Gi(!0),n=zi(),r=!1;return{get pressed(){return r},save(){let i=[e.save(),n.save()];return()=>{for(let a of i)a()}},press(i){r||(r=!0,e.press(i))},release(i){r&&(r=!1,e.release(i))},advance(i,a,s,o=Gf){let l=t.reducedMotion?.()??!1;if(l?e.reset(r):e.advance(a),l||!e.raised&&!e.moving)n.reset();else{let u=t.kind==="slider";n.advance(i,s,o.width*(e.raised?u?1.55:58/37:1),o.height*(e.raised?u?1.55:115/72:1))}let c={progress:e.progress,stretch:n.sx-1,moving:e.moving||n.moving};return e.expansion!==e.progress&&(c.expansion=e.expansion),(n.sy!==1||n.sx!==1)&&(c.crossScale=n.sy),n.offset!==0&&(c.lensOffset=n.offset),c}}}function Os(t,e,n=!1,r="switch"){let i=n?t.height:t.width,a=n?t.width:t.height,s=e.lensOffset??0,o=e.expansion??e.progress,l=(r==="slider"?.275:10.5/37)*i*o,c=(r==="slider"?.275:43/144)*a*o,u=n?{x:-c,y:s-l,width:t.width+c*2,height:t.height+l*2}:{x:s-l,y:-c,width:t.width+l*2,height:t.height+c*2},f=1+e.stretch,g=e.crossScale??1/f;return n?dr(u,g,f):dr(u,f,g)}function Au(t,e,n=!1,r="switch"){if(e.progress<=.001)return[];let i=Os(t,e,n,r);return[ht(r==="slider"?"slider":"thumb",i,ct("capsule",i),{alpha:Math.min(1,e.progress),lift:e.progress,expansion:r==="switch"?e.expansion:void 0})]}ut();Wt();function Tu(t,e={}){let n={width:0,travel:0,rtl:!1},r=t,i=ke(t?1:0),a=qn(e),s=ke(Number(t)),o=null,l=()=>e.reducedMotion?.()??!1,c=0;function u(g){i.target!==g&&(c+=1),l()?ge(i,g):i.target!==g&&Se(i,g,bn.travel)}function f(g){s.target!==Number(g)&&Se(s,Number(g),g?bn.wellOn:bn.wellOff,0)}return{get pressed(){return a.pressed},get revision(){return c},save(){let g=[Ft([i,s]),a.save()];return()=>{for(let m of g)m()}},layout(g){c+=1,n=g},setChecked(g,m=!0){r=g,!o&&(m?(u(Number(g)),f(g)):(c+=1,ge(i,Number(g)),ge(s,Number(g))))},press(g,m){o||(c+=1,o={x:g,anchor:g,start:r,moved:!1,landing:r},a.press(m))},drag(g){if(!o||n.travel<=0)return;let m=n.rtl?-1:1,x=(g-o.x)*m;o.moved||=Math.abs(x)>bn.tapSlop,(g-o.anchor)*m*(o.landing?-1:1)>bn.dragCommit&&(o.landing=!o.landing,o.anchor=g,f(o.landing));let b=Number(o.start)*n.travel+x,p=We(b,0,n.travel),y=l()?0:_t(b-p,bn.pullLimit);u((p+y)/n.travel)},release(g,m){if(!o)return null;let x=g?o.moved?o.landing:!r:r;return c+=1,o=null,a.release(m),u(Number(x)),f(x),g?x:null},advance(g,m){l()&&(ge(i,i.target),ge(s,s.target)),Ee(i,g),Ee(s,g),Math.abs(s.value-s.target)<.001&&Math.abs(s.velocity)<.01&&ge(s,s.target);let x=i.value*n.travel*(n.rtl?-1:1),b=a.advance(g,m,x,n.thumbSize),p={progress:b.progress,stretch:b.stretch,position:i.value,offset:x,well:s.value,on:o?.landing??r,moving:i.active||s.active||b.moving};return b.expansion!==void 0&&(p.expansion=b.expansion),b.crossScale!==void 0&&(p.crossScale=b.crossScale),b.lensOffset!==void 0&&(p.lensOffset=b.lensOffset),p}}}ut();Wt();var Ir=(t,e,n)=>Math.min(Math.max(t,e),n);function Wi(t,{min:e,max:n,step:r}){if(!(n>e))return e;let i=Ir(t,e,n);if(r>0){if(i=e+Math.round((i-e)/r)*r,Number.isInteger(r)&&Number.isInteger(e))return Ir(i,e,n);let a=String(r),s=a.indexOf("."),o=s<0?0:a.length-s-1;i=Ir(Number(i.toFixed(o)),e,n)}return i}var Ns=(t,{min:e,max:n})=>n>e?Ir((t-e)/(n-e),0,1):0,Ds=(t,e,n)=>Wi(n.min+(e>0?Ir(t/e,0,1):0)*(n.max-n.min),n);function Cu(t={}){let e=qn({...t,kind:"slider"}),n=ke(),r=1,i=!1,a=Dt.follow,s=!1,o=1/0,l=!1,c=!1,u=null,f=0;return{get pressed(){return e.pressed},get revision(){return f},save(){let g=[Ft([n]),e.save()],m={initialized:s,upperLimit:o,returning:l,seeking:c,seekTarget:u};return()=>{for(let x of g)x();({initialized:s,upperLimit:o,returning:l,seeking:c,seekTarget:u}=m)}},press(g,m=!1,x=!1,b,p=!1){if(e.pressed)return;f+=1;let y=b!==void 0&&Number.isFinite(b)?We(b,0,2):x?0:1;i=y===0,a={...Dt.follow,response:Math.max(.001,Dt.follow.response*y)},r=m?-1:1,l=!1,c=p,u=null,e.press(g)},project(g,m,x){let b=Dt.projection*g*r;return!s||i||t.reducedMotion?.()||m<=0||x<=0||Math.abs(b)<Dt.minimumProjection?null:We(n.value/m+b/x,0,1)},release(g){f+=1,l=!0,e.release(g)},advance(g,m,x,b=0,p,y=1/0){let w=t.reducedMotion?.()??!1,v=!i&&Number.isFinite(y)&&y>0&&p?(y+p.width)/y:1,h=x+(e.pressed&&!w?b/v:0);if(c&&(u??=h,h!==u&&(c=!1)),!s||w||i||!e.pressed&&!n.active&&!l&&!c)ge(n,h);else if(h!==n.target){let P=c?Dt.seek:a;Se(n,h,P)}s=!0,e.pressed||(l=!1,c=!1),Ee(n,g),Number.isFinite(y)?o=y:b>0?o=x:x>o&&(o=1/0);let M=We(n.value,0,o),S=_t((n.value-M)*v,Dt.pullLimit),k=e.advance(g,m,(M+S*(Dt.drift+Dt.stretch/2))*r,p),C={progress:k.progress,stretch:k.stretch,position:M,pull:S,lensOffset:k.lensOffset??0,moving:n.active||k.moving};return k.expansion!==void 0&&(C.expansion=k.expansion),k.crossScale!==void 0&&(C.crossScale=k.crossScale),C}}}Wt();ut();return Vu(Wf);})();

(()=>{var Yn=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var I0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function vt(n){let e=Math.max(n.fwd,n.aft,n.midP,n.midS),t=n.fwa*(n.rhoRead-n.rhoThere)/.025,i=n.beam/2*Math.sin(P0(n.heel)),s=(1013-n.press)/100,r=n.depth-n.silt+n.tide+s+(n.surge||0),a=tl(n.cb,n.beam),o=n.width>0&&n.width<a,l=o?n.width:a,h=n.beam*e/(l*1852*r),c=n.sq??n.cb*h**.81*n.speed**2.08/20,d=n.cb*n.speed**2/100,u=e+t+i+n.pitch+n.heave+c,p=r-u,x=n.place==="jetty"?Math.max(.3,.015*n.beam):n.pct!=null?Math.max(n.min,n.pct/100*e):e<10?1:.1*e,v=Math.max(x,n.local,(n.ppct||0)/100*e),m=mn[n.zoc],g=nl(n.zoc,n.depth),S=g==null||m.worse?null:p-g,A=p<.5*e,b;p<=0?b="stop":p<v?b="short":S==null?b=A?"unknown":"ok":S<v?b="zoc":b="ok";let I=S==null?0:m.a,M=S==null?0:m.b,f=(u+v-n.tide-s-(n.surge||0)+n.silt+I)/(1-M),y=u+v-n.depth+n.silt-s-(n.surge||0),P=y+(S==null?0:g);return{press:s,rule:x,deep:e,dens:t,heel:i,pitch:n.pitch,heave:n.heave,water:r,wi:a,confined:o,W:l,S:h,squat:c,open:d,dyn:u,ukc:p,need:v,err:g,worst:S,state:b,least:f,tideNeed:y,tideZoc:P,worse:!!m.worse}}function Zn(n){let e=n.high-n.lightDraft,t=n.pitch+n.heave,i=n.charted+n.hat-n.overTide,s=i-e-t;return{air:e,rise:t,room:i,clear:s,ok:s>=n.margin,tideMax:n.charted+n.hat-e-t-n.margin}}function sl(n,e=vt(n)){let t=n.speed,i=t*1852/3600,s=e.water,r=e.deep,a=n.loa,o=n.beam,l=n.cb,h=i/Math.sqrt(9.81*s),c=s/(r+e.dens),d=e.W*1852,u=e.confined?Math.min(2,Math.max(1,5.74*(.98*e.S)**.76)):1,p=e.confined?Math.max(1,7.45*e.S+.76):1,x=o*l/a,v=e.confined?i/(1-e.S):i,m=l>=.5&&l<=.9&&c>=1.1&&c<=1.5;return[{n:"Barrass, with blockage",s:e.squat,ok:m,use:1},{n:"Barrass, factor K",s:u*l*t*t/100,ok:m},{n:"ICORELS / Huuska",s:h>=.95?NaN:2.4*l*o*r/a*h*h/Math.sqrt(1-h*h)*p,ok:c>=1.1&&c<=2},{n:"Eryuzlu 1994",s:.298*s*s/r*(i/Math.sqrt(9.81*r))**2.289*(s/r)**-2.972*(d/o<9.61?3.1/Math.sqrt(d/o):1),ok:l>=.8&&c>=1.1&&c<=2.5},{n:"Yoshimura",s:((.7+1.5*r/s)*x+15*r/s*x**3)*v*v/9.81,ok:null}]}var mn,vs,P0,tl,pi,nl,il,Xc,Nn,wr=Yn(()=>{mn={A1:{a:.5,b:.01,pos:5,stars:6,sea:"Whole sea floor searched. Significant features found and measured."},A2:{a:1,b:.02,pos:20,stars:5,sea:"Whole sea floor searched. Significant features found and measured."},B:{a:1,b:.02,pos:50,stars:4,sea:"Not fully searched. Uncharted dangers are not expected, but may exist."},C:{a:2,b:.05,pos:500,stars:3,sea:"Not fully searched. Depth anomalies may be expected."},D:{a:2,b:.05,pos:500,stars:2,worse:1,sea:"Not fully searched. Large depth anomalies may be expected."},U:{a:null,b:null,pos:null,stars:0,sea:"The quality of the survey has not been assessed."}},vs={fwd:22.6,aft:22.8,midP:23,midS:23,rhoRead:1.025,rhoThere:1.025,fwa:.4,beam:65,loa:380,cb:.75,heel:1,pitch:.2,heave:.5,speed:6,depth:27.5,tide:.3,width:.7,place:"sea",zoc:"A1",high:65,lightDraft:22.6,charted:50,hat:3,overTide:.3,margin:3,cable:!1,silt:0,press:1013,local:0,safe:7,surge:0,mh:0,mday:24,thour:8,dist:384,decl:0,sog:8,stream:0},P0=n=>n*Math.PI/180,tl=(n,e)=>(7.7+20*(1-n)**2)*e/1852,pi=(n,e)=>n==="A1"?5+.05*e:mn[n].pos,nl=(n,e)=>mn[n].a==null?null:mn[n].a+mn[n].b*e;il=(n,e)=>e.find(t=>t>=n-1e-9)??null;Xc=[{t:6,h:.3},{t:12+1/6,h:2.4},{t:18+5/12,h:.5}],Nn=(n,[e,t,i]=Xc)=>{let[s,r]=n<=t.t?[e,t]:[t,i],a=Math.min(1,Math.max(0,(n-s.t)/(r.t-s.t)));return s.h+(r.h-s.h)*(1-Math.cos(Math.PI*a))/2}});function L0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function N0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ap(){let n=Gr("canvas");return n.style.display="block",n}function Ga(...n){let e="THREE."+n.shift();Vr?Vr("log",e,...n):console.log(e,...n)}function Ep(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ht(...n){n=Ep(n);let e="THREE."+n.shift();if(Vr)Vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=Ep(n);let e="THREE."+n.shift();if(Vr)Vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Li(...n){let e=n.join(" ");e in af||(af[e]=!0,ht(...n))}function Cp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function F0(n,e){return(n%e+e)%e}function Zc(n,e,t){return(1-t)*n+t*e}function cc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ip(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Pp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function U0(){let n={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$a]:{primaries:e,whitePoint:i,transfer:Ha,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}function id(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function dd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Js.fromArray(n,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),h=t.dot(Js),c=i.dot(Js);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function yf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function ml(n,e,t,i,s,r){Fr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Na.x=r*Fr.x-s*Fr.y,Na.y=s*Fr.x+r*Fr.y):Na.copy(Fr),n.copy(e),n.x+=Na.x,n.y+=Na.y,n.applyMatrix4(Dp)}function Q0(n,e,t,i,s,r,a,o){let l;if(e.side===dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;Al.copy(o),Al.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Al);return h<t.near||h>t.far?null:{distance:h,point:Al.clone(),object:n}}function El(n,e,t,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,_l),n.getVertexAttribute("position",l,vl),n.getVertexAttribute("position",h,wl);let c=Q0(n,e,t,i,_l,vl,wl,Af);if(c){let d=new O;Yr.getBarycoord(Af,_l,vl,wl,d),s&&(n.getVertexAttribute("uv",o,bl),n.getVertexAttribute("uv",l,Ml),n.getVertexAttribute("uv",h,Sl),c.uv=new Re().addScaledVector(bl,d.x).addScaledVector(Ml,d.y).addScaledVector(Sl,d.z)),r&&(n.getVertexAttribute("uv1",o,bl),n.getVertexAttribute("uv1",l,Ml),n.getVertexAttribute("uv1",h,Sl),c.uv1=new Re().addScaledVector(bl,d.x).addScaledVector(Ml,d.y).addScaledVector(Sl,d.z)),a&&(n.getVertexAttribute("normal",o,Mf),n.getVertexAttribute("normal",l,Sf),n.getVertexAttribute("normal",h,Tf),c.normal=new O().addScaledVector(Mf,d.x).addScaledVector(Sf,d.y).addScaledVector(Tf,d.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new O,materialIndex:0};Yr.getNormal(_l,vl,wl,u.normal),c.face=u,c.barycoord=d}return c}function Il(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(ih.fromBufferAttribute(o,s),sh.fromBufferAttribute(o,r),t.distanceSqToSegment(ih,sh,yd,Rf)>i)return;yd.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(yd);if(!(h<e.near||h>e.far))return{distance:h,point:Rf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function au(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,d){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+d)+(l-o)/d;u*=c,p*=c,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}function Nf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function tg(n,e){let t=1-n;return t*t*e}function ng(n,e){return 2*(1-n)*n*e}function ig(n,e){return n*n*e}function Oa(n,e,t,i){return tg(n,e)+ng(n,t)+ig(n,i)}function sg(n,e){let t=1-n;return t*t*t*e}function rg(n,e){let t=1-n;return 3*t*t*n*e}function ag(n,e){return 3*(1-n)*n*n*e}function og(n,e){return n*n*n*e}function Ba(n,e,t,i,s){return sg(n,e)+rg(n,t)+ag(n,i)+og(n,s)}function lg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Np(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=fg(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let c=o,d=l;for(let u=t;u<s;u+=t){let p=n[u],x=n[u+1];p<o&&(o=p),x<l&&(l=x),p>c&&(c=p),x>d&&(d=x)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return oo(r,a,t,o,l,h,0),a}function Np(n,e,t,i,s){let r;if(s===Sg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ff(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ff(a/i|0,n[a],n[a+1],r);return r&&Qr(r,r.next)&&(ho(r),r=r.next),r}function tr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qr(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function oo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&yg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?cg(n,i,s,r):hg(n)){e.push(l.i,n.i,h.i),ho(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=dg(tr(n),e),oo(n,e,t,i,s,r,2)):a===2&&ug(n,e,t,i,s,r):oo(tr(n),e,t,i,s,r,1);break}}}function hg(n){let e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=Math.min(s,r,a),d=Math.min(o,l,h),u=Math.max(s,r,a),p=Math.max(o,l,h),x=i.next;for(;x!==e;){if(x.x>=c&&x.x<=u&&x.y>=d&&x.y<=p&&ka(s,o,r,l,a,h,x.x,x.y)&&Jt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,c=s.y,d=r.y,u=a.y,p=Math.min(o,l,h),x=Math.min(c,d,u),v=Math.max(o,l,h),m=Math.max(c,d,u),g=Ed(p,x,e,t,i),S=Ed(v,m,e,t,i),A=n.prevZ,b=n.nextZ;for(;A&&A.z>=g&&b&&b.z<=S;){if(A.x>=p&&A.x<=v&&A.y>=x&&A.y<=m&&A!==s&&A!==a&&ka(o,c,l,d,h,u,A.x,A.y)&&Jt(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=p&&b.x<=v&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&ka(o,c,l,d,h,u,b.x,b.y)&&Jt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=v&&A.y>=x&&A.y<=m&&A!==s&&A!==a&&ka(o,c,l,d,h,u,A.x,A.y)&&Jt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=S;){if(b.x>=p&&b.x<=v&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&ka(o,c,l,d,h,u,b.x,b.y)&&Jt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function dg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Qr(i,s)&&Up(i,t,t.next,s)&&lo(i,s)&&lo(s,i)&&(e.push(i.i,t.i,s.i),ho(t),ho(t.next),t=n=s),t=t.next}while(t!==n);return tr(t)}function ug(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wg(a,o)){let l=kp(a,o);a=tr(a,a.next),l=tr(l,l.next),oo(a,e,t,i,s,r,0),oo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,h=Np(n,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(vg(h))}s.sort(pg);for(let r=0;r<s.length;r++)t=mg(s[r],t);return t}function pg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function mg(n,e){let t=gg(n,e);if(!t)return e;let i=kp(t,n);return tr(i,i.next),tr(t,t.next)}function gg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Qr(n,t))return t;do{if(Qr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Fp(s<h?i:r,s,l,h,s<h?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);lo(t,n)&&(d<c||d===c&&(t.x>a.x||t.x===a.x&&xg(a,t)))&&(a=t,c=d)}t=t.next}while(t!==o);return a}function xg(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function yg(n,e,t,i){let s=n;do s.z===0&&(s.z=Ed(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,_g(s)}function _g(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ed(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Fp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ka(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Fp(n,e,t,i,s,r,a,o)}function wg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bg(n,e)&&(lo(n,e)&&lo(e,n)&&Mg(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||Qr(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qr(n,e){return n.x===e.x&&n.y===e.y}function Up(n,e,t,i){let s=Ll(Jt(n,e,t)),r=Ll(Jt(n,e,i)),a=Ll(Jt(t,i,n)),o=Ll(Jt(t,i,e));return!!(s!==r&&a!==o||s===0&&Pl(n,t,e)||r===0&&Pl(n,i,e)||a===0&&Pl(t,n,i)||o===0&&Pl(t,e,i))}function Pl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ll(n){return n>0?1:n<0?-1:0}function bg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Up(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function lo(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function Mg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function kp(n,e){let t=Cd(n.i,n.x,n.y),i=Cd(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ff(n,e,t,i){let s=Cd(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Uf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Ag(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Eg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function hr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Of(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Of(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=hr(n[t]);for(let s in i)e[s]=i[s]}return e}function Of(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function Ur(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Bp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Pg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Lg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Bp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Pg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Bf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function zf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function $f(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Xf(n,e){return n.distance-e.distance}function Ld(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ld(r[a],e,t,!0)}}function cu(n,e,t,i){let s=$g(i);switch(t){case jd:return n*e;case eu:return n*e/s.components*s.byteLength;case Ih:return n*e/s.components*s.byteLength;case Ds:return n*e*2/s.components*s.byteLength;case Ph:return n*e*2/s.components*s.byteLength;case Qd:return n*e*3/s.components*s.byteLength;case bi:return n*e*4/s.components*s.byteLength;case Lh:return n*e*4/s.components*s.byteLength;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Uh:return Math.max(n,16)*Math.max(e,8)/4;case Dh:case Fh:return Math.max(n,8)*Math.max(e,8)/2;case kh:case Oh:case zh:case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bh:case Eo:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ac:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $g(n){switch(n){case Gn:case Yd:return{byteLength:1,components:1};case sa:case Zd:case wi:return{byteLength:2,components:1};case Ch:case Rh:return{byteLength:2,components:4};case vi:case Eh:case oi:return{byteLength:4,components:1};case Jd:case Kd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Yf,Nd,Zf,yo,Jf,na,ki,dn,Ft,rr,ia,_o,Fd,Ud,Kf,ar,jf,Qf,ep,tp,np,ip,sp,rp,kd,Od,ap,op,lp,hp,cp,dp,up,fp,pp,zl,$l,Hl,$r,Gl,Vl,Wl,ql,Bd,mp,gp,Oi,zd,$d,Hd,vo,Gd,Vd,Wd,qd,ls,Ls,wo,bo,Xl,Pi,Yl,Kt,Ah,Xd,kn,xp,or,Gn,Yd,Zd,sa,Eh,vi,oi,wi,Ch,Rh,lr,Jd,Kd,jd,Qd,bi,Ni,Bi,eu,Ih,Ds,Ph,Lh,Mo,So,To,Ao,Dh,Nh,Fh,Uh,kh,Oh,Bh,zh,$h,Eo,Hh,Gh,Vh,Wh,qh,Xh,Yh,Zh,Jh,Kh,jh,Qh,ec,tc,nc,ic,sc,rc,ac,oc,Co,lc,za,Zl,kl,Md,Sd,Td,Ad,yp,hc,_p,hs,gn,$a,Ha,Nt,Ol,vp,wp,bp,Mp,tu,Sp,Tp,nu,iu,su,ru,ri,Hr,D0,af,Vr,Rp,Fi,Tn,Yc,Jl,du,Re,ai,uu,O,Jc,of,fu,ut,Kc,lf,hf,Et,br,Kl,k0,Wr,O0,Qc,En,pu,kt,jl,jn,Va,Ql,Th,Ut,Mr,mi,B0,z0,ws,rl,Jn,cf,df,is,qr,$0,uf,Sr,Ki,al,Ra,H0,G0,ff,pf,mf,gf,V0,Tr,ed,td,nd,Cn,tn,W0,Xr,Lp,gi,Ys,ft,An,ss,xi,ji,sd,Qi,Ar,Er,xf,rd,ad,od,ld,hd,cd,Yr,Ts,es,yi,ol,Cr,Rr,Ir,bs,Ms,Zs,Ia,ll,hl,Js,q0,en,cl,X0,Gt,Wa,qa,Pt,Y0,Pa,ud,Qs,Z0,si,fd,Pr,Kn,La,Ri,dl,ul,zt,eh,Fn,Xa,pd,J0,K0,Un,j0,Ui,Zr,Lr,Da,Dr,Nr,Fr,Na,Dp,fl,Fa,pl,_f,md,vf,Ya,ts,gd,gl,xl,Jr,cn,wf,Ks,yl,bf,_l,vl,wl,Mf,Sf,Tf,bl,Ml,Sl,xd,Tl,Af,Al,gt,th,js,eg,Cl,As,Ef,nh,_i,ih,sh,Cf,Ua,Rl,yd,Rf,Za,If,Pf,Es,Ja,Ka,Cs,rs,ja,Qa,Qn,er,eo,ei,Kr,rh,Lf,Df,_d,vd,wd,jr,to,ah,no,oh,io,so,ro,lh,hh,ao,ti,Rd,Di,co,Tg,On,nr,as,uo,Op,Rg,Ig,xn,ch,Hn,dh,uh,Rs,fh,ph,mh,gh,ni,Is,xh,yh,_h,fo,Ps,vh,Bl,wh,zp,ea,kr,bh,po,mo,ir,bd,Hf,Gf,Mh,Nl,Fl,Ii,go,Ss,Vf,Wf,hn,xo,Id,os,Or,Br,ta,Sh,lu,Dg,hu,Ng,Fg,Ug,kg,Og,Bg,zg,Ul,Pd,Wt,vw,qf,sr,mu,Dd,gu=Yn(()=>{Yf=0,Nd=1,Zf=2,yo=1,Jf=2,na=3,ki=0,dn=1,Ft=2,rr=0,ia=1,_o=2,Fd=3,Ud=4,Kf=5,ar=100,jf=101,Qf=102,ep=103,tp=104,np=200,ip=201,sp=202,rp=203,kd=204,Od=205,ap=206,op=207,lp=208,hp=209,cp=210,dp=211,up=212,fp=213,pp=214,zl=0,$l=1,Hl=2,$r=3,Gl=4,Vl=5,Wl=6,ql=7,Bd=0,mp=1,gp=2,Oi=0,zd=1,$d=2,Hd=3,vo=4,Gd=5,Vd=6,Wd=7,qd=300,ls=301,Ls=302,wo=303,bo=304,Xl=1e3,Pi=1001,Yl=1002,Kt=1003,Ah=1004,Xd=1005,kn=1006,xp=1007,or=1008,Gn=1009,Yd=1010,Zd=1011,sa=1012,Eh=1013,vi=1014,oi=1015,wi=1016,Ch=1017,Rh=1018,lr=1020,Jd=35902,Kd=35899,jd=1021,Qd=1022,bi=1023,Ni=1026,Bi=1027,eu=1028,Ih=1029,Ds=1030,Ph=1031,Lh=1033,Mo=33776,So=33777,To=33778,Ao=33779,Dh=35840,Nh=35841,Fh=35842,Uh=35843,kh=36196,Oh=37492,Bh=37496,zh=37488,$h=37489,Eo=37490,Hh=37491,Gh=37808,Vh=37809,Wh=37810,qh=37811,Xh=37812,Yh=37813,Zh=37814,Jh=37815,Kh=37816,jh=37817,Qh=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,Co=36285,lc=36286,za=2300,Zl=2301,kl=2302,Md=2303,Sd=2400,Td=2401,Ad=2402,yp=3200,hc=0,_p=1,hs="",gn="srgb",$a="srgb-linear",Ha="linear",Nt="srgb",Ol=7680,vp=519,wp=512,bp=513,Mp=514,tu=515,Sp=516,Tp=517,nu=518,iu=519,su=35044,ru="300 es",ri=2e3,Hr=2001;D0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(D0.Float16Array=Float16Array);af={},Vr=null;Rp={[zl]:zl,[Hl]:Wl,[Gl]:Gl,[$r]:Vl,[$l]:$l,[Wl]:Hl,[ql]:ql,[Vl]:$r},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=Math.PI/180,Jl=180/Math.PI;du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;Re=du,ai=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(d!==v||l!==u||h!==p||c!==x){let m=l*u+h*p+c*x+d*v;m<0&&(u=-u,p=-p,x=-x,v=-v,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A,l=l*g+u*o,h=h*g+p*o,c=c*g+x*o,d=d*g+v*o}else{l=l*g+u*o,h=h*g+p*o,c=c*g+x*o,d=d*g+v*o;let S=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=S,h*=S,c*=S,d*=S}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+c*d+l*p-h*u,e[t+1]=l*x+c*u+h*d-o*p,e[t+2]=h*x+c*p+o*u-l*d,e[t+3]=c*x-o*d-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*p*x,this._y=h*p*d-u*c*x,this._z=h*c*x+u*p*d,this._w=h*c*d-u*p*x;break;case"YXZ":this._x=u*c*d+h*p*x,this._y=h*p*d-u*c*x,this._z=h*c*x-u*p*d,this._w=h*c*d+u*p*x;break;case"ZXY":this._x=u*c*d-h*p*x,this._y=h*p*d+u*c*x,this._z=h*c*x+u*p*d,this._w=h*c*d-u*p*x;break;case"ZYX":this._x=u*c*d-h*p*x,this._y=h*p*d+u*c*x,this._z=h*c*x-u*p*d,this._w=h*c*d+u*p*x;break;case"YZX":this._x=u*c*d+h*p*x,this._y=h*p*d+u*c*x,this._z=h*c*x-u*p*d,this._w=h*c*d-u*p*x;break;case"XZY":this._x=u*c*d-h*p*x,this._y=h*p*d-u*c*x,this._z=h*c*x+u*p*d,this._w=h*c*d+u*p*x;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,t=Math.sin(t*h)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uu=class uu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(of.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(of.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*h+a*d-o*c,this.y=i+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uu.prototype.isVector3=!0;O=uu,Jc=new O,of=new ai,fu=class fu{constructor(e,t,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],p=i[5],x=i[8],v=s[0],m=s[3],g=s[6],S=s[1],A=s[4],b=s[7],I=s[2],M=s[5],f=s[8];return r[0]=a*v+o*S+l*I,r[3]=a*m+o*A+l*M,r[6]=a*g+o*b+l*f,r[1]=h*v+c*S+d*I,r[4]=h*m+c*A+d*M,r[7]=h*g+c*b+d*f,r[2]=u*v+p*S+x*I,r[5]=u*m+p*A+x*M,r[8]=u*g+p*b+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=c*a-o*h,u=o*l-c*r,p=h*r-a*l,x=t*d+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*h-c*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fu.prototype.isMatrix3=!0;ut=fu,Kc=new ut,lf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=U0();Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=Gr("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},k0=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jc(s[a].image)):r.push(jc(s[a]))}else r=jc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};O0=0,Qc=new O,En=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=kn,a=or,o=bi,l=Gn,h=n.DEFAULT_ANISOTROPY,c=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ns(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=qd;En.DEFAULT_ANISOTROPY=1;pu=class pu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],d=l[8],u=l[1],p=l[5],x=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+v)<.1&&Math.abs(x+m)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,b=(p+1)/2,I=(g+1)/2,M=(c+u)/4,f=(d+v)/4,y=(x+m)/4;return A>b&&A>I?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=M/i,r=f/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=M/s,r=y/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=f/r,s=y/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(d-v)*(d-v)+(u-c)*(u-c));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(d-v)/S,this.z=(u-c)/S,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pu.prototype.isVector4=!0;kt=pu,jl=class extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends jl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Va=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ql=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Th=class Th{constructor(e,t,i,s,r,a,o,l,h,c,d,u,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,d,u,p,x,v,m)}set(e,t,i,s,r,a,o,l,h,c,d,u,p,x,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=u,g[3]=p,g[7]=x,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Th().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Mr.setFromMatrixColumn(e,0).length(),r=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*c,p=a*d,x=o*c,v=o*d;t[0]=l*c,t[4]=-l*d,t[8]=h,t[1]=p+x*h,t[5]=u-v*h,t[9]=-o*l,t[2]=v-u*h,t[6]=x+p*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*c,p=l*d,x=h*c,v=h*d;t[0]=u+v*o,t[4]=x*o-p,t[8]=a*h,t[1]=a*d,t[5]=a*c,t[9]=-o,t[2]=p*o-x,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*c,p=l*d,x=h*c,v=h*d;t[0]=u-v*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*c,t[9]=v-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*c,p=a*d,x=o*c,v=o*d;t[0]=l*c,t[4]=x*h-p,t[8]=u*h+v,t[1]=l*d,t[5]=v*h+u,t[9]=p*h-x,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*h,x=o*l,v=o*h;t[0]=l*c,t[4]=v-u*d,t[8]=x*d+p,t[1]=d,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*d+x,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,p=a*h,x=o*l,v=o*h;t[0]=l*c,t[4]=-d,t[8]=h*c,t[1]=u*d+v,t[5]=a*c,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*c,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,z0)}lookAt(e,t,i){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ws.crossVectors(i,Jn),ws.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ws.crossVectors(i,Jn)),ws.normalize(),rl.crossVectors(Jn,ws),s[0]=ws.x,s[4]=rl.x,s[8]=Jn.x,s[1]=ws.y,s[5]=rl.y,s[9]=Jn.y,s[2]=ws.z,s[6]=rl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],p=i[13],x=i[2],v=i[6],m=i[10],g=i[14],S=i[3],A=i[7],b=i[11],I=i[15],M=s[0],f=s[4],y=s[8],P=s[12],E=s[1],L=s[5],G=s[9],D=s[13],H=s[2],Y=s[6],re=s[10],X=s[14],de=s[3],se=s[7],xe=s[11],Pe=s[15];return r[0]=a*M+o*E+l*H+h*de,r[4]=a*f+o*L+l*Y+h*se,r[8]=a*y+o*G+l*re+h*xe,r[12]=a*P+o*D+l*X+h*Pe,r[1]=c*M+d*E+u*H+p*de,r[5]=c*f+d*L+u*Y+p*se,r[9]=c*y+d*G+u*re+p*xe,r[13]=c*P+d*D+u*X+p*Pe,r[2]=x*M+v*E+m*H+g*de,r[6]=x*f+v*L+m*Y+g*se,r[10]=x*y+v*G+m*re+g*xe,r[14]=x*P+v*D+m*X+g*Pe,r[3]=S*M+A*E+b*H+I*de,r[7]=S*f+A*L+b*Y+I*se,r[11]=S*y+A*G+b*re+I*xe,r[15]=S*P+A*D+b*X+I*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],d=e[6],u=e[10],p=e[14],x=e[3],v=e[7],m=e[11],g=e[15],S=l*p-h*u,A=o*p-h*d,b=o*u-l*d,I=a*p-h*c,M=a*u-l*c,f=a*d-o*c;return t*(v*S-m*A+g*b)-i*(x*S-m*I+g*M)+s*(x*A-v*I+g*f)-r*(x*b-v*M+m*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],c=e[10];return t*(a*c-o*h)-i*(r*c-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],d=e[9],u=e[10],p=e[11],x=e[12],v=e[13],m=e[14],g=e[15],S=t*o-i*a,A=t*l-s*a,b=t*h-r*a,I=i*l-s*o,M=i*h-r*o,f=s*h-r*l,y=c*v-d*x,P=c*m-u*x,E=c*g-p*x,L=d*m-u*v,G=d*g-p*v,D=u*g-p*m,H=S*D-A*G+b*L+I*E-M*P+f*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/H;return e[0]=(o*D-l*G+h*L)*Y,e[1]=(s*G-i*D-r*L)*Y,e[2]=(v*f-m*M+g*I)*Y,e[3]=(u*M-d*f-p*I)*Y,e[4]=(l*E-a*D-h*P)*Y,e[5]=(t*D-s*E+r*P)*Y,e[6]=(m*b-x*f-g*A)*Y,e[7]=(c*f-u*b+p*A)*Y,e[8]=(a*G-o*E+h*y)*Y,e[9]=(i*E-t*G-r*y)*Y,e[10]=(x*M-v*b+g*S)*Y,e[11]=(d*b-c*M-p*S)*Y,e[12]=(o*P-a*L-l*y)*Y,e[13]=(t*L-i*P+s*y)*Y,e[14]=(v*A-x*I-m*S)*Y,e[15]=(c*I-d*A+u*S)*Y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,d=o+o,u=r*h,p=r*c,x=r*d,v=a*c,m=a*d,g=o*d,S=l*h,A=l*c,b=l*d,I=i.x,M=i.y,f=i.z;return s[0]=(1-(v+g))*I,s[1]=(p+b)*I,s[2]=(x-A)*I,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(u+g))*M,s[6]=(m+S)*M,s[7]=0,s[8]=(x+A)*f,s[9]=(m-S)*f,s[10]=(1-(u+v))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Mr.set(s[0],s[1],s[2]).length(),o=Mr.set(s[4],s[5],s[6]).length(),l=Mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let h=1/a,c=1/o,d=1/l;return mi.elements[0]*=h,mi.elements[1]*=h,mi.elements[2]*=h,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,t.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ri,l=!1){let h=this.elements,c=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===ri)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hr)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ri,l=!1){let h=this.elements,c=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===ri)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hr)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=x,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Th.prototype.isMatrix4=!0;Ut=Th,Mr=new O,mi=new Ut,B0=new O(0,0,0),z0=new O(1,1,1),ws=new O,rl=new O,Jn=new O,cf=new Ut,df=new ai,is=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$0=0,uf=new O,Sr=new ai,Ki=new Ut,al=new O,Ra=new O,H0=new O,G0=new ai,ff=new O(1,0,0),pf=new O(0,1,0),mf=new O(0,0,1),gf={type:"added"},V0={type:"removed"},Tr={type:"childadded",child:null},ed={type:"childremoved",child:null},td=!0,nd=!0,Cn=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new is,i=new ai,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new ut}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ff,e)}rotateY(e){return this.rotateOnAxis(pf,e)}rotateZ(e){return this.rotateOnAxis(mf,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ff,e)}translateY(e){return this.translateOnAxis(pf,e)}translateZ(e){return this.translateOnAxis(mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?al.copy(e):al.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ra,al,this.up):Ki.lookAt(al,Ra,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,G0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=e}};Cn.DEFAULT_UP=new O(0,1,0);tn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W0={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),p=.02,x=.005;h.inputState.pinching&&u>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=F0(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=id(a,r,e+1/3),this.g=id(a,r,e),this.b=id(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=Lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Et.workingToColorSpace(An.copy(this),e),Math.round(Tt(An.r*255,0,255))*65536+Math.round(Tt(An.g*255,0,255))*256+Math.round(Tt(An.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(An.copy(this),t);let i=An.r,s=An.g,r=An.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=gn){Et.workingToColorSpace(An.copy(this),e);let t=An.r,i=An.g,s=An.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Ys),gi.s===0&&(gi.h=Ys.h),Ys.s===0&&(Ys.h=gi.h);let i=Zc(gi.h,Ys.h,t),s=Zc(gi.s,Ys.s,t),r=Zc(gi.l,Ys.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ft;ft.NAMES=Lp;ss=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new O,ji=new O,sd=new O,Qi=new O,Ar=new O,Er=new O,xf=new O,rd=new O,ad=new O,od=new O,ld=new kt,hd=new kt,cd=new kt,Yr=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),ji.subVectors(i,t),sd.subVectors(e,t);let a=xi.dot(xi),o=xi.dot(ji),l=xi.dot(sd),h=ji.dot(ji),c=ji.dot(sd),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(h*l-o*c)*u,x=(a*c-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ld.setScalar(0),hd.setScalar(0),cd.setScalar(0),ld.fromBufferAttribute(e,t),hd.fromBufferAttribute(e,i),cd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ld,r.x),a.addScaledVector(hd,r.y),a.addScaledVector(cd,r.z),a}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),ji.subVectors(e,t),xi.cross(ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),xi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,i),Er.subVectors(r,i),rd.subVectors(e,i);let l=Ar.dot(rd),h=Er.dot(rd);if(l<=0&&h<=0)return t.copy(i);ad.subVectors(e,s);let c=Ar.dot(ad),d=Er.dot(ad);if(c>=0&&d<=c)return t.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),t.copy(i).addScaledVector(Ar,a);od.subVectors(e,r);let p=Ar.dot(od),x=Er.dot(od);if(x>=0&&p<=x)return t.copy(r);let v=p*h-l*x;if(v<=0&&h>=0&&x<=0)return o=h/(h-x),t.copy(i).addScaledVector(Er,o);let m=c*x-p*d;if(m<=0&&d-c>=0&&p-x>=0)return xf.subVectors(r,s),o=(d-c)/(d-c+(p-x)),t.copy(s).addScaledVector(xf,o);let g=1/(m+v+u);return a=v*g,o=u*g,t.copy(i).addScaledVector(Ar,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ts=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ia),ll.subVectors(this.max,Ia),Cr.subVectors(e.a,Ia),Rr.subVectors(e.b,Ia),Ir.subVectors(e.c,Ia),!dd(q0,Cr,Rr,Ir,ll)))return!1;bs.subVectors(Rr,Cr),Ms.subVectors(Ir,Rr),Zs.subVectors(Cr,Ir);let t=[0,-bs.z,bs.y,0,-Ms.z,Ms.y,0,-Zs.z,Zs.y,bs.z,0,-bs.x,Ms.z,0,-Ms.x,Zs.z,0,-Zs.x,-bs.y,bs.x,0,-Ms.y,Ms.x,0,-Zs.y,Zs.x,0];return dd(t,Cr,Rr,Ir,ll)?(hl.crossVectors(bs,Ms),t=[hl.x,hl.y,hl.z],dd(t,Cr,Rr,Ir,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new O,new O,new O,new O,new O,new O,new O,new O],yi=new O,ol=new Ts,Cr=new O,Rr=new O,Ir=new O,bs=new O,Ms=new O,Zs=new O,Ia=new O,ll=new O,hl=new O,Js=new O,q0=[1,0,0,0,1,0,0,0,1];en=new O,cl=new Re,X0=0,Gt=class extends Fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=e!==void 0?dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ip(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pp(e,this.array)}},Wa=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},qa=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Pt=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Y0=new Ts,Pa=new O,ud=new O,Qs=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Y0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(ud)),this.expandByPoint(Pa.copy(e.center).sub(ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Z0=0,si=new Ut,fd=new Cn,Pr=new O,Kn=new Ts,La=new Ts,Ri=new O,dl=new O,ul=new O,zt=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?qa:Wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,Kn.min),ul.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(ul)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];La.setFromBufferAttribute(o),this.morphTargetsRelative?(dl.addVectors(Kn.min,La.min),ul.addVectors(Kn.max,La.max),Kn.expandByPoint(dl),Kn.expandByPoint(ul)):(Kn.expandByPoint(La.min),Kn.expandByPoint(La.max))}Kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ri));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ri.fromBufferAttribute(o,h),l&&(Pr.fromBufferAttribute(e,h),Ri.add(Pr)),s=Math.max(s,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let c=new O,d=new O,u=new O,p=new Re,x=new Re,v=new Re,m=new O,g=new O;function S(P,E,L){h[P]=h[E]=h[L]=1,c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,L),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),d.sub(c),u.sub(c),x.sub(p),v.sub(p);let G=1/(x.x*v.y-v.x*x.y);isFinite(G)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(G),g.copy(u).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(G),o[P].add(m),o[E].add(m),o[L].add(m),l[P].add(g),l[E].add(g),l[L].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let P=0,E=A.length;P<E;++P){let L=A[P],G=L.start,D=L.count;for(let H=G,Y=Math.min(e.count,G+D);H<Y;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new O,I=new O,M=new O,f=new O;function y(P){M.fromBufferAttribute(s,P),f.copy(M);let E=o[P];b.copy(E),b.sub(M.multiplyScalar(M.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(f.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(f,b).normalize()),I.crossVectors(f,E);let G=I.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,G)}for(let P=0,E=i.count;P<E;++P)h[P]&&y(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,c=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),p=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*c;for(let g=0;g<c;g++)u[x++]=h[p++]}return new Gt(u,c,d)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Fn=new O,Xa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ip(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pp(e,this.data.array)}},pd=new O,J0=new O,K0=new ut,Un=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pd.subVectors(i,t).cross(J0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(pd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||K0.getNormalMatrix(e),s=this.coplanarPoint(pd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},j0=0,Ui=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=ia,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kd,this.blendDst=Od,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Un().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zr=class extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Da=new O,Dr=new O,Nr=new O,Fr=new Re,Na=new Re,Dp=new Ut,fl=new O,Fa=new O,pl=new O,_f=new Re,md=new Re,vf=new Re,Ya=class extends Cn{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",Lr===void 0){Lr=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new eh(t,5);Lr.setIndex([0,1,2,0,2,3]),Lr.setAttribute("position",new Xa(i,3,0,!1)),Lr.setAttribute("uv",new Xa(i,2,3,!1))}this.geometry=Lr,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Dr.setFromMatrixScale(this.matrixWorld),Dp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Dr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ml(fl.set(-.5,-.5,0),Nr,a,Dr,s,r),ml(Fa.set(.5,-.5,0),Nr,a,Dr,s,r),ml(pl.set(.5,.5,0),Nr,a,Dr,s,r),_f.set(0,0),md.set(1,0),vf.set(1,1);let o=e.ray.intersectTriangle(fl,Fa,pl,!1,Da);if(o===null&&(ml(Fa.set(-.5,.5,0),Nr,a,Dr,s,r),md.set(0,1),o=e.ray.intersectTriangle(fl,pl,Fa,!1,Da),o===null))return;let l=e.ray.origin.distanceTo(Da);l<e.near||l>e.far||t.push({distance:l,point:Da.clone(),uv:Yr.getInterpolation(Da,fl,Fa,pl,_f,md,vf,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};ts=new O,gd=new O,gl=new O,xl=new O,Jr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gd.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),xl.copy(this.origin).sub(gd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),h=xl.lengthSq(),c=Math.abs(1-a*a),d,u,p,x;if(c>0)if(d=a*l-o,u=a*o-l,x=r*c,d>=0)if(u>=-x)if(u<=x){let v=1/c;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gd).addScaledVector(gl,u),p}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,S=i.y-a.y,A=i.z-a.z,b=Math.abs(l),I=Math.abs(h),M=Math.abs(c),f,y,P,E,L,G,D,H,Y,re,X,de;if(b>=I&&b>=M?(P=l,G=d,Y=x,de=g,l>=0?(f=h,y=c,E=u,L=p,D=v,H=m,re=S,X=A):(f=c,y=h,E=p,L=u,D=m,H=v,re=A,X=S)):I>=M?(P=h,G=u,Y=v,de=S,h>=0?(f=c,y=l,E=p,L=d,D=m,H=x,re=A,X=g):(f=l,y=c,E=d,L=p,D=x,H=m,re=g,X=A)):(P=c,G=p,Y=m,de=A,c>=0?(f=l,y=h,E=d,L=u,D=x,H=v,re=g,X=S):(f=h,y=l,E=u,L=d,D=v,H=x,re=S,X=g)),P===0)return null;let se=f/P,xe=y/P,Pe=1/P,$e=E-se*G,it=L-xe*G,le=D-se*Y,Ne=H-xe*Y,Fe=re-se*de,et=X-xe*de,Ce=Fe*Ne-et*le,Ve=$e*et-it*Fe,yt=le*it-Ne*$e;if(s){if(Ce<0||Ve<0||yt<0)return null}else if((Ce<0||Ve<0||yt<0)&&(Ce>0||Ve>0||yt>0))return null;let We=Ce+Ve+yt;if(We===0)return null;let at=Pe*(Ce*G+Ve*Y+yt*de);return(We>0?at<0:at>0)?null:this.at(at/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wf=new Ut,Ks=new Jr,yl=new Qs,bf=new O,_l=new O,vl=new O,wl=new O,Mf=new O,Sf=new O,Tf=new O,bl=new Re,Ml=new Re,Sl=new Re,xd=new kt,Tl=new kt,Af=new O,Al=new O,gt=class extends Cn{constructor(e=new zt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Tl.setScalar(0);for(let h=0,c=a.length;h<c;h++){let d=l[h];d!==0&&(xd.fromBufferAttribute(a[h],t),o?Tl.addScaledVector(xd,d):Tl.addScaledVector(xd.sub(i),d))}i.add(Tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(yl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(yl,bf)===null||Ks.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(wf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(wf),!(i.boundingBox!==null&&Ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let m=u[x],g=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,I=A;b<I;b+=3){let M=o.getX(b),f=o.getX(b+1),y=o.getX(b+2);s=El(this,g,e,i,h,c,d,M,f,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let S=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=El(this,a,e,i,h,c,d,S,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=u.length;x<v;x++){let m=u[x],g=a[m.materialIndex],S=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=S,I=A;b<I;b+=3){let M=b,f=b+1,y=b+2;s=El(this,g,e,i,h,c,d,M,f,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let S=m,A=m+1,b=m+2;s=El(this,a,e,i,h,c,d,S,A,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};th=class extends En{constructor(e=null,t=1,i=1,s,r,a,o,l,h=Kt,c=Kt,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},js=new Qs,eg=new Re(.5,.5),Cl=new O,As=class{constructor(e=new Un,t=new Un,i=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ri,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],p=r[7],x=r[8],v=r[9],m=r[10],g=r[11],S=r[12],A=r[13],b=r[14],I=r[15];if(s[0].setComponents(h-a,p-c,g-x,I-S).normalize(),s[1].setComponents(h+a,p+c,g+x,I+S).normalize(),s[2].setComponents(h+o,p+d,g+v,I+A).normalize(),s[3].setComponents(h-o,p-d,g-v,I-A).normalize(),i)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(h-l,p-u,g-m,I-b).normalize();else if(s[4].setComponents(h-l,p-u,g-m,I-b).normalize(),t===ri)s[5].setComponents(h+l,p+u,g+m,I+b).normalize();else if(t===Hr)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=eg.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Cl.x=s.normal.x>0?e.max.x:e.min.x,Cl.y=s.normal.y>0?e.max.y:e.min.y,Cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new Ut,nh=class n{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new As),i[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new As),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},_i=class extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ih=new O,sh=new O,Cf=new Ut,Ua=new Jr,Rl=new Qs,yd=new O,Rf=new O,Za=class extends Cn{constructor(e=new zt,t=new _i){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ih.fromBufferAttribute(t,s-1),sh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ih.distanceTo(sh);e.setAttribute("lineDistance",new Pt(i,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;Cf.copy(s).invert(),Ua.copy(e.ray).applyMatrix4(Cf);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),x=Math.min(c.count,a.start+a.count);for(let v=p,m=x-1;v<m;v+=h){let g=c.getX(v),S=c.getX(v+1),A=Il(this,e,Ua,l,g,S,v);A&&t.push(A)}if(this.isLineLoop){let v=c.getX(x-1),m=c.getX(p),g=Il(this,e,Ua,l,v,m,x-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=p,m=x-1;v<m;v+=h){let g=Il(this,e,Ua,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Il(this,e,Ua,l,x-1,p,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};If=new O,Pf=new O,Es=class extends Za{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)If.fromBufferAttribute(t,s),Pf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+If.distanceTo(Pf);e.setAttribute("lineDistance",new Pt(i,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends Za{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ka=class extends En{constructor(e=[],t=ls,i,s,r,a,o,l,h,c){super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cs=class extends En{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},rs=class extends En{constructor(e,t,i=vi,s,r,a,o=Kt,l=Kt,h,c=Ni,d=1){if(c!==Ni&&c!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ja=class extends rs{constructor(e,t=vi,i=ls,s,r,a=Kt,o=Kt,l,h=Ni){let c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,s,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qn=class n extends zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,p=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(d,2));function x(v,m,g,S,A,b,I,M,f,y,P){let E=b/f,L=I/y,G=b/2,D=I/2,H=M/2,Y=f+1,re=y+1,X=0,de=0,se=new O;for(let xe=0;xe<re;xe++){let Pe=xe*L-D;for(let $e=0;$e<Y;$e++){let it=$e*E-G;se[v]=it*S,se[m]=Pe*A,se[g]=H,h.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[g]=M>0?1:-1,c.push(se.x,se.y,se.z),d.push($e/f),d.push(1-xe/y),X+=1}}for(let xe=0;xe<y;xe++)for(let Pe=0;Pe<f;Pe++){let $e=u+Pe+Y*xe,it=u+Pe+Y*(xe+1),le=u+(Pe+1)+Y*(xe+1),Ne=u+(Pe+1)+Y*xe;l.push($e,it,Ne),l.push(it,le,Ne),de+=6}o.addGroup(p,de,P),p+=de,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},er=class n extends zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],u=[],p=[],x=0,v=[],m=i/2,g=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(p,2));function S(){let b=new O,I=new O,M=0,f=(t-e)/i;for(let y=0;y<=r;y++){let P=[],E=y/r,L=E*(t-e)+e;for(let G=0;G<=s;G++){let D=G/s,H=D*l+o,Y=Math.sin(H),re=Math.cos(H);I.x=L*Y,I.y=-E*i+m,I.z=L*re,d.push(I.x,I.y,I.z),b.set(Y,f,re).normalize(),u.push(b.x,b.y,b.z),p.push(D,1-E),P.push(x++)}v.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let E=v[P][y],L=v[P+1][y],G=v[P+1][y+1],D=v[P][y+1];(e>0||P!==0)&&(c.push(E,L,D),M+=3),(t>0||P!==r-1)&&(c.push(L,G,D),M+=3)}h.addGroup(g,M,0),g+=M}function A(b){let I=x,M=new Re,f=new O,y=0,P=b===!0?e:t,E=b===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),x++;let L=x;for(let G=0;G<=s;G++){let H=G/s*l+o,Y=Math.cos(H),re=Math.sin(H);f.x=P*re,f.y=m*E,f.z=P*Y,d.push(f.x,f.y,f.z),u.push(0,E,0),M.x=Y*.5+.5,M.y=re*.5*E+.5,p.push(M.x,M.y),x++}for(let G=0;G<s;G++){let D=I+G,H=L+G;b===!0?c.push(H,H+1,D):c.push(H+1,H,D),y+=3}h.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class n extends er{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],u=i[s+1]-c,p=(a-c)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],a=[],o=new O,l=new Ut;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new O)}r[0]=new O,a[0]=new O;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),d<=h&&(h=d,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends ei{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=h-this.aY;l=u*c-p*d+this.aX,h=u*d+p*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rh=class extends Kr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Lf=new O,Df=new O,_d=new au,vd=new au,wd=new au,jr=class extends ei{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),h=Df);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Lf.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(c),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),_d.initNonuniformCatmullRom(h.x,d.x,u.x,c.x,x,v,m),vd.initNonuniformCatmullRom(h.y,d.y,u.y,c.y,x,v,m),wd.initNonuniformCatmullRom(h.z,d.z,u.z,c.z,x,v,m)}else this.curveType==="catmullrom"&&(_d.initCatmullRom(h.x,d.x,u.x,c.x,this.tension),vd.initCatmullRom(h.y,d.y,u.y,c.y,this.tension),wd.initCatmullRom(h.z,d.z,u.z,c.z,this.tension));return i.set(_d.calc(l),vd.calc(l),wd.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};to=class extends ei{constructor(e=new Re,t=new Re,i=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ah=class extends ei{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ba(e,s.x,r.x,a.x,o.x),Ba(e,s.y,r.y,a.y,o.y),Ba(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends ei{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends ei{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends ei{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(e,s.x,r.x,a.x),Oa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends ei{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(e,s.x,r.x,a.x),Oa(e,s.y,r.y,a.y),Oa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Nf(o,l.x,h.x,c.x,d.x),Nf(o,l.y,h.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},lh=Object.freeze({__proto__:null,ArcCurve:rh,CatmullRomCurve3:jr,CubicBezierCurve:to,CubicBezierCurve3:ah,EllipseCurve:Kr,LineCurve:no,LineCurve3:oh,QuadraticBezierCurve:io,QuadraticBezierCurve3:so,SplineCurve:ro}),hh=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ao=class extends hh{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new no(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new io(this.currentPoint.clone(),new Re(e,t),new Re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new to(this.currentPoint.clone(),new Re(e,t),new Re(i,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ro(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new Kr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ti=class extends ao{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ao().fromJSON(s))}return this}};Rd=class{static triangulate(e,t,i=2){return lg(e,t,i)}},Di=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Uf(e),kf(i,e);let a=e.length;t.forEach(Uf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,kf(i,t[l]);let o=Rd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};co=class n extends zt{constructor(e=new ti([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new Pt(s,3)),this.setAttribute("uv",new Pt(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Tg,A,b=!1,I,M,f,y;if(g){A=g.getSpacedPoints(c),b=!0,u=!1;let me=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(c,me),M=new O,f=new O,y=new O}u||(m=0,p=0,x=0,v=0);let P=o.extractPoints(h),E=P.shape,L=P.holes;!Di.isClockWise(E)&&(E=E.reverse());for(let me=0,Ie=L.length;me<Ie;me++){let be=L[me];Di.isClockWise(be)&&(L[me]=be.reverse())}function D(me){let be=10000000000000001e-36,He=me[0];for(let Me=1;Me<=me.length;Me++){let Ye=Me%me.length,fe=me[Ye],ve=fe.x-He.x,Se=fe.y-He.y,De=ve*ve+Se*Se,F=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(He.x),Math.abs(He.y)),Je=be*F*F;if(De<=Je){me.splice(Ye,1),Me--;continue}He=fe}}D(E),L.forEach(D);let H=L.length,Y=E;for(let me=0;me<H;me++){let Ie=L[me];E=E.concat(Ie)}function re(me,Ie,be){return Ie||lt("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(Ie,be)}let X=E.length;function de(me,Ie,be){let He,Me,Ye,fe=me.x-Ie.x,ve=me.y-Ie.y,Se=be.x-me.x,De=be.y-me.y,F=fe*fe+ve*ve,Je=fe*De-ve*Se;if(Math.abs(Je)>Number.EPSILON){let Te=Math.sqrt(F),Le=Math.sqrt(Se*Se+De*De),oe=Ie.x-ve/Te,Xe=Ie.y+fe/Te,ze=be.x-De/Le,Oe=be.y+Se/Le,C=((ze-oe)*De-(Oe-Xe)*Se)/(fe*De-ve*Se);He=oe+fe*C-me.x,Me=Xe+ve*C-me.y;let _=He*He+Me*Me;if(_<=2)return new Re(He,Me);Ye=Math.sqrt(_/2)}else{let Te=!1;fe>Number.EPSILON?Se>Number.EPSILON&&(Te=!0):fe<-Number.EPSILON?Se<-Number.EPSILON&&(Te=!0):Math.sign(ve)===Math.sign(De)&&(Te=!0),Te?(He=-ve,Me=fe,Ye=Math.sqrt(F)):(He=fe,Me=ve,Ye=Math.sqrt(F/2))}return new Re(He/Ye,Me/Ye)}let se=[];for(let me=0,Ie=Y.length,be=Ie-1,He=me+1;me<Ie;me++,be++,He++)be===Ie&&(be=0),He===Ie&&(He=0),se[me]=de(Y[me],Y[be],Y[He]);let xe=[],Pe,$e=se.concat();for(let me=0,Ie=H;me<Ie;me++){let be=L[me];Pe=[];for(let He=0,Me=be.length,Ye=Me-1,fe=He+1;He<Me;He++,Ye++,fe++)Ye===Me&&(Ye=0),fe===Me&&(fe=0),Pe[He]=de(be[He],be[Ye],be[fe]);xe.push(Pe),$e=$e.concat(Pe)}let it;if(m===0)it=Di.triangulateShape(Y,L);else{let me=[],Ie=[];for(let be=0;be<m;be++){let He=be/m,Me=p*Math.cos(He*Math.PI/2),Ye=x*Math.sin(He*Math.PI/2)+v;for(let fe=0,ve=Y.length;fe<ve;fe++){let Se=re(Y[fe],se[fe],Ye);Ve(Se.x,Se.y,-Me),He===0&&me.push(Se)}for(let fe=0,ve=H;fe<ve;fe++){let Se=L[fe];Pe=xe[fe];let De=[];for(let F=0,Je=Se.length;F<Je;F++){let Te=re(Se[F],Pe[F],Ye);Ve(Te.x,Te.y,-Me),He===0&&De.push(Te)}He===0&&Ie.push(De)}}it=Di.triangulateShape(me,Ie)}let le=it.length,Ne=x+v;for(let me=0;me<X;me++){let Ie=u?re(E[me],$e[me],Ne):E[me];b?(f.copy(I.normals[0]).multiplyScalar(Ie.x),M.copy(I.binormals[0]).multiplyScalar(Ie.y),y.copy(A[0]).add(f).add(M),Ve(y.x,y.y,y.z)):Ve(Ie.x,Ie.y,0)}for(let me=1;me<=c;me++)for(let Ie=0;Ie<X;Ie++){let be=u?re(E[Ie],$e[Ie],Ne):E[Ie];b?(f.copy(I.normals[me]).multiplyScalar(be.x),M.copy(I.binormals[me]).multiplyScalar(be.y),y.copy(A[me]).add(f).add(M),Ve(y.x,y.y,y.z)):Ve(be.x,be.y,d/c*me)}for(let me=m-1;me>=0;me--){let Ie=me/m,be=p*Math.cos(Ie*Math.PI/2),He=x*Math.sin(Ie*Math.PI/2)+v;for(let Me=0,Ye=Y.length;Me<Ye;Me++){let fe=re(Y[Me],se[Me],He);Ve(fe.x,fe.y,d+be)}for(let Me=0,Ye=L.length;Me<Ye;Me++){let fe=L[Me];Pe=xe[Me];for(let ve=0,Se=fe.length;ve<Se;ve++){let De=re(fe[ve],Pe[ve],He);b?Ve(De.x,De.y+A[c-1].y,A[c-1].x+be):Ve(De.x,De.y,d+be)}}}Fe(),et();function Fe(){let me=s.length/3;if(u){let Ie=0,be=X*Ie;for(let He=0;He<le;He++){let Me=it[He];yt(Me[2]+be,Me[1]+be,Me[0]+be)}Ie=c+m*2,be=X*Ie;for(let He=0;He<le;He++){let Me=it[He];yt(Me[0]+be,Me[1]+be,Me[2]+be)}}else{for(let Ie=0;Ie<le;Ie++){let be=it[Ie];yt(be[2],be[1],be[0])}for(let Ie=0;Ie<le;Ie++){let be=it[Ie];yt(be[0]+X*c,be[1]+X*c,be[2]+X*c)}}i.addGroup(me,s.length/3-me,0)}function et(){let me=s.length/3,Ie=0;Ce(Y,Ie),Ie+=Y.length;for(let be=0,He=L.length;be<He;be++){let Me=L[be];Ce(Me,Ie),Ie+=Me.length}i.addGroup(me,s.length/3-me,1)}function Ce(me,Ie){let be=me.length;for(;--be>=0;){let He=be,Me=be-1;Me<0&&(Me=me.length-1);for(let Ye=0,fe=c+m*2;Ye<fe;Ye++){let ve=X*Ye,Se=X*(Ye+1),De=Ie+He+ve,F=Ie+Me+ve,Je=Ie+Me+Se,Te=Ie+He+Se;We(De,F,Je,Te)}}}function Ve(me,Ie,be){l.push(me),l.push(Ie),l.push(be)}function yt(me,Ie,be){at(me),at(Ie),at(be);let He=s.length/3,Me=S.generateTopUV(i,s,He-3,He-2,He-1);mt(Me[0]),mt(Me[1]),mt(Me[2])}function We(me,Ie,be,He){at(me),at(Ie),at(He),at(Ie),at(be),at(He);let Me=s.length/3,Ye=S.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);mt(Ye[0]),mt(Ye[1]),mt(Ye[3]),mt(Ye[1]),mt(Ye[2]),mt(Ye[3])}function at(me){s.push(l[me*3+0]),s.push(l[me*3+1]),s.push(l[me*3+2])}function mt(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ag(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lh[s.type]().fromJSON(s)),new n(i,e.options)}},Tg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],c=e[s*3+1];return[new Re(r,a),new Re(o,l),new Re(h,c)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],c=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],x=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new Re(a,1-l),new Re(h,1-d),new Re(u,1-x),new Re(v,1-g)]:[new Re(o,1-l),new Re(c,1-d),new Re(p,1-x),new Re(m,1-g)]}};On=class n extends zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,d=e/o,u=t/l,p=[],x=[],v=[],m=[];for(let g=0;g<c;g++){let S=g*u-a;for(let A=0;A<h;A++){let b=A*d-r;x.push(b,-S,0),v.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let A=S+h*g,b=S+h*(g+1),I=S+1+h*(g+1),M=S+1+h*g;p.push(A,b,M),p.push(b,I,M)}this.setIndex(p),this.setAttribute("position",new Pt(x,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},nr=class n extends zt{constructor(e=new ti([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function h(c){let d=s.length/3,u=c.extractPoints(t),p=u.shape,x=u.holes;Di.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=x.length;m<g;m++){let S=x[m];Di.isClockWise(S)===!0&&(x[m]=S.reverse())}let v=Di.triangulateShape(p,x);for(let m=0,g=x.length;m<g;m++){let S=x[m];p=p.concat(S)}for(let m=0,g=p.length;m<g;m++){let S=p[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,g=v.length;m<g;m++){let S=v[m],A=S[0]+d,b=S[1]+d,I=S[2]+d;i.push(A,b,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Eg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};as=class n extends zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new O,u=new O,p=[],x=[],v=[],m=[];for(let g=0;g<=i;g++){let S=[],A=g/i,b=a+A*o,I=e*Math.cos(b),M=Math.sqrt(e*e-I*I),f=0;g===0&&a===0?f=.5/t:g===i&&l===Math.PI&&(f=-.5/t);for(let y=0;y<=t;y++){let P=y/t,E=s+P*r;d.x=-M*Math.cos(E),d.y=I,d.z=M*Math.sin(E),x.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(P+f,1-A),S.push(h++)}c.push(S)}for(let g=0;g<i;g++)for(let S=0;S<t;S++){let A=c[g][S+1],b=c[g][S],I=c[g+1][S],M=c[g+1][S+1];(g!==0||a>0)&&p.push(A,b,M),(g!==i-1||l<Math.PI)&&p.push(b,I,M)}this.setIndex(p),this.setAttribute("position",new Pt(x,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},uo=class n extends zt{constructor(e=new so(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,h=new Re,c=new O,d=[],u=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Pt(d,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(p,2));function v(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),S(),g()}function m(A){c=e.getPointAt(A/t,c);let b=a.normals[A],I=a.binormals[A];for(let M=0;M<=s;M++){let f=M/s*Math.PI*2,y=Math.sin(f),P=-Math.cos(f);l.x=P*b.x+y*I.x,l.y=P*b.y+y*I.y,l.z=P*b.z+y*I.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=t;A++)for(let b=1;b<=s;b++){let I=(s+1)*(A-1)+(b-1),M=(s+1)*A+(b-1),f=(s+1)*A+b,y=(s+1)*(A-1)+b;x.push(I,M,y),x.push(M,f,y)}}function S(){for(let A=0;A<=t;A++)for(let b=0;b<=s;b++)h.x=A/t,h.y=b/s,p.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new lh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Op={clone:hr,merge:Rn},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ch=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dh=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Rs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fh=class extends Rs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Td:r=e,o=2*t-i;break;case Ad:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Td:a=e,l=2*i-t;break;case Ad:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),v=x*x,m=v*x,g=-u*m+2*u*v-u*x,S=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*x+1,A=(-1-p)*m+(1.5+p)*v+.5*x,b=p*m-p*v;for(let I=0;I!==o;++I)r[I]=g*a[c+I]+S*a[h+I]+A*a[l+I]+b*a[d+I];return r}},ph=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},mh=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gh=class extends Rs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let x=(i-t)/(s-t),v=1-x;for(let m=0;m!==o;++m)r[m]=a[h+m]*v+a[l+m]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let v=a[h+x],m=a[l+x],g=p*u+x*2,S=d[g],A=d[g+1],b=e*u+x*2,I=c[b],M=c[b+1],f=Lg(i,t,S,I,s);r[x]=Bp(f,v,A,M,m)}return r}};ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ur(t,this.TimeBufferType),this.values=Ur(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ur(e.times,Array),values:Ur(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Dl(e.settings)&&(i.settings={inTangents:Ur(e.settings.inTangents,Array),outTangents:Ur(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case za:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case Md:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ht("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return Md}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Dl(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Dl(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){lt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&N0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){lt("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let x=0;x!==i;++x){let v=t[d+x];if(v!==t[u+x]||v!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Dl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Zl;Is=class extends ni{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=za;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;xh=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};xh.prototype.ValueTypeName="color";yh=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};yh.prototype.ValueTypeName="number";_h=class extends Rs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)ai.slerpFlat(r,0,a,h-o,a,h,l);return r}},fo=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;Ps=class extends ni{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=za;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;vh=class extends ni{constructor(e,t,i,s){super(e,t,i,s)}};vh.prototype.ValueTypeName="vector";Bl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&($f(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!$f(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};wh=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],x=h[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zp=new wh,ea=class{constructor(e){this.manager=e!==void 0?e:zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";kr=new WeakMap,bh=class extends ea{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Bl.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=kr.get(a);d===void 0&&(d=[],kr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Gr("img");function l(){c(),t&&t(this);let d=kr.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}kr.delete(this),r.manager.itemEnd(e)}function h(d){c(),s&&s(d),Bl.remove(`image:${e}`);let u=kr.get(this)||[];for(let p=0;p<u.length;p++){let x=u[p];x.onError&&x.onError(d)}kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bl.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},po=class extends ea{constructor(e){super(e)}load(e,t,i,s){let r=new En,a=new bh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},mo=class extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ir=class extends mo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bd=new Ut,Hf=new O,Gf=new O,Mh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){bd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nl=new O,Fl=new ai,Ii=new O,go=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Nl,Fl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Fl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Nl,Fl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nl,Fl,Ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new O,Vf=new Re,Wf=new Re,hn=class extends go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,Vf,Wf),t.subVectors(Wf,Vf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xo=class extends go{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Id=class extends Mh{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Id}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Or=-90,Br=1,ta=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Or,Br,e,t);s.layers=this.layers,this.add(s);let r=new hn(Or,Br,e,t);r.layers=this.layers,this.add(r);let a=new hn(Or,Br,e,t);a.layers=this.layers,this.add(a);let o=new hn(Or,Br,e,t);o.layers=this.layers,this.add(o);let l=new hn(Or,Br,e,t);l.layers=this.layers,this.add(l);let h=new hn(Or,Br,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,u,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Sh=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lu="\\[\\]\\.:\\/",Dg=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",Ng="[^"+lu.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",hu),Ug=/(WCOD+)?/.source.replace("WCOD",Ng),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Bg=new RegExp("^"+Fg+Ug+kg+Og+"$"),zg=["material","materials","bones","map"],Ul=["__proto__","constructor","prototype"],Pd=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(e){let t=Bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ul.includes(i)||Ul.includes(t.objectIndex)||Ul.includes(s)||Ul.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Pd;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];vw=new Float32Array(1),qf=new Ut,sr=class{constructor(e,t,i=0,s=1/0){this.ray=new Jr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(e,t=!0,i=[]){return Ld(e,this,i,t),i.sort(Xf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ld(e[s],this,i,t);return i.sort(Xf),i}};mu=class mu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};mu.prototype.isMatrix2=!0;Dd=mu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function lm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Gg(n){let e=new WeakMap;function t(l,h){let c=l.array,d=l.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,c,d),l.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=n.HALF_FLOAT;else if(c instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,c){let d=h.array,u=h.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,d);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let v=u[p],m=u[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let x=0,v=u.length;x<v;x++){let m=u[x];n.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}function mc(n,e,t){return new Po(n,{minFilter:or,generateMipmaps:e,type:wi,colorSpace:$a,depthBuffer:t})}function aa(n,e,t){return new xn({name:n,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:dn,blending:rr,depthTest:!1,depthWrite:!1})}function $p(n){return aa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hp(n){return aa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ty(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Ey(n,e,t,i,s,r){let a=new ft(0),o=s===!0?0:1,l,h,c=null,d=0,u=null,p=new WeakMap,x=null;function v(I){let M=I.isScene===!0?I.background:null;if(M&&M.isTexture){let f=M.mapping;(f===ls||f===Ls||f===wo||f===bo)&&I.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(I):M=e.get(M)}return M}function m(I){let M=I.background,f=p.get(I);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(I,f));let y=I.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==y){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new _u(n)),f.renderTarget=x.fromTexture(M,y,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function g(I){let M=!1,f=v(I);f===null?A(a,o):f&&f.isColor&&(A(f,1),M=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(I,M){let f=v(M);f&&f.isCubeTexture?(h===void 0&&(h=new gt(new Qn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:hr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(hm),h.material.toneMapped=Et.getTransfer(f.colorSpace)!==Nt,(c!==f||d!==f.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=f,d=f.version,u=n.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new gt(new On(2,2),new xn({name:"BackgroundMaterial",uniforms:hr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Et.getTransfer(f.colorSpace)!==Nt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||d!==f.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=f,d=f.version,u=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function A(I,M){I.getRGB(uc,ou(n)),t.buffers.color.setClear(uc.r,uc.g,uc.b,M,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,A(a,o)},render:g,addToRenderList:S,dispose:b}}function Cy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(L,G,D,H,Y){let re=!1,X=d(L,H,D,G);r!==X&&(r=X,h(r.object)),re=p(L,H,D,Y),re&&x(L,H,D,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,b(L,G,D,H),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function c(L){return n.deleteVertexArray(L)}function d(L,G,D,H){let Y=H.wireframe===!0,re=i[G.id];re===void 0&&(re={},i[G.id]=re);let X=L.isInstancedMesh===!0?L.id:0,de=re[X];de===void 0&&(de={},re[X]=de);let se=de[D.id];se===void 0&&(se={},de[D.id]=se);let xe=se[Y];return xe===void 0&&(xe=u(l()),se[Y]=xe),xe}function u(L){let G=[],D=[],H=[];for(let Y=0;Y<t;Y++)G[Y]=0,D[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:H,object:L,attributes:{},index:null}}function p(L,G,D,H){let Y=r.attributes,re=G.attributes,X=0,de=D.getAttributes();for(let se in de)if(de[se].location>=0){let Pe=Y[se],$e=re[se];if($e===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&($e=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&($e=L.instanceColor)),Pe===void 0||Pe.attribute!==$e||$e&&Pe.data!==$e.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function x(L,G,D,H){let Y={},re=G.attributes,X=0,de=D.getAttributes();for(let se in de)if(de[se].location>=0){let Pe=re[se];Pe===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(Pe=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(Pe=L.instanceColor));let $e={};$e.attribute=Pe,Pe&&Pe.data&&($e.data=Pe.data),Y[se]=$e,X++}r.attributes=Y,r.attributesNum=X,r.index=H}function v(){let L=r.newAttributes;for(let G=0,D=L.length;G<D;G++)L[G]=0}function m(L){g(L,0)}function g(L,G){let D=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;D[L]=1,H[L]===0&&(n.enableVertexAttribArray(L),H[L]=1),Y[L]!==G&&(n.vertexAttribDivisor(L,G),Y[L]=G)}function S(){let L=r.newAttributes,G=r.enabledAttributes;for(let D=0,H=G.length;D<H;D++)G[D]!==L[D]&&(n.disableVertexAttribArray(D),G[D]=0)}function A(L,G,D,H,Y,re,X){X===!0?n.vertexAttribIPointer(L,G,D,Y,re):n.vertexAttribPointer(L,G,D,H,Y,re)}function b(L,G,D,H){v();let Y=H.attributes,re=D.getAttributes(),X=G.defaultAttributeValues;for(let de in re){let se=re[de];if(se.location>=0){let xe=Y[de];if(xe===void 0&&(de==="instanceMatrix"&&L.instanceMatrix&&(xe=L.instanceMatrix),de==="instanceColor"&&L.instanceColor&&(xe=L.instanceColor)),xe!==void 0){let Pe=xe.normalized,$e=xe.itemSize,it=e.get(xe);if(it===void 0)continue;let le=it.buffer,Ne=it.type,Fe=it.bytesPerElement,et=Ne===n.INT||Ne===n.UNSIGNED_INT||xe.gpuType===Eh;if(xe.isInterleavedBufferAttribute){let Ce=xe.data,Ve=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,yt=xe.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let We=0;We<se.locationSize;We++)g(se.location+We,Ce.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let We=0;We<se.locationSize;We++)m(se.location+We);n.bindBuffer(n.ARRAY_BUFFER,le);for(let We=0;We<se.locationSize;We++)A(se.location+We,$e/se.locationSize,Ne,Pe,Ve*Fe,(yt+$e/se.locationSize*We)*Fe,et)}else{if(xe.isInstancedBufferAttribute){for(let Ce=0;Ce<se.locationSize;Ce++)g(se.location+Ce,xe.meshPerAttribute);L.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ce=0;Ce<se.locationSize;Ce++)m(se.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,le);for(let Ce=0;Ce<se.locationSize;Ce++)A(se.location+Ce,$e/se.locationSize,Ne,Pe,$e*Fe,$e/se.locationSize*Ce*Fe,et)}}else if(X!==void 0){let Pe=X[de];if(Pe!==void 0)switch(Pe.length){case 2:n.vertexAttrib2fv(se.location,Pe);break;case 3:n.vertexAttrib3fv(se.location,Pe);break;case 4:n.vertexAttrib4fv(se.location,Pe);break;default:n.vertexAttrib1fv(se.location,Pe)}}}}S()}function I(){P();for(let L in i){let G=i[L];for(let D in G){let H=G[D];for(let Y in H){let re=H[Y];for(let X in re)c(re[X].object),delete re[X];delete H[Y]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let G=i[L.id];for(let D in G){let H=G[D];for(let Y in H){let re=H[Y];for(let X in re)c(re[X].object),delete re[X];delete H[Y]}}delete i[L.id]}function f(L){for(let G in i){let D=i[G];for(let H in D){let Y=D[H];if(Y[L.id]===void 0)continue;let re=Y[L.id];for(let X in re)c(re[X].object),delete re[X];delete Y[L.id]}}}function y(L){for(let G in i){let D=i[G],H=L.isInstancedMesh===!0?L.id:0,Y=D[H];if(Y!==void 0){for(let re in Y){let X=Y[re];for(let de in X)c(X[de].object),delete X[de];delete Y[re]}delete D[H],Object.keys(D).length===0&&delete i[G]}}}function P(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Ry(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),t.update(h,i,c))}function o(l,h,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=h[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Iy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==bi&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Gn&&f!==oi&&!y&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",c=l(h);c!==h&&(ht("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:M}}function Py(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Un,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=c(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?c(null):h();else{let S=r?0:i,A=S*4,b=g.clippingState||null;l.value=b,b=c(x,u,A,p);for(let I=0;I!==A;++I)b[I]=t[I];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,u,p,x){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let g=p+v*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=p;A!==v;++A,b+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function ky(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Oy(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function By(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===wo||p===bo)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new Po(x.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",h),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===wo||p===bo,v=p===ls||p===Ls;if(x||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new gc(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return x&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new gc(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function o(u,p){return p===wo?u.mapping=ls:p===bo&&(u.mapping=Ls),u}function l(u){let p=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&p++;return p===x}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function $y(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Li("WebGLRenderer: "+i+" extension not supported."),s}}}function Hy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function c(x){let v=x.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(x){let v=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let S=v!==null?v.count:m.count-1,A=m.count>=65535?qa:Wa,b=new A(Math.ceil(S/3)*6,1),I=b.array;if(v!==null){let f=v.array;g=v.version;for(let y=0,P=0;y<S;y+=3){let E=f[y+0],L=f[y+1],G=f[y+2];I[P++]=E,I[P++]=L,I[P++]=L,I[P++]=G,I[P++]=G,I[P++]=E}}else{g=m.version;for(let f=0,y=0;f<S;f+=3){let P=f+0,E=f+1,L=f+2;I[y++]=P,I[y++]=E,I[y++]=E,I[y++]=L,I[y++]=L,I[y++]=P}}b.version=g;let M=r.get(x);M&&e.remove(M),r.set(x,b)}function u(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function Gy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function c(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Vy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wy(n,e,t){let i=new WeakMap,s=new kt;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=i.get(o);if(u===void 0||u.count!==d){let P=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;p===!0&&(A=1),x===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*I*4*d),f=new Va(M,b,I,d);f.type=oi,f.needsUpdate=!0;let y=A*4;for(let E=0;E<d;E++){let L=m[E],G=g[E],D=S[E],H=b*I*4*E;for(let Y=0;Y<L.count;Y++){let re=Y*y;p===!0&&(s.fromBufferAttribute(L,Y),M[H+re+0]=s.x,M[H+re+1]=s.y,M[H+re+2]=s.z,M[H+re+3]=0),x===!0&&(s.fromBufferAttribute(G,Y),M[H+re+4]=s.x,M[H+re+5]=s.y,M[H+re+6]=s.z,M[H+re+7]=0),v===!0&&(s.fromBufferAttribute(D,Y),M[H+re+8]=s.x,M[H+re+9]=s.y,M[H+re+10]=s.z,M[H+re+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:f,size:new Re(b,I)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function qy(n,e,t,i,s){let r=new WeakMap;function a(h){let c=s.render.frame,d=h.geometry,u=e.get(h,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:a,dispose:o}}function Yy(n,e,t,i,s,r){let a=new jn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new zt;c.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Pt([0,2,0,0,2,0],2));let d=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new gt(c,d),p=new xo(-1,1,1,-1,0,1),x=null,v=null,m=!1,g,S=null,A=[],b=!1,I=performance.now();this.setSize=function(M,f){a.setSize(M,f),o!==null&&o.setSize(M,f),l!==null&&l.setSize(M,f);for(let y=0;y<A.length;y++){let P=A[y];P.setSize&&P.setSize(M,f)}},this.setEffects=function(M){A=M,b=A.length>0&&A[0].isRenderPass===!0;let f=a.width,y=a.height;A.length>0&&o===null&&(o=new jn(f,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(f,y,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(E=>E.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&h===null&&(h=new rs(f,y),r===!0&&(h.format=Bi,h.type=lr)),a.dispose(),a.depthTexture=P?h:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let E=0;E<A.length;E++){let L=A[E];L.setSize&&L.setSize(f,y),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(M,f){if(m||M.toneMapping===Oi&&A.length===0)return!1;if(S=f,f!==null){let y=f.width,P=f.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Oi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=g,m=!0;let f=performance.now(),y=(f-I)/1e3;I=f;let P=a,E=o;for(let L=0;L<A.length;L++){let G=A[L];G.enabled!==!1&&(G.render(M,E,P,y),G.needsSwap!==!1&&(P=E,E=E===o?l:o))}if(x!==M.outputColorSpace||v!==M.toneMapping){x=M.outputColorSpace,v=M.toneMapping,d.defines={},Et.getTransfer(x)===Nt&&(d.defines.SRGB_TRANSFER="");let L=Xy[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(S),M.render(u,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}function oa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yc(n,e){let t=qp[e];t===void 0&&(t=new Int32Array(e),qp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function Qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),fn(t,i)}}function e_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;Yp.set(i),n.uniformMatrix3fv(this.addr,!1,Yp),fn(t,i)}}function t_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,i))return;Xp.set(i),n.uniformMatrix4fv(this.addr,!1,Xp),fn(t,i)}}function n_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function a_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function _c(n){return n.version===0&&(n.compareFunction=iu,n.needsUpdate=!0),n}function c_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_c(fm):r=um,t.setTexture2D(e||r,s)}function d_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||gm,s)}function u_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_c(pm):r=xm,t.setTextureCube(e||r,s)}function f_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||mm,s)}function p_(n){switch(n){case 5126:return Zy;case 35664:return Jy;case 35665:return Ky;case 35666:return jy;case 35674:return Qy;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}function m_(n,e){n.uniform1fv(this.addr,e)}function g_(n,e){let t=oa(e,this.size,2);n.uniform2fv(this.addr,t)}function x_(n,e){let t=oa(e,this.size,3);n.uniform3fv(this.addr,t)}function y_(n,e){let t=oa(e,this.size,4);n.uniform4fv(this.addr,t)}function __(n,e){let t=oa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function v_(n,e){let t=oa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w_(n,e){let t=oa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b_(n,e){n.uniform1iv(this.addr,e)}function M_(n,e){n.uniform2iv(this.addr,e)}function S_(n,e){n.uniform3iv(this.addr,e)}function T_(n,e){n.uniform4iv(this.addr,e)}function A_(n,e){n.uniform1uiv(this.addr,e)}function E_(n,e){n.uniform2uiv(this.addr,e)}function C_(n,e){n.uniform3uiv(this.addr,e)}function R_(n,e){n.uniform4uiv(this.addr,e)}function I_(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=_c(fm):a=um;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function P_(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gm,r[a])}function L_(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_c(pm):a=xm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function D_(n,e,t){let i=this.cache,s=e.length,r=yc(t,s);un(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mm,r[a])}function N_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return v_;case 35676:return w_;case 5124:case 35670:return b_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return E_;case 36295:return C_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function Jp(n,e){n.seq.push(e),n.map[e.id]=e}function F_(n,e,t){let i=n.name,s=i.length;for(xu.lastIndex=0;;){let r=xu.exec(i),a=xu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Jp(t,h===void 0?new vu(o,n,e):new wu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new bu(o),Jp(t,d)),t=d}}}function Kp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function O_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function B_(n){Et._getMatrix(jp,Et.workingColorSpace,n);let e=`mat3( ${jp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Ha:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Qp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+O_(n.getShaderSource(e),o)}else return r}function z_(n,e){let t=B_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function H_(n,e){let t=$_[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function G_(){Et.getLuminanceCoefficients(fc);let n=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function W_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Io(n){return n!==""}function em(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Mu(n){return n.replace(X_,Y_)}function Y_(n,e){let t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mu(t)}function nm(n){return n.replace(Z_,J_)}function J_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function im(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j_(n){return K_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function ev(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Q_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function nv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tv[n.combine]||"ENVMAP_BLENDING_NONE"}function iv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=j_(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=ev(t),d=nv(t),u=V_(t),p=W_(r),x=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(v=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?wt.tonemapping_pars_fragment:"",t.toneMapping!==Oi?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,z_("linearToOutputTexel",t.outputColorSpace),G_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=Mu(a),a=em(a,t),a=tm(a,t),o=Mu(o),o=em(o,t),o=tm(o,t),a=nm(a),o=nm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+v+a,A=g+m+o,b=Kp(s,s.VERTEX_SHADER,S),I=Kp(s,s.FRAGMENT_SHADER,A);s.attachShader(x,b),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(E){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(I)||"",H=L.trim(),Y=G.trim(),re=D.trim(),X=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,I);else{let se=Qp(s,b,"vertex"),xe=Qp(s,I,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+se+`
`+xe)}else H!==""?ht("WebGLProgram: Program Info Log:",H):(Y===""||re==="")&&(de=!1);de&&(E.diagnostics={runnable:X,programLog:H,vertexShader:{log:Y,prefix:v},fragmentShader:{log:re,prefix:m}})}s.deleteShader(b),s.deleteShader(I),f=new ra(s,x),y=q_(s,x)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,U_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=I,this}function rv(n){return n===Ds||n===Eo||n===Co}function av(n,e,t,i,s,r){let a=new qr,o=new Su,l=new Set,h=[],c=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,y,P,E,L,G){let D=E.fog,H=L.geometry,Y=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,re=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,X=e.get(f.envMap||Y,re),de=u[f.type],se=i.precision;f.precision!==null&&(se=i.getMaxPrecision(f.precision),se!==f.precision&&ht("WebGLProgram.getParameters:",f.precision,"not supported, using",se,"instead."));let xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Pe=xe!==void 0?xe.length:0,$e=0;H.morphAttributes.position!==void 0&&($e=1),H.morphAttributes.normal!==void 0&&($e=2),H.morphAttributes.color!==void 0&&($e=3);let it,le,Ne,Fe;if(de){let Ee=$i[de];it=Ee.vertexShader,le=Ee.fragmentShader}else{it=f.vertexShader,le=f.fragmentShader;let Ee=o.getVertexShaderStage(f),rt=o.getFragmentShaderStage(f);o.update(f,Ee,rt),Ne=Ee.id,Fe=rt.id}let et=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,yt=L.isBatchedMesh===!0,We=!!f.map,at=!!f.matcap,mt=!!X,me=mt&&X.isPMREMTexture===!0,Ie=!!f.aoMap,be=!!f.lightMap,He=!!f.bumpMap&&f.wireframe===!1,Me=!!f.normalMap,Ye=!!f.displacementMap,fe=!!f.emissiveMap,ve=!!f.metalnessMap,Se=!!f.roughnessMap,De=f.anisotropy>0,F=f.clearcoat>0,Je=f.diffuseRoughness>0,Te=f.dispersion>0,Le=f.retroreflectivity>0,oe=f.iridescence>0,Xe=f.sheen>0,ze=f.transmission>0,Oe=De&&!!f.anisotropyMap,C=F&&!!f.clearcoatMap,_=F&&!!f.clearcoatNormalMap,V=F&&!!f.clearcoatRoughnessMap,U=Je&&!!f.diffuseRoughnessMap,B=oe&&!!f.iridescenceMap,Z=oe&&!!f.iridescenceThicknessMap,j=Xe&&!!f.sheenColorMap,$=Xe&&!!f.sheenRoughnessMap,z=!!f.specularMap,ee=!!f.specularColorMap,pe=!!f.specularIntensityMap,R=ze&&!!f.transmissionMap,N=ze&&!!f.thicknessMap,te=!!f.gradientMap,ae=!!f.alphaMap,ue=f.alphaTest>0,Ae=!!f.alphaHash,tt=!!f.extensions,ge=Oi;f.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ge=n.toneMapping);let ot=me?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Be={shaderID:de,shaderType:f.type,shaderName:f.name,vertexShader:it,fragmentShader:le,defines:f.defines,customVertexShaderID:Ne,customFragmentShaderID:Fe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:se,batching:yt,batchingColor:yt&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:et===null?n.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:We,matcap:at,envMap:mt,envMapMode:mt&&X.mapping,envMapPMREM:me,envMapMaxLod:me?ot.length-1:null,envMapSize:me?ot[0].width:null,aoMap:Ie,lightMap:be,bumpMap:He,normalMap:Me,displacementMap:Ye,emissiveMap:fe,normalMapObjectSpace:Me&&f.normalMapType===_p,normalMapTangentSpace:Me&&f.normalMapType===hc,packedNormalMap:Me&&f.normalMapType===hc&&rv(f.normalMap.format),metalnessMap:ve,roughnessMap:Se,anisotropy:De,anisotropyMap:Oe,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:_,clearcoatRoughnessMap:V,diffuseRoughness:Je,diffuseRoughnessMap:U,dispersion:Te,retroreflection:Le,iridescence:oe,iridescenceMap:B,iridescenceThicknessMap:Z,sheen:Xe,sheenColorMap:j,sheenRoughnessMap:$,specularMap:z,specularColorMap:ee,specularIntensityMap:pe,transmission:ze,transmissionMap:R,thicknessMap:N,gradientMap:te,opaque:f.transparent===!1&&f.blending===ia&&f.alphaToCoverage===!1,alphaMap:ae,alphaTest:ue,alphaHash:Ae,combine:f.combine,mapUv:We&&p(f.map.channel),aoMapUv:Ie&&p(f.aoMap.channel),lightMapUv:be&&p(f.lightMap.channel),bumpMapUv:He&&p(f.bumpMap.channel),normalMapUv:Me&&p(f.normalMap.channel),displacementMapUv:Ye&&p(f.displacementMap.channel),emissiveMapUv:fe&&p(f.emissiveMap.channel),metalnessMapUv:ve&&p(f.metalnessMap.channel),roughnessMapUv:Se&&p(f.roughnessMap.channel),anisotropyMapUv:Oe&&p(f.anisotropyMap.channel),clearcoatMapUv:C&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:j&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(f.sheenRoughnessMap.channel),specularMapUv:z&&p(f.specularMap.channel),specularColorMapUv:ee&&p(f.specularColorMap.channel),specularIntensityMapUv:pe&&p(f.specularIntensityMap.channel),transmissionMapUv:R&&p(f.transmissionMap.channel),thicknessMapUv:N&&p(f.thicknessMap.channel),alphaMapUv:ae&&p(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Me||De),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(We||ae),fog:!!D,useFog:f.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&Me===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ce,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:$e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ge,decodeVideoTexture:We&&f.map.isVideoTexture===!0&&Et.getTransfer(f.map.colorSpace)===Nt,decodeVideoTextureEmissive:fe&&f.emissiveMap.isVideoTexture===!0&&Et.getTransfer(f.emissiveMap.colorSpace)===Nt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ft,flipSided:f.side===dn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:tt&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&f.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function v(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)y.push(P),y.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(m(y,f),g(y,f)),y.push(f.customProgramCacheKey),y.join()}function m(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function g(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function S(f){let y=u[f.type],P;if(y){let E=$i[y];P=Op.clone(E.uniforms)}else P=f.uniforms;return P}function A(f,y){let P=c.get(y);return P!==void 0?++P.usedTimes:(P=new iv(n,y,f,s),h.push(P),c.set(y,P)),P}function b(f){if(--f.usedTimes===0){let y=h.indexOf(f);h[y]=h[h.length-1],h.pop(),c.delete(f.cacheKey),f.destroy()}}function I(f){o.remove(f)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:h,dispose:M}}function ov(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function lv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function sm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,v,m,g){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=x,S.materialVariant=a(u),S.groupOrder=v,S.renderOrder=u.renderOrder,S.z=m,S.group=g),e++,S}function l(u,p,x,v,m,g,S){S.reversedDepth===!0&&(m=-m);let A=o(u,p,x,v,m,g);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):t.push(A)}function h(u,p,x,v,m,g){let S=o(u,p,x,v,m,g);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function c(u,p){t.length>1&&t.sort(u||lv),i.length>1&&i.sort(p||sm),s.length>1&&s.sort(p||sm)}function d(){for(let u=e,p=n.length;u<p;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function hv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new rm,n.set(i,[a])):s>=r.length?(a=new rm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function cv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ft};break;case"SpotLight":t={position:new O,direction:new O,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function dv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function fv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pv(n){let e=new cv,t=dv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new Ut,a=new Ut;function o(h){let c=0,d=0,u=0,p=0,x=0,v=0,m=0,g=0,S=0,A=0,b=0,I=0,M=0,f=0,y=0,P=0;h.sort(fv);for(let L=0,G=h.length;L<G;L++){let D=h[L],H=D.color,Y=D.intensity,re=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ds?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=H.r*Y,d+=H.g*Y,u+=H.b*Y;else if(D.isSunLight){let de=e.get(D);if(de.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let se=D.shadow,xe=t.get(D);xe.shadowIntensity=se.intensity,xe.shadowBias=se.bias,xe.shadowNormalBias=se.normalBias,xe.shadowRadius=se.radius,xe.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[x]=xe,i.sunShadowMap[x]=X;let Pe=se.getViewportCount();for(let $e=0;$e<Pe;$e++)i.sunShadowMatrix[v+$e]=se.getMatrix($e),i.sunShadowCascade[v+$e]=se._cascadeData[$e];v+=Pe,x++}i.sun[p]=de,p++}else if(D.isDirectionalLight){let de=e.get(D);if(de.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let se=D.shadow,xe=t.get(D);xe.shadowIntensity=se.intensity,xe.shadowBias=se.bias,xe.shadowNormalBias=se.normalBias,xe.shadowRadius=se.radius,xe.shadowMapSize=se.mapSize,i.directionalShadow[m]=xe,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=D.shadow.matrix,I++}i.directional[m]=de,m++}else if(D.isSpotLight){let de=e.get(D);de.position.setFromMatrixPosition(D.matrixWorld),de.color.copy(H).multiplyScalar(Y),de.distance=re,de.coneCos=Math.cos(D.angle),de.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),de.decay=D.decay,i.spot[S]=de;let se=D.shadow;if(D.map&&(i.spotLightMap[y]=D.map,y++,se.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[S]=se.matrix,D.castShadow){let xe=t.get(D);xe.shadowIntensity=se.intensity,xe.shadowBias=se.bias,xe.shadowNormalBias=se.normalBias,xe.shadowRadius=se.radius,xe.shadowMapSize=se.mapSize,i.spotShadow[S]=xe,i.spotShadowMap[S]=X,f++}S++}else if(D.isRectAreaLight){let de=e.get(D);de.color.copy(H).multiplyScalar(Y),de.halfWidth.set(D.width*.5,0,0),de.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=de,A++}else if(D.isPointLight){let de=e.get(D);if(de.color.copy(D.color).multiplyScalar(D.intensity),de.distance=D.distance,de.decay=D.decay,D.castShadow){let se=D.shadow,xe=t.get(D);xe.shadowIntensity=se.intensity,xe.shadowBias=se.bias,xe.shadowNormalBias=se.normalBias,xe.shadowRadius=se.radius,xe.shadowMapSize=se.mapSize,xe.shadowCameraNear=se.camera.near,xe.shadowCameraFar=se.camera.far,i.pointShadow[g]=xe,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=D.shadow.matrix,M++}i.point[g]=de,g++}else if(D.isHemisphereLight){let de=e.get(D);de.skyColor.copy(D.color).multiplyScalar(Y),de.groundColor.copy(D.groundColor).multiplyScalar(Y),i.hemi[b]=de,b++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;let E=i.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==S||E.rectAreaLength!==A||E.hemiLength!==b||E.numSunShadows!==x||E.numDirectionalShadows!==I||E.numPointShadows!==M||E.numSpotShadows!==f||E.numSpotMaps!==y)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=A,i.point.length=g,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=S,E.rectAreaLength=A,E.hemiLength=b,E.numSunShadows=x,E.numDirectionalShadows=I,E.numPointShadows=M,E.numSpotShadows=f,E.numSpotMaps=y,i.version=uv++)}function l(h,c){let d=0,u=0,p=0,x=0,v=0,m=0,g=c.matrixWorldInverse;for(let S=0,A=h.length;S<A;S++){let b=h[S];if(b.isSunLight){let I=i.sun[d];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),u++}else if(b.isSpotLight){let I=i.spot[x];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let I=i.rectArea[v];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let I=i.point[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let I=i.hemi[m];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function am(n){let e=new pv(n),t=[],i=[],s=[];function r(d){c.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function mv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new am(n),e.set(s,[o])):r>=a.length?(o=new am(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function vv(n,e,t){let i=new As,s=new Re,r=new Re,a=new kt,o=new dh,l=new uh,h={},c=t.maxTextureSize,d={[ki]:dn,[dn]:ki,[Ft]:Ft},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new zt;x.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let g=this.type;this.render=function(M,f,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Jf&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let P=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),G=n.state;G.setBlending(rr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=g!==this.type;D&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Y=>Y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Y=M.length;H<Y;H++){let re=M[H],X=re.shadow;if(X===void 0){ht("WebGLShadowMap:",re,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let de=X.getFrameExtents();s.multiply(de),r.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/de.x),s.x=r.x*de.x,X.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/de.y),s.y=r.y*de.y,X.mapSize.y=r.y));let se=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=se,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===na){if(re.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new jn(s.x,s.y,{format:Ds,type:wi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),X.map.texture.name=re.name+".shadowMap",X.map.depthTexture=new rs(s.x,s.y,oi),X.map.depthTexture.name=re.name+".shadowMapDepth",X.map.depthTexture.format=Ni,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Kt,X.map.depthTexture.magFilter=Kt}else re.isPointLight?(X.map=new Po(s.x),X.map.depthTexture=new ja(s.x,vi)):(X.map=new jn(s.x,s.y),X.map.depthTexture=new rs(s.x,s.y,vi)),X.map.depthTexture.name=re.name+".shadowMap",X.map.depthTexture.format=Ni,this.type===yo?(X.map.depthTexture.compareFunction=se?nu:tu,X.map.depthTexture.minFilter=kn,X.map.depthTexture.magFilter=kn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Kt,X.map.depthTexture.magFilter=Kt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let xe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();re.isPointLight!==!0&&X.updateMatrices(re,y);let Pe=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:y.layers;for(let $e=0;$e<xe;$e++){let it=X.getCamera($e);if(re.isPointLight){let le=X.camera,Ne=X.matrix,Fe=re.distance||le.far;Fe!==le.far&&(le.far=Fe,le.updateProjectionMatrix()),Ro.setFromMatrixPosition(re.matrixWorld),le.position.copy(Ro),yu.copy(le.position),yu.add(yv[$e]),le.up.copy(_v[$e]),le.lookAt(yu),le.updateMatrixWorld(),Ne.makeTranslation(-Ro.x,-Ro.y,-Ro.z),om.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),X._frustum.setFromProjectionMatrix(om,le.coordinateSystem,le.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,$e),n.clear();else{$e===0&&(n.setRenderTarget(X.map),n.clear());let le=X.getViewport($e);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),G.viewport(a)}i=X.getFrustum($e),b(f,y,it,re,Pe,this.type)}X.isPointLightShadow!==!0&&this.type===na&&S(X,y),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,E,L)};function S(M,f){let y=e.update(v);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new jn(s.x,s.y,{format:Ds,type:wi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(f,null,y,u,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(f,null,y,p,v,null)}function A(M,f,y,P){let E=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)E=L;else if(E=y.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let G=E.uuid,D=f.uuid,H=h[G];H===void 0&&(H={},h[G]=H);let Y=H[D];Y===void 0&&(Y=E.clone(),H[D]=Y,f.addEventListener("dispose",I)),E=Y}if(E.visible=f.visible,E.wireframe=f.wireframe,P===na?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:d[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=n.properties.get(E);G.light=y}return E}function b(M,f,y,P,E,L){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===na)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let H=e.update(M),Y=M.material;if(Array.isArray(Y)){let re=H.groups;for(let X=0,de=re.length;X<de;X++){let se=re[X],xe=Y[se.materialIndex];if(xe&&xe.visible){let Pe=A(M,xe,P,L);M.onBeforeShadow(n,M,f,y,H,Pe,se),n.renderBufferDirect(y,null,H,Pe,M,se),M.onAfterShadow(n,M,f,y,H,Pe,se)}}}else if(Y.visible){let re=A(M,Y,P,L);M.onBeforeShadow(n,M,f,y,H,re,null),n.renderBufferDirect(y,null,H,re,M,null),M.onAfterShadow(n,M,f,y,H,re,null)}}let D=M.children;for(let H=0,Y=D.length;H<Y;H++)b(D[H],f,y,P,E,L)}function I(M){M.target.removeEventListener("dispose",I);for(let y in h){let P=h[y],E=M.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function wv(n,e){function t(){let R=!1,N=new kt,te=null,ae=new kt(0,0,0,0);return{setMask:function(ue){te!==ue&&!R&&(n.colorMask(ue,ue,ue,ue),te=ue)},setLocked:function(ue){R=ue},setClear:function(ue,Ae,tt,ge,ot){ot===!0&&(ue*=ge,Ae*=ge,tt*=ge),N.set(ue,Ae,tt,ge),ae.equals(N)===!1&&(n.clearColor(ue,Ae,tt,ge),ae.copy(N))},reset:function(){R=!1,te=null,ae.set(-1,0,0,0)}}}function i(){let R=!1,N=!1,te=null,ae=null,ue=null;return{setReversed:function(Ae){if(N!==Ae){let tt=e.get("EXT_clip_control");Ae?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),N=Ae;let ge=ue;ue=null,this.setClear(ge)}},getReversed:function(){return N},setTest:function(Ae){Ae?Ce(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Ae){te!==Ae&&!R&&(n.depthMask(Ae),te=Ae)},setFunc:function(Ae){if(N&&(Ae=Rp[Ae]),ae!==Ae){switch(Ae){case zl:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Hl:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Vl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=Ae}},setLocked:function(Ae){R=Ae},setClear:function(Ae){ue!==Ae&&(ue=Ae,N&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){R=!1,te=null,ae=null,ue=null,N=!1}}}function s(){let R=!1,N=null,te=null,ae=null,ue=null,Ae=null,tt=null,ge=null,ot=null;return{setTest:function(Be){R||(Be?Ce(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Be){N!==Be&&!R&&(n.stencilMask(Be),N=Be)},setFunc:function(Be,Ee,rt){(te!==Be||ae!==Ee||ue!==rt)&&(n.stencilFunc(Be,Ee,rt),te=Be,ae=Ee,ue=rt)},setOp:function(Be,Ee,rt){(Ae!==Be||tt!==Ee||ge!==rt)&&(n.stencilOp(Be,Ee,rt),Ae=Be,tt=Ee,ge=rt)},setLocked:function(Be){R=Be},setClear:function(Be){ot!==Be&&(n.clearStencil(Be),ot=Be)},reset:function(){R=!1,N=null,te=null,ae=null,ue=null,Ae=null,tt=null,ge=null,ot=null}}}let r=new t,a=new i,o=new s,l={},h=new WeakMap,c={},d={},u={},p=new WeakMap,x=[],v=null,m=!1,g=null,S=null,A=null,b=null,I=null,M=null,f=null,y=new ft(0,0,0),P=0,E=!1,L=null,G=null,D=null,H=null,Y=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,de=0,se=n.getParameter(n.VERSION);se.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(se)[1]),X=de>=1):se.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),X=de>=2);let xe=null,Pe={},$e=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),le=new kt().fromArray($e),Ne=new kt().fromArray(it);function Fe(R,N,te,ae){let ue=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(R,Ae),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<te;tt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(N,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(N+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return Ae}let et={};et[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),et[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),et[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),a.setFunc($r),Me(!1),Ye(Nd),Ce(n.CULL_FACE),be(rr);function Ce(R){c[R]!==!0&&(n.enable(R),c[R]=!0)}function Ve(R){c[R]!==!1&&(n.disable(R),c[R]=!1)}function yt(R,N){return R===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===N&&u[n.READ_FRAMEBUFFER]===N?!1:(n.bindFramebuffer(n.FRAMEBUFFER,N),u[n.DRAW_FRAMEBUFFER]=N,u[n.READ_FRAMEBUFFER]=N,!0):u[R]===N?!1:(n.bindFramebuffer(R,N),u[R]=N,!0)}function We(R){return R===n.FRAMEBUFFER&&(R=n.DRAW_FRAMEBUFFER),u[R]||null}function at(R,N){let te=x,ae=!1;if(R){te=p.get(N),te===void 0&&(te=[],p.set(N,te));let ue=R.textures;if(te.length!==ue.length||te[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,tt=ue.length;Ae<tt;Ae++)te[Ae]=n.COLOR_ATTACHMENT0+Ae;te.length=ue.length,ae=!0}}else te[0]!==n.BACK&&(te[0]=n.BACK,ae=!0);ae&&n.drawBuffers(te)}function mt(R){return v!==R?(n.useProgram(R),v=R,!0):!1}let me={[ar]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[Qf]:n.FUNC_REVERSE_SUBTRACT};me[ep]=n.MIN,me[tp]=n.MAX;let Ie={[np]:n.ZERO,[ip]:n.ONE,[sp]:n.SRC_COLOR,[kd]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[lp]:n.DST_COLOR,[ap]:n.DST_ALPHA,[rp]:n.ONE_MINUS_SRC_COLOR,[Od]:n.ONE_MINUS_SRC_ALPHA,[hp]:n.ONE_MINUS_DST_COLOR,[op]:n.ONE_MINUS_DST_ALPHA,[dp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[pp]:n.ONE_MINUS_CONSTANT_ALPHA};function be(R,N,te,ae,ue,Ae,tt,ge,ot,Be){if(R===rr){m===!0&&(Ve(n.BLEND),m=!1);return}if(m===!1&&(Ce(n.BLEND),m=!0),R!==Kf){if(R!==g||Be!==E){if((S!==ar||I!==ar)&&(n.blendEquation(n.FUNC_ADD),S=ar,I=ar),Be)switch(R){case ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ud:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",R);break}else switch(R){case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fd:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ud:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",R);break}A=null,b=null,M=null,f=null,y.set(0,0,0),P=0,g=R,E=Be}return}ue=ue||N,Ae=Ae||te,tt=tt||ae,(N!==S||ue!==I)&&(n.blendEquationSeparate(me[N],me[ue]),S=N,I=ue),(te!==A||ae!==b||Ae!==M||tt!==f)&&(n.blendFuncSeparate(Ie[te],Ie[ae],Ie[Ae],Ie[tt]),A=te,b=ae,M=Ae,f=tt),(ge.equals(y)===!1||ot!==P)&&(n.blendColor(ge.r,ge.g,ge.b,ot),y.copy(ge),P=ot),g=R,E=!1}function He(R,N){R.side===Ft?Ve(n.CULL_FACE):Ce(n.CULL_FACE);let te=R.side===dn;N&&(te=!te),Me(te),R.blending===ia&&R.transparent===!1?be(rr):be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ae=R.stencilWrite;o.setTest(ae),ae&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ve(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(R){L!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),L=R)}function Ye(R){R!==Yf?(Ce(n.CULL_FACE),R!==G&&(R===Nd?n.cullFace(n.BACK):R===Zf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),G=R}function fe(R){R!==D&&(X&&n.lineWidth(R),D=R)}function ve(R,N,te){R?(Ce(n.POLYGON_OFFSET_FILL),(H!==N||Y!==te)&&(H=N,Y=te,a.getReversed()&&(N=-N,te=-te),n.polygonOffset(N,te))):Ve(n.POLYGON_OFFSET_FILL)}function Se(R){R?Ce(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function De(R){R===void 0&&(R=n.TEXTURE0+re-1),xe!==R&&(n.activeTexture(R),xe=R)}function F(R,N,te){te===void 0&&(xe===null?te=n.TEXTURE0+re-1:te=xe);let ae=Pe[te];ae===void 0&&(ae={type:void 0,texture:void 0},Pe[te]=ae),(ae.type!==R||ae.texture!==N)&&(xe!==te&&(n.activeTexture(te),xe=te),n.bindTexture(R,N||et[R]),ae.type=R,ae.texture=N)}function Je(){let R=Pe[xe];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Te(){try{n.compressedTexImage2D(...arguments)}catch(R){lt("WebGLState:",R)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(R){lt("WebGLState:",R)}}function oe(){try{n.texSubImage2D(...arguments)}catch(R){lt("WebGLState:",R)}}function Xe(){try{n.texSubImage3D(...arguments)}catch(R){lt("WebGLState:",R)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(R){lt("WebGLState:",R)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(R){lt("WebGLState:",R)}}function C(){try{n.texStorage2D(...arguments)}catch(R){lt("WebGLState:",R)}}function _(){try{n.texStorage3D(...arguments)}catch(R){lt("WebGLState:",R)}}function V(){try{n.texImage2D(...arguments)}catch(R){lt("WebGLState:",R)}}function U(){try{n.texImage3D(...arguments)}catch(R){lt("WebGLState:",R)}}function B(R){return d[R]!==void 0?d[R]:n.getParameter(R)}function Z(R,N){d[R]!==N&&(n.pixelStorei(R,N),d[R]=N)}function j(R){le.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),le.copy(R))}function $(R){Ne.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Ne.copy(R))}function z(R,N){let te=h.get(N);te===void 0&&(te=new WeakMap,h.set(N,te));let ae=te.get(R);ae===void 0&&(ae=n.getUniformBlockIndex(N,R.name),n.uniformBlockBinding(N,ae,ae),te.set(R,ae))}function ee(R,N,te){let ue=h.get(N).get(R);l[ue]!==te&&(n.bindBufferBase(n.UNIFORM_BUFFER,ue,te),l[ue]=te)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},xe=null,Pe={},u={},l={},p=new WeakMap,x=[],v=null,m=!1,g=null,S=null,A=null,b=null,I=null,M=null,f=null,y=new ft(0,0,0),P=0,E=!1,L=null,G=null,D=null,H=null,Y=null,le.set(0,0,n.canvas.width,n.canvas.height),Ne.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:Ve,bindFramebuffer:yt,getBoundFramebuffer:We,drawBuffers:at,useProgram:mt,setBlending:be,setMaterial:He,setFlipSided:Me,setCullFace:Ye,setLineWidth:fe,setPolygonOffset:ve,setScissorTest:Se,activeTexture:De,bindTexture:F,unbindTexture:Je,compressedTexImage2D:Te,compressedTexImage3D:Le,texImage2D:V,texImage3D:U,pixelStorei:Z,getParameter:B,updateUBOMapping:z,uniformBlockBinding:ee,texStorage2D:C,texStorage3D:_,texSubImage2D:oe,texSubImage3D:Xe,compressedTexSubImage2D:ze,compressedTexSubImage3D:Oe,scissor:j,viewport:$,reset:pe}}function bv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Re,c=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return m?new OffscreenCanvas(C,_):Gr("canvas")}function S(C,_,V){let U=1,B=Oe(C);if((B.width>V||B.height>V)&&(U=V/Math.max(B.width,B.height)),U<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(U*B.width),j=Math.floor(U*B.height);u===void 0&&(u=g(Z,j));let $=_?g(Z,j):u;return $.width=Z,$.height=j,$.getContext("2d").drawImage(C,0,0,Z,j),ht("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+Z+"x"+j+")."),$}else return"data"in C&&ht("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),C;return C}function A(C){return C.type===oi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){n.generateMipmap(C)}function I(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,_,V,U,B,Z=!1){if(C!==null){if(n[C]!==void 0)return n[C];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j;U&&(j=e.get("EXT_texture_norm16"),j||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8),V===n.UNSIGNED_SHORT&&j&&($=j.R16_EXT),V===n.SHORT&&j&&($=j.R16_SNORM_EXT)),_===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),_===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8),V===n.UNSIGNED_SHORT&&j&&($=j.RG16_EXT),V===n.SHORT&&j&&($=j.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),_===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),_===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),_===n.RGB&&(V===n.UNSIGNED_SHORT&&j&&($=j.RGB16_EXT),V===n.SHORT&&j&&($=j.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),_===n.RGBA){let z=Z?Ha:Et.getTransfer(B);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=z===Nt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&j&&($=j.RGBA16_EXT),V===n.SHORT&&j&&($=j.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function f(C,_){let V;return C?_===null||_===vi||_===lr?V=n.DEPTH24_STENCIL8:_===oi?V=n.DEPTH32F_STENCIL8:_===sa&&(V=n.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===vi||_===lr?V=n.DEPTH_COMPONENT24:_===oi?V=n.DEPTH_COMPONENT32F:_===sa&&(V=n.DEPTH_COMPONENT16),V}function y(C,_){return A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kt&&C.minFilter!==kn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function P(C){let _=new WeakRef(C);i.get(C).__ref=_,x.add(_),v.register(C,_,_)}function E(C){let _=i.get(C).__ref;_!==void 0&&(x.delete(_),v.unregister(_))}function L(C){D(C.target)}function G(C){H(C.target)}function D(C){C.removeEventListener("dispose",L),E(C),re(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&d.delete(C)}function H(C){C.removeEventListener("dispose",G),E(C),de(C)}function Y(){for(let C of x){let _=C.deref();_!==void 0&&(_.isRenderTarget===!0?H(_):D(_))}x.clear(),d.clear()}function re(C){let _=i.get(C);if(_.__webglInit===void 0)return;let V=C.source,U=p.get(V);if(U){let B=U[_.__cacheKey];B.usedTimes--,B.usedTimes===0&&X(C),Object.keys(U).length===0&&p.delete(V)}i.remove(C)}function X(C){let _=i.get(C);n.deleteTexture(_.__webglTexture);let V=C.source,U=p.get(V);delete U[_.__cacheKey],a.memory.textures--}function de(C){let _=i.get(C);_.__depthDisposeCallback&&_.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&D(V),C.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(_.__webglFramebuffer[B]))for(let Z=0;Z<_.__webglFramebuffer[B].length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[B][Z]);else n.deleteFramebuffer(_.__webglFramebuffer[B]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[B])}else{if(Array.isArray(_.__webglFramebuffer))for(let B=0;B<_.__webglFramebuffer.length;B++)n.deleteFramebuffer(_.__webglFramebuffer[B]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let B=0;B<_.__webglColorRenderbuffer.length;B++)_.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[B]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let U=C.textures;for(let B=0,Z=U.length;B<Z;B++){let j=i.get(U[B]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(U[B])}i.remove(C)}let se=0;function xe(){se=0}function Pe(){return se}function $e(C){se=C}function it(){let C=se;return C>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,C}function le(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.mipmapsAutoUpdate),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function Ne(C,_){let V=i.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let U=C.image;if(U===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{be(V,C,_);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+_)}function Fe(C,_){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){be(V,C,_);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+_)}function et(C,_){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){be(V,C,_);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+_)}function Ce(C,_){let V=i.get(C);if(C.version>0&&V.__version!==C.version){He(V,C,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+_)}let Ve={[Xl]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},yt={[Kt]:n.NEAREST,[Ah]:n.NEAREST_MIPMAP_NEAREST,[Xd]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[xp]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},We={[wp]:n.NEVER,[iu]:n.ALWAYS,[bp]:n.LESS,[tu]:n.LEQUAL,[Mp]:n.EQUAL,[nu]:n.GEQUAL,[Sp]:n.GREATER,[Tp]:n.NOTEQUAL};function at(C,_){let V=_.magFilter,U=_.minFilter;if(_.type===oi&&_.format!==Ni&&_.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((V!==Kt||U!==Kt&&U!==Ah)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Kt,U=U!==Kt&&U!==kn&&_.mipmaps.length>0?Ah:Kt),n.texParameteri(C,n.TEXTURE_WRAP_S,Ve[_.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ve[_.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ve[_.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,yt[V]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,yt[U]),_.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,We[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Kt||_.minFilter!==Xd&&_.minFilter!==or||_.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function mt(C,_){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",L),P(_));let U=_.source,B=p.get(U);B===void 0&&(B={},p.set(U,B));let Z=le(_);if(Z!==C.__cacheKey){B[Z]===void 0&&(B[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),B[Z].usedTimes++;let j=B[C.__cacheKey];j!==void 0&&(B[C.__cacheKey].usedTimes--,j.usedTimes===0&&X(_)),C.__cacheKey=Z,C.__webglTexture=B[Z].texture}return V}function me(C,_,V){return Math.floor(Math.floor(C/V)/_)}function Ie(C,_,V,U){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,V,U,_.data);else{Z.sort((pe,R)=>pe.start-R.start);let j=0;for(let pe=1;pe<Z.length;pe++){let R=Z[j],N=Z[pe],te=R.start+R.count,ae=me(N.start,_.width,4),ue=me(R.start,_.width,4);N.start<=te+1&&ae===ue&&me(N.start+N.count-1,_.width,4)===ae?R.count=Math.max(R.count,N.start+N.count-R.start):(++j,Z[j]=N)}Z.length=j+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),z=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let pe=0,R=Z.length;pe<R;pe++){let N=Z[pe],te=Math.floor(N.start/4),ae=Math.ceil(N.count/4),ue=te%_.width,Ae=Math.floor(te/_.width),tt=ae,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,ue,Ae,tt,ge,V,U,_.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function be(C,_,V){let U=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(U=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(U=n.TEXTURE_3D);let B=mt(C,_),Z=_.source;t.bindTexture(U,C.__webglTexture,n.TEXTURE0+V);let j=i.get(Z);if(Z.version!==j.__version||B===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ge=Et.getPrimaries(Et.workingColorSpace),ot=_.colorSpace===hs?null:Et.getPrimaries(_.colorSpace),Be=_.colorSpace===hs||ge===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let z=S(_.image,!1,s.maxTextureSize);z=ze(_,z);let ee=r.convert(_.format,_.colorSpace),pe=r.convert(_.type),R=M(_.internalFormat,ee,pe,_.normalized,_.colorSpace,_.isVideoTexture);at(U,_);let N,te=_.mipmaps,ae=_.isVideoTexture!==!0,ue=j.__version===void 0||B===!0,Ae=Z.dataReady,tt=y(_,z);if(_.isDepthTexture)R=f(_.format===Bi,_.type),ue&&(ae?t.texStorage2D(n.TEXTURE_2D,1,R,z.width,z.height):t.texImage2D(n.TEXTURE_2D,0,R,z.width,z.height,0,ee,pe,null));else if(_.isDataTexture)if(te.length>0){ae&&ue&&t.texStorage2D(n.TEXTURE_2D,tt,R,te[0].width,te[0].height);for(let ge=0,ot=te.length;ge<ot;ge++)N=te[ge],ae?Ae&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,N.width,N.height,ee,pe,N.data):t.texImage2D(n.TEXTURE_2D,ge,R,N.width,N.height,0,ee,pe,N.data);_.generateMipmaps=!1}else ae?(ue&&t.texStorage2D(n.TEXTURE_2D,tt,R,z.width,z.height),Ae&&Ie(_,z,ee,pe)):t.texImage2D(n.TEXTURE_2D,0,R,z.width,z.height,0,ee,pe,z.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ae&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,R,te[0].width,te[0].height,z.depth);for(let ge=0,ot=te.length;ge<ot;ge++)if(N=te[ge],_.format!==bi)if(ee!==null)if(ae){if(Ae)if(_.layerUpdates.size>0){let Be=cu(N.width,N.height,_.format,_.type);for(let Ee of _.layerUpdates){let rt=N.data.subarray(Ee*Be/N.data.BYTES_PER_ELEMENT,(Ee+1)*Be/N.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,Ee,N.width,N.height,1,ee,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,N.width,N.height,z.depth,ee,N.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,R,N.width,N.height,z.depth,0,N.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,N.width,N.height,z.depth,ee,pe,N.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,R,N.width,N.height,z.depth,0,ee,pe,N.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ae&&ue&&t.texStorage2D(n.TEXTURE_2D,tt,R,te[0].width,te[0].height);for(let ge=0,ot=te.length;ge<ot;ge++)N=te[ge],_.format!==bi?ee!==null?ae?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,N.width,N.height,ee,N.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,R,N.width,N.height,0,N.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ae&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,N.width,N.height,ee,pe,N.data):t.texImage2D(n.TEXTURE_2D,ge,R,N.width,N.height,0,ee,pe,N.data)}else if(_.isDataArrayTexture)if(ae){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,R,z.width,z.height,z.depth),Ae)if(_.layerUpdates.size>0){let ge=cu(z.width,z.height,_.format,_.type);for(let ot of _.layerUpdates){let Be=z.data.subarray(ot*ge/z.data.BYTES_PER_ELEMENT,(ot+1)*ge/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,z.width,z.height,1,ee,pe,Be)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ee,pe,z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,R,z.width,z.height,z.depth,0,ee,pe,z.data);else if(_.isData3DTexture)ae?(ue&&t.texStorage3D(n.TEXTURE_3D,tt,R,z.width,z.height,z.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ee,pe,z.data)):t.texImage3D(n.TEXTURE_3D,0,R,z.width,z.height,z.depth,0,ee,pe,z.data);else if(_.isFramebufferTexture){if(ue)if(ae)t.texStorage2D(n.TEXTURE_2D,tt,R,z.width,z.height);else{let ge=z.width,ot=z.height;for(let Be=0;Be<tt;Be++)t.texImage2D(n.TEXTURE_2D,Be,R,ge,ot,0,ee,pe,null),ge>>=1,ot>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ge=n.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==ge){ge.appendChild(z),d.add(_),ge.onpaint=rt=>{let Dt=rt.changedElements;for(let an of d)Dt.includes(an.image)&&(an.needsUpdate=!0)},ge.requestPaint();return}let ot;try{ot=ge.getElementImageDefaultSize(z)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;ge.requestPaint();return}let Be=Math.ceil(ot.width),Ee=Math.ceil(ot.height);if(Be===0||Ee===0)return;(ue||C.__width!==Be||C.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Be,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Be,C.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,z,{width:Be,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&ue){let ge=Oe(te[0]);t.texStorage2D(n.TEXTURE_2D,tt,R,ge.width,ge.height)}for(let ge=0,ot=te.length;ge<ot;ge++)N=te[ge],ae?Ae&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,ee,pe,N):t.texImage2D(n.TEXTURE_2D,ge,R,ee,pe,N);_.generateMipmaps=!1}else if(ae){if(ue){let ge=Oe(z);t.texStorage2D(n.TEXTURE_2D,tt,R,ge.width,ge.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,pe,z)}else t.texImage2D(n.TEXTURE_2D,0,R,ee,pe,z);A(_)&&_.mipmapsAutoUpdate===!0&&b(U),j.__version=Z.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function He(C,_,V){if(_.image.length!==6)return;let U=mt(C,_),B=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let Z=i.get(B);if(B.version!==Z.__version||U===!0){t.activeTexture(n.TEXTURE0+V);let j=Et.getPrimaries(Et.workingColorSpace),$=_.colorSpace===hs?null:Et.getPrimaries(_.colorSpace),z=_.colorSpace===hs||j===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let ee=_.isCompressedTexture||_.image[0].isCompressedTexture,pe=_.image[0]&&_.image[0].isDataTexture,R=[];for(let Ee=0;Ee<6;Ee++)!ee&&!pe?R[Ee]=S(_.image[Ee],!0,s.maxCubemapSize):R[Ee]=pe?_.image[Ee].image:_.image[Ee],R[Ee]=ze(_,R[Ee]);let N=R[0],te=r.convert(_.format,_.colorSpace),ae=r.convert(_.type),ue=M(_.internalFormat,te,ae,_.normalized,_.colorSpace),Ae=_.isVideoTexture!==!0,tt=Z.__version===void 0||U===!0,ge=B.dataReady,ot=y(_,N);at(n.TEXTURE_CUBE_MAP,_);let Be;if(_.isDepthTexture){if(ue=f(_.format===Bi,_.type),tt)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,N.width,N.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,N.width,N.height,0,te,ae,null)}else if(ee){Ae&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,ue,N.width,N.height);for(let Ee=0;Ee<6;Ee++){Be=R[Ee].mipmaps;for(let rt=0;rt<Be.length;rt++){let Dt=Be[rt];_.format!==bi?te!==null?Ae?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,Dt.width,Dt.height,te,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,ue,Dt.width,Dt.height,0,Dt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,0,0,Dt.width,Dt.height,te,ae,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt,ue,Dt.width,Dt.height,0,te,ae,Dt.data)}}}else{if(Be=_.mipmaps,Ae&&tt){Be.length>0&&ot++;let Ee=Oe(R[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,ue,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(pe){Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,R[Ee].width,R[Ee].height,te,ae,R[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,R[Ee].width,R[Ee].height,0,te,ae,R[Ee].data);for(let rt=0;rt<Be.length;rt++){let an=Be[rt].image[Ee].image;Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,an.width,an.height,te,ae,an.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,ue,an.width,an.height,0,te,ae,an.data)}}else{Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,te,ae,R[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,ue,te,ae,R[Ee]);for(let rt=0;rt<Be.length;rt++){let Dt=Be[rt];Ae?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,0,0,te,ae,Dt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,rt+1,ue,te,ae,Dt.image[Ee])}}}A(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Z.__version=B.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function Me(C,_,V,U,B,Z){let j=r.convert(V.format,V.colorSpace),$=r.convert(V.type),z=M(V.internalFormat,j,$,V.normalized,V.colorSpace),ee=i.get(_),pe=i.get(V);if(pe.__renderTarget=_,!ee.__hasExternalTextures){let R=Math.max(1,_.width>>Z),N=Math.max(1,_.height>>Z);B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?t.texImage3D(B,Z,z,R,N,_.depth,0,j,$,null):t.texImage2D(B,Z,z,R,N,0,j,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),oe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,U,B,pe.__webglTexture,0,Le(_)):(B===n.TEXTURE_2D||B>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,U,B,pe.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(C,_,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),_.depthBuffer){let U=_.depthTexture,B=U&&U.isDepthTexture?U.type:null,Z=f(_.stencilBuffer,B),j=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(_),Z,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(_),Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,C)}else{let U=_.textures;for(let B=0;B<U.length;B++){let Z=U[B],j=r.convert(Z.format,Z.colorSpace),$=r.convert(Z.type),z=M(Z.internalFormat,j,$,Z.normalized,Z.colorSpace);oe(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(_),z,_.width,_.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(_),z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,z,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(C,_,V){let U=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=i.get(_.depthTexture);B.__renderTarget=_;let Z=U?_.depthTexture.image[0]:_.depthTexture.image;(!B.__webglTexture||Z.width!==_.width||Z.height!==_.height)&&(Z.width=_.width,Z.height=_.height,_.depthTexture.needsUpdate=!0),U?Ce(_.depthTexture,0):Ne(_.depthTexture,0);let j=B.__webglTexture,$=Le(_),z=U?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ee=_.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ni)oe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,z,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ee,z,j,0);else if(_.depthTexture.format===Bi)oe(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,z,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ee,z,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(C){let _=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let U=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),U){let B=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,U.removeEventListener("dispose",B)};U.addEventListener("dispose",B),_.__depthDisposeCallback=B}_.__boundDepthTexture=U}if(C.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let U=0;U<6;U++)fe(_.__webglFramebuffer[U],C,U);else C.texture.mipmaps.length>0?fe(_.__webglFramebuffer[0],C,0):fe(_.__webglFramebuffer,C,0);else if(V){_.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[U]),_.__webglDepthbuffer[U]===void 0)_.__webglDepthbuffer[U]=n.createRenderbuffer(),Ye(_.__webglDepthbuffer[U],C,!1);else{let B=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[U];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Z)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ye(_.__webglDepthbuffer,C,!1);else{let B=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(C,_,V){let U=i.get(C);_!==void 0&&Me(U.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ve(C)}function De(C){let _=C.texture,V=i.get(C),U=i.get(_);C.addEventListener("dispose",G),P(C);let B=C.textures,Z=C.isWebGLCubeRenderTarget===!0,j=B.length>1;if(j||(U.__webglTexture===void 0&&(U.__webglTexture=n.createTexture()),U.__version=_.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let z=0;z<_.mipmaps.length;z++)V.__webglFramebuffer[$][z]=n.createFramebuffer()}else V.__webglFramebuffer[$]=n.createFramebuffer()}else{if(_.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)V.__webglFramebuffer[$]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(j)for(let $=0,z=B.length;$<z;$++){let ee=i.get(B[$]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<B.length;$++){let z=B[$];V.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ee=r.convert(z.format,z.colorSpace),pe=r.convert(z.type),R=M(z.internalFormat,ee,pe,z.normalized,z.colorSpace,C.isXRRenderTarget===!0),N=Le(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,N,R,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,V.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture),at(n.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let z=0;z<_.mipmaps.length;z++)Me(V.__webglFramebuffer[$][z],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,z);else Me(V.__webglFramebuffer[$],C,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(j){for(let $=0,z=B.length;$<z;$++){let ee=B[$],pe=i.get(ee),R=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(R=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,pe.__webglTexture),at(R,ee),Me(V.__webglFramebuffer,C,ee,n.COLOR_ATTACHMENT0+$,R,0),A(ee)&&b(R)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,U.__webglTexture),at($,_),_.mipmaps.length>0)for(let z=0;z<_.mipmaps.length;z++)Me(V.__webglFramebuffer[z],C,_,n.COLOR_ATTACHMENT0,$,z);else Me(V.__webglFramebuffer,C,_,n.COLOR_ATTACHMENT0,$,0);A(_)?b($):_.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ve(C)}function F(C){let _=C.textures;for(let V=0,U=_.length;V<U;V++){let B=_[V];if(A(B)&&B.mipmapsAutoUpdate===!0){let Z=I(C),j=i.get(B).__webglTexture;t.bindTexture(Z,j),b(Z),t.unbindTexture()}}}let Je=[];function Te(C){if(C.samples>0){if(oe(C)===!1){let _=C.textures,V=C.width,U=C.height,B=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=i.get(C),$=_.length>1;if($)for(let ee=0;ee<_.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let ee=0;ee<_.length;ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(B|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(B|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let pe=i.get(_[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,V,U,0,0,V,U,B,n.NEAREST),l===!0&&(Je.length=0,Je.push(n.COLOR_ATTACHMENT0+ee),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Je.push(Z),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ee=0;ee<_.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let pe=i.get(_[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let _=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Le(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let _=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Xe(C){let _=a.render.frame;c.get(C)!==_&&(c.set(C,_),C.update())}function ze(C,_){let V=C.colorSpace,U=C.format,B=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==$a&&V!==hs&&(Et.getTransfer(V)===Nt?(U!==bi||B!==Gn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",V)),_}function Oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=it,this.resetTextureUnits=xe,this.getTextureUnits=Pe,this.setTextureUnits=$e,this.setTexture2D=Ne,this.setTexture2DArray=Fe,this.setTexture3D=et,this.setTextureCube=Ce,this.rebindTextures=Se,this.setupRenderTarget=De,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=oe,this.dispose=Y}function Mv(n,e){function t(i,s=hs){let r,a=Et.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yd)return n.BYTE;if(i===Zd)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===Eh)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===bi)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===Ph)return n.RG_INTEGER;if(i===Lh)return n.RGBA_INTEGER;if(i===Mo||i===So||i===To||i===Ao)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dh||i===Nh||i===Fh||i===Uh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Oh||i===Bh||i===zh||i===$h||i===Eo||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kh||i===Oh)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zh)return r.COMPRESSED_R11_EAC;if(i===$h)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Eo)return r.COMPRESSED_RG11_EAC;if(i===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gh||i===Vh||i===Wh||i===qh||i===Xh||i===Yh||i===Zh||i===Jh||i===Kh||i===jh||i===Qh||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===oc||i===Co||i===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Ev(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,ou(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,A):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),A=S.envMap,b=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ym),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cv(n,e,t,i){let s={},r={};function a(S,A){let b=A.program;i.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(x(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",m));let I=A.program;i.updateUBOMapping(S,I);let M=e.render.frame;r[S.id]!==M&&(h(S),r[S.id]=M)}function l(S){let A=n.createBuffer(),b=S.__size,I=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function h(S){let A=s[S.id],b=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let M=0,f=b.length;M<f;M++){let y=b[M];if(Array.isArray(y))for(let P=0,E=y.length;P<E;P++)c(y[P],M,P,I);else c(y,M,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(S,A,b,I){if(u(S,A,b,I)===!0){let M=S.__offset,f=S.value;if(Array.isArray(f)){let y=0;for(let P=0;P<f.length;P++){let E=f[P],L=v(E,!0);d(E,S.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function d(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function u(S,A,b,I){let M=S.value,f=A+"_"+b;if(Array.isArray(M)){I[f]===void 0&&(I[f]=[]);let y=I[f],P=!1;for(let E=0;E<M.length;E++)p(M[E],y,E)===!0&&(P=!0);return P}return p(M,I,f)}function p(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let I=A[b];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function x(S){let A=S.uniforms,b=0,I=16;for(let f=0,y=A.length;f<y;f++){let P=Array.isArray(A[f])?A[f]:[A[f]];for(let E=0,L=P.length;E<L;E++){let G=P[E],D=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(A[f])||Array.isArray(G.value),Y=b;for(let X=0,de=D.length;X<de;X++){let se=D[X],xe=v(se,H),Pe=b%I,$e=Pe%xe.boundary,it=Pe+$e;b+=$e,it!==0&&I-it<xe.storage&&(b+=I-it),X===0&&(Y=b),b+=xe.storage}let re=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new re((b-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let M=b%I;return M>0&&(b+=I-M),S.__size=b,S.__cache={},this}function v(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(S){let A=S.target;A.removeEventListener("dispose",m),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}function Iv(){return zi===null&&(zi=new th(Rv,16,16,Ds,wi),zi.name="DFG_LUT",zi.minFilter=kn,zi.magFilter=kn,zi.wrapS=Pi,zi.wrapT=Pi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Vg,Wg,qg,Xg,Yg,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ax,ox,lx,hx,cx,dx,ux,fx,px,mx,gx,xx,yx,_x,vx,wx,bx,Mx,Sx,Tx,Ax,Ex,Cx,Rx,Ix,Px,Lx,Dx,Nx,Fx,Ux,kx,Ox,Bx,zx,$x,Hx,Gx,Vx,Wx,qx,Xx,Yx,Zx,Jx,Kx,jx,Qx,e1,t1,n1,i1,s1,r1,a1,o1,l1,h1,c1,d1,u1,f1,p1,m1,g1,x1,y1,_1,v1,w1,b1,M1,S1,T1,A1,E1,C1,R1,I1,P1,L1,D1,N1,F1,U1,k1,O1,B1,z1,$1,H1,G1,V1,W1,q1,X1,Y1,Z1,J1,K1,j1,Q1,ey,ty,ny,iy,sy,ry,ay,oy,ly,hy,cy,dy,uy,fy,py,my,gy,xy,yy,_y,vy,wy,by,wt,Po,pc,My,Gp,Sy,_u,Ge,$i,uc,Ay,hm,Vp,Ly,Dy,cm,dm,Ny,Fy,Uy,gc,Xy,um,fm,pm,mm,gm,xm,Wp,qp,Xp,Yp,Zp,vu,wu,bu,xu,ra,U_,k_,jp,$_,fc,X_,Z_,K_,Q_,tv,sv,Su,Tu,uv,gv,xv,yv,_v,om,Ro,yu,Sv,Tv,Au,Eu,Av,ym,Rv,zi,xc,Lo=Yn(()=>{gu();gu();Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ix=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,px=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",vx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Fx=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$x=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,k1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,J1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ny=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ry=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ay=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ly=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,py=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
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
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,my=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,by=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wt={alphahash_fragment:Vg,alphahash_pars_fragment:Wg,alphamap_fragment:qg,alphamap_pars_fragment:Xg,alphatest_fragment:Yg,alphatest_pars_fragment:Zg,aomap_fragment:Jg,aomap_pars_fragment:Kg,batching_pars_vertex:jg,batching_vertex:Qg,begin_vertex:ex,beginnormal_vertex:tx,bsdfs:nx,iridescence_fragment:ix,bumpmap_pars_fragment:sx,clipping_planes_fragment:rx,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:ox,clipping_planes_vertex:lx,color_fragment:hx,color_pars_fragment:cx,color_pars_vertex:dx,color_vertex:ux,common:fx,defaultnormal_vertex:px,displacementmap_pars_vertex:mx,displacementmap_vertex:gx,emissivemap_fragment:xx,emissivemap_pars_fragment:yx,colorspace_fragment:_x,colorspace_pars_fragment:vx,envmap_fragment:wx,envmap_common_pars_fragment:bx,envmap_pars_fragment:Mx,envmap_pars_vertex:Sx,envmap_physical_pars_fragment:Fx,envmap_vertex:Tx,fog_vertex:Ax,fog_pars_vertex:Ex,fog_fragment:Cx,fog_pars_fragment:Rx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Px,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Dx,lights_pars_begin:Nx,lights_toon_fragment:Ux,lights_toon_pars_fragment:kx,lights_phong_fragment:Ox,lights_phong_pars_fragment:Bx,lights_physical_fragment:zx,lights_physical_pars_fragment:$x,lights_fragment_begin:Hx,lights_fragment_maps:Gx,lights_fragment_end:Vx,lightprobes_pars_fragment:Wx,logdepthbuf_fragment:qx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:Zx,map_fragment:Jx,map_pars_fragment:Kx,map_particle_fragment:jx,map_particle_pars_fragment:Qx,metalnessmap_fragment:e1,metalnessmap_pars_fragment:t1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:s1,morphtarget_pars_vertex:r1,morphtarget_vertex:a1,normal_fragment_begin:o1,normal_fragment_maps:l1,normal_pars_fragment:h1,normal_pars_vertex:c1,normal_vertex:d1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:x1,packing:y1,premultiplied_alpha_fragment:_1,project_vertex:v1,dithering_fragment:w1,dithering_pars_fragment:b1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:S1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:A1,shadowmap_vertex:E1,shadowmask_pars_fragment:C1,skinbase_vertex:R1,skinning_pars_vertex:I1,skinning_vertex:P1,skinnormal_vertex:L1,specularmap_fragment:D1,specularmap_pars_fragment:N1,tonemapping_fragment:F1,tonemapping_pars_fragment:U1,transmission_fragment:k1,transmission_pars_fragment:O1,uv_pars_fragment:B1,uv_pars_vertex:z1,uv_vertex:$1,worldpos_vertex:H1,background_vert:G1,background_frag:V1,backgroundCube_vert:W1,backgroundCube_frag:q1,cube_vert:X1,cube_frag:Y1,depth_vert:Z1,depth_frag:J1,distance_vert:K1,distance_frag:j1,equirect_vert:Q1,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ny,meshbasic_vert:iy,meshbasic_frag:sy,meshlambert_vert:ry,meshlambert_frag:ay,meshmatcap_vert:oy,meshmatcap_frag:ly,meshnormal_vert:hy,meshnormal_frag:cy,meshphong_vert:dy,meshphong_frag:uy,meshphysical_vert:fy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:xy,points_frag:yy,shadow_vert:_y,shadow_frag:vy,sprite_vert:wy,sprite_frag:by},Po=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Qn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:rr});r.uniforms.tEquirect.value=t;let a=new gt(s,r),o=t.minFilter;return t.minFilter===or&&(t.minFilter=kn),new ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ta(1,10,null),this._boxMesh=new gt(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ls||e.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};My=256,Gp=256,Sy=512,_u=class{constructor(e){this._cubeMapGenerator=new pc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cc(6/r),16),My),o=Math.min(2*a,Gp),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=mc(a,!1,!1),i.texture.minFilter=kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ty());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ls||e.mapping===Ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),Gp),Sy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Ge={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},$i={basic:{uniforms:Rn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Rn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Rn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Rn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Rn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ft(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Rn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Rn([Ge.points,Ge.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Rn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Rn([Ge.common,Ge.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Rn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Rn([Ge.sprite,Ge.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:Rn([Ge.common,Ge.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:Rn([Ge.lights,Ge.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};$i.physical={uniforms:Rn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};uc={r:0,b:0,g:0},Ay=new Ut,hm=new ut;hm.set(-1,0,0,0,1,0,0,0,1);Vp=256,Ly=3,Dy=20,cm=256,dm=16,Ny=3,Fy=new O,Uy=new ft,gc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Fy}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Uy));let m=new ta(i,s,c);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,e.background=v,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vp,cc(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===Ls?this._setSize(e.image.length===0?Vp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mc(e,!1,!1),i=Math.log2(e)-Ly;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=Oy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ny)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=By());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};Xy={[zd]:"LINEAR_TONE_MAPPING",[$d]:"REINHARD_TONE_MAPPING",[Hd]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Vd]:"AGX_TONE_MAPPING",[Wd]:"NEUTRAL_TONE_MAPPING",[Gd]:"CUSTOM_TONE_MAPPING"};um=new En,fm=new rs(1,1),pm=new ja(1),mm=new Va,gm=new Ql,xm=new Ka,Wp=[],qp=[],Xp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);F_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};U_=37297,k_=0;jp=new ut;$_={[zd]:"Linear",[$d]:"Reinhard",[Hd]:"Cineon",[vo]:"ACESFilmic",[Vd]:"AgX",[Wd]:"Neutral",[Gd]:"Custom"};fc=new O;X_=/^[ \t]*#include +<([\w\d./]+)>/gm;Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;K_={[yo]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};Q_={[Ls]:"ENVMAP_MODE_REFRACTION"};tv={[Bd]:"ENVMAP_BLENDING_MULTIPLY",[mp]:"ENVMAP_BLENDING_MIX",[gp]:"ENVMAP_BLENDING_ADD"};sv=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tu(e),t.set(e,i)),i}},Tu=class{constructor(e){this.id=sv++,this.code=e,this.usedTimes=0}};uv=0;gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],_v=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],om=new Ut,Ro=new O,yu=new O;Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:Sv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Fi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Au,g={},S=t.getContextAttributes(),A=null,b=null,I=[],M=[],f=new Re,y=null,P=null,E=new hn;E.viewport=new kt;let L=new hn;L.viewport=new kt;let G=[E,L],D=new Sh,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Ne=I[le];return Ne===void 0&&(Ne=new Xr,I[le]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(le){let Ne=I[le];return Ne===void 0&&(Ne=new Xr,I[le]=Ne),Ne.getGripSpace()},this.getHand=function(le){let Ne=I[le];return Ne===void 0&&(Ne=new Xr,I[le]=Ne),Ne.getHandSpace()};function re(le){let Ne=M.indexOf(le.inputSource);if(Ne===-1)return;let Fe=I[Ne];Fe!==void 0&&(Fe.update(le.inputSource,le.frame,h||a),Fe.dispatchEvent({type:le.type,data:le.inputSource}))}function X(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",de);for(let le=0;le<I.length;le++){let Ne=M[le];Ne!==null&&(M[le]=null,I[le].disconnect(Ne))}H=null,Y=null,m.reset();for(let le in g)delete g[le];if(e.setRenderTarget(A),p=null,u=null,d=null,s=null,b=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(f.width,f.height,!1),P!==null){let le=P.camera;le.fov=P.fov,le.zoom=P.zoom,le.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,i.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,i.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(le){h=le},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",X),s.addEventListener("inputsourceschange",de),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(f),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,et=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=S.stencil?Bi:Ni,et=S.stencil?lr:vi);let Ve={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new jn(u.textureWidth,u.textureHeight,{format:bi,type:Gn,depthTexture:new rs(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new jn(p.framebufferWidth,p.framebufferHeight,{format:bi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function de(le){for(let Ne=0;Ne<le.removed.length;Ne++){let Fe=le.removed[Ne],et=M.indexOf(Fe);et>=0&&(M[et]=null,I[et].disconnect(Fe))}for(let Ne=0;Ne<le.added.length;Ne++){let Fe=le.added[Ne],et=M.indexOf(Fe);if(et===-1){for(let Ve=0;Ve<I.length;Ve++)if(Ve>=M.length){M.push(Fe),et=Ve;break}else if(M[Ve]===null){M[Ve]=Fe,et=Ve;break}if(et===-1)break}let Ce=I[et];Ce&&Ce.connect(Fe)}}function se(le,Ne){Ne===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Ne.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let Ne=le.near,Fe=le.far;m.texture!==null&&(m.depthNear>0&&(Ne=m.depthNear),m.depthFar>0&&(Fe=m.depthFar)),D.near=L.near=E.near=Ne,D.far=L.far=E.far=Fe,(H!==D.near||Y!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,Y=D.far),D.layers.mask=le.layers.mask|6,E.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let et=le.parent,Ce=D.cameras;se(D,et);for(let Ve=0;Ve<Ce.length;Ve++)se(Ce[Ve],et);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&le.isPerspectiveCamera&&(P={camera:le,fov:le.fov,zoom:le.zoom}),xe(le,D,et)};function xe(le,Ne,Fe){Fe===null?le.matrix.copy(Ne.matrixWorld):(le.matrix.copy(Fe.matrixWorld),le.matrix.invert(),le.matrix.multiply(Ne.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Ne.projectionMatrix),le.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Jl*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(le){l=le,u!==null&&(u.fixedFoveation=le),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=le)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(le){return g[le]};let Pe=null;function $e(le,Ne){if(c=Ne.getViewerPose(h||a),x=Ne,c!==null){let Fe=c.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let et=!1;Fe.length!==D.cameras.length&&(D.cameras.length=0,et=!0);for(let We=0;We<Fe.length;We++){let at=Fe[We],mt=null;if(p!==null)mt=p.getViewport(at);else{let Ie=d.getViewSubImage(u,at);mt=Ie.viewport,We===0&&(e.setRenderTargetTextures(b,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(b))}let me=G[We];me===void 0&&(me=new hn,me.layers.enable(We),me.viewport=new kt,G[We]=me),me.matrix.fromArray(at.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(at.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(mt.x,mt.y,mt.width,mt.height),We===0&&(D.matrix.copy(me.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),et===!0&&D.cameras.push(me)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let We=d.getDepthInformation(Fe[0]);We&&We.isValid&&We.texture&&m.init(We,s.renderState)}if(Ce&&Ce.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let We=0;We<Fe.length;We++){let at=Fe[We].camera;if(at){let mt=g[at];mt||(mt=new Qa,g[at]=mt);let me=d.getCameraImage(at);mt.sourceTexture=me}}}}for(let Fe=0;Fe<I.length;Fe++){let et=M[Fe],Ce=I[Fe];et!==null&&Ce!==void 0&&Ce.update(et,Ne,h||a)}Pe&&Pe(le,Ne),Ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ne}),x=null}let it=new lm;it.setAnimationLoop($e),this.setAnimationLoop=function(le){Pe=le},this.dispose=function(){}}},Av=new Ut,ym=new ut;ym.set(-1,0,0,0,1,0,0,0,1);Rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;xc=class{constructor(e={}){let{canvas:t=Ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let v=p,m=new Set([Lh,Ph,Ih]),g=new Set([Gn,vi,sa,lr,Ch,Rh]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,M=null,f=[],y=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,G=null,D=null,H=null,Y=null;this._outputColorSpace=gn;let re=0,X=0,de=null,se=-1,xe=null,Pe=new kt,$e=new kt,it=null,le=new ft(0),Ne=0,Fe=t.width,et=t.height,Ce=1,Ve=null,yt=null,We=new kt(0,0,Fe,et),at=new kt(0,0,Fe,et),mt=!1,me=new As,Ie=new nh,be=!1,He=!1,Me=new Ut,Ye=new O,fe=new kt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function De(){return de===null?Ce:1}let F=i;function Je(w,k){return t.getContext(w,k)}let Te,Le,oe,Xe,ze,Oe,C,_,V,U,B,Z,j,$,z,ee,pe,R,N,te,ae,ue,Ae;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let k="webgl2";if(F=Je(k,w),F===null)throw Je(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(w){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),lt("WebGLRenderer: "+w.message),w}function tt(){Te=new $y(F),Te.init(),ae=new Mv(F,Te),Le=new Iy(F,Te,e,ae),oe=new wv(F,Te),Le.reversedDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),D=F.createFramebuffer(),H=F.createFramebuffer(),Y=F.createFramebuffer(),Xe=new Vy(F),ze=new ov,Oe=new bv(F,Te,oe,ze,Le,ae,Xe),C=new zy(E),_=new Gg(F),ue=new Cy(F,_),V=new Hy(F,_,Xe,ue),U=new qy(F,V,_,ue,Xe),R=new Wy(F,Le,Oe),z=new Py(ze),B=new av(E,C,Te,Le,ue,z),Z=new Ev(E,ze),j=new hv,$=new mv(Te),pe=new Ey(E,C,oe,U,x,l),ee=new vv(E,U,Le),Ae=new Cv(F,Xe,Le,oe),N=new Ry(F,Te,Xe),te=new Gy(F,Te,Xe),Xe.programs=B.programs,E.capabilities=Le,E.extensions=Te,E.properties=ze,E.renderLists=j,E.shadowMap=ee,E.state=oe,E.info=Xe}v!==Gn&&(P=new Yy(v,t.width,t.height,o,s,r));let ge=new Eu(E,F);this.xr=ge,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Te.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Te.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(w){w===void 0||w===Ce||(Ce=w,this.setSize(Fe,et,!1))},this.getSize=function(w){return w.set(Fe,et)},this.setSize=function(w,k,ne=!0){if(ge.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=w,et=k,t.width=Math.floor(w*Ce),t.height=Math.floor(k*Ce),ne===!0&&(t.style.width=w+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Fe*Ce,et*Ce).floor()},this.setDrawingBufferSize=function(w,k,ne){Fe=w,et=k,Ce=ne,t.width=Math.floor(w*ne),t.height=Math.floor(k*ne),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===Gn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Pe)},this.getViewport=function(w){return w.copy(We)},this.setViewport=function(w,k,ne,J){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,k,ne,J),oe.viewport(Pe.copy(We).multiplyScalar(De()).round())},this.getScissor=function(w){return w.copy(at)},this.setScissor=function(w,k,ne,J){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,k,ne,J),oe.scissor($e.copy(at).multiplyScalar(De()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){oe.setScissorTest(mt=w)},this.setOpaqueSort=function(w){Ve=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,ne=!0){let J=0;if(w){let K=!1;if(de!==null){let Ue=de.texture.format;K=m.has(Ue)}if(K){let Ue=de.texture.type,Ke=g.has(Ue),ke=pe.getClearColor(),qe=pe.getClearAlpha(),st=ke.r,dt=ke.g,At=ke.b;Ke?(S[0]=st,S[1]=dt,S[2]=At,S[3]=qe,F.clearBufferuiv(F.COLOR,0,S)):(A[0]=st,A[1]=dt,A[2]=At,A[3]=qe,F.clearBufferiv(F.COLOR,0,A))}else J|=F.COLOR_BUFFER_BIT}k&&(J|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),G=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P!==null&&P.dispose(),pe.dispose(),j.dispose(),$.dispose(),Oe.dispose(),ze.dispose(),C.dispose(),U.dispose(),V.dispose(),ue.dispose(),Ae.dispose(),B.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Xt),ge.removeEventListener("sessionend",Ai),ii.stop()};function ot(w){w.preventDefault(),Ga("WebGLRenderer: Context Lost."),L=!0}function Be(){Ga("WebGLRenderer: Context Restored."),L=!1;let w=Xe.autoReset,k=ee.enabled,ne=ee.autoUpdate,J=ee.needsUpdate,K=ee.type;tt(),Xe.autoReset=w,ee.enabled=k,ee.autoUpdate=ne,ee.needsUpdate=J,ee.type=K}function Ee(w){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){let k=w.target;k.removeEventListener("dispose",rt),Dt(k)}function Dt(w){an(w),ze.remove(w)}function an(w){let k=ze.get(w).programs;k!==void 0&&(k.forEach(function(ne){B.releaseProgram(ne)}),(w.isShaderMaterial||w.isNodeMaterial)&&B.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,ne,J,K,Ue){k===null&&(k=ve);let Ke=K.isMesh&&K.matrixWorld.determinantAffine()<0,ke=Ei(w,k,ne,J,K);oe.setMaterial(J,Ke);let qe=ne.index,st=1;if(J.wireframe===!0){if(qe=V.getWireframeAttribute(ne),qe===void 0)return;st=2}let dt=ne.drawRange,At=ne.attributes.position,nt=dt.start*st,St=(dt.start+dt.count)*st;Ue!==null&&(nt=Math.max(nt,Ue.start*st),St=Math.min(St,(Ue.start+Ue.count)*st)),qe!==null?(nt=Math.max(nt,0),St=Math.min(St,qe.count)):At!=null&&(nt=Math.max(nt,0),St=Math.min(St,At.count));let Qt=St-nt;if(Qt<0||Qt===1/0)return;ue.setup(K,J,ke,ne,qe);let Ht,Bt=N;if(qe!==null&&(Ht=_.get(qe),Bt=te,Bt.setIndex(Ht)),K.isMesh)J.wireframe===!0?(oe.setLineWidth(J.wireframeLinewidth*De()),Bt.setMode(F.LINES)):Bt.setMode(F.TRIANGLES);else if(K.isLine){let Mn=J.linewidth;Mn===void 0&&(Mn=1),oe.setLineWidth(Mn*De()),K.isLineSegments?Bt.setMode(F.LINES):K.isLineLoop?Bt.setMode(F.LINE_LOOP):Bt.setMode(F.LINE_STRIP)}else K.isPoints?Bt.setMode(F.POINTS):K.isSprite&&Bt.setMode(F.TRIANGLES);if(K.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Bt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Mn=K._multiDrawStarts,je=K._multiDrawCounts,Dn=K._multiDrawCount,It=qe?_.get(qe).bytesPerElement:1,qs=ze.get(J).currentProgram.getUniforms();for(let Sn=0;Sn<Dn;Sn++)qs.setValue(F,"_gl_DrawID",Sn),Bt.render(Mn[Sn]/It,je[Sn])}else if(K.isInstancedMesh)Bt.renderInstances(nt,Qt,K.count);else if(ne.isInstancedBufferGeometry){let Mn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,je=Math.min(ne.instanceCount,Mn);Bt.renderInstances(nt,Qt,je)}else Bt.render(nt,Qt)};function ms(w,k,ne,J){G!==null&&w.isNodeMaterial&&G.setObject(J,w),be===!0&&z.setState(w,ne,!1),w.transparent===!0&&w.side===Ft&&w.forceSinglePass===!1?(w.side=dn,w.needsUpdate=!0,ys(w,k,J),w.side=ki,w.needsUpdate=!0,ys(w,k,J),w.side=Ft):ys(w,k,J)}this.compile=function(w,k,ne=null){ne===null&&(ne=w),G!==null&&G.renderStart(w,k,ne),M=$.get(ne),M.init(k),y.push(M),ne.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),w!==ne&&w.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),He=this.localClippingEnabled,be=z.init(this.clippingPlanes,He),be===!0&&z.setGlobalState(this.clippingPlanes,k),G!==null&&ee.render(M.state.shadowsArray,ne,k);let J=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ue=K.material;if(Ue)if(Array.isArray(Ue))for(let Ke=0;Ke<Ue.length;Ke++){let ke=Ue[Ke];ms(ke,ne,k,K),J.add(ke)}else ms(Ue,ne,k,K),J.add(Ue)}),M=y.pop(),G!==null&&G.renderEnd(),J},this.compileAsync=function(w,k,ne=null){let J=this.compile(w,k,ne);return new Promise(K=>{function Ue(){if(J.forEach(function(Ke){let qe=ze.get(Ke).currentProgram;(qe===void 0||qe.isReady())&&J.delete(Ke)}),J.size===0){K(w);return}setTimeout(Ue,10)}Te.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Vs=null;function Ta(w){Vs&&Vs(w)}function Xt(){ii.stop()}function Ai(){ii.start()}let ii=new lm;ii.setAnimationLoop(Ta),typeof self<"u"&&ii.setContext(self),this.setAnimationLoop=function(w){Vs=w,ge.setAnimationLoop(w),w===null?ii.stop():ii.start()},ge.addEventListener("sessionstart",Xt),ge.addEventListener("sessionend",Ai),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(w,k);let ne=ge.enabled===!0&&ge.isPresenting===!0,J=P!==null&&(de===null||ne)&&P.begin(E,de);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(k),k=ge.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,k,de),M=$.get(w,y.length),M.init(k),M.state.textureUnits=Oe.getTextureUnits(),y.push(M),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ie.setFromArrayCamera(k):me.setFromProjectionMatrix(Me,ri,k.reversedDepth),He=this.localClippingEnabled,be=z.init(this.clippingPlanes,He),I=j.get(w,f.length),I.init(),f.push(I),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ke=E.xr.getDepthSensingMesh();Ke!==null&&gs(Ke,k,-1/0,E.sortObjects)}gs(w,k,0,E.sortObjects),I.finish(),G!==null&&G.updateLights(M.state.lightsArray),E.sortObjects===!0&&I.sort(Ve,yt),Se=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Se&&pe.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),be===!0&&z.beginShadows();let K=M.state.shadowsArray;if(ee.render(K,w,k),be===!0&&z.endShadows(),(J&&P.hasRenderPass())===!1){let Ke=I.opaque,ke=I.transmissive;if(M.setupLights(),k.isArrayCamera){let qe=k.cameras;if(ke.length>0)for(let st=0,dt=qe.length;st<dt;st++){let At=qe[st];on(Ke,ke,w,At)}Se&&pe.render(w);for(let st=0,dt=qe.length;st<dt;st++){let At=qe[st];Ji(I,w,At,At.viewport)}}else ke.length>0&&on(Ke,ke,w,k),Se&&pe.render(w),Ji(I,w,k)}de!==null&&X===0&&(Oe.updateMultisampleRenderTarget(de),Oe.updateRenderTargetMipmap(de)),J&&P.end(E),w.isScene===!0&&w.onAfterRender(E,w,k),ue.resetDefaultState(),se=-1,xe=null,y.pop(),y.length>0?(M=y[y.length-1],Oe.setTextureUnits(M.state.textureUnits),be===!0&&z.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?I=f[f.length-1]:I=null,G!==null&&G.renderEnd()};function gs(w,k,ne,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)ne=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ke=k.isArrayCamera?Ie:me;if(!w.frustumCulled||w.intersectsFrustum(Ke)){J&&fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Me);let ke=U.update(w),qe=w.material;qe.visible&&I.push(w,ke,qe,ne,fe.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=k.isArrayCamera?Ie:me;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let ke=U.update(w),qe=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),fe.copy(w.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),fe.copy(ke.boundingSphere.center)),fe.applyMatrix4(w.matrixWorld).applyMatrix4(Me)),Array.isArray(qe)){let st=ke.groups;for(let dt=0,At=st.length;dt<At;dt++){let nt=st[dt],St=qe[nt.materialIndex];St&&St.visible&&I.push(w,ke,St,ne,fe.z,nt,k)}}else qe.visible&&I.push(w,ke,qe,ne,fe.z,null,k)}}}let Ue=w.children;for(let Ke=0,ke=Ue.length;Ke<ke;Ke++)gs(Ue[Ke],k,ne,J)}function Ji(w,k,ne,J){let{opaque:K,transmissive:Ue,transparent:Ke}=w;M.setupLightsView(ne),be===!0&&z.setGlobalState(E.clippingPlanes,ne),J&&oe.viewport(Pe.copy(J)),K.length>0&&xs(K,k,ne),Ue.length>0&&xs(Ue,k,ne),Ke.length>0&&xs(Ke,k,ne),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function on(w,k,ne,J){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let nt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new jn(1,1,{generateMipmaps:!0,type:nt?wi:Gn,minFilter:or,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ue=M.state.transmissionRenderTarget[J.id],Ke=J.viewport||Pe;Ue.setSize(Ke.z*E.transmissionResolutionScale,Ke.w*E.transmissionResolutionScale);let ke=E.getRenderTarget(),qe=E.getActiveCubeFace(),st=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(le),Ne=E.getClearAlpha(),Ne<1&&E.setClearColor(16777215,.5),E.clear(),Se&&pe.render(ne);let dt=E.toneMapping;E.toneMapping=Oi;let At=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),be===!0&&z.setGlobalState(E.clippingPlanes,J),xs(w,ne,J),Oe.updateMultisampleRenderTarget(Ue),Oe.updateRenderTargetMipmap(Ue),Te.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let St=0,Qt=k.length;St<Qt;St++){let Ht=k[St],{object:Bt,geometry:Mn,material:je,group:Dn}=Ht;if(je.side===Ft&&Bt.layers.test(J.layers)){let It=je.side;je.side=dn,je.needsUpdate=!0,Aa(Bt,ne,J,Mn,je,Dn),je.side=It,je.needsUpdate=!0,nt=!0}}nt===!0&&(Oe.updateMultisampleRenderTarget(Ue),Oe.updateRenderTargetMipmap(Ue))}E.setRenderTarget(ke,qe,st),E.setClearColor(le,Ne),At!==void 0&&(J.viewport=At),E.toneMapping=dt}function xs(w,k,ne){let J=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Ue=w.length;K<Ue;K++){let Ke=w[K],{object:ke,geometry:qe,group:st}=Ke,dt=Ke.material;dt.allowOverride===!0&&J!==null&&(dt=J),ke.layers.test(ne.layers)&&Aa(ke,k,ne,qe,dt,st)}}function Aa(w,k,ne,J,K,Ue){G!==null&&K.isNodeMaterial&&G.setObject(w,K),w.onBeforeRender(E,k,ne,J,K,Ue),w.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(E,k,ne,J,w,Ue),K.transparent===!0&&K.side===Ft&&K.forceSinglePass===!1?(K.side=dn,K.needsUpdate=!0,E.renderBufferDirect(ne,k,J,K,w,Ue),K.side=ki,K.needsUpdate=!0,E.renderBufferDirect(ne,k,J,K,w,Ue),K.side=Ft):E.renderBufferDirect(ne,k,J,K,w,Ue),w.onAfterRender(E,k,ne,J,K,Ue)}function Ea(w){let k=0;for(let ne of w)ne.texture!==null&&k++;return k}function ys(w,k,ne){k.isScene!==!0&&(k=ve);let J=ze.get(w),K=M.state.lights,Ue=M.state.shadowsArray,Ke=K.state.version,ke=B.getParameters(w,K.state,Ue,k,ne,M.state.lightProbeGridArray),qe=B.getProgramCacheKey(ke),st=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=C.get(w.envMap||J.environment,dt),J.envMapRotation=J.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,st===void 0&&(w.addEventListener("dispose",rt),st=new Map,J.programs=st,J.programVariants=new Map);let At=st.get(qe);if(At!==void 0){if(J.currentProgram===At&&J.lightsStateVersion===Ke)return Qo(w,ke),At}else ke.uniforms=B.getUniforms(w),G!==null&&w.isNodeMaterial&&G.build(w,ne,ke),w.onBeforeCompile(ke,E),At=B.acquireProgram(ke,qe),st.set(qe,At),J.uniforms=ke.uniforms;let nt=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(nt.clippingPlanes=z.uniform),Qo(w,ke),J.needsLights=R0(w),J.lightsStateVersion=Ke,J.needsLights&&(nt.ambientLightColor.value=K.state.ambient,nt.sunLights.value=K.state.sun,nt.sunLightShadows.value=K.state.sunShadow,nt.directionalLights.value=K.state.directional,nt.directionalLightShadows.value=K.state.directionalShadow,nt.spotLights.value=K.state.spot,nt.spotLightShadows.value=K.state.spotShadow,nt.rectAreaLights.value=K.state.rectArea,nt.ltc_1.value=K.state.rectAreaLTC1,nt.ltc_2.value=K.state.rectAreaLTC2,nt.pointLights.value=K.state.point,nt.pointLightShadows.value=K.state.pointShadow,nt.hemisphereLights.value=K.state.hemi,nt.sunShadowMatrix.value=K.state.sunShadowMatrix,nt.sunShadowCascade.value=K.state.sunShadowCascade,nt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,nt.spotLightMatrix.value=K.state.spotLightMatrix,nt.spotLightMap.value=K.state.spotLightMap,nt.pointShadowMatrix.value=K.state.pointShadowMatrix),J.numLightProbeGrids=Ea(M.state.lightProbeGridArray),J.currentProgram=At,J.uniformsList=null,At}function qc(w,k,ne,J,K){let Ue=ze.get(w),Ke=Ue.currentProgram.id+","+J+","+K,ke=Ue.programVariants.get(Ke);return ke===void 0?(ke=ys(w,k,ne),Ue.programVariants.set(Ke,ke)):(Ue.currentProgram=ke,Ue.uniformsList=null,Ue.outputColorSpace=J,Ue.toneMapping=K),ke}function Ca(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=ra.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Qo(w,k){let ne=ze.get(w);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Ei(w,k,ne,J,K){k.isScene!==!0&&(k=ve),Oe.resetTextureUnits();let Ue=k.fog,Ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,ke=de===null?E.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Et.workingColorSpace,qe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,st=C.get(J.envMap||Ke,qe),dt=J.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,At=!!ne.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),nt=!!ne.morphAttributes.position,St=!!ne.morphAttributes.normal,Qt=!!ne.morphAttributes.color,Ht=Oi;J.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ht=E.toneMapping);let Bt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Mn=Bt!==void 0?Bt.length:0,je=ze.get(J),Dn=M.state.lights;if(be===!0&&(He===!0||w!==xe)){let Vt=w===xe&&J.id===se;z.setState(J,w,Vt)}let It=!1,qs=!1;J.version===je.__version?je.needsLights&&je.lightsStateVersion!==Dn.state.version||K.isBatchedMesh&&je.batching===!1||!K.isBatchedMesh&&je.batching===!0||K.isBatchedMesh&&je.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&je.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&je.instancing===!1||!K.isInstancedMesh&&je.instancing===!0||K.isSkinnedMesh&&je.skinning===!1||!K.isSkinnedMesh&&je.skinning===!0||K.isInstancedMesh&&je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&je.instancingMorph===!1&&K.morphTexture!==null||je.envMap!==st||J.fog===!0&&je.fog!==Ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==z.numPlanes||je.numIntersection!==z.numIntersection)||je.vertexAlphas!==dt||je.vertexTangents!==At||je.morphTargets!==nt||je.morphNormals!==St||je.morphColors!==Qt||je.morphTargetsCount!==Mn||je.numLightProbeGrids!==Ea(M.state.lightProbeGridArray)?It=!0:(je.outputColorSpace!==ke||je.toneMapping!==Ht)&&(qs=!0):(It=!0,je.__version=J.version);let Sn=je.currentProgram;(It===!0||qs===!0)&&(Sn=qs===!0?qc(J,k,K,ke,Ht):ys(J,k,K),G&&J.isNodeMaterial&&G.onUpdateProgram(J,Sn,je));let el=!1,_s=!1,Xs=!1,Rt=Sn.getUniforms(),pn=je.uniforms;if(oe.useProgram(Sn.program)&&(el=!0,_s=!0,Xs=!0),J.id!==se&&(se=J.id,_s=!0),el||xe!==w){oe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Rt.setValue(F,"projectionMatrix",w.projectionMatrix),Rt.setValue(F,"viewMatrix",w.matrixWorldInverse);let ln=Rt.map.cameraPosition;ln!==void 0&&ln.setValue(F,Ye.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&Rt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Rt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),xe!==w&&(xe=w,_s=!0,Xs=!0)}if(je.needsLights&&(Dn.state.sunShadowMap.length>0&&Rt.setValue(F,"sunShadowMap",Dn.state.sunShadowMap,Oe),Dn.state.directionalShadowMap.length>0&&Rt.setValue(F,"directionalShadowMap",Dn.state.directionalShadowMap,Oe),Dn.state.spotShadowMap.length>0&&Rt.setValue(F,"spotShadowMap",Dn.state.spotShadowMap,Oe),Dn.state.pointShadowMap.length>0&&Rt.setValue(F,"pointShadowMap",Dn.state.pointShadowMap,Oe)),K.isSkinnedMesh){Rt.setOptional(F,K,"bindMatrix"),Rt.setOptional(F,K,"bindMatrixInverse");let Vt=K.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Rt.setValue(F,"boneTexture",Vt.boneTexture,Oe))}K.isBatchedMesh&&(Rt.setOptional(F,K,"batchingTexture"),Rt.setValue(F,"batchingTexture",K._matricesTexture,Oe),Rt.setOptional(F,K,"batchingIdTexture"),Rt.setValue(F,"batchingIdTexture",K._indirectTexture,Oe),Rt.setOptional(F,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(F,"batchingColorTexture",K._colorsTexture,Oe));let fi=ne.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&R.update(K,ne,Sn),(_s||je.receiveShadow!==K.receiveShadow)&&(je.receiveShadow=K.receiveShadow,Rt.setValue(F,"receiveShadow",K.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Iv()),_s){if(Rt.setValue(F,"toneMappingExposure",E.toneMappingExposure),je.needsLights&&Ws(pn,Xs),Ue&&J.fog===!0&&Z.refreshFogUniforms(pn,Ue),Z.refreshMaterialUniforms(pn,J,Ce,et,M.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){let Vt=b,ln=0;for(let Ci of M.state.lightProbeGridArray)Ci.texture!==null&&(Vt.textures[ln]=Ci.texture,Vt.min[ln]=Ci.boundingBox.min,Vt.max[ln]=Ci.boundingBox.max,Vt.resolution[ln]=Ci.resolution,Vt.intensity[ln]=Ci.intensity,ln++);for(let Ci in Vt)Vt[Ci].length=ln;pn.probesSH.value=Vt.textures,pn.probesMin.value=Vt.min,pn.probesMax.value=Vt.max,pn.probesResolution.value=Vt.resolution,pn.probesIntensity.value=Vt.intensity}ra.upload(F,Ca(je),pn,Oe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ra.upload(F,Ca(je),pn,Oe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Rt.setValue(F,"center",K.center),Rt.setValue(F,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(F,"normalMatrix",K.normalMatrix),Rt.setValue(F,"modelMatrix",K.matrixWorld),J.uniformsGroups!==void 0){let Vt=J.uniformsGroups;for(let ln=0,Ci=Vt.length;ln<Ci;ln++){let rf=Vt[ln];Ae.update(rf,Sn),Ae.bind(rf,Sn)}}return Sn}function Ws(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function R0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(w,k,ne){let J=ze.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ze.get(w.texture).__webglTexture=k,ze.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ne,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let ne=ze.get(w);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,ne=0){de=w,re=k,X=ne;let J=null,K=!1,Ue=!1;if(w){let ke=ze.get(w);if(ke.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(F.FRAMEBUFFER,ke.__webglFramebuffer),Pe.copy(w.viewport),$e.copy(w.scissor),it=w.scissorTest,oe.viewport(Pe),oe.scissor($e),oe.setScissorTest(it),se=-1;return}else if(ke.__webglFramebuffer===void 0)Oe.setupRenderTarget(w);else if(ke.__hasExternalTextures)Oe.rebindTextures(w,ze.get(w.texture).__webglTexture,ze.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(ke.__boundDepthTexture!==dt){if(dt!==null&&ze.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ue=!0);let st=ze.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(st[k])?J=st[k][ne]:J=st[k],K=!0):w.samples>0&&Oe.useMultisampledRTT(w)===!1?J=ze.get(w).__webglMultisampledFramebuffer:Array.isArray(st)?J=st[ne]:J=st,Pe.copy(w.viewport),$e.copy(w.scissor),it=w.scissorTest}else Pe.copy(We).multiplyScalar(Ce).round(),$e.copy(at).multiplyScalar(Ce).round(),it=mt;if(ne!==0&&(J=D),oe.bindFramebuffer(F.FRAMEBUFFER,J)&&oe.drawBuffers(w,J),oe.viewport(Pe),oe.scissor($e),oe.setScissorTest(it),K){let ke=ze.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,ke.__webglTexture,ne)}else if(Ue){let ke=k;for(let qe=0;qe<w.textures.length;qe++){let st=ze.get(w.textures[qe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+qe,st.__webglTexture,ne,ke)}}else if(w!==null&&ne!==0){let ke=ze.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ke.__webglTexture,ne)}se=-1};function sf(w){let k=ze.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Le.textureFormatReadable(w.format),k.__typeReadable=Le.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,ne,J,K,Ue,Ke,ke=0){if(!(w&&w.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(qe=qe[Ke]),Array.isArray(qe)&&(qe=qe[0]),qe){let st=oe.getBoundFramebuffer(F.READ_FRAMEBUFFER);oe.bindFramebuffer(F.READ_FRAMEBUFFER,qe);try{let dt=w.textures[ke],At=dt.format,nt=dt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ke);let St=sf(dt);if(St.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&ne>=0&&ne<=w.height-K&&F.readPixels(k,ne,J,K,ae.convert(At),ae.convert(nt),Ue)}finally{oe.bindFramebuffer(F.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(w,k,ne,J,K,Ue,Ke,ke=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ze.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(qe=qe[Ke]),Array.isArray(qe)&&(qe=qe[0]),qe)if(k>=0&&k<=w.width-J&&ne>=0&&ne<=w.height-K){let st=oe.getBoundFramebuffer(F.READ_FRAMEBUFFER);oe.bindFramebuffer(F.READ_FRAMEBUFFER,qe);let dt=w.textures[ke],At=dt.format,nt=dt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ke);let St=sf(dt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.bufferData(F.PIXEL_PACK_BUFFER,Ue.byteLength,F.STREAM_READ),F.readPixels(k,ne,J,K,ae.convert(At),ae.convert(nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(F.READ_FRAMEBUFFER,st);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cp(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qt),F.deleteSync(Ht),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,ne=0){let J=Math.pow(2,-ne),K=Math.floor(w.image.width*J),Ue=Math.floor(w.image.height*J),Ke=k!==null?k.x:0,ke=k!==null?k.y:0;Oe.setTexture2D(w,0),oe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,ne,0,0,Ke,ke,K,Ue),oe.unbindTexture()},this.copyTextureToTexture=function(w,k,ne=null,J=null,K=0,Ue=0){let Ke,ke,qe,st,dt,At,nt,St,Qt,Ht=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(ne!==null)Ke=ne.max.x-ne.min.x,ke=ne.max.y-ne.min.y,qe=ne.isBox3?ne.max.z-ne.min.z:1,st=ne.min.x,dt=ne.min.y,At=ne.isBox3?ne.min.z:0;else{let Rt=Math.pow(2,-K);Ke=Math.floor(w.width*Rt),ke=Math.floor(w.height*Rt),w.isDataArrayTexture?qe=Ht.depth:w.isData3DTexture?qe=Math.floor(Ht.depth*Rt):qe=1,st=0,dt=0,At=0}J!==null?(nt=J.x,St=J.y,Qt=J.z):(nt=0,St=0,Qt=0);let Bt=ae.convert(k.format),Mn=ae.convert(k.type),je;k.isData3DTexture?(Oe.setTexture3D(k,0),je=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Oe.setTexture2DArray(k,0),je=F.TEXTURE_2D_ARRAY):(Oe.setTexture2D(k,0),je=F.TEXTURE_2D),oe.activeTexture(F.TEXTURE0),oe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),oe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),oe.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let Dn=oe.getParameter(F.UNPACK_ROW_LENGTH),It=oe.getParameter(F.UNPACK_IMAGE_HEIGHT),qs=oe.getParameter(F.UNPACK_SKIP_PIXELS),Sn=oe.getParameter(F.UNPACK_SKIP_ROWS),el=oe.getParameter(F.UNPACK_SKIP_IMAGES);oe.pixelStorei(F.UNPACK_ROW_LENGTH,Ht.width),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht.height),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,st),oe.pixelStorei(F.UNPACK_SKIP_ROWS,dt),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,At);let _s=w.isDataArrayTexture||w.isData3DTexture,Xs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let Rt=ze.get(w),pn=ze.get(k),fi=ze.get(Rt.__renderTarget),Vt=ze.get(pn.__renderTarget);oe.bindFramebuffer(F.READ_FRAMEBUFFER,fi.__webglFramebuffer),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let ln=0;ln<qe;ln++)_s&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(w).__webglTexture,K,At+ln),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ze.get(k).__webglTexture,Ue,Qt+ln)),F.blitFramebuffer(st,dt,st+Ke,dt+ke,nt,St,nt+Ke,St+ke,F.DEPTH_BUFFER_BIT,F.NEAREST);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||ze.has(w)){let Rt=ze.get(w),pn=ze.get(k);oe.bindFramebuffer(F.READ_FRAMEBUFFER,H),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let fi=0;fi<qe;fi++)_s?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,K,At+fi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,K),Xs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pn.__webglTexture,Ue,Qt+fi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pn.__webglTexture,Ue),K!==0?F.blitFramebuffer(st,dt,st+Ke,dt+ke,nt,St,nt+Ke,St+ke,F.COLOR_BUFFER_BIT,F.NEAREST):Xs?F.copyTexSubImage3D(je,Ue,nt,St,Qt+fi,st,dt,Ke,ke):F.copyTexSubImage2D(je,Ue,nt,St,st,dt,Ke,ke);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(je,Ue,nt,St,Qt,Ke,ke,qe,Bt,Mn,Ht.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(je,Ue,nt,St,Qt,Ht.width,Ht.height,qe,Bt,Ht.data):F.texSubImage3D(je,Ue,nt,St,Qt,Ke,ke,qe,Bt,Mn,Ht):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ue,nt,St,Ke,ke,Bt,Mn,Ht.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ue,nt,St,Ht.width,Ht.height,Bt,Ht.data):F.texSubImage2D(F.TEXTURE_2D,Ue,nt,St,Ke,ke,Bt,Mn,Ht);oe.pixelStorei(F.UNPACK_ROW_LENGTH,Dn),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,qs),oe.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,el),Ue===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(je),oe.unbindTexture()},this.initRenderTarget=function(w){ze.get(w).__webglFramebuffer===void 0&&Oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Oe.setTextureCube(w,0):w.isData3DTexture?Oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Oe.setTexture2DArray(w,0):Oe.setTexture2D(w,0),oe.unbindTexture()},this.resetState=function(){re=0,X=0,de=null,oe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function vm(n,e){let t=new ss,i=new hn(30,1,1,9e3),s={};for(let U of["uBot","uK","uSand","uHump","uBank","uSurf","uTm","uW","uAmp","uDip","uLen","uBend","uFresh","uShoal"])s[U]={value:0};s.uX={value:new kt(-230,230,-110,110)},s.uWin={value:0},s.uLen.value=.03,t.add(new gt(new as(4e3,24,16),new xn({side:dn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;void main(){float h=normalize(d).y;vec3 c=mix(vec3(.0065,.026,.042),vec3(.0022,.0085,.0155),smoothstep(-.3,.5,h));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})));let r=new os(16773596,4.1);r.position.set(160,260,240);let a=new os(10475775,1.3);a.position.set(300,60,-200),t.add(r,a,new ir(14216447,4872292,2.1));let o=(U,B)=>{let Z=[],j=[],$=(pe,R,N)=>{let te=Z.length/3;for(let ae=0;ae<=N;ae++)for(let ue=0;ue<=R;ue++)Z.push(...pe(ue/R,ae/N));for(let ae=0;ae<N;ae++)for(let ue=0;ue<R;ue++){let Ae=te+ae*(R+1)+ue;j.push(Ae,Ae+1,Ae+R+1,Ae+1,Ae+R+2,Ae+R+1)}};$((pe,R)=>[pe,R,1],U,B);let z=j.length;$((pe,R)=>[pe,1,R],U,1),$((pe,R)=>[1,pe,R],B,1),$((pe,R)=>[pe,0,R],U,1),$((pe,R)=>[0,pe,R],B,1);let ee=new zt;return ee.setAttribute("position",new Pt(Z,3)),ee.setIndex(j),ee.addGroup(0,z,0),ee.addGroup(z,j.length-z,1),ee},l=(U,B,Z={})=>new xn({uniforms:s,side:Ft,...Z,vertexShader:"uniform vec4 uX;varying vec3 w;varying float tp;"+_m+`void main(){vec2 p=vec2(mix(uX.x,uX.y,position.x),mix(uX.z,uX.w,position.y));tp=position.z;float y;${B}w=vec3(p.x,y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:"varying vec3 w;varying float tp;"+_m+U+`
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),h=o(150,110),c="y=mix(uBot-17.,bed(p),position.z);",d=new gt(h,[l("void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;float l=.55+.75*max(dot(n,normalize(vec3(.35,.75,.45))),0.);float r=.5+.5*sin(w.x*.55+2.*sin(w.z*.09));vec3 c=mix(vec3(.50,.40,.25),vec3(.62,.51,.33),r);gl_FragColor=vec4(c*l,1.);",c),l("void main(){float d=bed(w.xz)-w.y;float s=.5+.5*sin(d*1.1+.6*sin(w.x*.03+w.z*.03));vec3 c=mix(vec3(.23,.165,.10),vec3(.33,.24,.145),s);c=mix(vec3(.66,.54,.35),c,smoothstep(.2,1.1,d));c*=1.-.45*smoothstep(3.,17.,d);gl_FragColor=vec4(c,1.);",c)]);d.frustumCulled=!1,t.add(d);let u=new gt(o(150,60),[l("uniform float uFresh;void main(){vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y<0.)n=-n;vec3 v=normalize(cameraPosition-w);float f=pow(1.-max(dot(n,v),0.),3.);float g=sin(w.x*.21+uTm*1.6+2.*sin(w.z*.10))*sin(w.z*.17-uTm*1.2);vec3 a=mix(vec3(.05,.36,.45),vec3(.10,.42,.30),uFresh);vec3 c=mix(a,vec3(.30,.62,.72),f*.6+.07*g);gl_FragColor=vec4(c,.30+.22*f);","y=srf(p);",{transparent:!0,depthWrite:!1}),l("uniform float uFresh;void main(){float d=srf(w.xz)-w.y;if(w.y<bed(w.xz))discard;vec3 a=mix(vec3(.07,.42,.52),vec3(.12,.46,.33),uFresh),b=mix(vec3(.02,.17,.27),vec3(.04,.20,.15),uFresh);vec3 c=mix(a,b,clamp(d/48.,0.,1.));float e=smoothstep(.9,.0,d);gl_FragColor=vec4(mix(c,vec3(.75,.95,1.),e),mix(.17,.95,e));","y=mix(uBot-6.,srf(p),position.z);",{transparent:!0,depthWrite:!1})]);u.frustumCulled=!1,u.renderOrder=4,t.add(u);let p=new tn,x=new tn;p.add(x),t.add(p);let v=new Un(li(-1,0,0),0),m=[],g=[v],S=null,A=null,b=[],I=e.load.then(()=>{let U=e.mesh,B=U.material;S=new Hn({map:B.map,roughness:.6,metalness:.05,side:Ft}),S.onBeforeCompile=j=>{B.onBeforeCompile(j),j.uniforms.uWin=s.uWin,j.uniforms.uBend=s.uBend,j.vertexShader=`uniform float uBend;
`+j.vertexShader.replace("vF=flag;vP=position;","vF=flag;vP=position;transformed.y-=uBend*(1.-pow(position.x/190.,2.));")},S.customProgramCacheKey=()=>"word",x.add(new gt(U.geometry,S));let Z=new Hn({color:13225168,roughness:.6});for(let j of U.parent.children)if(j.isMesh&&j.geometry.type==="BoxGeometry"){let $=new gt(j.geometry,Z);$.position.copy(j.position),x.add($),b.push($)}A=e.sec.clone(),A.visible=!0,p.add(A),G(U.geometry)}),M={f:165,m:14,a:-165},f={},y=22,P=[],E="",L=(U,B,Z)=>{let j=f[U],$=Bn((B-M[U])/6+1,0,2),z=Bn(Z/1.5,0,y-1),ee=(ae,ue)=>j[ae][ue],pe=Math.min(1,$|0),R=Math.min(y-2,z|0),N=$-pe,te=z-R;return(ee(pe,R)*(1-N)+ee(pe+1,R)*N)*(1-te)+(ee(pe,R+1)*(1-N)+ee(pe+1,R+1)*N)*te},G=U=>{let B=new gt(U,new cn({side:Ft})),Z=new sr;for(let R in M)f[R]=[-6,0,6].map(N=>{let te=[];for(let ae=0;ae<y;ae++){Z.set(li(M[R]+N,ae*1.5+.07,60),li(0,0,-1));let ue=Z.intersectObject(B)[0];te.push(ue&&ue.point.z>0?ue.point.z:null)}for(let ae=1;ae<y;ae++)te[ae]??=te[ae-1];for(let ae=y-2;ae>=0;ae--)te[ae]??=te[ae+1]??0;return te.map(ae=>ae??0)});B.material.dispose();let j=document.createElement("canvas"),$=j.getContext("2d");j.width=128,j.height=2560,$.fillStyle=$.strokeStyle="#fff",$.font="700 46px Arial";for(let R=0;R<=400;R++){let N=2560-R*6.4,te=R%10?R%5?16:28:128;$.fillRect(0,N-(R%10?1:2),te,R%10?2:4),R%10===0&&R&&$.fillText(String(R/10),40,N-6)}let z=new Cs(j);z.colorSpace=gn,z.anisotropy=8;let ee=new cn({map:z,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Ft}),pe=[];for(let R=0;R<24;R++)for(let N=0;N<2;N++){let te=R*3+N;pe.push(te,te+1,te+3,te+1,te+4,te+3)}for(let R in M)for(let N of[1,-1]){let te=new zt;te.setAttribute("position",new Gt(new Float32Array(225),3)),te.setAttribute("uv",new Gt(new Float32Array(150),2)),te.setIndex(pe);let ae=new gt(te,ee);ae.frustumCulled=!1,ae.renderOrder=1,p.add(ae),P.push({k:R,z:N,e:ae})}},D=[["f","Forward","fwd"],["m","Midship","mid"],["a","Aft","aft"]],H={},Y=(U,B,{v:Z,r:j})=>{let $=U.u||1,z=U.scale?.[1]||1,ee=p.visible&&!U.cut&&!j?.q&&Z.fwd!=null&&!U.nomarks;for(let ue of P)ue.e.visible=ee;if(!ee)return;let pe=ue=>(U.d0+U.k*(ue*$-U.d0))/z,R=U.on?3:Bn(2*U.k,3.4,12),N=ue=>-s.uBend.value*(1-ue*ue/36100),te=[U.d0,U.k,$,z,R].map(ue=>ue.toFixed(3)).join();if(te!==E){E=te;let ue=ge=>((ge*z-U.d0)/U.k+U.d0)/$,Ae=Bn(ue(1),0,40),tt=Bn(ue(31.4),0,40);for(let ge of P){let ot=ge.e.geometry.attributes.position,Be=ge.e.geometry.attributes.uv;for(let Ee=0;Ee<25;Ee++)for(let rt=0;rt<3;rt++){let Dt=Ae+(tt-Ae)*Ee/24,an=pe(Dt),ms=M[ge.k]+(rt-1)*R/2;ot.setXYZ(Ee*3+rt,ms,an,ge.z*(L(ge.k,ms,an)+.12)),Be.setXY(Ee*3+rt,ge.z>0?rt/2:1-rt/2,Dt/40)}ot.needsUpdate=Be.needsUpdate=!0}}for(let ue of P)ue.e.position.y=N(M[ue.k]);p.updateMatrixWorld();let ae=i.position.z>=-20?1:-1;for(let[ue,Ae,tt]of D){if(U.on&&U.on!==ue)continue;let ge=tt==="mid"?ae>0?Z.midS:Z.midP:Z[tt],ot=pe(ge);if(!(ot>.5&&ot<32))continue;let Be=M[ue],Ee=p.localToWorld(li(Be,ot+N(Be),ae*(L(ue,Be,ot)+.6))),rt=U.on?.05:.55,Dt=U.on?2.4:Math.max(7,R*.75);We.box(Ee.x-Dt,Ee.y-rt,Ee.z-.5,Ee.x+Dt,Ee.y+rt,Ee.z+.5,"#ffe14d",1,!!U.on),(B.marks||U.on)&&We.tag(Ee.x+(ue==="a"?-Dt:Dt),Ee.y,Ee.z,`${Ae} ${ge.toFixed(2)} m`,"#ffe14d",ue==="a"?2:1)}},re=new zt,X=72,de=24;{let U=[];for(let Z=0;Z<2;Z++)for(let j=0;j<de;j++)for(let $=0;$<X;$++){let z=Z*(X+1)*(de+1)+j*(X+1)+$;U.push(z,z+1,z+X+1,z+1,z+X+2,z+X+1)}let B=2*(X+1)*(de+1);for(let Z=0;Z<X;Z++){let j=Z,$=(X+1)*(de+1)+Z;U.push(j,j+1,$,j+1,$+1,$)}re.setAttribute("position",new Pt(new Float32Array(B*3),3)),re.setIndex(U)}let se=new gt(re,new Hn({color:8366335,roughness:.5,side:Ft,flatShading:!1}));se.frustumCulled=!1,t.add(se);let xe="",Pe=(U,B,Z,j)=>{let $=[U,B,Z,j].join();if($===xe)return;xe=$;let z=Math.sqrt(U),ee=z/(1-z),pe=re.attributes.position,R=0;for(let N=-1;N<2;N+=2)for(let te=0;te<=de;te++)for(let ae=0;ae<=X;ae++){let ue=ae/X*2-1,Ae=Math.sign(ue)*(1-Math.pow(1-Math.abs(ue),1.8)),tt=1-Math.pow(1-te/de,1.8);pe.setXYZ(R++,Ae*B/2,-tt*j,N*Z/2*(1-Math.pow(Math.abs(Ae),ee))*(1-Math.pow(tt,ee)))}pe.needsUpdate=!0,re.computeVertexNormals()},$e=new Qn(1,1,1),it=new er(1,1,1,40),le=new eo(1,1,28),Ne=new er(1,1,1,48,1,!0),Fe={b:[$e],c:[it],n:[le],t:[Ne],b_:[$e],c_:[it],n_:[le],t_:[Ne]},et={b:0,c:0,n:0,t:0,b_:0,c_:0,n_:0,t_:0},Ce=[],Ve={k:1,d0:23},yt=(U,B,Z=1,j)=>{let $=U+(Z<1?"_":""),z=Fe[$],ee=++et[$],pe=z[ee];pe||(pe=new gt(z[0],new Hn({roughness:.6,emissiveIntensity:.62,toneMapped:!1,transparent:Z<1})),t.add(pe),z[ee]=pe),pe.visible=!0;let R=pe.material;return R.color.set(B).multiplyScalar(.13),R.emissive.set(B),R.opacity=Z,R.depthWrite=Z>=1,R.depthTest=!j,R.side=U==="t"?Ft:ki,pe.renderOrder=j?9:Z<1?3:0,pe.quaternion.identity(),pe},We={box(U,B,Z,j,$,z,ee,pe,R){let N=yt("b",ee,pe,R);return N.position.set((U+j)/2,(B+$)/2,(Z+z)/2),N.scale.set(Math.abs(j-U)||.01,Math.abs($-B)||.01,Math.abs(z-Z)||.01),N},tag(U,B,Z,j,$="#fff",z=1){Ce.push([li(U,B,Z),j,$,z])},post(U,B,Z,j,$,z,ee=2.6,pe=1){Math.abs(j-Z)>.05&&(We.box(U-ee/2,Z,B-ee/2,U+ee/2,j,B+ee/2,$),We.box(U-ee*1.25,Math.min(Z,j)-.25,B-ee*1.25,U+ee*1.25,Math.min(Z,j)+.25,B+ee*1.25,$),We.box(U-ee*1.25,Math.max(Z,j)-.25,B-ee*1.25,U+ee*1.25,Math.max(Z,j)+.25,B+ee*1.25,$)),z&&We.tag(U,(Z+j)/2,B,z,$,pe)},arrow(U,B,Z,j,$=1,z){let ee=B.clone().sub(U),pe=ee.length();if(pe<.2)return;let R=Math.min(pe*.55,Z*4.2),N=ee.clone().normalize(),te=new ai().setFromUnitVectors(li(0,1,0),N),ae=yt("c",j,$,z);ae.scale.set(Z,pe-R,Z),ae.position.copy(U).addScaledVector(N,(pe-R)/2),ae.quaternion.copy(te);let ue=yt("n",j,$,z);ue.scale.set(Z*2.3,R,Z*2.3),ue.position.copy(B).addScaledVector(N,-R/2),ue.quaternion.copy(te)},span(U,B,Z,j,$){let z=U.clone().add(B).multiplyScalar(.5);We.arrow(z,U,Z,j),We.arrow(z,B,Z,j),$&&We.tag(z.x,z.y,z.z,$,j,3)},rod(U,B,Z,j,$=1){let z=B.clone().sub(U),ee=yt("c",j,$);ee.scale.set(Z,z.length(),Z),ee.position.copy(U).add(B).multiplyScalar(.5),ee.quaternion.setFromUnitVectors(li(0,1,0),z.normalize())},drum(U,B,Z,j,$,z,ee){let pe=yt("t",z,ee);pe.scale.set($,Z-B,$),pe.position.set(U,(B+Z)/2,j)},sheet(U,B,Z,j,$){let z=s.uX.value;We.box(z.x,U-.12,z.z,z.y,U+.12,z.w,B,Z);let ee=.45,pe=(R,N,te,ae)=>We.box(R,U-ee,N,te,U+ee,ae,B);pe(z.x,z.w-ee,z.y,z.w+ee),pe(z.y-ee,z.z,z.y+ee,z.w),j&&We.tag($?.[0]??z.x+4,U,$?.[1]??z.w,j,B,$?.[2]??1)},below(U){return-Ve.d0-Ve.k*(U-Ve.d0)},up(U){return U*Ve.k}},at=340,mt=new Float32Array(at*6),me=new Float32Array(at*6),Ie=Array.from({length:at},(U,B)=>({x:Math.random()*460-230,z:Math.random()*2-1,h:Math.random(),u:B%4?1:0})),be=new zt;be.setAttribute("position",new Gt(mt,3)),be.setAttribute("color",new Gt(me,3));let He=new Es(be,new _i({vertexColors:!0,transparent:!0,opacity:.95}));He.frustumCulled=!1,He.renderOrder=6,t.add(He);let Me=new tn,Ye={uM:{value:li(1,0,0)},uS:{value:li(1,0,0)},uF:{value:1},uG:{value:0}},fe=(U,B,Z={})=>new xn({uniforms:Ye,...Z,vertexShader:"uniform vec3 uM,uS;uniform float uF,uG;varying vec3 n,w;float p2(float c){return 1.5*c*c-.5;}void main(){n=normalize(position);vec3 q=position;"+U+"w=(modelMatrix*vec4(q,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"uniform vec3 uS;varying vec3 n,w;void main(){"+B+`
#include <colorspace_fragment>
}`});Me.visible=!1,t.add(Me);let ve=(U,B)=>{let Z=new gt(new as(1,96,64),B);return Z.scale.setScalar(U),Me.add(Z),Z},Se="float l=smoothstep(-.12,.25,dot(n,uS));";ve(40,fe("",Se+"float a=atan(n.z,n.x)*3.8197,b=asin(clamp(n.y,-1.,1.))*3.8197;float g=max(1.-smoothstep(.0,.05,abs(fract(a+.5)-.5)),1.-smoothstep(.0,.05,abs(fract(b+.5)-.5)));vec3 c=mix(vec3(.05,.13,.19),vec3(.19,.42,.40),l);gl_FragColor=vec4(c+g*.07*(.4+l),1.);"));let De=new gt(new as(1,128,96),fe("q=n*(50.+12.*(uF*p2(dot(n,uM))+uG*p2(dot(n,uS))));",Se+"vec3 e=normalize(cameraPosition-w);float f=pow(1.-abs(dot(n,e)),2.2);gl_FragColor=vec4(mix(vec3(.10,.50,.66),vec3(.62,.95,1.),f)*(.55+.45*l),.26+.6*f);",{transparent:!0,depthWrite:!1}));De.frustumCulled=!1,De.renderOrder=2,Me.add(De);let F=ve(11,fe("","float l=smoothstep(-.05,.12,dot(n,uS));gl_FragColor=vec4(mix(vec3(.035,.045,.06),vec3(.80,.78,.72),l),1.);")),Je=ve(22,new cn({color:16766842,toneMapped:!1})),Te=(U,B)=>li(Math.cos(B)*Math.cos(U),Math.sin(B),-Math.cos(B)*Math.sin(U)),Le={az:.5,el:.2,r:900,t:li(0,0,0)},oe=[0,0],Xe=[0,0],ze=1,Oe="",C=!0,_=null,V={ready:I,P:We,get k(){return Ve.k},get note(){return _?.note},dirOf:Te,get far(){return _?.botY!=null},orbit(U,B){Xe[0]=Bn(Xe[0]-U*.005,-1.5,1.5),Xe[1]=Bn(Xe[1]+B*.004,-.35,.9)},zoomBy(U){ze=Bn(ze*U,.4,1.7)},reset(){Xe[0]=Xe[1]=0,ze=1},tags(U,B){return Ce.map(([Z,j,$,z])=>{let ee=Z.clone().project(i);return[(ee.x*.5+.5)*U,(-ee.y*.5+.5)*B,j,$,z,ee.z]})},frame(U,B,Z,j,$,...z){let ee=U.clientWidth,pe=U.clientHeight;if(!ee||!pe||!S)return;let R=Math.min(devicePixelRatio||1,ee<700?1.75:1.6);(U.width!==Math.round(ee*R)||U.height!==Math.round(pe*R))&&(n.setPixelRatio(R),n.setSize(ee,pe,!1)),j!==Oe&&(Oe=j,C=!0,V.reset(),oe[0]=oe[1]=0);for(let Xt in et){for(let Ai=1;Ai<=et[Xt];Ai++)Fe[Xt][Ai].visible=!1;et[Xt]=0}Ce=[];let N=_=$.set(...z);Ve={k:N.k,d0:N.d0};let te=N.L||460,ae=N.W||220,ue=!!N.cut,Ae=s.uX.value;Ae.set(-te/2,ue?0:te/2,-ae/2,ae/2),s.uK.value=N.k,s.uTm.value=Z,s.uSurf.value=N.k*(N.wl||0),s.uBot.value=N.botY??We.below(N.depth),s.uSand.value=N.k*(N.sand||0),s.uHump.value=N.hump||0,s.uShoal.value=N.k*(N.shoal||0),s.uBank.value=N.bank||0,s.uAmp.value=N.amp??.22,s.uLen.value=N.len||.055,s.uDip.value=N.k*(N.dip||0);let tt=z[0],ge=N.u||1,ot=0;if(!N.space&&N.ship!==0&&!N.cut&&tt.v?.fwd!=null&&(N.lay||Math.abs(N.d0-tt.r.deep*ge)<1e-6)){let Xt=tt.v,Ai=(Xt.fwd+Xt.aft)/2,ii=(Xt.midP+Xt.midS)/2,gs=Bn((ii-Ai)/.782*ge,-14/N.k,14/N.k);N.drop=(N.drop||0)+ii*ge-gs-N.d0,N.bend=(N.bend||0)+gs,ot=(Xt.fwd-Xt.aft)/2*ge/165,N.heel=(N.heel||0)+Math.asin(Bn((Xt.midS-Xt.midP)/Xt.beam,-.5,.5))*180/Math.PI}s.uBend.value=N.k*(N.bend||0)/(N.scale?.[1]||1),s.uFresh.value=N.fresh||0;let Be=N.space;Me.visible=!!Be,d.visible=!Be,Be&&(Ye.uM.value.copy(Te(Be.m,Be.dm||0)),Ye.uS.value.copy(Te(0,Be.ds||0)),Ye.uF.value=Be.f??1,Ye.uG.value=Be.g||0,F.position.copy(Ye.uM.value).multiplyScalar(122*(Be.far||1)),Je.position.copy(Ye.uS.value).multiplyScalar(215),Je.visible=!!Be.g||Be.sun),p.visible=N.ship!==0&&!Be,p.scale.set(...N.scale||[1,1,1]),u.visible=!N.dry&&!Be,p.position.set(N.sx||0,N.k*((N.wl||0)-(N.drop||0))-N.d0,N.sz||0),p.rotation.set(Math.asin(Bn(N.k*Math.sin((N.heel||0)*Math.PI/180),-.6,.6)),0,-Math.asin(Bn(N.k*((N.bow||0)/(N.hl||190)+ot),-.4,.4))),S.clippingPlanes===g!==ue&&(S.clippingPlanes=ue?g:m,S.needsUpdate=!0),A.visible=ue&&p.visible;for(let Xt of b)Xt.visible=!ue||Xt.position.x<0;if(se.visible=!!N.cb,N.cb&&Pe(N.cb,N.sl||380,N.sb||65,N.d0),N.on&&(N.at=[M[N.on],0,(L(N.on,M[N.on],Math.min(30,N.d0/(N.scale?.[1]||1)))||0)*(N.scale?.[2]||1)]),$.draw?.(We,N,...z),P.length&&Y(N,$,z[0]),He.visible=!!N.flow,N.flow){let Ai=s.uBot.value+1,ii=p.position.y,gs=N.flow*26;for(let Ji=0;Ji<at;Ji++){let on=Ie[Ji],xs=on.u?Bn((196-Math.abs(on.x))/28):0,Aa=gs*(1+xs*1.3);if(on.x-=Aa*B,on.x<-te/2||on.x>Ae.y){let Ws=Ae.y+te/2;on.x=-te/2+((on.x+te/2)%Ws+Ws)%Ws}let Ea=on.u?on.z*31:on.z>0?38+on.z*(ae/2-42):-38+on.z*(ae/2-42),ys=Ai,qc=on.u?-2+(ii-.4+2)*xs:-2,Ca=ys+(qc-ys)*on.h,Qo=Bn(4+Aa*.22,4,34);mt.set([on.x,Ca,Ea,Math.min(on.x+Qo,Ae.y),Ca,Ea],Ji*6);let Ei=xs>.5?[1,.8,1]:[.45,.86,.95];me.set([...Ei.map(Ws=>Ws*.12),...Ei].slice(0,6),Ji*6),me.set([Ei[0],Ei[1],Ei[2],Ei[0]*.1,Ei[1]*.1,Ei[2]*.1],Ji*6)}be.attributes.position.needsUpdate=be.attributes.color.needsUpdate=!0}i.aspect=ee/pe;let Ee=i.fov*Math.PI/360,rt=Math.atan(Math.tan(Ee)*i.aspect),Dt=Math.max((N.see||440)*.9/2/Math.tan(rt),(N.tall||150)/2/Math.tan(Ee)),an=C?1:1-Math.exp(-B*4);C=!1,Le.az+=((N.az??.5)-Le.az)*an,Le.el+=((N.el??.2)-Le.el)*an,Le.r+=(Dt-Le.r)*an,Le.t.lerp(li(...N.at||[0,-12,0]),an);for(let Xt of[0,1])oe[Xt]+=(Xe[Xt]-oe[Xt])*(1-Math.exp(-B*9));let ms=Le.az+oe[0],Vs=Bn(Le.el+oe[1],-.15,1.4),Ta=Le.r*ze;i.position.set(Le.t.x+Ta*Math.cos(Vs)*Math.sin(ms),Le.t.y+Ta*Math.sin(Vs),Le.t.z+Ta*Math.cos(Vs)*Math.cos(ms)),i.lookAt(Le.t),i.updateProjectionMatrix(),i.updateMatrixWorld(),n.render(t,i)}};return V}var Bn,li,TS,_m,wm=Yn(()=>{Lo();Bn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),li=(n,e,t)=>new O(n,e,t),TS=Math.PI*2,_m=`uniform float uBot,uK,uSand,uHump,uBank,uSurf,uTm,uW,uShoal;
float bed(vec2 p){float y=uBot+.35*sin(p.x*.05+1.3*sin(p.y*.04))+.3*sin(p.y*.07+p.x*.021);
 y+=uSand*(.5+.5*sin(p.x*.062+.5*sin(p.y*.02)-uTm*.25));
 y+=uShoal*exp(-p.x*p.x/6400.);
 y+=uHump*exp(-dot(p-vec2(0.,30.),p-vec2(0.,30.))/900.);
 if(uBank>0.)y=mix(y,uSurf+9.,smoothstep(uBank-4.,uBank+14.,abs(p.y)));return y;}
uniform float uAmp,uDip,uLen;float srf(vec2 p){return uSurf+uAmp*(sin(p.x*uLen-uTm*1.1)+.25*sin(p.x*.05+p.y*.06+uTm*1.4))-uDip*exp(-pow(abs(p.x)/215.,4.)-p.y*p.y/5200.);}`});var bm,_n,la,Mm=Yn(()=>{bm=[66,96,122,138,142,136,120,101,84,73,71,79,93,110,123,128,123,108,85,59,36,22,19,30,53,82,113,138,153,154,143,122,96,72,55,49,55,70,89,106,117,117,106,88,65,45,33,33,47,71,102,132,156,167,163,145,116,84,55,35,28,34,52,74,95,110,113,106,90,70,53,45,48,65,91,123,152,171,176,165,139,104,66,34,14,9,19,40,67,91,107,112,106,91,73,60,56,64,84,112,143,168,182,179,160,126,86,46,14,-3,-3,12,38,67,92,108,112,104,90,75,66,67,80,103,132,161,181,187,175,147,108,64,25,-3,-14,-8,13,42,72,96,110,111,102,89,76,72,78,95,121,150,174,187,184,164,130,86,43,7,-14,-18,-5,20,51,80,101,111,109,99,86,77,78,89,110,137,164,182,188,176,149,109,65,24,-6,-20,-16,3,32,63,89,105,110,105,94,84,79,84,100,124,150,172,185,182,163,130,89,46,10,-12,-18,-8,15,45,74,95,107,108,100,90,83,83,92,111,135,159,176,182,172,147,111,70,31,2,-13,-12,3,28,57,82,100,107,105,97,88,84,88,101,121,143,163,175,174,158,130,93,55,21,-1,-10,-3,16,41,67,89,102,106,102,95,89,88,94,108,127,147,162,168,161,142,112,78,44,16,0,-2,8,28,53,76,95,105,107,102,96,91,92,100,113,130,145,155,156,146,125,97,66,37,16,5,7,20,41,64,85,101,109,109,105,99,95,95,102,113,126,137,143,141,130,110,85,58,34,19,13,18,33,54,76,96,109,116,115,109,102,96,94,98,105,115,123,127,125,114,98,76,55,36,25,23,31,47,68,90,109,121,125,122,113,102,93,87,87,91,98,105,110,110,103,90,73,56,42,34,35,45,62,84,106,124,135,136,128,115,98,83,73,68,70,77,86,94,98,96,87,75,60,49,44,47,59,79,102,125,142,150,147,133,112,89,67,51,44,46,56,69,83,92,94,90,79,67,56,53,58,73,96,122,146,162,166,156,135,105,73,45,25,18,22,37,57,76,91,97,95,85,73,63,60,68,87,113,142,167,181,180,163,133,94,54,20,-2,-7,2,23,50,76,94,103,100,90,77,67,66,77,99,130,161,186,198,191,166,127,79,32,-5,-26,-28,-12,16,49,79,101,109,105,92,78,68,69,84,111,145,179,203,211,198,165,117,63,12,-26,-44,-41,-19,15,53,86,108,114,107,92,76,67,70,89,120,158,192,215,219,200,160,106,47,-4,-41,-55,-46,-19,20,61,94,114,117,107,90,73,65,71,93,127,166,200,220,219,195,150,93,34,-16,-48,-57,-43,-11,30,71,102,119,119,106,87,70,64,72,96,131,169,201,217,211,184,137,80,24,-21,-47,-51,-32,2,43,82,110,123,120,105,86,70,64,74,97,130,165,192,204,196,167,122,69,19,-19,-39,-37,-16,19,58,94,118,127,122,106,87,71,66,74,95,124,153,176,184,174,147,107,61,19,-11,-24,-18,4,38,74,106,126,133,126,110,90,74,67,72,87,110,134,152,158,150,127,94,57,24,2,-5,4,26,57,90,117,135,139,131,114,94,76,66,66,75,92,110,124,130,125,109,85,58,34,19,16,26,47,75,104,129,143,146,138,120,98,76,61,55,58,69,84,97,106,106,97,82,64,48,38,37,47,66,92,118,139,152,153,143,123,98,72,52,40,39,46,60,74,87,91,90,83,72,61,55,56,66],_n=[[232,143,1],[580,71,0],[903,128,1],[1301,18,0],[1716,156,1],[2099,49,0],[2432,118,1],[2790,32,0],[3195,167,1],[3600,28,0],[3949,114,1],[4273,44,0],[4669,177,1],[5089,9,0],[5454,112,1],[5752,56,0],[6141,183,1],[6570,-5,0],[6949,112,1],[7227,65,0],[7611,187,1],[8048,-14,0],[8436,112,1],[8699,72,0],[9080,188,1],[9523,-19,0],[9918,111,1],[10170,76,0],[10550,188,1],[10997,-20,0],[11396,110,1],[11641,79,0],[12020,186,1],[12471,-18,0],[12874,109,1],[13112,82,0],[13492,182,1],[13946,-15,0],[14353,107,1],[14584,84,0],[14965,176,1],[15423,-10,0],[15837,106,1],[16060,87,0],[16439,168,1],[16901,-3,0],[17324,107,1],[17544,91,0],[17915,157,1],[18380,4,0],[18814,110,1],[19044,94,0],[19396,143,1],[19860,13,0],[20301,116,1],[20570,94,0],[20889,127,1],[21341,23,0],[21782,125,1],[22116,86,0],[22405,111,1],[22824,33,0],[23258,136,1],[23649,68,0],[23948,98,1],[24309,43,0],[24732,150,1],[25155,44,0],[25490,94,1],[25797,53,0],[26209,166,1],[26646,18,0],[27011,97,1],[27286,60,0],[27688,182,1],[28132,-8,0],[28515,103,1],[28776,65,0],[29169,198,1],[29617,-29,0],[30009,109,1],[30266,67,0],[30654,211,1],[31101,-46,0],[31497,114,1],[31756,66,0],[32140,220,1],[32587,-55,0],[32984,118,1],[33246,65,0],[33627,222,1],[34072,-57,0],[34470,121,1],[34738,64,0],[35116,217,1],[35558,-52,0],[35957,124,1],[36233,64,0],[36606,204,1],[37045,-41,0],[37446,128,1],[37735,66,0],[38099,184,1],[38531,-25,0],[38937,133,1],[39247,67,0],[39596,158,1],[40017,-5,0],[40430,139,1],[40772,64,0],[41104,130,1],[41504,16,0],[41924,147,1],[42309,55,0],[42631,107,1],[42993,36,0],[43416,154,1],[43840,38,0],[44181,93,1],[44482,55,0]],la=[[277.2,380.6,3.4,-21.9],[289.3,385.4,-2.7,-22],[301.2,389.9,-8.6,-22.2],[312.8,393.8,-14,-22.3],[324.3,397.2,-18.8,-22.4],[335.6,400.1,-22.7,-22.6],[346.7,402.5,-25.5,-22.7],[357.8,404.4,-27.2,-22.8],[8.7,405.7,-27.6,-22.9],[19.5,406.4,-26.7,-23],[30.3,406.3,-24.6,-23],[41.1,405.5,-21.5,-23.1],[51.9,403.7,-17.4,-23.2],[62.8,400.9,-12.7,-23.2],[73.9,397,-7.4,-23.3],[85.3,392.2,-1.7,-23.3],[97,386.6,4.2,-23.4],[109.2,380.4,10.1,-23.4],[121.8,374,15.8,-23.4],[134.9,368,20.8,-23.4],[148.5,362.8,24.8,-23.4],[162.5,359,27.1,-23.4],[176.7,356.9,27.5,-23.4],[191,356.9,25.8,-23.4],[205.2,358.8,22.2,-23.4],[219.1,362.4,17.2,-23.3],[232.6,367.4,11.3,-23.3],[245.7,373.2,5,-23.2],[258.3,379.2,-1.3,-23.2],[270.5,385.2,-7.4,-23.1],[282.4,390.6,-13,-23]]});var ha,cr,dr,No,$t,wc,ur,Fo,Do,Sm,Uo=Yn(()=>{Mm();ha=(n,e,t)=>n+(e-n)*(1-Math.cos(Math.PI*t))/2,cr=n=>{let e=Math.max(0,_n.findIndex((r,a)=>r[0]<=n&&(_n[a+1]?.[0]??1e9)>n)),t=_n[e],i=_n[Math.min(e+1,_n.length-1)],s=i===t?0:Math.min(1,Math.max(0,(n-t[0])/(i[0]-t[0])));return{h:ha(t[1],i[1],s)/100,p:t,q:i,f:s}},dr=(n,e)=>bm[(n-1)*24+e]/100,No=n=>_n.filter(e=>e[0]>=(n-1)*1440&&e[0]<n*1440),$t=n=>{let e=(Math.round(n)%1440+1440)%1440;return`${String(e/60|0).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},wc=n=>Math.max(..._n.map((e,t)=>e[2]&&e[0]>=(n-1)*1440&&e[0]<n*1440&&_n[t+1]?e[1]-_n[t+1][1]:0))/100,ur=n=>{let e=la[n-1][0],t=["New Moon","First quarter","Full Moon","Last quarter"],i=Math.round(e/90)%4;return Math.abs((e-i*90+540)%360-180)<=6.2?t[i]:["Waxing crescent","Waxing, more than half","Waning, more than half","Waning crescent"][Math.floor(e/90)%4]},Fo=n=>(384.4/n)**3,Do=.46,Sm=n=>{let[e,t]=la[n-1],i=Fo(t);return Math.sqrt(i*i+Do*Do+2*i*Do*Math.cos(2*e*Math.PI/180))}});var jt,ce,Hi,ko,Q,Fs,ca,fr,vn,da,ua,Pv,Mi,Lv,Oo,Ru,Dv,Cu,Tm,bc,Rm,Im,Pm,Lm,Dm,Am,Em,Nm,Nv,Cm,zo,Fm,In,Bo,Mc,Iu=Yn(()=>{Lo();wr();Uo();jt=(n,e,t)=>new O(n,e,t),ce=n=>(Math.abs(n)<.005?0:n).toFixed(2),Hi=Math.PI/180,ko=n=>n<-.004?"\u2212":"+",Q={draft:"#7fa8ff",dens:"#9be08a",heel:"#ffcf66",pitch:"#ff9f6b",heave:"#ff7f9a",squat:"#c79bff",good:"#5fe0a0",warn:"#ffc04d",bad:"#ff7468",zoc:"#f29cf2",tide:"#86e3ea",w:"#ffffff",sand:"#ffd9a0"},Fs=(n,e)=>{let t=48/e;return n<=t?e:Math.max(1,(48+(n-t)*1.2)/n)},ca=(n,e=6)=>Fs(Math.max(1,n.water-n.deep),e),fr=(n,e=20)=>e/(1+e*Math.abs(n)/60),vn=(n,e,t={})=>({k:e,d0:n.deep,wl:0,depth:n.water,...t}),da=(n,e,t=Q.bad)=>e.q?Q.w:n?Q.good:t,ua=n=>n.q?Q.w:n.state==="ok"?Q.good:n.state==="short"||n.state==="stop"?Q.bad:Q.warn,Pv=n=>{let e=Math.round(n*60);return`${String(e/60|0).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},Mi=(n,e,t="Her keel at rest")=>{let i=-e.d0,s=e.cut?-34:33.6;e.cut?n.box(.9,i-.25,-42,1.5,i+.25,42,Q.w):n.box(-196,i-.25,s,196,i+.25,s+.6,Q.w),n.tag(e.cut?1:-196,i,e.cut?-42:s,t,Q.w,e.cut?2:1)},Lv=(n,e,t,i,s)=>{let r=0;for(let[a,o,l]of[["Draft",t.deep,Q.draft],["Density",t.dens,Q.dens],["Heel",t.heel,Q.heel],["Pitch",t.pitch,Q.pitch],["Heave",t.heave,Q.heave],["Squat",t.squat,Q.squat]]){if(o>.004){let h=r?n.below(r):0,c=n.below(r+o);n.box(i-6,h,s-6,i+6,c,s+6,l),n.tag(i+9,r?(h+c)/2:-e.d0*.5,s,`${a} ${ce(o)}`,l)}r+=o}},Oo=(n,e,t=1)=>({drop:n.dens+(n.pitch+n.heave+n.squat+n.heel)*t,heel:0}),Ru=["Start here","The ship","She moves","The water","The survey","The answer","Overhead","Tides"],Dv=[{id:"ukc",g:0,t:"Under-keel clearance",say:"The water left between the lowest part of the ship and the sea floor.",why:"Always work it for the ship as she moves, not as she lies still.",src:"5",ctl:["depth","tide","speed"],fx:({r:n})=>[`${ce(n.ukc)} m`,`${ce(n.water)} of water \u2212 ${ce(n.dyn)} she needs`],set:({r:n})=>vn(n,ca(n),{...Oo(n),az:.55,el:.16,at:[0,-22,0],see:470,tall:150,flow:.35}),draw(n,e,{r:t}){let i=n.below(t.dyn),s=n.below(t.water);t.ukc>0&&(n.box(-190,i,-31,190,s,31,ua(t),.28),n.post(120,38,i,s,ua(t),`${ce(t.ukc)} m left`,3.4)),n.post(-150,116,0,s,Q.tide,`Water ${ce(t.water)} m`,3)}},{id:"dynamic",g:5,t:"Dynamic draft",say:"Her draft, plus everything that pushes her deeper while she moves.",why:"Added together as if all came at once and at one place. That is the safe side.",src:"5",ctl:["speed","heel","pitch","heave"],fx:({r:n})=>[`${ce(n.dyn)} m`,`${ce(n.deep)} draft + ${ce(n.dyn-n.deep)} of movement and density`],set:({r:n,a:e})=>vn(n,ca(n,9),{...Oo(n,0,e),az:.62,el:.17,at:[30,-24,0],see:430,tall:160}),draw(n,e,{r:t}){Lv(n,e,t,150,118),Mi(n,e)}},{id:"minimum",g:5,t:"Required clearance",say:"The least water you must keep under her. The company or the port sets it.",why:"Here: 10% of the draft, never under 1 m. The Malacca and Singapore Straits ask deep ships and VLCCs for 3.5 m at all times.",src:"4",ctl:["local","depth"],fx:({r:n,v:e})=>[`Keep ${ce(n.need)} m`,e.local>n.rule?`The local rule asks for more than the company\u2019s ${ce(n.rule)} m`:`10% of ${ce(n.deep)} m`],set:({r:n})=>vn(n,ca(n),{...Oo(n),az:.5,el:.12,at:[0,-26,0],see:460,tall:150}),draw(n,e,{r:t}){let i=n.below(t.dyn),s=n.below(t.dyn+t.need),r=n.below(t.water),a=t.ukc>=t.need;n.box(-192,i,-32,192,s,32,da(a,t),.42),n.post(130,40,i,s,da(a,t),`Must keep ${ce(t.need)}`,3.2),n.post(-60,40,i,r,Q.w,`Has ${ce(t.ukc)}`,2.2)}},{id:"window",g:5,t:"Tidal window",say:"The hours when there is enough water to cross the shallow place.",why:"Arrive on the rising tide: if she touches, the water is still coming.",ex:{depth:25.5},src:"",ctl:["hour","depth"],curve:1,fx:({v:n,r:e,win:t})=>t?[t[0]===t[2]&&t[1]===t[3]?"All of this tide":`${t[0]} to ${t[1]}`,"Low water 06:00, 0.3 m. High water 12:10, 2.4 m. Low water 18:25, 0.5 m. Example tide."]:["Never on this tide",`Even high water leaves less than ${ce(e.need)} m`],set:({r:n,v:e,h:t})=>{let i=Nn(t);return{k:Fs(Math.max(1,e.depth+2.4-n.deep),7),d0:n.deep,wl:i,depth:e.depth-e.silt,drop:n.dyn-n.deep,az:.42,el:.13,at:[0,-14,0],see:470,tall:160}},draw(n,e,{r:t,v:i,h:s}){let r=Nn(s),a=i.depth-i.silt+r-t.dyn,o=a>=t.need,l=e.k*r+n.below(t.dyn),h=n.below(e.depth);n.box(-190,Math.max(h,l-e.k*t.need),-31,190,l,31,da(o,t),.4),n.post(130,40,l,h,da(o,t),`${Pv(s)}, ${ce(a)} m ${a<0?"short":"left"}`,3.2),n.post(-196,116,0,e.k*r,Q.tide,`Tide ${ce(r)} m`,3),n.sheet(0,Q.tide,.1,"Chart datum",[60,110])}},{id:"contour",g:5,t:"Safety contour",split:1,say:"The line on the ECDIS between water she may use and water she may not.",why:"The chart has only some contours, so the ECDIS takes the next deeper one.",src:"12",ctl:["depth"],fx:({r:n,con:e})=>[`Set ${Math.ceil(n.least-1e-6)} m. The ECDIS uses ${e} m`,`She needs ${ce(n.least)} m on the chart`]},{id:"draft",g:1,marks:1,t:"Draft",say:"How deep she sits: from the water level down to the keel.",why:"The yellow bars on her side are the drafts you enter, forward, midship and aft. Read all four marks, or six on a big ship. The deepest one touches first, so use that, not the mean.",src:"5",ctl:["fwd","midS","midP","aft"],fx:({r:n})=>[`${ce(n.deep)} m`,"The deepest of her marks"],set:({r:n})=>vn(n,1,{depth:Math.max(n.water,n.deep+6),az:.5,el:.16,at:[0,-6,0],see:450,tall:140}),draw(n,e,{r:t}){n.post(168,40,0,-t.deep,Q.draft,`Draft ${ce(t.deep)} m`,2.6),Mi(n,e,"Keel"),n.sheet(0,Q.w,.05,"Water level")}},{id:"trim",g:1,marks:1,t:"Trim",say:"The difference between the draft aft and the draft forward.",why:"The weight is the same, but the deep end comes nearer the floor, so trim costs clearance: half of it. On an even keel she needs the least water. The rule that a full ship squats most at the bow holds only when she starts on an even keel.",ex:{fwd:22.1,aft:23.5,midP:22.8,midS:22.8},src:"11",ctl:["trimx","fwd","aft"],fx:({v:n,r:e})=>{let t=n.aft-n.fwd;return[Math.abs(t)<.005?"Even keel":`${ce(Math.abs(t))} m by the ${t>0?"stern":"head"}`,Math.abs(t)<.005?"Both ends have the same water":`It takes ${ce(Math.abs(t)/2)} m from the clearance: ${ce(Math.abs(t))} \xF7 2`]},set:({v:n,r:e})=>{let t=(n.fwd+n.aft)/2;return{k:Fs(Math.max(1,e.water-t),6),lay:1,d0:t,wl:0,depth:e.water,az:.22,el:.08,at:[0,-20,0],see:480,tall:140}},draw(n,e,{v:t,r:i}){Mi(n,e,"Even keel");let s=n.below(i.water),r=o=>i.water-o,a=(o,l,h,c)=>n.post(o,37,n.below(l),s,r(l)>=i.need?Q.good:r(l)>0?Q.warn:Q.bad,`${ce(r(l))} m left ${h}`,3,c);a(186,t.fwd,"forward",2),a(-186,t.aft,"aft",1)}},{id:"hog",g:1,marks:1,t:"Hog and sag",say:"She bends. Sagging, her middle hangs low. Hogging, her ends hang low.",why:"The marks midships show it. A sagging ship is deepest where nobody looks from the bow.",src:"16",ctl:["midP","midS","fwd","aft"],fx:({v:n})=>{let e=(n.midP+n.midS)/2-(n.fwd+n.aft)/2;return[Math.abs(e)<.02?"Straight":`${e>0?"Sagging":"Hogging"} ${ce(Math.abs(e))} m`,`${ce((n.midP+n.midS)/2)} midships against ${ce((n.fwd+n.aft)/2)} at the ends`]},set:({v:n,r:e})=>{let t=(n.fwd+n.aft)/2;return{k:fr((n.midP+n.midS)/2-t,30),lay:1,d0:t,wl:0,botY:-t-52,depth:e.water,az:.1,el:.05,at:[0,-14,0],see:460,tall:130}},draw(n,e,{v:t}){let i=e.d0,s=(t.midP+t.midS)/2;Mi(n,e,"Straight keel"),Math.abs(s-i)>.01&&n.post(0,38,-i,n.below(s),s>i?Q.warn:Q.heel,`${ce(Math.abs(s-i))} m ${s>i?"lower":"higher"}`)}},{id:"list",g:1,t:"List",say:"She leans to one side while she lies still.",why:"The marks midships, port and starboard, show it. Use the deeper side, or put her upright first.",ex:{midP:22.75,midS:23.25},src:"",ctl:["midP","midS"],fx:({v:n})=>{let e=n.midS-n.midP;return[Math.abs(e)<.005?"Upright":`${(Math.asin(Math.abs(e)/n.beam)/Hi).toFixed(2)}\xB0 to ${e>0?"starboard":"port"}`,Math.abs(e)<.005?"Both sides read the same":`${e>0?"Starboard":"Port"} reads ${ce(Math.abs(e)/2)} m more than the middle: ${ce(Math.abs(e))} \xF7 2`]},set:({v:n,r:e})=>{let t=(n.midP+n.midS)/2,i=n.midS-n.midP;return{k:fr(i,24),d0:t,wl:0,botY:-t-24,depth:e.water,heel:Math.asin(i/n.beam)/Hi,cut:1,az:1.42,el:.07,at:[0,-8,0],see:150,tall:96,W:170,L:460}},draw(n,e,{v:t}){n.box(.9,-.3,-60,1.5,.3,60,Q.tide);for(let[s,r,a,o]of[[32.5,t.midS,"Starboard",1],[-32.5,t.midP,"Port",2]])n.post(3,s*1.12,0,n.below(r),r===Math.max(t.midP,t.midS)?Q.warn:Q.draft,`${a} ${ce(r)} m`,1.2,o)}},{id:"cb",g:1,t:"Block coefficient",say:"How much of a box she fills under water.",why:"Fuller ships squat more. Over 0.70 she goes down most at the bow, under 0.70 at the stern, when on an even keel. Typical: container ship 0.575, tanker 0.80, ULCC 0.85.",src:"10,15",ctl:["cb"],fx:({v:n,r:e})=>[`Cb ${n.cb.toFixed(2)}`,`${n.loa} \xD7 ${n.beam} \xD7 ${ce(e.deep)} m box: she fills ${Math.round(n.cb*100)}% of it`],set:({v:n,r:e})=>({k:1,d0:e.deep,wl:0,botY:-62,depth:e.water,ship:0,dry:1,cb:n.cb,sl:n.loa,sb:n.beam,az:.62,el:.42,at:[0,-14,0],see:440,tall:150}),draw(n,e,{v:t}){let i=t.loa/2,s=t.beam/2,r=-e.d0,a=(o,l)=>n.rod(jt(...o),jt(...l),.55,Q.w);n.box(-i-.4,.8,-s-.4,i+.4,r-.4,s+.4,Q.w,.1);for(let o of[0,r])a([-i,o,-s],[i,o,-s]),a([-i,o,s],[i,o,s]),a([-i,o,-s],[-i,o,s]),a([i,o,-s],[i,o,s]);for(let o of[-i,i])for(let l of[-s,s])a([o,0,l],[o,r,l]);n.tag(i,r/2,s,"Empty corner",Q.w),n.tag(-40,r*.5,s,"Her hull under water",Q.draft)}},{id:"density",g:2,t:"Density",say:"Fresh water is lighter than salt, so she sinks deeper in it.",why:"The fresh water allowance is how much, from salt 1.025 to fresh 1.000. In between, take a share of it.",ex:{rhoThere:1.01},src:"14",ctl:["rhoThere","rhoRead","fwa"],loop:1,fx:({r:n,v:e})=>[`${ko(n.dens)} ${ce(Math.abs(n.dens))} m`,`${ce(e.fwa)} \xD7 (${e.rhoRead.toFixed(3)} \u2212 ${e.rhoThere.toFixed(3)}) \xF7 0.025`],set:({r:n,v:e,a:t})=>vn(n,fr(n.dens),{botY:-n.deep-40,drop:n.dens*t,fresh:Math.min(1,Math.max(0,(1.025-e.rhoThere)/.025))*t,az:.36,el:.12,at:[0,-16,0],see:450,tall:130}),draw(n,e,{r:t,a:i}){Mi(n,e,"Keel where you read the marks"),Math.abs(t.dens)>.01&&n.post(120,37,-t.deep,n.below(t.deep+t.dens*i),Q.dens,`${ce(Math.abs(t.dens))} m ${t.dens>0?"deeper":"higher"}`,3)}},{id:"heel",g:2,t:"Heel",say:"She leans, and one edge of her bottom goes deeper.",why:"Count list, roll and the lean of a turn together. The wider she is, the more it costs.",src:"5",ctl:["heel"],sway:1,fx:({r:n,v:e})=>[`+ ${ce(n.heel)} m`,`Beam ${e.beam} \xF7 2 \xD7 sin ${e.heel}\xB0`],set:({r:n,v:e,s:t})=>vn(n,5,{botY:-n.deep-22,heel:e.heel*t,cut:1,az:1.42,el:.07,at:[0,-8,0],see:150,tall:96,W:170,L:460}),draw(n,e,{r:t,v:i,s}){Mi(n,e,"Upright");let r=Math.abs(Math.asin(Math.min(.6,e.k*Math.sin(i.heel*Hi*Math.abs(s))))),a=(s<0?-1:1)*32.5*Math.cos(r),o=-e.d0-32.5*Math.sin(r);n.post(3,a,-e.d0,o,Q.heel,`${ce(t.heel*Math.abs(Math.sin(i.heel*Hi*s)/Math.sin(i.heel*Hi||1)))} m`,1.4,s<0?2:1)}},{id:"pitch",g:2,t:"Pitch",say:"The swell lifts one end, and the other end drops.",why:"A very small angle is enough on a long ship: half her length \xD7 sin of the angle.",src:"5",ctl:["pitch"],sway:1,fx:({v:n})=>[`+ ${ce(n.pitch)} m`,`An angle of only ${(Math.asin(n.pitch/(n.loa/2))/Hi).toFixed(2)}\xB0 on ${n.loa} m`],set:({r:n,v:e,s:t})=>vn(n,fr(e.pitch),{botY:-n.deep-42,bow:e.pitch*t,amp:2.2,len:.017,az:.2,el:.07,at:[0,-14,0],see:470,tall:130}),draw(n,e,{v:t,s:i}){Mi(n,e);let s=i>=0?188:-188;n.post(s,37,-e.d0,n.below(e.d0+t.pitch*Math.abs(i)),Q.pitch,`${ce(t.pitch*Math.abs(i))} m`,2.8,i>=0?1:2)}},{id:"heave",g:2,t:"Heave",say:"The swell lets the whole ship drop and rise again.",why:"In sheltered water it may be nothing. On an open bar it may be the largest part.",src:"5",ctl:["heave"],loop:2,fx:({v:n})=>[`+ ${ce(n.heave)} m`,"The whole keel goes down by this"],set:({r:n,v:e,a:t})=>vn(n,fr(e.heave),{botY:-n.deep-42,drop:e.heave*t,amp:2.4,len:.012,az:.3,el:.09,at:[0,-14,0],see:460,tall:130}),draw(n,e,{v:t,a:i}){Mi(n,e),n.post(130,37,-e.d0,n.below(e.d0+t.heave*i),Q.heave,`${ce(t.heave*i)} m`,3)}},{id:"squat",g:2,t:"Squat",say:"Water rushes back under her, its pressure falls, and she sinks into the hollow.",why:"Use speed through the water. It grows with the square of speed: half the speed is about a quarter of the squat. Your own ship\u2019s squat table comes first.",src:"5,10,11",ctl:["speed","cb"],curve:"spd",loop:1,fx:({r:n,v:e})=>{let t=sl(e,n).filter(r=>r.ok!==!1&&isFinite(r.s)).map(r=>r.s),i=Math.min(...t),s=Math.max(...t);return[`+ ${ce(n.squat)} m at ${e.speed} kn`,t.length>1?`Published formulas give ${ce(i)} to ${ce(s)} m here`:"No other formula was tested for this case"]},set:({r:n,v:e,a:t})=>vn(n,fr(n.squat),{botY:-n.deep-40,drop:n.squat*t,dip:n.squat*t*.85,bow:e.speed?(e.cb>.7?.25:e.cb<.7?-.25:0)*n.squat*t:0,flow:e.speed/8,az:.4,el:.1,at:[0,-15,0],see:450,tall:130}),draw(n,e,{r:t,v:i,a:s}){Mi(n,e,"Keel when stopped"),n.post(110,37,-e.d0,n.below(e.d0+t.squat*s),Q.squat,`${ce(t.squat)} m`,3),i.speed&&n.tag(-60,-e.d0-22,37,"Faster under her, so lower pressure","#ffccff",3)}},{id:"datum",g:3,t:"Chart datum",say:"The level that depths on the chart are measured from.",why:"It lies near the lowest tide there can be (LAT), so there is nearly always a little more water than printed.",src:"13,17",ctl:["tide"],fx:({v:n})=>[n.tide<0?`${ce(-n.tide)} m below datum`:`${ce(n.tide)} m above datum`,"Where the sea stands now"],set:({r:n,v:e})=>({k:5,d0:n.deep,wl:e.tide,depth:e.depth,botY:-n.deep-34,az:.45,el:.14,at:[0,-6,0],see:470,tall:150}),draw(n,e,{v:t}){n.sheet(0,Q.tide,.22,"Chart datum, 0"),Math.abs(t.tide)>.05&&n.post(196,116,0,e.k*t.tide,t.tide<0?Q.bad:Q.w,`Sea ${ce(Math.abs(t.tide))} m ${t.tide<0?"below":"above"}`,3)}},{id:"depth",g:3,t:"Charted depth",say:"From chart datum down to the sea floor. This is the figure printed on the chart.",why:"Take the least one on your track, not the one under the ship now.",src:"17",ctl:["depth"],fx:({v:n})=>[`${ce(n.depth)} m`,"Below chart datum, tide not counted"],set:({r:n,v:e})=>({k:ca(n),d0:n.deep,wl:e.tide,depth:e.depth,az:.45,el:.14,at:[0,-20,0],see:470,tall:150}),draw(n,e,{v:t}){n.sheet(0,Q.tide,.16,"Chart datum"),n.post(150,116,0,n.below(t.depth),Q.sand,`Charted ${ce(t.depth)} m`,3.2)}},{id:"tide",g:3,t:"Height of tide",say:"How far the sea stands above chart datum. Add it to the charted depth.",why:"Below datum it counts against you. Check that the tide table and the chart use the same datum.",src:"17",ctl:["tide","depth"],fx:({v:n,r:e})=>[`${ce(e.water)} m of water`,`${ce(n.depth)} on the chart ${n.tide<0?"\u2212":"+"} ${ce(Math.abs(n.tide))} of tide`],set:({r:n,v:e})=>({k:ca(n),d0:n.deep,wl:e.tide,depth:e.depth,az:.45,el:.14,at:[0,-16,0],see:470,tall:155}),draw(n,e,{v:t}){n.sheet(0,Q.tide,.16,"Chart datum",[-120,110]),n.post(150,116,0,n.below(t.depth),Q.sand,`Chart ${ce(t.depth)}`,3.2),n.post(172,116,0,e.k*t.tide,t.tide<0?Q.bad:Q.tide,`Tide ${ce(t.tide)}`,3.2)}},{id:"pressure",g:3,t:"Air pressure",say:"High pressure presses the sea down. Low pressure lets it rise.",why:"1 hPa is about 1 cm. Tide tables assume about 1013 hPa. The sea follows slowly, and strong wind can move it far more.",ex:{press:1033},src:"9",ctl:["press"],fx:({v:n,r:e})=>[`${ko(e.press)} ${ce(Math.abs(e.press))} m`,`(1013 \u2212 ${n.press}) hPa \xD7 1 cm`],set:({r:n})=>({k:24,d0:n.deep,wl:n.press,depth:n.water,botY:-n.deep-26,az:.42,el:.2,at:[0,6,0],see:460,tall:150}),draw(n,e,{v:t,r:i}){let s=e.k*i.press;n.sheet(0,Q.tide,.14,"Level at 1013 hPa",[-226,110]);let r=Math.abs(i.press)*70+8;for(let a of[-150,-50,50,150])i.press<-.004?n.arrow(jt(a,s+6+r,80),jt(a,s+3,80),2.2,Q.bad):i.press>.004&&n.arrow(jt(a,s+3,80),jt(a,s+6+r,80),2.2,Q.good);Math.abs(i.press)>.01&&n.post(205,116,0,s,i.press<0?Q.bad:Q.good,`${ce(Math.abs(i.press))} m ${i.press<0?"lower":"higher"}`,3)}},{id:"silt",g:3,t:"Silting and sand waves",say:"The floor moves after the survey. Mud settles, and sand walks in waves.",why:"Take the latest sounding from the port or the pilot, and count the crest, not the trough.",ex:{silt:.8},src:"",ctl:["silt","depth"],fx:({v:n})=>[`\u2212 ${ce(n.silt)} m`,"Take this off the charted depth"],set:({r:n,v:e})=>({k:ca(n),d0:n.deep,wl:e.tide,depth:e.depth,sand:e.silt,az:.4,el:.13,at:[0,-20,0],see:470,tall:150}),draw(n,e,{v:t}){let i=n.below(t.depth);n.sheet(i,Q.sand,.1,"Floor on the chart",[60,110]),t.silt>.02&&n.post(-196,116,i,i+e.k*t.silt,Q.warn,`${ce(t.silt)} m less`,3)}},{id:"speed",g:2,t:"Speed and clearance",say:"The faster she goes, the deeper she sinks, and the less water is left.",why:"Slowing down is the quickest way to get clearance back. Half the speed gives back about three quarters of the squat.",src:"11",ctl:["speed","cb","depth"],curve:"spd",fx:({r:n,v:e})=>[`${ce(n.ukc)} m left at ${e.speed} kn`,`Stopped she would have ${ce(n.ukc+n.squat)}. Squat takes ${ce(n.squat)}.`],set:({r:n,v:e})=>vn(n,Fs(Math.max(1,n.water-n.deep),6),{...Oo(n),flow:e.speed/8,az:.42,el:.12,at:[0,-22,0],see:460,tall:150}),draw(n,e,{r:t}){let i=n.below(t.dyn-t.squat),s=n.below(t.dyn),r=n.below(t.water);t.squat>.004&&(n.box(-192,i,33.4,192,i+.5,34,Q.w),n.tag(-192,i,34,"Her lowest point if stopped",Q.w,1)),n.box(112,i,34,128,s,46,Q.squat),n.tag(128,(i+s)/2,46,`Squat ${ce(t.squat)} m`,Q.squat),t.ukc>0?(n.box(112,s,34,128,r,46,ua(t)),n.tag(128,(s+r)/2,46,`${ce(t.ukc)} m left`,ua(t))):n.tag(60,r,40,"She touches",Q.bad)}},{id:"shallow",g:3,t:"Shallow water",say:"When the depth is less than twice her draft, she starts to feel the bottom.",why:"She squats more, steers worse and stops worse. Below about 1.5 times her draft the change in draft can be measured.",src:"7,10",ctl:["depth"],fx:({r:n})=>[`Depth is ${(n.water/n.deep).toFixed(2)} \xD7 her draft`,n.water<2*n.deep?"Shallow water for this ship":"Not shallow for this ship"],set:({r:n})=>vn(n,1,{depth:n.water,az:.45,el:.13,at:[0,-14,0],see:470,tall:150}),draw(n,e,{r:t}){n.post(150,116,0,-t.deep,Q.draft,`Draft ${ce(t.deep)}`,3);let i=-2*t.deep;n.post(190,116,0,-t.water,t.water<2*t.deep?Q.warn:Q.good,`Water ${ce(t.water)}`,3),n.post(-196,117,0,i,Q.w,`Twice her draft ${ce(2*t.deep)}`,1.6)}},{id:"influence",g:3,t:"Width of influence",say:"How far out to each side her passing moves the water.",why:"A bank or quay inside this width squeezes the flow, so she squats more.",src:"10",ctl:["width","cb"],fx:({r:n,v:e})=>[`${Math.round(n.wi*1852)} m, or ${n.wi.toFixed(2)} nm`,n.confined?"The banks are inside it: confined water":"The banks are outside it: open water"],set:({r:n,v:e})=>{let t=n.wi*1852,i=e.width*926;return vn(n,1,{depth:n.water,cut:1,L:700,W:Math.max(t*1.12,Math.min(i*2+60,t*1.5)),bank:i*2+20<t*1.5?i:0,az:1.02,el:.34,at:[-60,-10,0],see:t*1.35,tall:200})},draw(n,e,{r:t}){let i=t.wi*926;if(n.box(0,1.6,-i,-330,2,i,Q.squat,.26),n.span(jt(3,8,-i),jt(3,8,i),1.6,Q.squat,`${Math.round(i*2)} m`),t.confined){let s=t.W*926;n.span(jt(3,-t.water-9,-s),jt(3,-t.water-9,s),1.4,Q.warn,`Banks ${Math.round(s*2)} m apart`)}}},{id:"blockage",g:3,t:"Blockage",say:"How much of the water\u2019s cross-section the ship fills.",why:"The more she fills, the faster the water must run past her, and the more she sinks.",src:"10,11",ctl:["width","depth"],fx:({r:n,v:e})=>[`S = ${n.S.toFixed(3)}, or ${(n.S*100).toFixed(1)}%`,`${e.beam} \xD7 ${ce(n.deep)} ship \xF7 ${Math.round(n.W*1852)} \xD7 ${ce(n.water)} water`],set:({r:n,v:e})=>{let t=n.W*1852;return vn(n,1,{depth:n.water,cut:1,L:500,W:t+70,bank:t/2,az:1.3,el:.13,at:[0,-6,0],see:t*1.12+40,tall:110})},draw(n,e,{r:t,v:i}){let s=t.W*926;n.box(.6,0,-s,1,-t.water,s,Q.tide,.32),n.box(1.4,0,-i.beam/2,2,-t.deep,i.beam/2,Q.squat,.85),n.tag(2,-t.deep/2,0,`Ship ${(t.S*100).toFixed(1)}%`,Q.squat,3),n.tag(2,-t.water*.5,s*.6,"Water 100%",Q.tide,3)}},{id:"catzoc",g:4,t:"Zone of confidence",say:"CATZOC tells how far the charted depth may be wrong.",why:"The true floor may lie anywhere in the band. Plan for the top of it.",src:"1",ctl:["zoc","depth"],fx:({v:n,r:e})=>{let t=mn[n.zoc];return t.a==null?["Not assessed","Nobody can say how large the error is"]:[`${t.worse?"Worse than ":""}\xB1 ${ce(e.err)} m`,`${t.a.toFixed(1)} m + ${t.b*100}% of ${ce(n.depth)} m. ${t.stars} stars.`]},set:({r:n,v:e,t})=>{let i=n.err??3.4;return{k:Fs(Math.max(1,n.water+i-n.deep),6),d0:n.deep,wl:e.tide,depth:e.depth+(n.err==null?0:i*.92*Math.sin(t*.8)),drop:n.dyn-n.deep,az:.42,el:.12,at:[0,-26,0],see:470,tall:155}},draw(n,e,{r:t,v:i}){if(t.err==null){n.sheet(n.below(i.depth),Q.sand,.12,"Charted depth",[60,110]),n.tag(0,n.below(i.depth)-9,112,"? ? ?",Q.zoc,3);return}let s=n.below(i.depth-t.err),r=n.below(i.depth+t.err),a=232,o=111.4;if(n.box(-a,r,-o,a,s,o,Q.zoc,.2),n.box(-a,r,o,a,s,o+.6,Q.zoc,.62),n.box(a,r,-o,a+.6,s,o,Q.zoc,.62),n.post(-196,117,s,r,Q.zoc,`\xB1 ${ce(t.err)} m`,2.6),n.sheet(n.below(i.depth),Q.sand,.05,"Charted depth",[60,110]),t.worst!=null){let l=e.k*i.tide+n.below(t.dyn);n.post(130,40,l,s,da(t.worst>=t.need,t,Q.warn),`${ce(t.worst)} at worst`,3)}}},{id:"position",g:4,t:"Position error",say:"The zone also tells how far a danger may be from where it is drawn.",why:"Drawn to true scale with a ship 380 m long. In zone C the rock may be more than a ship\u2019s length away.",src:"1",ctl:["zoc","depth"],fx:({v:n})=>{let e=pi(n.zoc,n.depth);return e==null?["Not assessed","Give every danger a wide berth"]:[`${n.zoc==="D"?"Worse than ":""}\xB1 ${e<20?e.toFixed(1):e} m`,n.zoc==="A1"?`5 m + 5% of ${ce(n.depth)} m`:"Whatever the depth"]},set:({v:n,r:e})=>{let t=pi(n.zoc,n.depth)??500,i=t>60?1240:620;return vn(e,1,{botY:-e.water,L:i,W:t>60?1240:460,hump:e.water-6,sz:t>60?-300:-95,sx:t>60?0:-60,az:.42,el:t>60?.72:.5,at:[0,0,t>60?0:10],see:t>60?1450:230,tall:t>60?860:150})},draw(n,e,{v:t}){let i=pi(t.zoc,t.depth);if(n.box(-1.2,-6,28.8,1.2,34,31.2,Q.w),n.tag(0,36,30,"Rock on the chart",Q.w,3),i==null){n.tag(0,3,120,"Could be anywhere near",Q.zoc,3);return}n.drum(0,.8,i>60?16:8,30,i,Q.zoc,.6),n.box(0,1.2,29.4,i,1.9,30.6,Q.zoc),n.tag(i,4,30,`${i<20?i.toFixed(1):i} m`,Q.zoc)}},{id:"airdraft",g:6,t:"Air draft",say:"How high she stands: from the water level up to her highest point.",why:"She is highest when she is lightest, so use the least draft here, not the deepest.",src:"",ctl:["high","lightDraft"],fx:({o:n,v:e})=>[`${ce(n.air)} m`,`${ce(e.high)} above the keel \u2212 ${ce(e.lightDraft)} in the water`],set:({v:n})=>({k:1,d0:n.lightDraft,wl:0,botY:-44,depth:40,az:-.5,el:.12,at:[-60,16,0],see:380,tall:130}),draw(n,e,{o:t,v:i}){n.box(-142.6,i.high-i.lightDraft-Math.max(2,i.high-61),-.6,-141.4,t.air,.6,"#d6dade"),n.post(-170,42,0,t.air,Q.draft,`Air draft ${ce(t.air)} m`,2.6,1),n.post(-200,42,-i.lightDraft,t.air,Q.w,`Keel to top ${ce(i.high)} m`,1.8,2),n.box(-170,t.air-.15,0,-141,t.air+.15,42,Q.draft)}},{id:"hat",g:6,t:"HAT",say:"Highest astronomical tide: the level that heights on the chart are measured from.",why:"So at any lower tide there is more room than the chart says. Some charts use another level: read the notes under the title.",src:"13,17",ctl:["hat","overTide","charted"],fx:({v:n,o:e})=>[`Room now ${ce(e.room)} m`,`${ce(n.charted)} on the chart + (${ce(n.hat)} \u2212 ${ce(n.overTide)}) because the tide is lower`],set:({v:n})=>({k:1,d0:n.lightDraft,wl:n.overTide,botY:-40,depth:36,az:-.42,el:.1,at:[-90,18,0],see:330,tall:125,W:260}),draw(n,e,{v:t,o:i}){let s=t.charted+t.hat;Bo(n,s),n.sheet(t.hat,Q.warn,.14,t.lvl||"HAT"),n.post(-100,122,t.hat,s,Q.warn,`Chart ${ce(t.charted)}`,2.4,1),n.post(-205,122,t.overTide,s,Q.tide,`Now ${ce(i.room)}`,2.4,2)}},{id:"overhead",g:6,t:"Overhead clearance",say:"What is left between her highest point and the bridge.",why:"Take off pitch and heave: they lift the mast. Do not count on squat to help.",src:"13",ctl:["charted","overTide","lightDraft"],fx:({o:n,v:e})=>[`${ce(n.clear)} m left`,`${ce(n.room)} of room \u2212 ${ce(n.air)} air draft \u2212 ${ce(n.rise)} motion. You want ${ce(e.margin)}.`],set:({v:n})=>({k:1,d0:n.lightDraft,wl:n.overTide,botY:-40,depth:36,az:-.55,el:.08,at:[-100,26,0],see:290,tall:115,W:260}),draw(n,e,{v:t,o:i}){let s=t.charted+t.hat,r=t.overTide+i.air,a=da(i.ok,i);Bo(n,s),n.box(-142.6,t.overTide-t.lightDraft+61,-.6,-141.4,r,.6,"#d6dade"),n.post(-142,0,r,s,a,`${ce(i.clear+i.rise)} m, less ${ce(i.rise)} motion`,1.8,2),n.post(-215,122,t.overTide,s,Q.tide,`Room ${ce(i.room)}`,2.2,2),n.post(-100,122,t.overTide,r,Q.draft,`Air draft ${ce(i.air)}`,2.2,1)}},{id:"cable",g:6,t:"Power cable",say:"Electricity can jump to a mast that never touches the cable.",why:"Use the safe clearance, printed in magenta. If the chart gives only the physical height, ask the authority. Canada says keep 7 m below when no figure can be had.",src:"8,13",ctl:["safe","charted","overTide"],fx:({o:n,v:e})=>[`${ce(n.clear-e.safe)} m left`,`${ce(n.clear)} to the cable \u2212 ${ce(e.safe)} for the spark`],set:({v:n})=>({k:1,d0:n.lightDraft,wl:n.overTide,botY:-40,depth:36,az:-.6,el:.08,at:[-100,26,0],see:290,tall:115,W:260}),draw(n,e,{v:t,o:i,t:s}){Lm(n,t,i,s,0),n.post(-190,122,t.overTide,t.overTide+i.air,Q.draft,`Air draft ${ce(i.air)}`,2.2,2)}},{id:"moon",g:7,t:"Why there are tides",say:"The Moon pulls the sea into two bulges. The Earth turns under them once a day.",why:"So most coasts get two high waters a day, about 12 hours 25 minutes apart. The bulge on the far side is there because the Moon pulls the far water less than it pulls the Earth.",src:"18",ctl:["mh"],run:["mh",0,24.8,2.2],fx:({v:n})=>{let e=Math.cos(n.mh/24.84*4*Math.PI);return[e>.85?"High water for you":e<-.85?"Low water for you":Math.sin(n.mh/24.84*4*Math.PI)>0?"The tide is falling":"The tide is rising",`${n.mh.toFixed(1)} hours after the Moon was overhead. This is the idea only: coasts change the time and the height.`]},set:()=>Cu({m:0,f:1.25,sun:0},{at:[24,0,0],see:330}),draw(n,e,{v:t}){Tm(n,e,t.mh/24.84*2*Math.PI),n.tag(122,0,-30,"The Moon",Q.w,3),n.tag(-66,0,0,"Bulge on the far side",Q.tide,2)}},{id:"spring",g:7,t:"Springs and neaps",say:"Sun and Moon in one line pull together: spring tides. At right angles they work against each other: neap tides.",why:"Springs come near new and full Moon, often a day or two later. Neaps come about seven days after. At springs high water is higher, but low water is lower too, so your water may be least just then.",src:"19,20",ctl:["mday"],run:["mday",2,28.99,1.1,1],curve:"month",fx:({v:n})=>[`${n.mday} December: range ${ce(wc(n.mday))} m`,`${ur(n.mday)}. Los Angeles, from the official tide table.`],set:({v:n})=>{let[e,t]=la[n.mday-1];return Cu({m:e*Hi,f:Fo(t),g:Do},{at:[62,0,0],see:470})},draw(n,e,{v:t}){let[i]=la[t.mday-1],s=e.space.m;n.tag(122*Math.cos(s),0,-122*Math.sin(s)-27,ur(t.mday),Q.w,Math.cos(s)<0?2:1),n.tag(215,0,-42,"The Sun",Q.heel,3),n.tag(0,0,82,`Tide force ${Math.round(Sm(t.mday)*100)}% of an average Moon alone`,Q.tide,3)}},{id:"differ",g:7,t:"Why no two tides are equal",say:"When the Moon is near, the tide is bigger. When it stands north or south of the equator, the two high waters of a day differ.",why:"Today is a good example. On 24 December 2026 the Moon is nearly full and the nearest it comes all year, 356,650 km away. High waters at Los Angeles: 2.22 m in the morning, only 1.21 m at night.",src:"18,20",ctl:["dist","decl"],fx:({v:n})=>{let e=s=>1.5*Math.cos(s*Hi)**2-.5,t=e(33.7-n.decl),i=e(33.7+n.decl);return[`Pull ${Math.round(Fo(n.dist)*100)}% of average`,n.decl<3?"The two high waters are alike":`For you the smaller high water rises ${i>0?Math.round(i/t*100)+"% as high as":"less than the mean, against"} the bigger one, by the pull alone`]},set:({v:n})=>Cu({m:0,dm:n.decl*Hi,f:Fo(n.dist)*1.25,far:n.dist/384.4},{at:[24,0,0],see:330,el:.12,az:.1}),draw(n,e,{v:t,t:i}){Tm(n,e,i*.45),n.tag(122*e.space.far*Math.cos(e.space.dm),122*e.space.far*Math.sin(e.space.dm)+13,0,`${t.dist} 000 km`,Q.w,3),n.rod(jt(0,-62,0),jt(0,62,0),.5,Q.w),n.tag(0,64,0,"North",Q.w)}},{id:"table",g:7,t:"Read a tide table",say:"Find the high and low water on each side of your time. The height moves between them along a smooth curve.",how:["Take the page of the port nearest your shallow place, and the right date.","Look at the time zone. This one is standard time, UTC \u2212 8. Add an hour if the ship keeps summer time.","Check that the heights are above the datum of your chart. Here that is MLLW, mean lower low water.","Take the two waters around your time.","Work the height between them. Then look at the live gauge, if the port has one."],why:"By hand: height = low + range \xD7 (1 \u2212 cos(180\xB0 \xD7 share of the time)) \xF7 2. It takes the curve as smooth. Where it is not, use the port\u2019s own curves.",src:"20",ctl:["mday","thour"],curve:"day",fx:({v:n})=>{let e=cr((n.mday-1)*1440+n.thour*60);return[`${ce(e.h)} m at ${String(n.thour).padStart(2,"0")}:00`,`By hand from ${$t(e.p[0])} (${ce(e.p[1]/100)}) and ${$t(e.q[0])} (${ce(e.q[1]/100)}). The official prediction for this hour is ${ce(dr(n.mday,n.thour))} m.`]},set:({v:n})=>{let e=cr((n.mday-1)*1440+n.thour*60).h;return{k:9,d0:n.fwd,wl:e,depth:n.depth,botY:-n.fwd-30,az:.45,el:.14,at:[0,2,0],see:470,tall:150}},draw(n,e,{v:t}){n.sheet(0,Q.tide,.2,"Chart datum"),n.post(172,116,0,e.k*e.wl,e.wl<0?Q.bad:Q.tide,`Tide ${ce(e.wl)} m`,3.2)}},{id:"surge",g:7,t:"Wind and surge",say:"The table knows only Sun and Moon. Wind and storms push the real sea higher or lower.",why:"Look at the live gauge: gauge less table is the surge. A strong wind off the land can take away water that the table promised.",ex:{surge:-.35},src:"9",ctl:["surge","press"],fx:({v:n,r:e})=>[`${ko(n.surge+e.press)} ${ce(Math.abs(n.surge+e.press))} m`,`Wind ${ko(n.surge)} ${ce(Math.abs(n.surge))}, air pressure ${ko(e.press)} ${ce(Math.abs(e.press))}. Add this to the height from the table.`],set:({r:n,v:e})=>({k:14,d0:n.deep,wl:e.surge+n.press,depth:n.water,botY:-n.deep-34,az:.42,el:.16,at:[0,2,0],see:470,tall:150,amp:.9}),draw(n,e,{v:t,r:i}){let s=e.k*e.wl;if(n.sheet(0,Q.tide,.14,"Sea by the table",[-226,110]),Math.abs(e.wl)>.01&&n.post(205,116,0,s,e.wl<0?Q.bad:Q.good,`${ce(Math.abs(e.wl))} m ${e.wl<0?"lower":"higher"}`,3),Math.abs(t.surge)>.01){let r=t.surge>0?1:-1;for(let a of[-70,0,70])n.arrow(jt(-60*r-60,s+34,a),jt(60*r-60,s+34,a),2.4,Q.w);n.tag(-60,s+40,0,"Wind",Q.w,3)}}},{id:"stream",g:7,t:"Tidal stream",say:"The tide also carries the water along. She squats by her speed through the water, not over the ground.",why:"Against the stream she squats more than the GPS speed tells. With it she squats less, but steers worse and stops later.",ex:{stream:-2},src:"5",ctl:["sog","stream"],fx:({v:n})=>{let e=Math.max(0,n.sog-n.stream);return[`${e.toFixed(1)} kn through the water`,`${n.sog} over the ground ${n.stream<0?"+":"\u2212"} ${Math.abs(n.stream)} of stream. She squats ${ce(vt({...n,speed:e}).squat)} m.`]},set:({v:n,r:e})=>{let t=Math.max(0,n.sog-n.stream),i=vt({...n,speed:t}).squat;return vn(e,fr(i),{sq:i,botY:-e.deep-40,drop:i,dip:i*.85,flow:t/8,az:.4,el:.16,at:[0,-6,0],see:460,tall:150})},draw(n,e,{v:t}){if(Mi(n,e,"Keel when stopped"),n.post(110,37,-e.d0,n.below(e.d0+e.sq),Q.squat,`${ce(e.sq)} m`,3),t.stream){let i=t.stream>0?1:-1,s=18+Math.abs(t.stream)*14;for(let r of[60,95])n.arrow(jt(-i*s,5,r),jt(i*s,5,r),2.4,Q.tide);n.tag(0,7,95,`Stream ${Math.abs(t.stream)} kn`,Q.tide,3)}}},{id:"both",g:7,t:"What the tide changes",say:"A rising tide lifts her. She gains water under the keel and loses the same height under the bridge.",why:"So a deep ship waits for high water, and a tall ship for low water. A ship that is both has only a short time.",src:"13,17",ctl:["tide"],fx:({v:n,r:e})=>{let t=Zn({...n,overTide:n.tide});return[`Below ${ce(e.ukc)} m, above ${ce(t.clear)} m`,"Each metre of tide moves both by one metre"]},set:({v:n,r:e})=>({k:1,d0:e.deep,wl:n.tide,depth:n.depth,drop:e.dyn-e.deep,az:-.5,el:.05,at:[-100,10,0],see:310,tall:120,W:260}),draw(n,e,{v:t,r:i}){let s=Zn({...t,overTide:t.tide}),r=t.charted+t.hat,a=t.tide+s.air;Bo(n,r),n.box(-142.6,t.tide-t.lightDraft+61,-.6,-141.4,a,.6,"#d6dade"),n.post(-142,0,a,r,s.ok?Q.good:Q.bad,`${ce(s.clear)} m above`,1.8,2),n.post(-60,34,t.tide-i.dyn,-t.depth,ua(i),`${ce(i.ukc)} m below`,2),n.post(-205,122,0,t.tide,Q.tide,`Tide ${ce(t.tide)}`,2.4,2)}}],Cu=(n,e={})=>({space:n,k:1,d0:0,depth:60,note:"Not to scale: the tide is drawn far too large",az:0,el:.95,at:[24,0,0],see:330,tall:190,...e}),Tm=(n,e,t)=>{let i=33.7*Hi,s=e.space,r=jt(Math.cos(i)*Math.cos(t),Math.sin(i),-Math.cos(i)*Math.sin(t)),a=jt(Math.cos(s.dm||0)*Math.cos(s.m),Math.sin(s.dm||0),-Math.cos(s.dm||0)*Math.sin(s.m)),o=r.dot(a),l=50+12*s.f*(1.5*o*o-.5);n.rod(r.clone().multiplyScalar(39),r.clone().multiplyScalar(l+7),1.1,Q.heel);let h=r.multiplyScalar(l+10);n.tag(h.x,h.y,h.z,"You",Q.heel,3)},bc=(n,e)=>e||n==null?[1,1,1]:[Math.sin(n*.9),Math.sin(n*.62+1),.5+.5*Math.sin(n*.75+2)],Rm={id:"calc",marks:1,set:({r:n,v:e,x:t})=>{let i=380/e.loa,[s,r,a]=bc(t),o=n.deep*i,l=n.water*i;return{k:Fs(Math.max(1,l-o),6),u:i,d0:o,wl:0,depth:l,scale:[1,Math.min(1.5,Math.max(.5,o*1.4/34)),e.beam*i/65],W:Math.max(200,e.beam*i*3),drop:(n.dens+n.squat+n.heave*a)*i,heel:e.heel*s,bow:e.pitch*i*r,flow:e.speed/8,amp:.22+Math.min(2,n.heave),az:.5,el:.13,at:[0,-20,0],see:480,tall:155}},draw(n,e,{r:t}){let i=e.u,s=c=>n.below(c*i),r=s(t.dyn),a=s(t.dyn+t.need),o=s(t.water),l=e.W/2+4,h=ua(t);n.post(-196,l,0,o,Q.tide,`Water ${ce(t.water)}`,3),n.post(196,l,0,r,Q.draft,`She needs ${ce(t.dyn)}`,3),t.ukc>0?(n.post(60,l,r,o,h,`${ce(t.ukc)} left`,3.4),n.box(-192,Math.max(a,o),-e.scale[2]*32,192,r,e.scale[2]*32,h,.25)):n.tag(60,o,l,"She touches",Q.bad,3)}},Im={id:"calcair",set:({o:n,v:e})=>{let t=380/e.loa;return{k:1,u:t,d0:n.v.lightDraft*t,wl:n.v.overTide*t,botY:-Math.max(40,n.v.lightDraft*t+12),depth:36,scale:[1,Math.min(2,Math.max(.4,n.v.high*t/64)),e.beam*t/65],az:-.55,el:.08,at:[-90,n.air*t*.45,0],see:310,tall:Math.max(120,(n.v.charted+n.v.hat)*t*1.5),W:260}},draw(n,e,{o:t}){let i=e.u,s=(t.v.charted+t.v.hat)*i,r=(t.v.overTide+t.air)*i,a=t.clear<=0?Q.bad:t.ok?Q.good:Q.warn;Bo(n,s),n.box(-142.6,e.wl-e.d0+58*e.scale[1],-.6,-141.4,r,.6,"#d6dade"),n.post(-142,0,r,s,a,`${ce(t.clear)} m left`,2,2),n.post(-215,122,e.wl,s,Q.tide,`Room ${ce(t.room)}`,2.2,2),n.post(-100,122,e.wl,r,Q.draft,`Air draft ${ce(t.air)}`,2.2,1)}},Pm=(n,e,t,i)=>n.box(-142.6+i,e.overTide-e.lightDraft+61,-.6,-141.4+i,e.overTide+t.air,.6,"#d6dade"),Lm=(n,e,t,i,s)=>{let r=e.charted+e.hat,a=e.overTide+t.air,o=e.safe,l=t.q||t.clear-o>=0,h=c=>{let d=-130+c*13;return jt(-142,r+d*d/900,d)};for(let c of[-7,7])for(let d=0;d<20;d++)n.rod(h(d).add(jt(c,0,0)),h(d+1).add(jt(c,0,0)),.32,"#e8edf2");if(n.box(-155,r-o,-128,-129,r,128,l?Q.warn:Q.bad,.24),n.post(-150,122,r,r-o,Q.warn,`Keep out ${ce(o)} m`,2,2),Pm(n,e,t,s),!l&&Math.abs(s)<9&&i*3%1<.6){let c=jt(-142+s,a,0),d=6;for(let u=1;u<=d;u++){let p=jt(-142+(u<d?s+Math.sin(u*9+Math.floor(i*12))*2:7),a+(r-a)*u/d,u<d?Math.cos(u*7+Math.floor(i*12))*2:0);n.rod(c,p,.3,"#ffffff"),c=p}}},Dm=(n,e)=>{let t=n%14,i=-390+Math.min(1,t/10.5)*750;return e==null?i:Math.min(i,e)},Am=n=>({set:({r:e,v:t,x:i})=>{let s=n&&e.err!=null?e.err:0,r=e.water-s,a=e.dyn-r,o=a>=0?-80*Math.sqrt(-Math.log(1-Math.min(5.9,a+.01)/6))-188:null,l=Dm(i,o);return{...vn(e,Fs(Math.max(1,r-e.deep),6)),depth:r+6,shoal:6,...a>=0&&l===o?Oo(e):{drop:e.dens+e.squat+e.heave*bc(i)[2],heel:t.heel*bc(i)[0],bow:t.pitch*bc(i)[1]},scale:[t.loa/380,1,t.beam/65],hl:t.loa/2,sx:l,hit:a>=0,w:r,L:1200,flow:l===o?0:Math.max(1,t.speed)/8,az:.42,el:.15,at:[l*.72,-20,0],see:620,tall:175}},draw(e,t,{r:i,v:s}){let r=e.below(i.dyn),a=e.below(t.w),o=t.w-i.dyn,l=o>=i.need,h=t.hit?Q.bad:l?Q.good:Q.warn;e.box(-70,a,-109,70,a+t.k*i.need,109,h,.2),e.tag(-70,a+t.k*i.need/2,109,`Must keep ${ce(i.need)}`,Q.w,2),e.tag(60,a,109,n?"Shoal, with the survey at its worst":"The shoal",Q.sand),!t.hit&&Math.abs(t.sx)<185&&e.post(0,40,r,a,h,`${ce(o)} m left at worst`,3.4),(s.heel||s.pitch)&&e.tag(t.sx,44,0,[s.heel?`Rolls ${+s.heel.toFixed(1)}\xB0`:"",s.pitch?`${s.heel?"p":"P"}itches ${ce(s.pitch)} m`:""].filter(Boolean).join(", "),Q.w,3),t.hit&&t.sx>-389?e.tag(t.sx+188,r,34,"She touches",Q.bad):t.sx>190&&e.tag(t.sx,60,0,l?"She is over, with enough water":"She is over, but too close to the floor",h,3)}}),Em=n=>({set:({v:e,o:t,x:i})=>{let s=t.clear<=0,r=Dm(i,s&&!n?-15.7:null);return{k:1,d0:e.lightDraft,wl:e.overTide,botY:-40,depth:36,sx:r,L:1200,W:260,hit:s,flow:s&&!n&&r>-16?0:.8,az:-.55,el:.1,at:[-110+r*.25,22,0],see:430,tall:135}},draw(e,t,{v:i,o:s,t:r}){let a=i.charted+i.hat,o=i.overTide+s.air,l=t.sx;n?Lm(e,i,s,r,l):(Bo(e,a),Pm(e,i,s,l));let h=n?i.safe:i.margin,c=s.clear>=h-1e-6,d=t.hit?Q.bad:c?Q.good:n?Q.bad:Q.warn;!t.hit&&Math.abs(l)<26&&e.post(-142+l,0,o,a,d,`${ce(s.clear)} m left`,1.8,2),t.hit&&l>-17?e.tag(-157,a,0,n?"She hits the cable":"Her mast hits the bridge",Q.bad,2):l>60&&e.tag(-142+l,o+9,0,c?"She is through":n?"Too close: electricity could have jumped":"She is through, but too close",d,3)}}),Nm={run:{id:"run",...Am(0)},worst:{id:"worst",...Am(1)},pass:{id:"pass",...Em(0)},wire:{id:"wire",...Em(1)}},Nv={f:.55,m:0,a:-.35},Cm=(n,e)=>({id:"near"+n+(e?"c":""),set:({r:t,v:i})=>{let s=e?380/i.loa:1,r=t.deep*s;return{on:n,k:1,u:s,d0:r,wl:0,depth:Math.max(t.water,t.deep+4)*s,...e?{scale:[1,Math.min(1.5,Math.max(.5,r*1.4/34)),i.beam*s/65],W:Math.max(200,i.beam*s*3)}:{},amp:.1,az:Nv[n],el:.06,see:17,tall:13,note:"Figures drawn five times larger than life"}}}),zo=Object.fromEntries(["f","m","a"].flatMap(n=>[[n,Cm(n)],["c"+n,Cm(n,1)]])),Fm={id:"why",set:({r:n,v:e,y:t,s:i})=>{let s=[0,n.squat,n.heel,n.pitch+n.heave],r=Math.min(t,3),a=0;for(let o=1;o<=r;o++)a+=s[o];return t===2&&(a-=n.heel),t===3&&(a-=n.pitch),vn(n,Fs(Math.max(1,n.water-n.deep),6),{drop:a,heel:t===2?e.heel*i:0,bow:t===3?e.pitch*i:0,amp:t===3?1.6:.22,flow:t?e.speed/8:0,az:.42,el:.12,at:[0,-22,0],see:470,tall:155})},draw(n,e,{r:t,y:i}){let s=[["Squat",t.squat,Q.squat],["Roll",t.heel,Q.heel],["Pitch and swell",t.pitch+t.heave,Q.heave]],r=t.deep;Mi(n,e,"Her keel at rest");for(let d=0;d<Math.min(i,3);d++){let[u,p,x]=s[d];p<.004||(n.box(108,n.below(r),36,126,n.below(r+p),50,x),(d===i-1||i>4)&&n.tag(126,(n.below(r)+n.below(r+p))/2,50,`${u} ${ce(p)} m`,x),r+=p)}let a=i>=4?t.err:0,o=n.below(t.water-a),l=n.below(t.water),h=t.water-a-r,c=h>=t.need;a&&(n.box(-229,l,-109,229,o,111.4,Q.zoc,.22),n.box(-229,l,111.4,229,o,112,Q.zoc,.6),n.tag(-196,(l+o)/2,112,`Survey error ${ce(a)} m`,Q.zoc)),h>0?(n.box(108,n.below(r),36,126,o,50,i<5?Q.w:c?Q.good:Q.bad),n.tag(108,(n.below(r)+o)/2,50,`${ce(h)} m left`,i<5?Q.w:c?Q.good:Q.bad,2)):n.tag(108,o,50,"She touches",Q.bad,2)}},In=Ru.flatMap((n,e)=>Dv.filter(t=>t.g===e)),Bo=(n,e)=>{let t="#a9b4c0";n.box(-157,e,-130,-127,e+4,130,t);for(let i of[-112,112])for(let s of[-154,-130])n.box(s-3,-40,i-5,s+3,e,i+5,t);for(let i of[-156.5,-127.5])n.box(i-.3,e+4,-130,i+.3,e+6.4,130,"#dfe5ea")},Mc={18:["NOAA, tides and water levels","https://oceanservice.noaa.gov/education/tutorial_tides/tides06_variations.html"],19:["NOAA, spring tides","https://oceanservice.noaa.gov/facts/springtide.html"],20:["NOAA, Los Angeles station 9410660","https://tidesandcurrents.noaa.gov/noaatidepredictions.html?id=9410660"],1:["UK Hydrographic Office, zones of confidence","https://assets.admiralty.co.uk/public/documents/2023-03/CATZOC%20Table.pdf"],2:["NOREL, under-keel clearance paper","https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/373456/Under_Keel_Clearance_paper_May_14_-_FINAL.pdf"],4:["MPA Singapore, Straits of Malacca and Singapore","https://www.mpa.gov.sg/docs/mpalibraries/circulars-and-notices/port-marine-circulars/-pc19-020"],5:["Nautical Institute, The Navigator 26","https://www.nautinst.org/static/9b9942d1-3ad4-41fa-821c778b79ebd07b/26-UKC.pdf"],7:["MCA, MGN 199, interaction","https://www.gov.uk/government/publications/mgn-199-m-amendment-1-danger-of-interaction/mgn-199-m-amendment-1-danger-of-interaction"],8:["Canadian Coast Guard, overhead cables","https://notmar.gc.ca/publications/annual/section-a/a16-en"],9:["Bureau of Meteorology, pressure and tides","https://www.bom.gov.au/australia/tides/about/p3b-barometric.shtml"],10:["Moustafa and Yehia, squat formulas and limits","https://hrcak.srce.hr/file/256646"],11:["Briggs and others, PIANC squat formulas","https://johndfenton.com/Documents/Donau/Briggs10-PIANC-Squat.pdf"],12:["UK Hydrographic Office, safety contour","https://www.admiralty.co.uk/understanding-ecdis-beyond-default-30m-safety-contour"],13:["IHO S-4, vertical clearances","https://iho.int/uploads/user/Services%20and%20Standards/TWCWG/TWCWG7/TWCWG7_2023_6.2_AnnexD_S4_B-380.pdf"],14:["Fresh water allowance","https://shipinspection.eu/fresh-water-allowance-or-fwa/"],15:["Ship squat, usual ship sizes","https://scientificbulletin.upb.ro/static/pdfs/rez1d9_200387.pdf"],16:["Hogging and sagging","https://en.wikipedia.org/wiki/Hogging_and_sagging"],17:["IHO, vertical datums","https://iho.int/uploads/user/Services%20and%20Standards/TWCWG/MISC/TWCWG_Vertical_Datums_v1.0.pdf"]}});var Sc,ie,qt,T,pa,xt,$o,ma,Um,fa,Gi,km,Om,Fv,Bm,Pu,hi,zm,$m,Hm=Yn(()=>{Uo();wr();Sc=Math.random,ie=(n,e,t=1)=>+(Math.round((n+Sc()*(e-n))/t)*t).toFixed(4),qt=n=>n[Math.min(n.length-1,Sc()*n.length|0)],T=n=>(Math.abs(n)<.005?0:n).toFixed(2),pa=Math.PI/180,xt=(n,e={})=>({...vs,fwd:n,aft:n,midP:n,midS:n,heel:0,pitch:0,heave:0,speed:0,tide:0,overTide:.3,width:1,depth:32,...e}),$o=(n,e,t=1)=>e.map(([i,s])=>[n-t*s,`You left out the ${i}.`]),ma=n=>n.map((e,t)=>t?(e<0?"\u2212 ":"+ ")+T(Math.abs(e)):T(e)).join(" "),Um=[0,2,5,10,15,20,30,50],fa=n=>`${String(Math.floor(n+1e-9)).padStart(2,"0")}:00`,Gi=()=>{let n=ie(20,23,.05);return xt(n,{heel:ie(.5,2,.5),pitch:ie(.1,.4,.1),heave:ie(.1,.6,.1),speed:ie(5,10,1)})},km=n=>[["heel",n.heel],["pitch",n.pitch],["heave",n.heave],["squat",n.squat]],Om=(n,e)=>[["Deepest draft",T(n.deep)+" m"],["Heel adds",T(n.heel)+" m"],["Pitch adds",T(n.pitch)+" m"],["Heave adds",T(n.heave)+" m"],[`Squat at ${e.speed} kn`,T(n.squat)+" m"]],Fv=n=>`${ma([n.deep,n.heel,n.pitch,n.heave,n.squat])} = ${T(n.dyn)}`,Bm=n=>{let e=vt(n);for(let t=0;t<9;t++)n.tide=e.tideNeed,e=vt(n);return e},Pu={draft:[()=>{let n=ie(20.5,24,.05),e=[0,0,0,0].map(()=>+(n+ie(-.35,.35,.05)).toFixed(2)),[t,i,s,r]=e,a=Math.max(...e),o=(t+i+s+r)/4;return{set:xt(n,{fwd:t,aft:i,midP:s,midS:r}),w:"hog",say:"You have read all four drafts. Which figure do you use for under-keel clearance?",give:[["Forward",T(t)+" m"],["Aft",T(i)+" m"],["Midships, port",T(s)+" m"],["Midships, starboard",T(r)+" m"]],ask:"Draft to use",unit:"m",ans:a,tol:.004,bad:-1,hide:"all",wrong:[[o,"That is the mean of the four. The deepest part touches first, so the mean is not safe."],[(t+i)/2,"That is the mean of forward and aft. It forgets midships, and it is not the deepest."],[Math.min(...e),"That is the least draft. It is for overhead clearance. Here you need the deepest."]],hint:"Which part of her would touch the sea floor first?",steps:[["Look at the four figures. She is bent and leaning a little, so they differ.",null,"hog"],["Take the greatest one. That part of her is nearest the sea floor.",`Deepest: ${T(a)} m`,"draft"]],why:"Use the deepest of the marks, never the mean."}},()=>{let n=ie(20.5,23.5,.05),e=ie(.2,1,.05)*qt([1,1,-1]),t=+(n+e).toFixed(2);return{set:xt(n,{aft:t,midP:(n+t)/2,midS:(n+t)/2}),w:"trim",say:"How much is she trimmed? Give the figure without a sign.",give:[["Forward",T(n)+" m"],["Aft",T(t)+" m"]],ask:"Trim",unit:"m",ans:Math.abs(e),tol:.004,hide:[],wrong:[[(n+t)/2,"That is the mean draft. Trim is the difference between the two ends."]],hint:"Take one end away from the other.",steps:[["Trim is the difference between the two ends.",`${T(Math.max(t,n))} \u2212 ${T(Math.min(t,n))} = ${T(Math.abs(e))}`,"trim"],[e>0?"The stern is deeper, so she is trimmed by the stern.":"The bow is deeper, so she is trimmed by the head.",null,"trim"]],why:"The deeper end touches first."}},()=>{let n=ie(21,23.5,.05),e=ie(.15,.5,.05)*qt([1,-1]),t=ie(.1,.3,.1);return{set:xt(n,{fwd:+(n-t/2).toFixed(2),aft:+(n+t/2).toFixed(2),midP:+(n+e).toFixed(2),midS:+(n+e).toFixed(2)}),w:"hog",say:"Compare her middle with her ends. How is she bent?",give:[["Forward",T(n-t/2)+" m"],["Aft",T(n+t/2)+" m"],["Midships, both sides",T(n+e)+" m"]],ask:"She is",pick:["Hogging","Sagging","Straight"],ans:e>0?1:0,hide:["lower","higher"],note:e>0?"Her middle is deeper than the mean of her ends, so she sags.":"Her middle is less deep than the mean of her ends, so she hogs.",hint:"First find the mean of forward and aft. Is midships more or less than that?",steps:[["Find the mean of the two ends.",`(${T(n-t/2)} + ${T(n+t/2)}) \xF7 2 = ${T(n)}`,"hog"],[`Midships reads ${T(n+e)} m, ${e>0?"more":"less"} than the ends. Her middle hangs ${e>0?"lower: she sags":"higher: she hogs"}.`,`${T(n+e)} \u2212 ${T(n)} = ${T(e)}`,"hog"]],why:"Sagging makes midships the deepest place. Hogging makes the ends deepest."}}],density:[()=>{let n=ie(20.5,23,.05),e=ie(.3,.5,.01),t=ie(1,1.018,.001),i=xt(n,{fwa:e,rhoThere:t,rhoRead:1.025}),s=vt(i).dens;return{set:i,w:"density",say:"You read the drafts at sea. The berth lies up a river. How much deeper will she sit there?",give:[["Fresh water allowance",T(e)+" m"],["Density at sea","1.025"],["Density in the river",t.toFixed(3)]],ask:"She sits deeper by",unit:"m",ans:s,tol:.011,bad:-1,hide:"all",wrong:[...t>1.0005?[[e,"That is the whole allowance. It is for fresh water, 1.000. This river is only partly fresh."],[e-s,"You took the wrong share. Start from 1.025, not from 1.000."]]:[]],hint:"The allowance is for a change of 0.025. What share of that is the change here?",steps:[["How much does the density change?",`1.025 \u2212 ${t.toFixed(3)} = ${(1.025-t).toFixed(3)}`,"density"],["The allowance is for a change of 0.025. Take the share you need.",`${T(e)} \xD7 ${(1.025-t).toFixed(3)} \xF7 0.025 = ${T(s)}`,"density"]],why:"Less salt means less lift, so she sinks until she pushes away enough water."}},()=>{let n=ie(20.5,22.8,.05),e=ie(.3,.5,.01),t=ie(1,1.015,.001),i=xt(n,{fwa:e,rhoThere:t}),s=vt(i).dens;return{set:i,w:"density",say:"Her deepest draft at sea is known. What will it be in the river?",give:[["Deepest draft at sea",T(n)+" m"],["Fresh water allowance",Math.round(e*1e3)+" mm"],["Density at sea","1.025"],["Density in the river",t.toFixed(3)]],ask:"Draft in the river",unit:"m",ans:n+s,tol:.011,bad:-1,hide:"all",wrong:[[n-s,"You took the change away. Going to fresher water she sinks deeper, so add it."],[n+e,"You added the whole allowance. This water is not wholly fresh."],[n,"That is still her draft at sea."]],hint:"1000 mm is 1 m. Fresher water means a deeper draft.",steps:[["Find the change of draft.",`${T(e)} \xD7 (1.025 \u2212 ${t.toFixed(3)}) \xF7 0.025 = ${T(s)}`,"density"],["The river is fresher, so add it.",`${T(n)} + ${T(s)} = ${T(n+s)}`,"density"]],why:"Sea to river: add. River to sea: take away."}},()=>{let n=ie(21,23.5,.05),e=ie(.3,.5,.01),t=ie(1,1.015,.001),i=xt(n,{fwa:e,rhoRead:t,rhoThere:1.025}),s=-vt(i).dens;return{set:i,w:"density",say:"You read the marks in the dock. What will her draft be when she reaches the sea?",give:[["Deepest draft in the dock",T(n)+" m"],["Fresh water allowance",T(e)+" m"],["Density in the dock",t.toFixed(3)],["Density at sea","1.025"]],ask:"Draft at sea",unit:"m",ans:n-s,tol:.011,bad:-1,hide:"all",wrong:[[n+s,"You added the change. Salt water lifts her, so take it away."],[n-e,"You took the whole allowance. The dock is not wholly fresh."]],hint:"Salt water is heavier. Does she rise or sink?",steps:[["Find the change of draft.",`${T(e)} \xD7 (1.025 \u2212 ${t.toFixed(3)}) \xF7 0.025 = ${T(s)}`,"density"],["The sea is saltier and lifts her, so take it away.",`${T(n)} \u2212 ${T(s)} = ${T(n-s)}`,"density"]],why:"Going out to sea, she rises."}}],heel:[()=>{let n=ie(.5,3.5,.5),e=xt(ie(21,23,.05),{heel:n}),t=vt(e).heel;return{set:e,w:"heel",say:`She leans ${n}\xB0 in a turn. How much deeper is the low edge of her bottom?`,give:[["Beam","65 m"],["Heel",n+"\xB0"]],ask:"Heel adds",unit:"m",ans:t,tol:.015,bad:-1,hide:"all",wrong:[[t*2,"You used the whole beam. She turns about her middle, so only half of it goes down."],[Math.abs(32.5*Math.sin(n)),"Your calculator is set to radians. Set it to degrees."]],hint:"Only half her beam goes down.",steps:[["Half her beam goes down, the other half goes up.","65 \xF7 2 = 32.50","heel"],["Multiply by the sine of the angle.",`32.5 \xD7 sin ${n}\xB0 = ${T(t)}`,"heel"]],why:"On a wide ship one degree costs more than half a metre."}},()=>{let n=ie(20.5,23,.05),e=ie(.5,3,.5),t=xt(n,{heel:e}),i=vt(t).heel;return{set:t,w:"heel",say:"What is her deepest point when she rolls to this angle?",give:[["Deepest draft, upright",T(n)+" m"],["Beam","65 m"],["Greatest roll",e+"\xB0"]],ask:"Deepest point",unit:"m",ans:n+i,tol:.015,bad:-1,hide:"all",wrong:[[n+i*2,"You used the whole beam. Use half."],[n,"That is her draft upright."],[n-i,"You took the heel away. It makes one side deeper, so add it."]],hint:"Find what the heel adds, then add it to the draft.",steps:[["Find what the heel adds.",`65 \xF7 2 \xD7 sin ${e}\xB0 = ${T(i)}`,"heel"],["Add it to her draft.",`${T(n)} + ${T(i)} = ${T(n+i)}`,"heel"]],why:"She does not get heavier, but one edge reaches deeper."}},()=>{let n=ie(.4,1.8,.1),e=Math.asin(n/32.5)/pa;return{set:xt(ie(21,23,.05),{heel:+e.toFixed(3)}),w:"heel",say:`You can spare only ${T(n)} m of water for heel. What is the greatest angle she may lean?`,give:[["Beam","65 m"],["Water to spare for heel",T(n)+" m"]],ask:"Greatest angle",unit:"\xB0",ans:e,tol:.06,bad:1,hide:"all",wrong:[[Math.asin(n/65)/pa,"You used the whole beam. Use half."],[e*pa,"That is in radians. Set the calculator to degrees."]],hint:"Turn the sum round: sine of the angle = metres \xF7 half the beam.",steps:[["Divide the spare water by half the beam. That is the sine of the angle.",`${T(n)} \xF7 32.5 = ${(n/32.5).toFixed(4)}`,"heel"],["Find the angle for that sine.",`sin ${e.toFixed(2)}\xB0 = ${(n/32.5).toFixed(4)}`,"heel"]],why:"If the angle will be more, ask for a slower turn."}}],motion:[()=>{let n=ie(.05,.3,.01),e=190*Math.sin(n*pa);return{set:xt(ie(21,23,.05),{pitch:e}),w:"pitch",say:`On the bar she pitches ${n.toFixed(2)}\xB0. How much deeper does her bow go?`,give:[["Length","380 m"],["Pitch",n.toFixed(2)+"\xB0"]],ask:"Pitch adds",unit:"m",ans:e,tol:.015,bad:-1,hide:"all",wrong:[[e*2,"You used her whole length. She turns about her middle, so use half."],[Math.abs(190*Math.sin(n)),"Your calculator is set to radians. Set it to degrees."]],hint:"It is the heel sum again, with half her length in place of half her beam.",steps:[["Half her length goes down.","380 \xF7 2 = 190.00","pitch"],["Multiply by the sine of the angle.",`190 \xD7 sin ${n.toFixed(2)}\xB0 = ${T(e)}`,"pitch"]],why:"She is long, so an angle too small to notice still costs water."}},()=>{let n=ie(20.5,23,.05),e=ie(.1,.6,.05),t=ie(.2,.9,.05);return{set:xt(n,{pitch:e,heave:t}),w:"heave",say:"She crosses the bar in a swell. How deep does her bow reach?",give:[["Deepest draft",T(n)+" m"],["Pitch adds",T(e)+" m"],["Heave adds",T(t)+" m"]],ask:"Deepest point",unit:"m",ans:n+e+t,tol:.011,bad:-1,hide:"all",wrong:$o(n+e+t,[["pitch",e],["heave",t]]),hint:"They can come at the same moment. Count both.",steps:[["Pitch drops one end.",`${T(n)} + ${T(e)} = ${T(n+e)}`,"pitch"],["Heave drops the whole ship. Add it too.",`${T(n+e)} + ${T(t)} = ${T(n+e+t)}`,"heave"]],why:"Add them as if they come together. That is the safe side."}}],squat:[()=>{let n=ie(5,12,.5),e=ie(.7,.85,.01),t=e*n*n/100;return{set:xt(ie(21,23,.05),{speed:n,cb:e,heave:0}),over:i=>({squat:i.open}),w:"squat",say:"Use the quick rule for open water: Cb \xD7 speed\xB2 \xF7 100. How much does she squat?",give:[["Block coefficient, Cb",e.toFixed(2)],["Speed through the water",n+" kn"]],ask:"Squat",unit:"m",ans:t,tol:.011,bad:-1,hide:"all",wrong:[[e*n/100,"You forgot to square the speed."],[n*n/100,"You forgot the block coefficient."],[2*t,"That is the rule for confined water, \xF7 50. This is open water."],[e*2*n/100,"You doubled the speed. Squared means speed \xD7 speed."]],hint:"Speed \xD7 speed first.",steps:[["Multiply the speed by itself.",`${n} \xD7 ${n} = ${+(n*n).toFixed(2)}`,"squat"],["Multiply by the block coefficient and divide by 100.",`${e.toFixed(2)} \xD7 ${+(n*n).toFixed(2)} \xF7 100 = ${T(t)}`,"squat"]],why:"The quick rule is a check. Your own ship\u2019s squat table comes first."}},()=>{let n=qt([8,10,12]),e=ie(.75,.84,.01),t=e*n*n/100;return{set:xt(ie(21,23,.05),{speed:n,cb:e}),over:i=>({squat:i.open}),w:"squat",say:`At ${n} knots she squats ${T(t)} m. The pilot slows to ${n/2} knots. What is the squat now? Use the rule that it grows with speed\xB2.`,give:[["Before",`${n} kn, ${T(t)} m`],["Now",n/2+" kn"]],ask:"Squat now",unit:"m",ans:t/4,tol:.011,bad:-1,hide:"all",after:{speed:n/2},wrong:[[t/2,"You halved it. Half the speed gives a quarter of the squat, not half."]],hint:"Half \xD7 half = ?",steps:[["Squat grows with speed \xD7 speed. Half the speed gives half \xD7 half.","1 \xF7 2 \xD7 1 \xF7 2 = 0.25","squat"],["So take a quarter.",`${T(t)} \xF7 4 = ${T(t/4)}`,"squat"]],why:"Slowing down is the quickest way to win water."}},()=>{let n=ie(.2,.8,.05),e=ie(.74,.84,.01),t=Math.sqrt(100*n/e);return{set:xt(ie(21,23,.05),{speed:+t.toFixed(3),cb:e}),over:i=>({squat:i.open}),w:"squat",say:`You can spare only ${T(n)} m for squat. How fast may she go? Use Cb \xD7 speed\xB2 \xF7 100.`,give:[["Block coefficient, Cb",e.toFixed(2)],["Water to spare for squat",T(n)+" m"]],ask:"Greatest speed",unit:"kn",ans:t,tol:.11,bad:1,hide:"all",wrong:[[100*n/e,"That is the speed squared. Take the square root."],[Math.sqrt(50*n/e),"You used \xF7 50. That is for confined water."]],hint:"Turn the rule round: speed\xB2 = 100 \xD7 squat \xF7 Cb.",steps:[["Turn the rule round to find speed squared.",`100 \xD7 ${T(n)} \xF7 ${e.toFixed(2)} = ${(100*n/e).toFixed(1)}`,"squat"],["Take the square root.",`\u221A(${(100*n/e).toFixed(1)}) = ${t.toFixed(2)}`,"squat"]],why:"Round the speed down, never up."}},()=>{let n=ie(4,8,.5),e=ie(.72,.84,.01),t=e*n*n/50;return{set:xt(ie(21,23,.05),{speed:n,cb:e,width:.2}),over:i=>({squat:e*n*n/50}),w:"squat",say:"She enters a narrow canal. Use the quick rule for confined water: Cb \xD7 speed\xB2 \xF7 50. How much does she squat?",give:[["Block coefficient, Cb",e.toFixed(2)],["Speed through the water",n+" kn"]],ask:"Squat",unit:"m",ans:t,tol:.011,bad:-1,hide:"all",lock:1,wrong:[[t/2,"That is the rule for open water, \xF7 100. In a canal she squats about twice as much."],[e*n/50,"You forgot to square the speed."]],hint:"Same rule, but divide by 50.",steps:[["Multiply the speed by itself.",`${n} \xD7 ${n} = ${+(n*n).toFixed(2)}`,"squat"],["In confined water divide by 50, not 100.",`${e.toFixed(2)} \xD7 ${+(n*n).toFixed(2)} \xF7 50 = ${T(t)}`,"squat"]],why:"The banks leave the water less room, so it runs faster and she sinks more."}}],banks:[()=>{let n=ie(.65,.85,.01),e=tl(n,65)*1852;return{set:xt(ie(21,23,.05),{cb:n}),w:"influence",say:"How wide is her width of influence? Use (7.7 + 20 \xD7 (1 \u2212 Cb)\xB2) \xD7 beam.",give:[["Block coefficient, Cb",n.toFixed(2)],["Beam","65 m"]],ask:"Width of influence",unit:"m",ans:e,tol:3,bad:-1,hide:"all",wrong:[[7.7*65,"You left out the part with Cb."],[(7.7+20*(1-n))*65,"You forgot to square (1 \u2212 Cb)."]],hint:"Work from the inside: 1 \u2212 Cb, then square it.",steps:[["Start inside the bracket and square it.",`(1 \u2212 ${n.toFixed(2)}) \xD7 (1 \u2212 ${n.toFixed(2)}) = ${((1-n)**2).toFixed(4)}`,"influence"],["Multiply by 20 and add 7.7.",`7.7 + 20 \xD7 ${((1-n)**2).toFixed(4)} = ${(7.7+20*(1-n)**2).toFixed(3)}`,"influence"],["Multiply by her beam.",`${(7.7+20*(1-n)**2).toFixed(3)} \xD7 65 = ${e.toFixed(0)}`,"influence"]],why:"Any bank inside this width makes her squat more."}},()=>{let n=ie(.7,.85,.01),e=tl(n,65)*1852,t=qt([ie(200,420,10),ie(200,420,10),ie(660,900,10)]);return{set:xt(ie(21,23,.05),{cb:n,width:t/1852}),w:"influence",say:"She comes into a channel. Do the banks count for squat?",give:[["Width between the banks",t+" m"],["Her width of influence",e.toFixed(0)+" m"]],ask:"This is",pick:["Open water","Confined water"],ans:t<e?1:0,hide:"all",note:t<e?"The banks are inside her width of influence, so the water is confined.":"The banks are outside her width of influence, so for squat this is open water.",hint:"Are the banks inside or outside the water she moves?",steps:[["Compare the two widths.",`Banks ${t} m, influence ${e.toFixed(0)} m`,"influence"],[t<e?"The banks are closer. The water has less room, so it is confined.":"The banks are farther out. The water has room, so it counts as open.",null,"influence"]],why:"Confined water about doubles the quick rule for squat."}},()=>{let n=ie(20.5,23,.1),e=ie(220,500,10),t=ie(25,30,.5),i=xt(n,{width:e/1852,depth:t}),s=65*n/(e*t)*100;return{set:i,w:"blockage",say:"How much of the canal does she fill? Give the blockage in per cent.",give:[["Beam","65 m"],["Draft",T(n)+" m"],["Width of the canal",e+" m"],["Depth of water",T(t)+" m"]],ask:"Blockage",unit:"%",ans:s,tol:.25,bad:-1,hide:["Ship "+s.toFixed(1)+"%"],wrong:[[s/100,"That is the fraction. Multiply by 100 for per cent."],[65/e*100,"You compared only the widths. Use the areas: width \xD7 depth."],[n/t*100,"You compared only the depths. Use the areas: width \xD7 depth."]],hint:"Area of the ship \xF7 area of the water.",steps:[["Area of the ship under water: beam \xD7 draft.",`65 \xD7 ${T(n)} = ${(65*n).toFixed(0)}`,"blockage"],["Area of the canal: width \xD7 depth.",`${e} \xD7 ${T(t)} = ${(e*t).toFixed(0)}`,"blockage"],["Divide, then multiply by 100.",`${(65*n).toFixed(0)} \xF7 ${(e*t).toFixed(0)} \xD7 100 = ${s.toFixed(1)}`,"blockage"]],why:"The more she fills, the faster the water must run past her."}}],water:[()=>{let n=ie(24,34,.1),e=ie(.5,4.5,.1)*qt([1,1,1,-.2]),t=+e.toFixed(1);return{set:xt(22,{depth:n,tide:t}),w:"tide",say:"How much water is there over the shoal now?",give:[["Charted depth",T(n)+" m"],["Height of tide",(t<0?"\u2212":"")+T(Math.abs(t))+" m"]],ask:"Depth of water",unit:"m",ans:n+t,tol:.011,bad:1,hide:[],wrong:[[n-t,t<0?"The tide is below chart datum here, so take it away.":"You took the tide away. It stands on top of the charted depth, so add it."],[n,"That is only the charted depth. Count the tide."]],hint:t<0?"The minus sign means the sea is below chart datum.":"The chart measures down from datum. The tide stands above it.",steps:[["The chart gives the depth below chart datum.",`Charted ${T(n)} m`,"depth"],[t<0?"The sea is below datum, so take it away.":"The tide stands on top. Add it.",`${T(n)} ${t<0?"\u2212":"+"} ${T(Math.abs(t))} = ${T(n+t)}`,"tide"]],why:"Depth of water = charted depth + height of tide."}},()=>{let n=ie(25,34,.1),e=ie(.5,4,.1),t=ie(.3,1.5,.1);return{set:xt(22,{depth:n,tide:e,silt:t}),w:"silt",say:"The port says mud has settled since the survey. How much water is there now?",give:[["Charted depth",T(n)+" m"],["Silting",T(t)+" m"],["Height of tide",T(e)+" m"]],ask:"Depth of water",unit:"m",ans:n-t+e,tol:.011,bad:1,hide:[],wrong:[[n+t+e,"You added the silting. Mud makes the water less deep, so take it away."],[n+e,"You left out the silting."],[n-t,"You left out the tide."]],hint:"The floor has come up. Is there more water or less?",steps:[["The mud lifts the floor. Take it off the charted depth.",`${T(n)} \u2212 ${T(t)} = ${T(n-t)}`,"silt"],["Add the tide.",`${T(n-t)} + ${T(e)} = ${T(n-t+e)}`,"tide"]],why:"Ask for the latest sounding. The chart may be years old."}},()=>{let n=ie(25,34,.1),e=ie(.5,4,.1),t=qt([ie(1023,1043,1),ie(983,1003,1)]),i=(1013-t)/100;return{set:xt(22,{depth:n,tide:e,press:t}),w:"pressure",say:"Correct the depth of water for air pressure. Take 1 cm for each hPa from 1013.",give:[["Charted depth",T(n)+" m"],["Height of tide",T(e)+" m"],["Air pressure",t+" hPa"]],ask:"Depth of water",unit:"m",ans:n+e+i,tol:.011,bad:1,hide:["0."+T(Math.abs(i)).slice(2)],wrong:[[n+e-i,"Right size, wrong way. High pressure presses the sea down, low pressure lets it rise."],[n+e,"You left out the pressure."],[n+e+i*10,"That is 10 cm for each hPa. It is 1 cm."]],hint:t>1013?"High pressure presses the sea down.":"Low pressure lets the sea rise.",steps:[["Charted depth and tide first.",`${T(n)} + ${T(e)} = ${T(n+e)}`,"tide"],["How far is the pressure from 1013? Each hPa is 1 cm.",`(1013 \u2212 ${t}) \xF7 100 = ${T(i).replace("-","\u2212")}`,"pressure"],[i<0?"It is high, so there is less water.":"It is low, so there is more water.",`${T(n+e)} ${i<0?"\u2212":"+"} ${T(Math.abs(i))} = ${T(n+e+i)}`,"pressure"]],why:"It is small, but high pressure works against you."}}],dynamic:[()=>{let n=Gi(),e=vt(n),t=km(e);return{set:n,w:"dynamic",say:"She is under way in a swell. What is her greatest dynamic draft?",give:Om(e,n),ask:"Dynamic draft",unit:"m",ans:e.dyn,tol:.03,bad:-1,hide:[T(e.dyn)],wrong:[...$o(e.dyn,t),[e.deep,"That is her draft lying still. She is moving."]],hint:"Add everything that pushes her down.",steps:[["Start from her deepest draft.",`Draft ${T(e.deep)} m`,"draft"],["Add heel and pitch.",`${ma([e.deep,e.heel,e.pitch])} = ${T(e.deep+e.heel+e.pitch)}`,"dynamic"],["Add heave and squat.",`${ma([e.deep+e.heel+e.pitch,e.heave,e.squat])} = ${T(e.dyn)}`,"dynamic"]],why:"Added as if all came at once. That is the safe side."}},()=>{let n=Gi(),e=n.heel;n.heave=0;let t=vt(n);return{set:n,w:"dynamic",say:"Work out the heel yourself, then find her greatest dynamic draft.",give:[["Deepest draft",T(t.deep)+" m"],["Beam","65 m"],["Heel",e+"\xB0"],["Pitch adds",T(t.pitch)+" m"],[`Squat at ${n.speed} kn`,T(t.squat)+" m"]],ask:"Dynamic draft",unit:"m",ans:t.dyn,tol:.03,bad:-1,hide:[T(t.dyn),"Heel "+T(t.heel)],wrong:[[t.dyn+t.heel,"You used the whole beam for the heel. Use half."],...$o(t.dyn,[["heel",t.heel],["pitch",t.pitch],["squat",t.squat]])],hint:"Heel adds half the beam \xD7 sine of the angle.",steps:[["Find what the heel adds.",`65 \xF7 2 \xD7 sin ${e}\xB0 = ${T(t.heel)}`,"heel"],["Add all the parts.",`${ma([t.deep,t.heel,t.pitch,t.squat])} = ${T(t.dyn)}`,"dynamic"]],why:"The parts are small one by one. Together they are more than a metre."}}],ukc:[()=>{let n=Gi(),e=vt(n);return n.tide=ie(.5,3,.1),n.depth=+(Math.round((e.dyn+ie(1,5,.1)-n.tide)*10)/10).toFixed(1),e=vt(n),{set:n,w:"ukc",sim:"run",say:"What is her under-keel clearance over the shoal?",give:[["Charted depth",T(n.depth)+" m"],["Height of tide",T(n.tide)+" m"],...Om(e,n)],ask:"Under-keel clearance",unit:"m",ans:e.ukc,tol:.03,bad:1,hide:[T(e.ukc)],wrong:[[e.water-e.deep,"That is for a ship lying still. Take off the heel, pitch, heave and squat too."],[e.ukc-n.tide,"You left out the tide."],...$o(e.ukc,km(e),-1)],hint:"Water there, less the water she needs.",steps:[["Water there: charted depth and tide.",`${T(n.depth)} + ${T(n.tide)} = ${T(e.water)}`,"tide"],["Water she needs: her greatest dynamic draft.",Fv(e),"dynamic"],["Take one from the other.",`${T(e.water)} \u2212 ${T(e.dyn)} = ${T(e.ukc)}`,"ukc"]],why:"Every clearance sum is this one: water there \u2212 water she needs."}},()=>{let n=ie(20.5,23,.05),e=ie(.3,.5,.05),t=ie(1,1.015,.005),i=xt(n,{fwa:e,rhoThere:t,speed:ie(4,8,1),tide:ie(1,4,.1)}),s=vt(i);return i.depth=+(Math.round((s.dyn+ie(1,4,.1)-i.tide)*10)/10).toFixed(1),s=vt(i),{set:i,w:"ukc",sim:"run",say:"The bar is in the river mouth, where the water is less salt. Find the under-keel clearance on it.",give:[["Deepest draft at sea, 1.025",T(n)+" m"],["Fresh water allowance",T(e)+" m"],["Density on the bar",t.toFixed(3)],[`Squat at ${i.speed} kn`,T(s.squat)+" m"],["Charted depth",T(i.depth)+" m"],["Height of tide",T(i.tide)+" m"]],ask:"Under-keel clearance",unit:"m",ans:s.ukc,tol:.03,bad:1,hide:[T(s.ukc)],wrong:[[s.ukc+s.dens,"You left out the density. She sinks deeper in fresher water."],[s.ukc+2*s.dens,"You took the density the wrong way. She sinks deeper here."],[s.ukc+s.squat,"You left out the squat."],[s.ukc-i.tide,"You left out the tide."]],hint:"Density first: how much deeper does she sit?",steps:[["Find the change for density.",`${T(e)} \xD7 (1.025 \u2212 ${t.toFixed(3)}) \xF7 0.025 = ${T(s.dens)}`,"density"],["Add it and the squat to her draft.",`${ma([n,s.dens,s.squat])} = ${T(s.dyn)}`,"dynamic"],["Take that from the water there.",`${T(i.depth)} + ${T(i.tide)} \u2212 ${T(s.dyn)} = ${T(s.ukc)}`,"ukc"]],why:"Draft marks read at sea are not her draft in the river."}}],need:[()=>{let n=ie(20,24,.1),e=qt([0,3.5,ie(1,1.8,.1)]),t=xt(n,{local:e,depth:30}),i=vt(t);return{set:t,w:"minimum",say:"The company asks for 10% of the draft and never under 1 m. How much must you keep under her?",give:[["Deepest draft",T(n)+" m"],["Local rule here",e?T(e)+" m":"None"]],ask:"Required clearance",unit:"m",ans:i.need,tol:.011,bad:-1,hide:"all",wrong:[...e>i.rule?[[i.rule,"That is the company\u2019s figure. The local rule asks for more, and it counts."]]:e?[[e,"That is the local rule. The company asks for more, so keep the larger."]]:[],...e?[[e+i.rule,"Do not add the rules. Keep the larger one."]]:[],[1,"1 m is only the least. 10% of this draft is more."]],hint:"Work out each rule, then keep the largest.",steps:[["Take 10% of the draft.",`${T(n)} \xD7 10 \xF7 100 = ${T(i.rule)}`,"minimum"],[e?"Compare it with the local rule and keep the larger.":"It is more than 1 m, and there is no local rule. So it stands.",e?`Local ${T(e)} m, company ${T(i.rule)} m: keep ${T(i.need)} m`:`Keep ${T(i.need)} m`,"minimum"]],why:"When two rules apply, keep the one that asks for more water."}},()=>{let n=Gi(),e=vt(n);n.tide=ie(.5,3,.1);let t=qt([ie(.4,1.4,.1),ie(-1.2,-.3,.1)]);n.depth=+(Math.round((e.dyn+e.need+t-n.tide)*10)/10).toFixed(1),e=vt(n);let i=e.ukc>=e.need;return{set:n,w:"minimum",sim:"run",say:"May she cross now? The company asks for 10% of the draft.",give:[["Depth of water",T(e.water)+" m"],["Greatest dynamic draft",T(e.dyn)+" m"],["Deepest draft",T(e.deep)+" m"]],ask:"Your decision",pick:["Yes, there is enough","No, wait for more water"],ans:i?0:1,hide:"all",note:`She has ${T(e.ukc)} m and must keep ${T(e.need)} m.`,hint:"Find what is left, then what she must keep.",steps:[["What is left under her?",`${T(e.water)} \u2212 ${T(e.dyn)} = ${T(e.ukc)}`,"ukc"],["What must she keep?",`${T(e.deep)} \xD7 10 \xF7 100 = ${T(e.need)}`,"minimum"],[i?"She has more than she must keep. She may cross.":"She has less than she must keep. Water under her is not enough by itself.",`${T(e.ukc)} against ${T(e.need)}`,"minimum"]],why:"\u201CShe floats\u201D is not the test. She must also keep the required clearance."}}],tide:[()=>{let n=Gi(),e=vt(n);n.depth=+(Math.round((e.dyn+e.need-ie(.6,3,.1))*10)/10).toFixed(1),e=Bm(n);let t=e.tideNeed;return{set:{...n,tide:0},w:"minimum",sim:"run",after:{tide:+Math.max(0,t).toFixed(2)},say:"At this draft she cannot cross at chart datum. What is the least height of tide she needs?",give:[["Greatest dynamic draft",T(e.dyn)+" m"],["Required clearance",T(e.need)+" m"],["Charted depth",T(n.depth)+" m"]],ask:"Least height of tide",unit:"m",ans:t,tol:.03,bad:-1,hide:"all",wrong:[[t-e.need,"With that she would only just float. Add the required clearance."],[t-2*e.need,"You took the clearance away. She needs it on top of her draft."]],hint:"How much water must there be in all? How much does the chart give?",steps:[["How much water does she need in all?",`${T(e.dyn)} + ${T(e.need)} = ${T(e.dyn+e.need)}`,"minimum"],["The chart gives part of it. The tide must bring the rest.",`${T(e.dyn+e.need)} \u2212 ${T(n.depth)} = ${T(t)}`,"tide"]],why:"Work backwards from what she needs, then look in the tide table."}},()=>{let n,e,t,i;do n=Gi(),e=vt(n),n.depth=+(Math.round((e.dyn+e.need-ie(.7,2.1,.1))*10)/10).toFixed(1),n.tide=0,e=Bm(n),t=[7,8,9,10,11],i=t.findIndex(r=>Nn(r)>=e.tideNeed+.04);while(i<1||Nn(t[i-1])>e.tideNeed-.04);let s=e.tideNeed;return{set:{...n,hour:7},w:"window",hours:1,say:"The tide is rising. Which is the first of these hours when she may cross?",give:[["Least height of tide she needs",T(s)+" m"],...t.map(r=>["Tide at "+fa(r),T(Nn(r))+" m"])],ask:"First safe hour",pick:t.map(fa),ans:i,hide:"all",note:`At ${fa(t[i-1])} the tide is ${T(Nn(t[i-1]))} m, too little. At ${fa(t[i])} it is ${T(Nn(t[i]))} m, enough for the ${T(s)} m she needs.`,hint:"Go down the list and stop at the first height that is enough.",steps:[["One hour before, the tide is still short.",`${fa(t[i-1])}: ${T(Nn(t[i-1]))} m against ${T(s)} m`,"window"],["Here it is enough for the first time.",`${fa(t[i])}: ${T(Nn(t[i]))} m against ${T(s)} m`,"window"]],why:"Cross on the rising tide. If she touches, the water is still coming."}}],zoc:[()=>{let n=qt(["A1","A2","B","C"]),e=ie(24,40,.1),t=nl(n,e),i=mn[n];return{set:xt(ie(20.5,22.5,.05),{zoc:n,depth:e}),w:"catzoc",say:`The shoal lies in zone ${n}. How far may the charted depth be wrong?`,give:[["Charted depth",T(e)+" m"],["Zone "+n,`\xB1 ${i.a.toFixed(1)} m and ${i.b*100}% of the depth`]],ask:"Depth error, plus or minus",unit:"m",ans:t,tol:.011,bad:-1,hide:"all",wrong:[[i.a,"That is only the fixed part. Add the per cent of the depth."],[i.b*e,"That is only the per cent part. Add the fixed part."],[i.a+i.b*10*e,"Check the per cent: 1% is 0.01."]],hint:"Two parts: one fixed, one a per cent of the depth.",steps:[["Take the per cent of the depth.",`${T(e)} \xD7 ${i.b*100} \xF7 100 = ${T(i.b*e)}`,"catzoc"],["Add the fixed part.",`${i.a.toFixed(1)} + ${T(i.b*e)} = ${T(t)}`,"catzoc"]],why:"The true floor may lie anywhere in the band. Plan for the top of it."}},()=>{let n=qt(["A1","A2","B","C"]),e=Gi();e.zoc=n,e.tide=ie(.5,3,.1);let t=vt(e);return e.depth=+(Math.round((t.dyn+ie(n==="C"?4.5:3,6,.1)-e.tide)*10)/10).toFixed(1),t=vt(e),{set:e,w:"catzoc",sim:"worst",say:"If the survey is as wrong as its zone allows, how much is left under her?",give:[["Under-keel clearance",T(t.ukc)+" m"],["Zone",n],["Depth error",`\xB1 ${T(t.err)} m`]],ask:"Clearance at the worst",unit:"m",ans:t.worst,tol:.011,bad:1,hide:[T(t.worst)],wrong:[[t.ukc+t.err,"You added the error. At the worst the floor is higher, so there is less water."],[t.ukc,"That trusts the chart fully. Take the error off."]],hint:"At the worst, is the floor higher or lower than charted?",steps:[["By the chart she has this much.",`Clearance ${T(t.ukc)} m`,"ukc"],["At the worst the floor stands higher by the whole error.",`${T(t.ukc)} \u2212 ${T(t.err)} = ${T(t.worst)}`,"catzoc"]],why:"This is the figure to compare with the required clearance."}},()=>{let n=qt(["A1","A2","B","C"]),e=Gi();e.zoc=n,e.tide=ie(.5,3,.1);let t=vt(e),i=qt([0,1,2]),s=nl(n,e.depth);return e.depth=+(Math.round((t.dyn+t.need-e.tide+(i===0?-ie(.3,1,.1):i===1?s*.5:s+ie(.4,1.2,.1)))*10)/10).toFixed(1),t=vt(e),i=t.ukc<t.need?0:t.worst<t.need?1:2,{set:e,w:"catzoc",sim:"worst",say:"May she cross? Think of the survey too.",give:[["Under-keel clearance",T(t.ukc)+" m"],["Required clearance",T(t.need)+" m"],["Zone "+n+", depth error",`\xB1 ${T(t.err)} m`]],ask:"Your decision",pick:["No, not enough water","Only after a risk assessment","Yes"],ans:i,hide:"all",note:`She has ${T(t.ukc)} m by the chart and ${T(t.worst)} m at the worst. She must keep ${T(t.need)} m.`,hint:"Compare twice: by the chart, and with the error taken off.",steps:[["By the chart: is there enough?",`${T(t.ukc)} against ${T(t.need)}`,"ukc"],["With the error taken off: still enough?",`${T(t.ukc)} \u2212 ${T(t.err)} = ${T(t.worst)}`,"catzoc"],[["Even by the chart it is too little. She may not cross.","Enough by the chart, but not at the worst. It needs a risk assessment first.","Enough even at the worst. She may cross."][i],null,"catzoc"]],why:"Enough on paper is not always enough in the water."}}],contour:[()=>{let n=Gi();n.zoc="U",n.tide=ie(0,4,.1);let e=vt(n),t=e.dyn+e.need-n.tide;Math.abs(t-Math.round(t))<.06&&(n.tide=+(n.tide+.3).toFixed(1),e=vt(n),t=e.dyn+e.need-n.tide);let i=Math.ceil(t);return{set:n,w:"contour",split:1,chart:1,say:"What do you type in the ECDIS as safety contour? Give a whole metre. Leave the survey error out this time.",give:[["Greatest dynamic draft",T(e.dyn)+" m"],["Required clearance",T(e.need)+" m"],["Height of tide",T(n.tide)+" m"]],ask:"Safety contour setting",unit:"m",ans:i,tol:.001,bad:-1,hide:"all",wrong:[[i-1,"You rounded down. Round up, or water that is too shallow counts as safe."],[Math.ceil(e.dyn-n.tide),"You left out the required clearance."],[Math.ceil(e.dyn+e.need),"You left out the tide. That is safe, but it closes water she could use."],[Math.ceil(e.dyn+e.need+n.tide),"You added the tide. The tide helps her, so take it away."]],hint:"Water she needs, less the tide. Then round up.",steps:[["How much water does she need?",`${T(e.dyn)} + ${T(e.need)} = ${T(e.dyn+e.need)}`,"contour"],["The tide gives part of it. The chart must give the rest.",`${T(e.dyn+e.need)} \u2212 ${T(n.tide)} = ${T(t)}`,"contour"],["Round up to a whole metre.",`Set ${i} m`,"contour"]],why:"Chart depths leave the tide out. So take the tide off what she needs."}},()=>{let n=qt([ie(11,14),ie(16,19),ie(21,29),ie(21,29),ie(31,40)]),e=il(n,Um),t=Um.filter(i=>i>=10);return{set:xt(22,{zoc:"U"}),w:"contour",split:1,chart:n,say:`You set the safety contour to ${n} m. This chart has contours at 10, 15, 20, 30 and 50 m only. Which one does the ECDIS make the safety contour?`,give:[["Your setting",n+" m"]],ask:"The ECDIS uses",pick:t.map(i=>i+" m"),ans:t.indexOf(e),hide:"all",note:`There is no ${n} m contour, so it takes the next deeper one, ${e} m.`,hint:"It never takes a shallower one.",steps:[[`There is no ${n} m contour in this chart.`,"10, 15, 20, 30, 50 m","contour"],["The ECDIS takes the next deeper one.",`${n} m becomes ${e} m`,"contour"]],why:"So the alarm may sound over water she could use. The black soundings tell you more."}}],overhead:[()=>{let n=ie(58,70,.5),e=ie(10,16,.1),t=ie(20,23,.1);return{set:xt(t,{high:n,lightDraft:e,depth:40}),w:"airdraft",say:"She will be at different drafts on the way. What is her greatest air draft?",give:[["Highest point above the keel",T(n)+" m"],["Greatest draft",T(t)+" m"],["Least draft",T(e)+" m"]],ask:"Greatest air draft",unit:"m",ans:n-e,tol:.011,bad:-1,hide:["Air draft "+T(n-e)],wrong:[[n-t,"You used the greatest draft. She stands highest when she is lightest."],[n+e,"You added the draft. That part is under water, so take it away."],[n,"That is measured from the keel. Take off the part under water."]],hint:"When does her mast stand highest: loaded or light?",steps:[["She stands highest at her least draft.",`Use ${T(e)} m`,"airdraft"],["Take the part under water away.",`${T(n)} \u2212 ${T(e)} = ${T(n-e)}`,"airdraft"]],why:"Under the keel use the greatest draft. Overhead use the least."}},()=>{let n=ie(40,60,.5),e=ie(2,6,.1),t=ie(0,e-.4,.1);return{set:xt(22,{charted:n,hat:e,overTide:t,lightDraft:22,high:62}),w:"hat",say:"The chart measures the bridge from HAT, the highest tide. How much room is there now?",give:[["Bridge on the chart, above HAT",T(n)+" m"],["HAT",T(e)+" m"],["Height of tide now",T(t)+" m"]],ask:"Room under the bridge now",unit:"m",ans:n+e-t,tol:.011,bad:1,hide:["Now "+T(n+e-t)],wrong:[[n-e+t,"Right parts, wrong way. The sea is below HAT now, so there is more room, not less."],[n-t,"You measured from chart datum. This bridge is measured from HAT."],[n+e+t,"You added the tide. A higher tide leaves less room."],[n,"That is the room at HAT. The sea is lower now."]],hint:"How far is the sea below HAT now?",steps:[["How far is the sea below HAT?",`${T(e)} \u2212 ${T(t)} = ${T(e-t)}`,"hat"],["That much is added to the height on the chart.",`${T(n)} + ${T(e-t)} = ${T(n+e-t)}`,"hat"]],why:"Check which level the chart uses. It is not always HAT."}},()=>{let n=ie(60,68,.5),e=ie(18,23,.1),t=ie(2,5,.1),i=ie(0,t-.4,.1),s=ie(.1,.4,.1),r=ie(.1,.5,.1),a=xt(Math.max(20,e),{high:n,lightDraft:e,hat:t,overTide:i,pitch:s,heave:r,margin:2});a.charted=Math.max(35,Math.round((n-e+s+r-t+i+qt([ie(3,9,.5),ie(3,9,.5),ie(-1.5,1,.5)]))*2)/2);let o=Zn(a);return{set:a,w:"overhead",sim:"pass",say:"How much is left between her mast and the bridge?",give:[["Room under the bridge now",T(o.room)+" m"],["Air draft",T(o.air)+" m"],["Pitch and heave lift the mast",T(o.rise)+" m"]],ask:"Overhead clearance",unit:"m",neg:1,ans:o.clear,tol:.011,bad:1,hide:[T(o.clear+o.rise)],wrong:[[o.clear+o.rise,"You left out pitch and heave. They lift the mast."],[o.clear+2*o.rise,"You added pitch and heave. They lift the mast, so there is less room."],[-o.clear,"Right size, wrong sign. A minus sign means she would hit it."]],hint:"Room, less her height, less the motion. It may come out below zero.",steps:[["Take her air draft from the room.",`${T(o.room)} \u2212 ${T(o.air)} = ${T(o.room-o.air)}`,"overhead"],["Pitch and heave lift the mast. Take that off too.",`${T(o.room-o.air)} \u2212 ${T(o.rise)} = ${T(o.clear).replace("-","\u2212")}`,"overhead"]],why:o.clear<=0?"Below zero: she would hit it. Do not proceed.":"Compare this with the margin you must keep."}},()=>{let n=ie(60,68,.5),e=ie(18,23,.1),t=ie(3,6,.1),i=ie(2,4,.5),s=xt(Math.max(20,e),{high:n,lightDraft:e,hat:t,margin:i,pitch:0,heave:0}),r=ie(.5,t-.4,.1);s.charted=+(n-e+i+r-t).toFixed(1),s.overTide=r;let a=Zn(s);return{set:s,w:"overhead",sim:"pass",say:"What is the highest tide at which she may still pass under the bridge?",give:[["Bridge on the chart, above HAT",T(s.charted)+" m"],["HAT",T(t)+" m"],["Air draft",T(a.air)+" m"],["Margin to keep",T(i)+" m"]],ask:"Highest tide",unit:"m",ans:a.tideMax,tol:.011,bad:1,hide:"all",wrong:[[r+i,"You left out the margin."],[r-t,"You left out HAT. The bridge is measured from there."]],hint:"How high is the bridge above chart datum?",steps:[["Height of the bridge above chart datum.",`${T(s.charted)} + ${T(t)} = ${T(s.charted+t)}`,"hat"],["Take off her air draft and the margin.",`${T(s.charted+t)} \u2212 ${T(a.air)} \u2212 ${T(i)} = ${T(r)}`,"overhead"]],why:"Under the keel you wait for high water. Overhead you may have to wait for low water."}}],cable:[()=>{let n=ie(58,66,.5),e=ie(16,23,.1),t=ie(2,5,.1),i=ie(0,t-.4,.1),s=ie(4,9,.5),r=xt(Math.max(20,e),{high:n,lightDraft:e,hat:t,overTide:i,safe:s,pitch:0,heave:0});r.charted=Math.max(36,Math.round((n-e-t+i+s+qt([ie(1,6,.5),ie(-3,-.5,.5)]))*2)/2);let a=Zn(r),o=a.clear-s;return{set:r,w:"cable",sim:"wire",say:"May she pass under the power cable? The authority says how far to keep below it.",give:[["Room under the cable now",T(a.room)+" m"],["Air draft",T(a.air)+" m"],["Keep below the cable",T(s)+" m"]],ask:"Your decision",pick:["Yes","No"],ans:o>=0?0:1,hide:"all",note:`There are ${T(a.clear)} m between mast and cable. She must keep ${T(s)} m.`,hint:"It is not enough to miss the cable.",steps:[["How far is her mast below the cable?",`${T(a.room)} \u2212 ${T(a.air)} = ${T(a.clear)}`,"overhead"],[o>=0?"That is more than she must keep. She may pass.":"That is less than she must keep. She would not touch it, but electricity could jump.",`${T(a.clear)} against ${T(s)}`,"cable"]],why:"Electricity can jump to a mast that never touches the cable."}},()=>{let n=ie(58,66,.5),e=ie(16,23,.1),t=ie(2,5,.1),i=ie(0,t-.4,.1),s=ie(4,9,.5),r=xt(Math.max(20,e),{high:n,lightDraft:e,hat:t,overTide:i,safe:s,pitch:0,heave:0});r.charted=Math.max(36,Math.round((n-e-t+i+s+ie(1,6,.5))*2)/2);let a=Zn(r),o=a.clear-s;return{set:r,w:"cable",sim:"wire",say:"The chart gives only the physical height of the cable. How much is left after the keep-out distance?",give:[["Cable on the chart, above HAT",T(r.charted)+" m"],["HAT",T(t)+" m"],["Height of tide now",T(i)+" m"],["Air draft",T(a.air)+" m"],["Keep below the cable",T(s)+" m"]],ask:"Left over",unit:"m",ans:o,tol:.011,bad:1,hide:[T(o)],wrong:[[a.clear,"That is to the cable itself. Take off the keep-out distance."],[o-2*(t-i),"The sea is below HAT, so there is more room, not less."],[o-(t-i),"You left out that the sea is below HAT now."]],hint:"Room now first: height on the chart, and how far the sea is below HAT.",steps:[["Room under the cable now.",`${T(r.charted)} + ${T(t)} \u2212 ${T(i)} = ${T(a.room)}`,"hat"],["Take off her air draft.",`${T(a.room)} \u2212 ${T(a.air)} = ${T(a.clear)}`,"overhead"],["Take off the keep-out distance.",`${T(a.clear)} \u2212 ${T(s)} = ${T(o)}`,"cable"]],why:"If the chart prints a safe clearance in magenta, the keep-out distance is already in it."}}],plan:[()=>{let n,e,t,i,s,r;do n=Gi(),n.zoc=qt(["A1","A2","B"]),n.tide=ie(.5,3,.1),e=vt(n),n.depth=+(Math.round((e.dyn+e.need+ie(1.2,2.6,.1)-n.tide)*10)/10).toFixed(1),t=[4,5,6,7,8,9,10,11,12],r=t.map(l=>vt({...n,speed:l})),s=r[0].worst-r[0].need+r[0].squat,i=t.filter((l,h)=>r[h].squat<=s).at(-1);while(!i||i<5||i>11||t.some((l,h)=>Math.abs(r[h].squat-s)<.025));e=vt({...n,speed:i});let a=e.dyn-e.squat,o=t.filter((l,h)=>r[h].ukc>=r[h].need).at(-1);return n.speed=i,{set:n,hold:{speed:0},try:"speed",w:"ukc",sim:"worst",say:"Plan the crossing. What is the greatest speed, in whole knots, that keeps the required clearance even if the survey is at its worst?",give:[["Depth of water",T(e.water)+" m"],["Depth error, zone "+n.zoc,`\xB1 ${T(e.err)} m`],["Required clearance",T(e.need)+" m"],["Dynamic draft without squat",T(a)+" m"],...t.map((l,h)=>[`Squat at ${l} kn`,T(r[h].squat)+" m"])],ask:"Greatest speed",unit:"kn",ans:i,tol:.001,bad:1,hide:"all",wrong:[...o>i?[[o,"You left out the survey error. At its worst the floor is higher."]]:[],...i<12?[[i+1,"Just too fast. At that speed the squat uses more than she can spare."]]:[]],hint:"First find how much water can be spared for squat. Then look in her squat table.",steps:[["Water there at the worst of the survey.",`${T(e.water)} \u2212 ${T(e.err)} = ${T(e.water-e.err)}`,"catzoc"],["Take off what she must keep and her draft without squat. The rest is for squat.",`${T(e.water-e.err)} \u2212 ${T(e.need)} \u2212 ${T(a)} = ${T(s)}`,"minimum"],["Find the greatest speed in the table with no more squat than that.",`${i} kn: ${T(e.squat)} m, within ${T(s)} m`,"squat"]],why:"Speed is the one part you can change on the bridge at once."}}]};Object.assign(Pu,{moon:[()=>{let n=qt([8,9,16,17,23,24,30]),e=/New|Full/.test(ur(n));return{set:xt(22,{mday:n}),w:"spring",say:`${n} December 2026. The Moon: ${ur(n).toLowerCase()}. What tides do you expect around this day?`,give:[["Moon",ur(n)]],ask:"Expect",pick:["Spring tides, a large range","Neap tides, a small range"],ans:e?0:1,hide:"all",note:e?"Sun and Moon stand in one line and pull together.":"Sun and Moon stand at right angles and work against each other.",hint:"Do Sun and Moon pull in one line, or across each other?",steps:[[e?"At new and full Moon, Sun, Moon and Earth stand in one line.":"At the quarters the Moon stands at right angles to the Sun.",null,"spring"],[e?"Both pulls add up. High water is higher and low water is lower.":"One pull takes away part of the other. The sea moves less.",null,"spring"],["The official table for Los Angeles shows it.",`Range on this day ${T(wc(n))} m`,"spring"]],why:"The largest or smallest tide often comes a day or two after the Moon\u2019s phase."}},()=>{let n=_n.map((r,a)=>[r,_n[a+1]]).filter(([r,a])=>r[2]&&a&&r[0]>=1440&&r[0]<41760),[e,t]=qt(n),i=(e[1]-t[1])/100,s=(e[0]/1440|0)+1;return{set:xt(22,{mday:s}),w:"spring",say:`Los Angeles, ${s} December 2026. What is the range of this tide?`,give:[["High water "+$t(e[0]),(e[1]<0?"\u2212":"")+T(Math.abs(e[1]/100))+" m"],["Low water "+$t(t[0]),(t[1]<0?"\u2212":"")+T(Math.abs(t[1]/100))+" m"]],ask:"Range",unit:"m",ans:i,tol:.011,hide:"all",wrong:[[(e[1]+t[1])/100,t[1]<0?"Low water is below chart datum. Taking away a minus means adding.":"You added the heights. Range is the difference."],[e[1]/100,"That is only the height of high water."]],hint:"Range = high water less low water.",steps:[["Take low water from high water.",t[1]<0?`${T(e[1]/100)} + ${T(-t[1]/100)} = ${T(i)}`:`${T(e[1]/100)} \u2212 ${T(t[1]/100)} = ${T(i)}`,"spring"]].concat([[t[1]<0?"Low water stands below datum, so its height is added.":"Both stand above datum, so only the difference counts.",null,"spring"]]),why:"A large range means springs: fast streams, and little water at low tide."}}],table:[()=>{let n,e,t,i,s,r;do n=4+(Sc()*(_n.length-12)|0),e=_n[n],t=_n[n+1],i=Math.ceil((e[0]+40)/60)*60+ie(0,3)*60,r=(i-e[0])/(t[0]-e[0]);while(r>.9||r<.1||Math.abs(t[1]-e[1])<60||(i/1440|0)!==(e[0]/1440|0));s=cr(i).h;let a=(i/1440|0)+1,o=e[1]/100,l=t[1]/100,h=Math.min(o,l),c=Math.abs(l-o),d=l>o?r:1-r,u=(1-Math.cos(Math.PI*d))/2,p=dr(a,i/60%24),x=v=>(v<0?"\u2212":"")+T(Math.abs(v));return{set:xt(22,{mday:a,thour:i/60%24}),w:"table",say:`Los Angeles, ${a} December 2026. What is the height of tide at ${$t(i)}?`,give:[[(e[2]?"High":"Low")+" water "+$t(e[0]),x(o)+" m"],[(t[2]?"High":"Low")+" water "+$t(t[0]),x(l)+" m"],["Time you want",$t(i)]],ask:"Height of tide",unit:"m",neg:1,ans:s,tol:.06,bad:1,hide:"all",wrong:[[o+(l-o)*r,"You took a straight line. The tide moves slowly near high and low water, and fast in the middle."],[o+l-s,"You counted from the wrong water. Check whether the tide rises or falls."],[(o+l)/2,"That is the middle of the tide, whatever the time."]],hint:"Share of the time first. Then the cosine curve.",steps:[["How far through the tide are you? Count from low water.",`${l>o?i-e[0]:t[0]-i} \xF7 ${t[0]-e[0]} = ${d.toFixed(3)}`,"table"],["The curve turns that into a share of the range.",`(1 \u2212 cos ${(180*d).toFixed(1)}\xB0) \xF7 2 = ${u.toFixed(3)}`,"table"],["Take that share of the range and add low water.",`${x(h)} + ${T(c)} \xD7 ${u.toFixed(3)} = ${x(s)}`,"table"]],why:`The official prediction for this hour is ${x(p)} m. By hand you are ${T(Math.abs(p-s))} m from it. Keep a margin for that.`}},()=>{let n=ie(3,28),e=qt(No(n).filter(r=>r[2])),t=e[0]+480,i=[$t(t),$t(e[0]-480),$t(e[0]+420)],s=ie(0,2);return i.push(...i.splice(0,s)),{set:xt(22,{mday:n,thour:e[0]/60%24|0}),w:"table",say:"The table for Los Angeles is in standard time, UTC \u2212 8 hours. The ship\u2019s plan is in UTC. When is this high water in UTC?",give:[[`High water, ${n} December`,$t(e[0])]],ask:"In UTC",pick:i,ans:i.indexOf($t(t)),hide:[],note:`Local time is 8 hours behind UTC, so add 8 hours: ${$t(t)}${(t/1440|0)>(e[0]/1440|0)?", on the next day":""}.`,hint:"Is it already later in UTC, or earlier?",steps:[["UTC \u2212 8 means the clocks there are 8 hours behind UTC.",null,"table"],["So add 8 hours to come to UTC.",`${$t(e[0])} plus 8 h: ${$t(t)}`,"table"]],why:"A wrong time zone can turn high water into low water."}}],effect:[()=>{let n=ie(.5,2,.1),e=ie(2.5,6,.1),t=ie(1,3,.1);return{set:xt(22,{tide:1,charted:60,hat:3,depth:28}),after:{tide:+(1+n).toFixed(1)},w:"both",say:`The tide rises by ${T(n)} m while she waits. How much is left under the bridge then?`,give:[["Under the bridge now",T(e)+" m"],["Under the keel now",T(t)+" m"],["The tide rises by",T(n)+" m"]],ask:"Left under the bridge",unit:"m",ans:e-n,tol:.011,bad:1,hide:"all",wrong:[[e+n,"You added it. The tide lifts her toward the bridge, so there is less room."],[t+n,"That is the water under her keel."],[e,"The tide lifts the whole ship. The room changes."]],hint:"The bridge stands still. Which way does she go?",steps:[["The tide lifts her by the same amount.",null,"both"],["So the room above her shrinks by that.",`${T(e)} \u2212 ${T(n)} = ${T(e-n)}`,"both"],["Under the keel she gains the same.",`Below: ${T(t)} m becomes ${T(t+n)} m`,"both"]],why:"What the tide gives below, it takes above."}},()=>{let n=ie(5,10,.5),e=ie(1,3,.5)*qt([1,-1]),t=n-e;return{set:xt(22,{sog:n,stream:e,speed:t}),w:"stream",say:`The GPS shows ${n} knots over the ground. The stream runs ${e>0?"with":"against"} her at ${Math.abs(e)} knots. Which speed do you use for squat?`,give:[["Over the ground",n+" kn"],["Stream",`${Math.abs(e)} kn ${e>0?"with":"against"} her`]],ask:"Speed through the water",unit:"kn",ans:t,tol:.06,bad:-1,hide:"all",wrong:[[n+e,"Wrong way. "+(e>0?"The stream carries her, so she moves slower through the water.":"She fights the stream, so she moves faster through the water.")],[n,"That is speed over the ground. Squat comes from the water running past her."]],hint:"Think of the water running past her side.",steps:[[e>0?"The stream carries her along. Take it off.":"She works against the stream. Add it.",`${n} ${e>0?"\u2212":"+"} ${Math.abs(e)} = ${t}`,"stream"],["Use this speed in the squat table.",null,"stream"]],why:"Squat and rudder feel the water, not the ground."}},()=>{let n=ie(1.2,2.4,.01),e=ie(.1,.45,.05)*qt([-1,-1,1]),t=ie(.4,1.1,.05);return{set:xt(22,{surge:e}),w:"surge",say:"The port\u2019s live gauge does not agree with the table. What height do you expect at high water, if the difference stays?",give:[["Table says for now",T(t)+" m"],["Gauge shows now",T(t+e)+" m"],["High water in the table",T(n)+" m"]],ask:"Height to expect",unit:"m",ans:n+e,tol:.011,bad:1,hide:"all",wrong:[[n,"That trusts the table. The gauge shows the sea is "+(e<0?"lower":"higher")+" today."],[n-e,"Right size, wrong way."]],hint:"How far is the real sea from the table now?",steps:[["Gauge less table is the surge.",`${T(t+e)} \u2212 ${T(t)} = ${T(e).replace("-","\u2212")}`,"surge"],["Put the same on high water.",`${T(n)} ${e<0?"\u2212":"+"} ${T(Math.abs(e))} = ${T(n+e)}`,"surge"]],why:"Look again before you commit. The wind can change it."}}],real:[()=>{let[n,e,t]=qt([[76,346,317],[77,358,627],[72,300,671]]),i=n*.3048;return{set:xt(20.1,{depth:+i.toFixed(2),tide:0}),w:"depth",pic:["chart-lb.webp",e,t],say:`This is the official chart of the approach to Long Beach. Its depths are in feet. How many metres is the ringed ${n}?`,give:[["Ringed depth",n+" ft"],["1 foot","0.3048 m"]],ask:"Charted depth",unit:"m",ans:i,tol:.03,bad:1,hide:"all",wrong:[[n*1.8288,"That is for fathoms. This chart is in feet."],[n/3,"Three feet are less than a metre. Use 0.3048."]],hint:"Multiply feet by 0.3048.",steps:[["Look for the note on the chart that says feet, fathoms or metres.",null,"depth"],["Multiply feet by 0.3048.",`${n} \xD7 0.3048 = ${T(i)}`,"depth"]],why:"Mixing feet and metres has put ships aground. Read the unit first."}},()=>{let n=ie(.2,1,.1),e=329.8/2*Math.sin(n*pa);return{set:xt(20.12,{loa:329.8,beam:60.35,cb:.82,pitch:+e.toFixed(3),depth:23.16,tide:1,zoc:"B"}),w:"pitch",sim:"run",pic:["chart-lb.webp",330,560],say:`A tanker of 1,082 ft, 329.8 m, comes in here in a long southerly swell. She pitches ${n}\xB0. How much deeper does her bow go?`,give:[["Length","329.8 m"],["Pitch",n+"\xB0"]],ask:"Pitch adds",unit:"m",ans:e,tol:.02,bad:-1,hide:"all",wrong:[[2*e,"You used the whole length. Use half."],[Math.abs(164.9*Math.sin(n)),"Set the calculator to degrees."]],hint:"Half her length \xD7 sine of the angle.",steps:[["Take half her length.","329.8 \xF7 2 = 164.90","pitch"],["Multiply by the sine of the angle.",`164.9 \xD7 sin ${n}\xB0 = ${T(e)}`,"pitch"]],why:"The pilots there reckon with about 10 feet more draft for one degree on a tanker this long. That is why pitch rules this port."}},()=>{let n,e;do n=ie(3,28),e=qt(No(n));while(!e[2]);let t=ie(.1,.4,.1),i=ie(.5,1.5,.5),s=xt(20.12,{loa:329.8,beam:60.35,cb:.82,heel:i,pitch:+(164.9*Math.sin(t*pa)).toFixed(3),speed:ie(4,8),depth:23.16,tide:e[1]/100,zoc:"B",mday:n}),r=vt(s);return{set:s,w:"ukc",sim:"run",pic:["chart-lb.webp",346,317],say:`The same tanker, at high water on ${n} December 2026. The channel is dredged to 76 ft, like the ringed depth. What is left under her keel?`,give:[["Charted depth, 76 ft","23.16 m"],["High water "+$t(e[0]),T(e[1]/100)+" m"],["Draft, 66 ft","20.12 m"],[`Roll ${i}\xB0 adds`,T(r.heel)+" m"],[`Pitch ${t}\xB0 adds`,T(r.pitch)+" m"],[`Squat at ${s.speed} kn`,T(r.squat)+" m"]],ask:"Under-keel clearance",unit:"m",ans:r.ukc,tol:.03,bad:1,hide:[T(r.ukc)],wrong:[[r.water-r.deep,"That is for a ship lying still. Take off roll, pitch and squat."],[r.ukc-s.tide,"You left out the tide."],...$o(r.ukc,[["roll",r.heel],["pitch",r.pitch],["squat",r.squat]],-1)],hint:"Water there, less the water she needs.",steps:[["Water there: chart and tide.",`23.16 + ${T(s.tide)} = ${T(r.water)}`,"tide"],["Water she needs while she moves.",`${ma([r.deep,r.heel,r.pitch,r.squat])} = ${T(r.dyn)}`,"dynamic"],["Take one from the other.",`${T(r.water)} \u2212 ${T(r.dyn)} = ${T(r.ukc)}`,"ukc"]],why:"Ship\u2019s size and draft, chart and tide are real. Roll, pitch and speed are examples."}},()=>{let n=qt([ie(10,18),ie(19,30)]),e=n>18;return{set:xt(20.12,{depth:23.16}),w:"depth",pic:["chart-lb.webp",213,254],say:`You set the safety contour to ${n} m. This chart has contours only at 9.1, 18.2 and 36.5 m, which are 5, 10 and 20 fathoms. The ringed one is 18.2 m, printed as 59 ft. Which one does the ECDIS use?`,give:[["Your setting",n+" m"]],ask:"The ECDIS uses",pick:["9.1 m","18.2 m","36.5 m"],ans:e?2:1,hide:"all",note:e?`${n} m is deeper than 18.2 m, so it takes the next deeper contour, 36.5 m.`:`${n} m lies between 9.1 and 18.2 m, so it takes the deeper one, 18.2 m.`,hint:"It never takes a shallower one.",steps:[[`There is no ${n} m contour here.`,"9.1, 18.2, 36.5 m","depth"],["The ECDIS takes the next deeper one.",`${n} m becomes ${e?36.5:18.2} m`,"depth"]],why:e?"So the whole channel is shown as unsafe water, though it is deep enough. There you work with soundings, the channel limits and the pilot.":"The alarm sounds at 18.2 m, a little before the water you asked for."}},()=>{let n=qt(_n.filter(r=>r[0]>1440&&r[0]<41760))[1]/100,e=164*.3048,t=e+1.45-n,i=ie(9,12,.1),s=+(i+t-ie(2,6,.1)).toFixed(1);return{set:xt(22,{charted:+e.toFixed(2),hat:1.45,overTide:n,lvl:"MHW",high:Math.max(50,s),lightDraft:i}),w:"hat",pic:["chart-vt.webp",278,179],say:"The official chart prints clr 164ft beside this bridge at Los Angeles. In American waters heights stand above mean high water, MHW. How much room is there now?",give:[["Clearance, 164 ft",T(e)+" m"],["MHW above chart datum","1.45 m"],["Height of tide now",(n<0?"\u2212":"")+T(Math.abs(n))+" m"]],ask:"Room under the bridge now",unit:"m",ans:t,tol:.03,bad:1,hide:["Now "+T(t)],wrong:[[e-n,"You measured from chart datum. The clearance is measured from MHW."],[e+1.45+n,"You added the tide. A higher tide leaves less room."],[e,"That is the room at mean high water, not now."],[e-1.45+n,"Right parts, wrong way."]],hint:"How far is the sea below MHW now?",steps:[["How far is the sea below MHW? A minus means it is above.",n<0?`1.45 + ${T(-n)} = ${T(1.45-n)}`:`1.45 \u2212 ${T(n)} = ${T(1.45-n).replace("-","\u2212")}`,"hat"],["Put that on the printed clearance.",`${T(e)} ${1.45-n<0?"\u2212":"+"} ${T(Math.abs(1.45-n))} = ${T(t)}`,"hat"]],why:"At spring high water the sea stands above MHW, so there can be less room than printed."}}]});hi=[["draft","Draft","The ship"],["density","Density","The ship"],["heel","Heel","She moves"],["motion","Pitch and heave","She moves"],["squat","Squat","She moves"],["banks","Banks and canals","She moves"],["dynamic","Dynamic draft","She moves"],["water","Depth of water","The water"],["moon","Moon, Sun and tide","Tides"],["table","Tide tables","Tides"],["effect","What the tide changes","Tides"],["ukc","Under-keel clearance","The answer"],["need","Is it enough?","The answer"],["tide","Tide and time","The answer"],["zoc","Trust in the survey","The answer"],["contour","Safety contour","The answer"],["overhead","Bridges","Overhead"],["cable","Power cables","Overhead"],["real","A real port, a real chart","All together"],["plan","Plan the crossing","All together"]].map(([n,e,t])=>({id:n,t:e,g:t,n:Pu[n].length})),zm=(n,e=-1,t)=>{let i=Pu[n],s=t??Sc()*i.length|0;return t==null&&i.length>1&&s===e&&(s=(s+1)%i.length),{...i[s](),id:n,kind:s}},$m=(n,e)=>{if(n.pick)return{ok:e===n.ans,t:n.note};if(Math.abs(e-n.ans)<=n.tol+1e-9)return{ok:!0,t:""};let t=n.wrong.find(([s])=>Math.abs(s-n.ans)>2*n.tol&&Math.abs(e-s)<=n.tol+1e-9),i=e>n.ans;return{ok:!1,t:t?t[1]:`${i?"Too high":"Too low"}${n.bad&&n.bad>0===i?", and that is the dangerous side":""}. Check each line, or let me show you how.`,known:!!t}}});function Vm(n,e){let t=new xc({canvas:n,antialias:!0,powerPreference:"high-performance"});t.toneMapping=vo,t.localClippingEnabled=!0;let i=new ss,s=new hn(32,1,.3,16e3),r={uSun:{value:wn(0,1,0)},uMoon:{value:wn(.35,.42,-.84).normalize()},uZen:{value:new ft},uHor:{value:new ft},uGlow:{value:new ft},uNight:{value:0},uTime:{value:0},uAur:{value:1},uAmp:{value:.3},uT:{value:0},uDepth:{value:27.5},uHalf:{value:0},uWl:{value:.3},uCut:{value:0},uLit:{value:1},uZoc:{value:0},uFresh:{value:0},uBedHi:{value:0}},a=fe=>new xn({uniforms:r,...fe}),o=new gt(new as(9e3,48,32),a({side:dn,depthWrite:!1,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:Tc+`varying vec3 d;void main(){gl_FragColor=vec4(sky(normalize(d),1.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));o.frustumCulled=!1,o.renderOrder=-9,i.add(o);let l=new On(2,2,170,170);{let fe=l.attributes.position;for(let ve=0;ve<fe.count;ve++){let Se=fe.getX(ve),De=fe.getY(ve),F=Je=>Math.sign(Je)*(Math.abs(Je)*300+Math.pow(Math.abs(Je),6)*7800);fe.setXYZ(ve,F(Se),0,F(De))}}let h=new gt(l,a({transparent:!0,side:Ft,vertexShader:Uv+"uniform float uWl;varying vec3 w;void main(){w=position;float f=exp(-length(w.xz)/900.);w.y=uWl+wav(w.xz)*f;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Tc+"uniform float uCut,uLit,uFresh,uAmp;varying vec3 w;void main(){if(uCut>0.5&&uCut<1.5&&w.z>"+Lu+`.)discard;if(uCut>1.5&&w.x>0.)discard;vec3 v=normalize(w-cameraPosition);float D=length(w-cameraPosition);float a=(.05+.09*min(uAmp,1.))*exp(-D/2600.);vec2 p=w.xz;vec2 g=vec2(vn(p*.13+uTime*.35)-vn(p*.13+vec2(1.3,0)+uTime*.35)+.6*(vn(p*.47-uTime*.7)-vn(p*.47+vec2(1.1,0)-uTime*.7)),vn(p*.13+uTime*.35)-vn(p*.13+vec2(0,1.3)+uTime*.35)+.6*(vn(p*.47-uTime*.7)-vn(p*.47+vec2(0,1.1)-uTime*.7)));vec3 n=normalize(vec3(g.x*a*4.,1.,g.y*a*4.));if(!gl_FrontFacing&&v.y>0.)n=-n;vec3 r=reflect(v,n);r.y=abs(r.y)+.015;float f=.03+.97*pow(1.-max(dot(-v,n),0.),5.);vec3 deep=mix(vec3(.012,.075,.105),vec3(.03,.10,.075),uFresh)*(.12+uLit);vec3 c=mix(deep,sky(normalize(r),0.),clamp(f,0.,1.));float s=max(dot(normalize(r),uSun),0.);c+=uGlow*pow(s,240.)*2.2*step(0.,uSun.y);gl_FragColor=vec4(c,mix(.86,.98,f));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));h.renderOrder=3,h.frustumCulled=!1,i.add(h);let c=new On(1700,900,170,150);c.rotateX(-Math.PI/2);let d=new gt(c,a({side:Ft,vertexShader:Gm+"varying vec3 w;void main(){w=position;w.y=bed(w.xz);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Tc+"uniform float uCut,uLit;varying vec3 w;void main(){if(uCut>0.5&&uCut<1.5&&w.z>"+Lu+`.)discard;if(uCut>1.5&&w.x>0.)discard;float n=fb(w.xz*.05),r=.5+.5*sin(w.x*.9+fb(w.xz*.08)*14.);vec3 c=mix(vec3(.30,.235,.15),vec3(.50,.41,.27),n+.16*r);c*=vec3(.62,.86,.88)*(.26+.62*uLit);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));d.frustumCulled=!1,i.add(d);let u=new On(2600,460),p=new gt(u,a({transparent:!0,side:Ft,depthWrite:!1,vertexShader:"varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:Tc+Gm+`uniform float uT,uAmp,uWl,uLit,uZoc,uFresh;varying vec3 w;float wav(vec2 p){return uAmp*(.55*sin(p.x*.045+uT*.8+p.y*.02)+.3*sin(p.x*.11-uT*1.1+p.y*.07)+.15*sin(p.y*.21+uT*1.5+p.x*.05));}void main(){float b=bed(w.xz),s=uWl+wav(w.xz)*exp(-length(w.xz)/900.);if(w.y>s)discard;vec4 c;if(w.y<b){float d=b-w.y;float l=fb(vec2((w.x+w.z)*.012,w.y*.42));vec3 g=mix(vec3(.21,.155,.10),vec3(.36,.27,.17),l);g=mix(vec3(.52,.43,.29),g,smoothstep(0.,.7,d));g*=(.34+.6*uLit)*mix(1.,.32,smoothstep(4.,42.,d));c=vec4(g,1.);}else{float k=clamp((s-w.y)/34.,0.,1.);vec3 g=mix(vec3(.045,.30,.36),vec3(.015,.105,.17),k);g=mix(g,vec3(.06,.27,.20)*(1.-.5*k),uFresh*.7);c=vec4(g*(.42+.75*uLit),mix(.16,.36,k));float e=smoothstep(.45,.0,s-w.y);c=mix(c,vec4(.55,.86,.9,.8)*vec4(vec3(.35+.6*uLit),1.),e*.7);}
  if(uZoc>0.){float q=abs(w.y+uDepth);if(q<uZoc){float st=step(.5,fract((w.x+w.z+w.y)*.16));c=mix(c,vec4(.86,.36,.86,1.),.34+.2*st);c.a=max(c.a,.72);}if(abs(q-uZoc)<.07)c=vec4(1.,.62,1.,1.);}
  gl_FragColor=c;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));p.renderOrder=5,p.frustumCulled=!1,i.add(p);let x=new os(16777215,3),v=new ir(12572415,2371642,1),m=new os(12576496,.5);m.position.set(60,40,300),i.add(x,v,m);let g=new tn,S=new tn;g.add(S),i.add(g);let A=new Un(wn(-1,0,0),0),b=null,I=null,M=(async()=>{let[fe,ve]=await Promise.all([fetch("ship.bin?v=1").then(Oe=>Oe.arrayBuffer()),new po().loadAsync("ship.webp?v=2")]),Se=new DataView(fe),De=Se.getUint32(0,!0),F=Se.getUint32(4,!0),Je=new Float32Array(De*3),Te=new Float32Array(De*3),Le=new Float32Array(De*2),oe=new Float32Array(De);for(let Oe=0;Oe<De;Oe++){let C=8+Oe*16;for(let _=0;_<3;_++)Je[Oe*3+_]=Se.getInt16(C+_*2,!0)/100,Te[Oe*3+_]=Se.getInt8(C+8+_)/127;oe[Oe]=Se.getInt16(C+6,!0),Le[Oe*2]=Se.getUint16(C+12,!0)/65535,Le[Oe*2+1]=1-Se.getUint16(C+14,!0)/65535}let Xe=new zt;Xe.setAttribute("position",new Gt(Je,3)),Xe.setAttribute("normal",new Gt(Te,3)),Xe.setAttribute("uv",new Gt(Le,2)),Xe.setAttribute("flag",new Gt(oe,1)),Xe.setIndex(new Gt(new Uint16Array(fe.slice(8+De*16)),1)),ve.colorSpace=gn,ve.flipY=!1,ve.anisotropy=8,I=new Hn({map:ve,roughness:.62,metalness:.05,side:Ft});let ze={uWin:{value:0}};return Ye.own=ze,I.onBeforeCompile=Oe=>{Oe.uniforms.uWin=ze.uWin,Oe.vertexShader=`attribute float flag;varying float vF;varying vec3 vP;
`+Oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vF=flag;vP=position;`),Oe.fragmentShader=`uniform float uWin;varying float vF;varying vec3 vP;
`+Oe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
   {vec3 k=diffuseColor.rgb;float red=smoothstep(1.5,2.4,k.r/(k.g+.004)),l=dot(k,vec3(.4,.4,.2)),side=1.-step(.7,abs(normalize(cross(dFdx(vP),dFdy(vP))).y));
   float hull=vF<.5&&vP.y<43.?(vP.y<31.8?1.:side*(vP.x>120.||vP.y<33.6?red:0.)):0.;float px=fwidth(vP.y)+.02;
   vec3 topc=vec3(.012,.070,.205),anti=vec3(.40,.034,.022),c=mix(anti,vec3(.86),smoothstep(23.1-px,23.1+px,vP.y));c=mix(c,topc,smoothstep(23.75-px,23.75+px,vP.y));
   diffuseColor.rgb=mix(k*1.12,c*(.82+min(l,.3)*1.1),hull);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(vF>1.5&&vP.y<54.)totalEmissiveRadiance+=vec3(1.,.72,.38)*uWin*(.45+.75*step(.4,fract(sin(floor(vP.z*.6)*12.98+floor(vP.y*.36)*78.2)*437.5)));`)},b=new gt(Xe,I),S.add(b),Ye.mesh=b,Ye.sec=D,re(),Ye.ready=!0,Ye})(),f=new Hn({color:13225168,roughness:.6}),y=(fe,ve,Se,De,F,Je,Te=f)=>{let Le=new gt(new Qn(fe,ve,Se),Te);return Le.position.set(De,F,Je),S.add(Le),Le};y(1.3,18,1.3,156,45,0),y(.4,.4,5,156,52.6,0),y(1.6,8,1.6,-142,61,0),y(.5,.5,9,-142,62.5,0),y(1,.3,5,-141,63.4,0);let P=document.createElement("canvas");P.width=P.height=64;{let fe=P.getContext("2d"),ve=fe.createRadialGradient(32,32,0,32,32,32);ve.addColorStop(0,"#fff"),ve.addColorStop(.12,"rgba(255,255,255,.9)"),ve.addColorStop(.3,"rgba(255,255,255,.22)"),ve.addColorStop(1,"rgba(255,255,255,0)"),fe.fillStyle=ve,fe.fillRect(0,0,64,64)}let E=new Cs(P),L=(fe,ve,Se,De,F,Je)=>{let Te=new Ya(new Zr({map:E,color:fe,blending:_o,depthWrite:!1,transparent:!0}));return Te.position.set(ve,Se,De),Te.renderOrder=8,g.add(Te),{s:Te,a:F,b:Je}},G=[L(16773848,157.2,53.6,0,-112.5,112.5),L(16773848,-140.6,63,0,-112.5,112.5),L(1703802,-137,55,33.4,0,112.5),L(16722460,-137,55,-33.4,-112.5,0),L(16773848,-191,35,0,112.5,247.5)],D=new tn;g.add(D),D.rotation.y=Math.PI/2;{let De=(Je,Te,Le,oe)=>{let Xe=new ti;return Xe.moveTo(-Je,Le),Xe.lineTo(-Je,Te+oe),Xe.quadraticCurveTo(-Je,Te,-Je+oe,Te),Xe.lineTo(Je-oe,Te),Xe.quadraticCurveTo(Je,Te,Je,Te+oe),Xe.lineTo(Je,Le),Xe.closePath(),Xe},F=(Je,Te,Le)=>{let oe=new gt(new nr(Je,12),new cn({color:Te,side:Ft}));return oe.position.z=Le,oe.renderOrder=6,D.add(oe),oe};{F(De(32.5,0,33,2.8),9279653,.05),F(De(32.5-.45,.45,33-.45,2.8),1451055,.1);let Je=(oe,Xe)=>{let ze=new ti;return ze.moveTo(oe,3),ze.lineTo(Xe,3),ze.lineTo(Xe,30.4),ze.lineTo(oe,30.4),ze.closePath(),ze};for(let[oe,Xe]of[[-29.2,-11.4],[-11,11],[11.4,29.2]])F(Je(oe,Xe),4860434,.15);let Te=new ti;Te.moveTo(-29.2,30.4),Te.lineTo(29.2,30.4),Te.lineTo(29.2,32.4),Te.lineTo(-29.2,32.4),F(Te,2832711,.14);for(let oe of[-29.4,-11.2,11.2,29.4]){let Xe=new ti;Xe.moveTo(oe-.2,.4),Xe.lineTo(oe+.2,.4),Xe.lineTo(oe+.2,32.6),Xe.lineTo(oe-.2,32.6),F(Xe,9279653,.2)}let Le=new ti;Le.moveTo(-32,2.8),Le.lineTo(32,2.8),Le.lineTo(32,3.15),Le.lineTo(-32,3.15),F(Le,9279653,.2)}}let H=new tn;S.add(H);let Y={fwd:{x:171,s:1},midS:{x:6,s:1},midP:{x:6,s:-1},aft:{x:-172,s:1}},re=()=>{let fe={},ve=Je=>fe[Je]||=(()=>{let Te=document.createElement("canvas"),Le=Te.getContext("2d");Te.width=Je.length*44+8,Te.height=64,Le.font="700 86px Arial",Le.fillStyle="#fff",Le.textBaseline="alphabetic",Le.save(),Le.scale(.78,1.03),[...Je].forEach((Xe,ze)=>Le.fillText(Xe,(4+ze*44)/.78,62)),Le.restore();let oe=new Cs(Te);return oe.colorSpace=gn,oe.anisotropy=8,new cn({map:oe,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,depthWrite:!1})})(),Se=new sr;b.updateMatrixWorld();let De=b.matrixWorld.clone().invert(),F=new gt(b.geometry,new cn({side:Ft}));for(let[Je,Te]of Object.entries(Y)){Te.z={};for(let Le=19;Le<=25;Le++)for(let oe=0;oe<5;oe++){let Xe=Le+oe*.2,ze=oe?String(oe*2):Le+"M";Se.set(wn(Te.x,Xe+.05,Te.s*60),wn(0,0,-Te.s));let Oe=Se.intersectObject(F)[0];if(!Oe)continue;let C=Oe.face.normal.clone();C.z*Te.s<0&&C.negate(),C.y=0,C.normalize();let _=ve(ze),V=_.map.image.width/64*.1,U=new gt(new On(V,.1),_);U.position.copy(Oe.point).addScaledVector(C,.012),U.lookAt(U.position.clone().add(C)),U.position.add(wn(1,0,0).applyQuaternion(U.quaternion).multiplyScalar(V/2)),U.renderOrder=2,H.add(U),oe===0&&(Te.z[Le]=Oe.point.z,Te.n=C),Le===22&&!oe&&(Te.p=Oe.point.clone(),Te.n=C.clone())}}F.material.dispose()},X=new tn;i.add(X);{let fe=new Hn({color:10135221,roughness:.7}),ve=(De,F,Je,Te,Le,oe)=>{let Xe=new gt(new Qn(De,F,Je),fe);Xe.position.set(Te,Le,oe),X.add(Xe)};ve(30,4,1500,0,2,0),ve(31,1.4,1500,0,4.4,0);for(let De of[-260,-560])for(let F of[-13,13])ve(6,190,8,F,20,De);ve(20,6,8,0,95,-260);let Se=[];for(let De=1;De<=9;De++)for(let F of[-13,13])for(let Je of[-1,1])Se.push(wn(F,110-De*5,-260),wn(F,4,-260+Je*De*26));X.add(new Es(new zt().setFromPoints(Se),new _i({color:12963803})))}let de=new tn;i.add(de);for(let fe of[-9,0,9]){let ve=[];for(let De=0;De<=60;De++){let F=-420+De*14;ve.push(wn(fe,Math.pow(F/420,2)*30,F))}let Se=new gt(new uo(new jr(ve),80,.28,6),new Hn({color:2896184}));de.add(Se)}{let fe=new Hn({color:10108984});for(let Se of[-9,9]){let De=new gt(new Qn(3,150,3),fe);De.position.set(Se,-45,-420),de.add(De)}let ve=new gt(new Qn(26,3,3),fe);ve.position.set(0,30,-420),de.add(ve)}let se=260,xe=new Float32Array(se*6),Pe=Array.from({length:se},()=>({x:Math.random()*520-260,z:Math.random()*62-30,h:Math.random()})),$e=new zt;$e.setAttribute("position",new Gt(xe,3));let it=new Es($e,new _i({color:11466239,transparent:!0,opacity:.75,depthTest:!0}));it.frustumCulled=!1,it.renderOrder=6,i.add(it);let le=[[-18,[.004,.008,.022],[.012,.026,.05],[0,0,0],.05,1],[-9,[.01,.022,.075],[.05,.075,.15],[.16,.07,.05],.1,.75],[-3,[.035,.055,.17],[.42,.22,.2],[.75,.28,.1],.22,.25],[1,[.075,.12,.3],[.86,.46,.28],[1.25,.55,.2],.42,.03],[9,[.1,.22,.5],[.62,.62,.66],[1,.72,.42],.8,0],[30,[.075,.24,.62],[.46,.64,.84],[.75,.7,.6],1,0],[70,[.06,.22,.62],[.44,.64,.88],[.7,.7,.65],1.05,0]],Ne=fe=>{let ve=(fe-12)/12*Math.PI,Se=Math.sin(Math.cos(ve)*1.02)*68*(Math.cos(ve)>0?.95:.62),De=Se*Math.PI/180,F=Math.sin(ve);r.uSun.value.set(F*Math.cos(De),Math.sin(De),-Math.sqrt(Math.max(.06,1-F*F*.8))*Math.cos(De)).normalize();let Je=0;for(;Je<le.length-2&&Se>le[Je+1][0];)Je++;let Te=le[Je],Le=le[Je+1],oe=pr((Se-Te[0])/(Le[0]-Te[0])),Xe=(C,_)=>_.setRGB(...Te[C].map((V,U)=>cs(V,Le[C][U],oe)));Xe(1,r.uZen.value),Xe(2,r.uHor.value),Xe(3,r.uGlow.value),r.uLit.value=cs(Te[4],Le[4],oe),r.uNight.value=cs(Te[5],Le[5],oe);let ze=r.uLit.value,Oe=r.uNight.value;return x.position.copy(Oe>.6?r.uMoon.value:r.uSun.value).multiplyScalar(600),x.color.setRGB(...Oe>.6?[.55,.68,1]:[1,cs(.55,.96,Ho(-2,22,Se)),cs(.28,.9,Ho(-2,28,Se))]),x.intensity=Oe>.6?.8:3.4*Ho(-3,12,Se),v.intensity=.5+ze*1.35,v.color.copy(r.uZen.value).lerp(new ft(1,1,1),.35).multiplyScalar(1.4),m.intensity=.55+1.5*ze,Ye.sunUp=Se>-.8,Ye.own&&(Ye.own.uWin.value=Se<2?1.5*Ho(2,-5,Se):0),Ye.el=Se,Se},Fe={wl:.3,sink:23,heel:0,pitch:0},et={side:{cut:1,p:[50,22,610],t:[2,8,0],f:32},near:{cut:1,p:[104,-11,180],t:[112,-13,0],f:23},section:{cut:2,p:[176,2,20],t:[0,-10,0],f:32},over:{cut:1,p:[-300,34,330],t:[-120,28,0],f:34},wide:{cut:0,p:[330,70,330],t:[-10,6,0],f:32},mark:{cut:0}},Ce="",Ve={p:wn(0,0,1),t:wn(),f:32},yt={p:wn(34,3,430),t:wn(8,-6,0),f:32},We=[0,0],at=[0,0],mt=1,me="fwd",Ie=1,be=(fe,ve={})=>{let Se=et[fe],De=et[Ce]?.cut!==Se.cut||fe==="mark"||Ce==="mark";if(ve.stn&&(me=ve.stn),Ie=ve.w||1,(fe!==Ce||ve.stn)&&(at=[0,0],mt=1),Ce=fe,Se.p&&(Ve.p.set(...Se.p),Ve.t.set(...Se.t),Ve.f=Se.f,ve.p&&Ve.p.set(...ve.p),ve.t&&Ve.t.set(...ve.t),ve.f&&(Ve.f=ve.f)),(De||ve.snap)&&(He=!0),r.uCut.value=Se.cut,D.visible=Se.cut===2,X.visible=fe==="over"&&!Ye.cable,de.visible=fe==="over"&&!!Ye.cable,H.visible=fe==="mark",I){let F=Se.cut===2?[A]:null;(I.clippingPlanes?.length||0)!==(F?.length||0)&&(I.clippingPlanes=F,I.needsUpdate=!0)}f.clippingPlanes=Se.cut===2?[A]:null,Se.cut===2?(p.rotation.y=Math.PI/2,p.position.set(0,-222,0)):(p.rotation.y=0,p.position.set(0,-222,Lu)),p.visible=Se.cut>0},He=!0,Me={on:0};n.addEventListener("pointerdown",fe=>{Me.on=1,Me.x=fe.clientX,Me.y=fe.clientY,n.setPointerCapture(fe.pointerId)}),n.addEventListener("pointermove",fe=>{if(!Me.on)return;let ve=Ce==="wide"?[3.1,.5]:Ce==="mark"?[.5,.3]:[.62,.34];at[0]=pr(at[0]-(fe.clientX-Me.x)*.004,-ve[0],ve[0]),at[1]=pr(at[1]+(fe.clientY-Me.y)*.003,-.12,ve[1]),Me.x=fe.clientX,Me.y=fe.clientY});for(let fe of["pointerup","pointercancel"])n.addEventListener(fe,()=>Me.on=0);n.addEventListener("wheel",fe=>{!fe.ctrlKey&&!fe.shiftKey||(fe.preventDefault(),mt=pr(mt*(1+fe.deltaY*.001),.45,1.6))},{passive:!1});let Ye={load:M,U:r,ship:g,view:be,time:Ne,pose:Fe,stn:Y,scene:i,cam:s,R:t,get cur(){return Ce},zoomBy(fe){mt=pr(mt*fe,.35,1.7)},flowOn:0,cable:!1,over:52,sunUp:!0,project(fe,ve,Se){let De=wn(fe,ve,Se).project(s);return[(De.x*.5+.5)*n.clientWidth,(-De.y*.5+.5)*n.clientHeight,De.z]},frame(fe,ve){let Se=n.clientWidth,De=n.clientHeight;if(!Se||!De)return;let F=Math.min(devicePixelRatio||1,Se<700?1.75:1.6);if((n.width!==Math.round(Se*F)||n.height!==Math.round(De*F))&&(t.setPixelRatio(F),t.setSize(Se,De,!1)),s.aspect=Se/De,r.uTime.value=ve,r.uT.value=ve,r.uWl.value=Fe.wl,g.position.set(0,Fe.wl-Fe.sink,0),g.rotation.set(Fe.heel*Math.PI/180,0,Fe.pitch),X.position.set(-142,Ye.over,0),de.position.set(-142,Ye.over,0),Ce==="mark"){let _=Y[me],V=_.p||wn(_.x,22,32*_.s),U=_.n||wn(0,0,_.s);Ve.t.set(V.x,Fe.wl+.12,V.z),Ve.p.copy(Ve.t).addScaledVector(U,6.2).add(wn(0,.75,0)),Ve.f=22}let Je=He?1:1-Math.exp(-fe*3.2);He=!1,yt.p.lerp(Ve.p,Je),yt.t.lerp(Ve.t,Je),yt.f=cs(yt.f,Ve.f,Je),We[0]=cs(We[0],at[0],1-Math.exp(-fe*9)),We[1]=cs(We[1],at[1],1-Math.exp(-fe*9));let Te=yt.p.clone().sub(yt.t),Le=Math.max(1,1.35/s.aspect),oe=Te.length()*mt*(Ce==="mark"?Math.max(1,.8/s.aspect):Le),Xe=Math.atan2(Te.x,Te.z)+We[0],ze=Math.asin(pr(Te.y/Te.length(),-1,1))+We[1];s.position.set(yt.t.x+oe*Math.cos(ze)*Math.sin(Xe),yt.t.y+oe*Math.sin(ze),yt.t.z+oe*Math.cos(ze)*Math.cos(Xe)),s.fov=yt.f,s.updateProjectionMatrix(),s.lookAt(yt.t),g.updateMatrixWorld();let Oe=g.worldToLocal(s.position.clone()),C=Math.atan2(Oe.z,Oe.x)*57.2958;for(let _ of G){let V=(C-_.a+720)%360<=_.b-_.a;_.s.visible=V&&!Ye.sunUp&&Ce!=="mark"&&!(r.uCut.value===2&&_.s.position.x>0);let U=s.position.distanceTo(_.s.getWorldPosition(new O));_.s.scale.setScalar(U*.034)}if(it.visible=Ye.flowOn>0,it.visible){let _=Math.max(.4,r.uDepth.value+Fe.wl-Fe.sink),V=Ye.flowOn*3.2;for(let U=0;U<se;U++){let B=Pe[U],Z=Ho(205,160,Math.abs(B.x)),j=V*(1+Z*1.6);B.x-=j*fe*3,B.x<-260&&(B.x=r.uCut.value===2?0:260),r.uCut.value===2&&B.x>0&&(B.x-=260);let $=-r.uDepth.value+.15,z=cs(Fe.wl-2,Fe.wl-Fe.sink-.1,Z),ee=$+(z-$)*B.h,pe=1.5+j*1.1;xe.set([B.x,ee,B.z,B.x+pe,ee,B.z],U*6)}$e.attributes.position.needsUpdate=!0}t.render(i,s)}};return be("side"),Ne(12),Ye}var cs,pr,Ho,wn,Lu,Tc,Uv,Gm,Wm=Yn(()=>{Lo();cs=(n,e,t)=>n+(e-n)*t,pr=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ho=(n,e,t)=>(t=pr((t-n)/(e-n)),t*t*(3-2*t)),wn=(n,e,t)=>new O(n,e,t),Lu=35,Tc=`uniform vec3 uSun,uMoon,uZen,uHor,uGlow;uniform float uNight,uTime,uAur;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 sky(vec3 d,float fine){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,pow(h,.42));float s=max(dot(d,uSun),0.);c+=uGlow*(pow(s,5.)*.55*exp(-h*3.)+pow(s,60.)*.5);c+=vec3(1.,.93,.8)*smoothstep(.99985,.99993,s)*12.*fine*(1.-uNight)*smoothstep(-.02,.0,uSun.y);
 vec2 q=d.xz/(h+.12);float k=smoothstep(.46,.78,fb(q*.9+uTime*.006))*smoothstep(.01,.16,h);vec3 cc=mix(uHor*1.05+uGlow*.35,uZen*.7,.25);c=mix(c,cc,k*.55*(1.-uNight*.75));
 if(uNight>.01){if(fine>.5){vec2 g=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)))*95.;vec2 id=floor(g),f=fract(g)-.5;float r=hh(id);c+=smoothstep(.45,1.,uNight)*(1.-k)*step(.955,r)*smoothstep(.16,.0,length(f-(vec2(hh(id+3.),hh(id+9.))-.5)*.6))*mix(.35,1.5,hh(id+5.))*smoothstep(.0,.12,h);}
  float m=max(dot(d,uMoon),0.);c+=uNight*(vec3(.95,.97,1.)*smoothstep(.99990,.99993,m)*2.5*fine+vec3(.16,.2,.28)*pow(m,220.));
  if(uAur>.01&&d.y>.0&&uNight>.7){float az=atan(d.x,-d.z)*9.;vec3 a=vec3(0);for(int j=0;j<3;j++){float J=float(j),u=az+.45*sin(az*.8+J+uTime*.03)+.15*sin(az*2.7+J*2.+uTime*.05);
   float fi=vn(vec2(u*11.+J*31.,uTime*.10+J)),ra=.40+.60*vn(vec2(u*3.2+J*17.,uTime*.07+9.))*(.5+.5*fi),br=clamp(vn(vec2(u*.38+J*7.+uTime*.012,3.+J))*1.8-.35,0.,1.2);
   float ed=(j==0?.115:j==1?.19:.055)+.035*sin(az*.45+J*1.7+uTime*.02)+.008*sin(az*1.7+J)+.016*fi,hh2=j==0?.20:j==1?.22:.11,q=(d.y-ed)/hh2;
   a+=(1./(1.+exp(-q*28.)))*exp(-max(q,0.)*2.4)*ra*br*(j==0?1.:j==1?.75:.6)*mix(vec3(.07,.80,.36),vec3(.42,.16,.72),clamp(q*1.3-.25,0.,1.));}
   c+=a*.62*uAur*smoothstep(.8,1.,uNight)*(1.-k*.8)*smoothstep(0.,.07,d.y);}}
 return c;}`,Uv="uniform float uAmp,uT;float wav(vec2 p){return uAmp*(.55*sin(p.x*.045+uT*.8+p.y*.02)+.3*sin(p.x*.11-uT*1.1+p.y*.07)+.15*sin(p.y*.21+uT*1.5+p.x*.05));}",Gm=`uniform float uDepth,uHalf;float n2(vec2 p){return sin(p.x*.031+1.)*sin(p.y*.043+2.)*.5+.5;}
float bed(vec2 p){float y=-uDepth-7.*smoothstep(250.,720.,abs(p.x))-.30*n2(p);if(uHalf>0.)y+=smoothstep(uHalf,uHalf+14.,abs(p.y))*(uDepth+9.);return y;}`});var ye,mr,kv,Du,Ac,Nu,qm=Yn(()=>{wr();ye=(n,e=2)=>{let t=(+n).toFixed(e);return/^-0\.?0*$/.test(t)?t.slice(1):t.replace("-","\u2212")},mr=n=>n<0?`(${ye(n)})`:ye(n),kv=Math.PI/180,Du=9.81,Ac=(n,e,t)=>{let i=(n.fwd+n.aft)/2,s=(n.midP+n.midS)/2,r=n.aft-n.fwd,a=e.W*1852,o=e.water,l=e.deep,h=n.speed,c=h*1852/3600,d=c/Math.sqrt(Du*o),u=mn[n.zoc],p=Math.asin(Math.min(1,n.pitch/(n.loa/2)))/kv,x=n.cb*n.beam/n.loa,v=e.confined?Math.max(1,7.45*e.S+.76):1,m=a/n.beam<9.61?3.1/Math.sqrt(a/n.beam):1,g=e.confined?c/(1-e.S):c,S=n.cb*h*h/100;return[["The whole idea",[{n:"Under-keel clearance",w:"{tide:Water there} \u2212 {draft:water she needs}",x:`${ye(o)} \u2212 ${ye(e.dyn)}`,y:e.ukc,u:"m",s:"ukc"},{n:"Water there",w:"{tide:Charted depth} \u2212 {bad:silting} + {tide:tide} + {tide:air pressure and surge}",x:`${ye(n.depth)} \u2212 ${ye(n.silt)} + ${mr(n.tide)} + ${mr(e.press+(n.surge||0))}`,y:o,u:"m",s:"depth"},{n:"Water she needs",w:"{draft:Draft} + {dens:density} + {heel:heel} + {pitch:pitch} + {heave:heave} + {squat:squat}",x:`${ye(l)} + ${mr(e.dens)} + ${ye(e.heel)} + ${ye(n.pitch)} + ${ye(n.heave)} + ${ye(e.squat)}`,y:e.dyn,u:"m",s:"dynamic"}]],["Draft and trim",[{n:"Draft to use",w:"The deepest of {draft:forward}, {draft:midship} and {draft:aft}",t:`${ye(n.fwd)}, ${ye(Math.max(n.midP,n.midS))}, ${ye(n.aft)}: use ${ye(l)} m`,s:"draft"},{n:"Trim",w:"{pitch:Draft aft} \u2212 {draft:draft forward}",x:`${ye(n.aft)} \u2212 ${ye(n.fwd)}`,y:r,u:"m",s:"trim",e:r>.004?"by the stern":r<-.004?"by the head":"even keel"},{n:"What trim takes away",w:"{pitch:Trim} \xF7 2: the deep end lies this far below the mean",x:`${ye(Math.abs(r))} \xF7 2`,y:Math.abs(r)/2,u:"m",s:"trim"},{n:"Hog or sag",w:"{draft:Midship} \u2212 mean of {draft:forward} and {draft:aft}",x:`${ye(s)} \u2212 (${ye(n.fwd)} + ${ye(n.aft)}) \xF7 2`,y:s-i,u:"m",s:"hog",e:s-i>.004?"sagging":s-i<-.004?"hogging":"straight"},{n:"List",w:"sin of the angle = ({draft:starboard} \u2212 {draft:port}) \xF7 {heel:beam}",x:`(${ye(n.midS)} \u2212 ${ye(n.midP)}) \xF7 ${ye(n.beam,1)}`,y:(n.midS-n.midP)/n.beam,d:4,u:"",s:"list"},{n:"Mean of means",w:"({draft:Forward} + {draft:aft} + 6 \xD7 {draft:midship}) \xF7 8",x:`(${ye(n.fwd)} + ${ye(n.aft)} + 6 \xD7 ${ye(s)}) \xF7 8`,y:(n.fwd+n.aft+6*s)/8,u:"m",s:"hog",e:"for her weight, not for clearance"},{n:"Block coefficient",w:"Displacement \xF7 (length \xD7 beam \xD7 draft \xD7 density)",x:`${Math.round(n.cb*n.loa*n.beam*l*n.rhoRead)} \xF7 (${ye(n.loa,1)} \xD7 ${ye(n.beam,1)} \xD7 ${ye(l)} \xD7 ${ye(n.rhoRead,3)})`,y:n.cb,u:"",s:"cb"}]],["Density",[{n:"Fresh water allowance",w:"Displacement \xF7 (4 \xD7 tonnes per centimetre), in millimetres",s:"density"},{n:"Change of density",w:"{dens:Allowance} \xD7 ({dens:density where read} \u2212 {dens:density there}) \xF7 0.025",x:`${ye(n.fwa)} \xD7 (${ye(n.rhoRead,3)} \u2212 ${ye(n.rhoThere,3)}) \xF7 0.025`,y:e.dens,u:"m",s:"density"}]],["Heel and pitch",[{n:"Heel",w:"{heel:Beam} \xF7 2 \xD7 sin of the {heel:angle}",x:`${ye(n.beam,1)} \xF7 2 \xD7 sin ${ye(n.heel,1)}\xB0`,y:e.heel,u:"m",s:"heel"},{n:"Pitch",w:"{pitch:Length} \xF7 2 \xD7 sin of the {pitch:angle}",x:`${ye(n.loa,1)} \xF7 2 \xD7 sin ${ye(p,4)}\xB0`,y:n.pitch,u:"m",s:"pitch"},{n:"Lean in a turn",w:"tan of the angle = speed\xB2 \xD7 (G above centre of side) \xF7 (9.81 \xD7 radius \xD7 GM), in m and m/s",s:"heel"}]],["Speed and squat",[{n:"Quick rule, open water",w:"{squat:Cb} \xD7 {squat:speed}\xB2 \xF7 100",x:`${ye(n.cb)} \xD7 ${ye(h,1)}\xB2 \xF7 100`,y:S,u:"m",s:"squat"},{n:"Quick rule, confined water",w:"{squat:Cb} \xD7 {squat:speed}\xB2 \xF7 50",x:`${ye(n.cb)} \xD7 ${ye(h,1)}\xB2 \xF7 50`,y:2*S,u:"m",s:"squat"},{n:"Changing speed",w:"{squat:Squat} \xD7 ({squat:new speed} \xF7 {squat:old speed})\xB2",x:h?`${ye(e.squat,3)} \xD7 (${ye(h/2,2)} \xF7 ${ye(h,1)})\xB2`:"",y:e.squat/4,u:"m",s:"speed",e:"at half the speed"},{n:"Width of influence",w:"(7.7 + 20 \xD7 (1 \u2212 {squat:Cb})\xB2) \xD7 {heel:beam}",x:`(7.7 + 20 \xD7 (1 \u2212 ${ye(n.cb)})\xB2) \xD7 ${ye(n.beam,1)}`,y:e.wi*1852,d:0,u:"m",s:"influence"},{n:"Blockage, S",w:"{heel:Beam} \xD7 {draft:draft} \xF7 (width \xD7 {tide:water})",x:`${ye(n.beam,1)} \xD7 ${ye(l)} \xF7 (${ye(a,0)} \xD7 ${ye(o)})`,y:e.S,d:4,u:"",s:"blockage",e:e.confined?"width between the banks":"width of influence"},{n:"Squat, Barrass",w:"{squat:Cb} \xD7 S^0.81 \xD7 {squat:speed}^2.08 \xF7 20",x:`${ye(n.cb)} \xD7 ${ye(e.S,4)}^0.81 \xD7 ${ye(h,1)}^2.08 \xF7 20`,y:n.cb*e.S**.81*h**2.08/20,u:"m",s:"squat"},{n:"Depth Froude number, F",w:"Speed in m/s \xF7 \u221A(9.81 \xD7 {tide:water})",x:`${ye(c,3)} \xF7 \u221A(9.81 \xD7 ${ye(o)})`,y:d,d:3,u:"",s:"speed",e:"near 1 the squat runs away"},{n:"Squat, ICORELS",w:"2.4 \xD7 {squat:Cb} \xD7 B \xD7 T \xF7 L \xD7 F\xB2 \xF7 \u221A(1 \u2212 F\xB2) \xD7 Ks",x:d<.95?`2.4 \xD7 ${ye(n.cb)} \xD7 ${ye(n.beam,1)} \xD7 ${ye(l)} \xF7 ${ye(n.loa,1)} \xD7 ${ye(d,4)}\xB2 \xF7 \u221A(1 \u2212 ${ye(d,4)}\xB2) \xD7 ${ye(v,3)}`:"",y:2.4*n.cb*n.beam*l/n.loa*d*d/Math.sqrt(1-d*d)*v,u:"m",s:"squat"},{n:"Squat, Eryuzlu",w:"0.298 \xD7 h\xB2 \xF7 T \xD7 (speed \xF7 \u221A(9.81 \xD7 T))^2.289 \xD7 (h \xF7 T)^\u22122.972 \xD7 Kb",x:`0.298 \xD7 ${ye(o)}\xB2 \xF7 ${ye(l)} \xD7 (${ye(c,3)} \xF7 \u221A(9.81 \xD7 ${ye(l)}))^2.289 \xD7 (${ye(o)} \xF7 ${ye(l)})^(\u22122.972) \xD7 ${ye(m,3)}`,y:.298*o*o/l*(c/Math.sqrt(Du*l))**2.289*(o/l)**-2.972*m,u:"m",s:"squat"},{n:"Squat, Yoshimura",w:"((0.7 + 1.5 \xD7 T \xF7 h) \xD7 c + 15 \xD7 T \xF7 h \xD7 c\xB3) \xD7 speed\xB2 \xF7 9.81, with c = Cb \xD7 B \xF7 L",x:`((0.7 + 1.5 \xD7 ${ye(l)} \xF7 ${ye(o)}) \xD7 ${ye(x,4)} + 15 \xD7 ${ye(l)} \xF7 ${ye(o)} \xD7 ${ye(x,4)}\xB3) \xD7 ${ye(g,3)}\xB2 \xF7 9.81`,y:((.7+1.5*l/o)*x+15*l/o*x**3)*g*g/Du,u:"m",s:"squat"}]],["Tide and depth",[{n:"Height of tide between two waters",w:"{tide:First} + ({tide:second} \u2212 {tide:first}) \xD7 (1 \u2212 cos(180\xB0 \xD7 time gone \xF7 time between)) \xF7 2",s:"tide"},{n:"Air pressure",w:"(1013 \u2212 {tide:pressure}) \xF7 100",x:`(1013 \u2212 ${ye(n.press,0)}) \xF7 100`,y:e.press,u:"m",s:"pressure",e:"1 hPa is about 1 cm"},{n:"Old chart units",w:"Feet \xD7 0.3048. Fathoms \xD7 1.8288",s:"datum"}]],["Survey error",[{n:"Depth error, zone "+n.zoc,w:"{zoc:Fixed part} + {zoc:part of the depth} \xD7 {tide:charted depth}",x:u.a==null?"":`${ye(u.a,1)} + ${ye(u.b,2)} \xD7 ${ye(n.depth)}`,y:e.err,u:"m",s:"catzoc",e:u.worse?"or worse":""},{n:"Position error, zone "+n.zoc,w:n.zoc==="A1"?"5 m + 5% of the depth":"The same at any depth",t:pi(n.zoc,n.depth)==null?"Not assessed":`\xB1 ${ye(pi(n.zoc,n.depth),1)} m`,s:"position"},{n:"Clearance at the worst",w:"{good:Clearance} \u2212 {zoc:depth error}",x:e.worst==null?"":`${ye(e.ukc)} \u2212 ${ye(e.err)}`,y:e.worst,u:"m",s:"catzoc"}]],["Is it enough?",[{n:"Clearance you must keep",w:"The larger of the {warn:company\u2019s} and the {warn:port\u2019s} figure",t:`Keep ${ye(e.need)} m`,s:"minimum"},{n:"Least height of tide",w:"{draft:Water she needs} + {warn:must keep} \u2212 {tide:depth} + silting \u2212 pressure and surge",x:`${ye(e.dyn)} + ${ye(e.need)} \u2212 ${ye(n.depth)} + ${ye(n.silt)} \u2212 ${mr(e.press+(n.surge||0))}`,y:e.tideNeed,u:"m",s:"window",e:"add the depth error if you allow for it"},{n:"Least charted depth, for the safety contour",w:"({draft:Water she needs} + {warn:must keep} \u2212 {tide:tide} \u2212 pressure and surge + silting + {zoc:fixed error}) \xF7 (1 \u2212 {zoc:part of the depth})",x:`(${ye(e.dyn)} + ${ye(e.need)} \u2212 ${mr(n.tide)} \u2212 ${mr(e.press+(n.surge||0))} + ${ye(n.silt)} + ${ye(e.worst==null?0:u.a,1)}) \xF7 (1 \u2212 ${ye(e.worst==null?0:u.b)})`,y:e.least,u:"m",s:"minimum"}]],["Overhead",[{n:"Air draft",w:"{draft:Highest point above the keel} \u2212 {draft:least draft}",x:`${ye(n.high)} \u2212 ${ye(n.lightDraft)}`,y:t.air,u:"m",s:"airdraft"},{n:"Room now",w:"{tide:Clearance on the chart} + {tide:its level} \u2212 {tide:tide}",x:`${ye(n.charted)} + ${ye(n.hat)} \u2212 ${mr(n.overTide)}`,y:t.room,u:"m",s:"hat"},{n:"Overhead clearance",w:"{tide:Room} \u2212 {draft:air draft} \u2212 {heave:pitch and heave}",x:`${ye(t.room)} \u2212 ${ye(t.air)} \u2212 ${ye(t.rise)}`,y:t.clear,u:"m",s:"overhead"},{n:"Highest tide to pass",w:"Chart clearance + level \u2212 air draft \u2212 motion \u2212 {warn:margin}",x:`${ye(n.charted)} + ${ye(n.hat)} \u2212 ${ye(t.air)} \u2212 ${ye(t.rise)} \u2212 ${ye(n.margin)}`,y:t.tideMax,u:"m",s:"overhead"}]]]},Nu=n=>n.t||(n.x&&n.y!=null&&isFinite(n.y)?`${ye(n.y,n.d??2)}${n.u?" "+n.u:""}`:"")});function zu(n){let e=[],t=[],i={};for(let[f,y,P,E,L,G,D]of ku){if(L==null||Go(n,f)||Uu.includes(f))continue;let H=Ec(n[f]);H==null?D===null?e.push(f):i[f]=typeof D=="number"?D:null:H>=L-1e-9&&H<=G+1e-9?i[f]=H:t.push([f,`${y}: from ${L} to ${G}${P?" "+P:""}`])}for(let[f,y]of[["pct",Xm],["local",Ym]])!Go(n,f)&&!y.some(P=>i[P]>0)&&!t.some(P=>y.includes(P[0]))&&e.push(f);let s=null;if(n.tm==="table"){let f=Fu(n.t1),y=Fu(n.t2),P=Fu(n.eta);for(let[E,L]of[["t1",f],["t2",y],["eta",P]])L==null&&(n[E]?t.push([E,`${Ov(E)}: write it as 08:27`]):e.push(E));if(f!=null&&y!=null&&P!=null&&i.h1!=null&&i.h2!=null){let E=y<=f?y+1440:y,L=P<f?P+1440:P;L>E?t.push(["eta","She must cross between the two waters. Take the pair around her time."]):E-f>960?t.push(["t2","These two waters are more than 16 hours apart. Take the next one."]):(i.f=(L-f)/(E-f),i.tide=ha(i.h1,i.h2,i.f),s={a:f,b:E,h1:i.h1,h2:i.h2,t:L})}}i.rr!=null&&i.rt!=null&&Math.abs(i.rr-i.rt)>1e-9&&Ec(n.fwa)==null&&!t.some(f=>f[0]==="fwa")&&e.push("fwa");let r=null,a=[];if(Uu.slice(0,4).some(f=>Ec(n[f])!=null)){for(let f of Uu){let[,y,P,,E,L,G]=ku.find(H=>H[0]===f),D=Ec(n[f]);D==null?G===null?a.push(f):i[f]=G:D>=E&&D<=L?i[f]=D:t.push([f,`${y}: from ${E} to ${L} ${P}`])}i.high!=null&&i.light!=null&&i.light>=i.high&&t.push(["light","The least draft must be less than the height of her highest point."])}if(e.length||t.length)return{need:e,bad:t,oNeed:a};let o=Math.PI/180,l={fwd:i.df,aft:i.da,midP:i.dm,midS:i.dm,rhoRead:i.rr,rhoThere:i.rt,fwa:i.fwa,beam:i.beam,loa:i.loa,cb:i.cb,heel:i.roll,pitch:i.loa/2*Math.sin(i.pitch*o),pitchDeg:i.pitch,heave:i.heave,speed:i.speed,width:(i.width??0)/1852,depth:i.depth,silt:i.silt,press:i.press,surge:i.surge,tide:i.tide,zoc:n.zoc,pct:i.pct??0,min:i.min??0,local:i.local??0,ppct:i.ppct??0,place:"sea"},h=f=>{let y={...l,...f},P=vt(y),E=sl(y,P),L=n.meth==="own"?i.own:n.meth==="open"?P.open:n.meth==="conf"?2*P.open:n.meth==="ico"?E[2].s:n.meth==="ery"?E[3].s:P.squat;return{...vt({...y,sq:L}),forms:E}},c=h({}),d=f=>f.water>0&&isFinite(f.squat)&&(f.worst??f.ukc)>=f.need-1e-9;if(!isFinite(c.squat)||c.water<=0)return{need:e,bad:[[c.water<=0?"depth":"speed",c.water<=0?"There is no water left there.":"This squat formula does not hold at this speed."]],oNeed:a};let u=-c.deep+.5,p=12;for(let f=0;f<50;f++){let y=(u+p)/2;d(h({fwd:l.fwd+y,aft:l.aft+y,midP:l.midP+y,midS:l.midS+y}))?u=y:p=y}let x=null;if(n.meth!=="own")for(let f=0;f<=30&&d(h({speed:f}));f+=.1)x=f;let v=c.tideNeed,m=-6,g=30;for(let f=0;f<50;f++){let y=(m+g)/2;d(h({tide:y}))?g=y:m=y}v=g;let S=null;if(s){let f=null,y=null;for(let P=0;P<=200;P++){let E=P/200;d(h({tide:ha(s.h1,s.h2,E)}))&&(f??=E,y=E)}S=f==null?[]:[s.a+f*(s.b-s.a),s.a+y*(s.b-s.a)]}if(!a.length&&i.high!=null){let f={high:i.high,lightDraft:i.light,charted:i.clr,hat:i.lvl,overTide:l.tide+c.press+l.surge,pitch:l.pitch,heave:l.heave,margin:i.marg};r={...Zn(f),v:f}}let A=Math.max(l.min,l.pct/100*c.deep),b=Math.max(l.local,l.ppct/100*c.deep),I=n.rb==="both"?b>A?"port":"co":n.rb==="port"?"port":"co",M=c.forms.filter(f=>f.ok!==!1&&isFinite(f.s)).map(f=>f.s);return{need:e,bad:t,oNeed:a,at:f=>h({speed:f}),by:I,co:A,po:b,v:{...l,sq:c.squat},r:c,o:r,win:s,hours:S,maxDraft:u>-c.deep+.51?c.deep+u:null,maxSpeed:x,minTide:v,spread:M.length>1?[Math.min(...M),Math.max(...M)]:null,limits:{block:c.forms[0].ok,ico:c.forms[2].ok,ery:c.forms[3].ok}[n.meth]!==!1}}var ga,Ou,Vo,Bu,Ec,Fu,ku,Ov,Xm,Ym,Go,Uu,Zm=Yn(()=>{wr();Uo();ga=[["Ship",[["loa","Length","m","330",20,460,null],["beam","Beam","m","60",4,75,null]]],["Drafts, from her marks",[["df","Forward","m","19.80",.5,30,null],["dm","Midship, the deeper side","m","20.10",.5,30,null],["da","Aft","m","20.20",.5,30,null]]],["Speed and squat",[["cb","Block coefficient","","0.82",.4,.95,null],["speed","Speed through the water","kn","6",0,30,null]]],["Roll, pitch, swell",[["roll","Roll and heel","\xB0","1",0,20,null],["pitch","Pitch","\xB0","0.2",0,5,null],["heave","Heave","m","0.3",0,6,null]]],["Water",[["depth","Charted depth","m","23.16",.5,300,null],["zoc","Survey zone"]]],["Tide",[["tm","Tide"],["tide","Height of tide","m","1.50",-4,17,null],["t1","Low or high water before","","02:06"],["h1","Height","m","0.65",-4,17,null],["t2","High or low water after","","08:27"],["h2","Height","m","2.22",-4,17,null],["eta","She crosses at","","07:00"]]],["UKC required",[["rb","Required by"],["pct","Company: part of the draft","%","10",0,50,0],["min","Company: never less than","m","1",0,20,0],["local","Port: at least","m","",0,20,0],["ppct","Port: part of the draft","%","",0,50,0]]],["More, if you need it",[["rr","Density where you read the draft","","1.025",.99,1.035,1.025],["rt","Density at the shallow place","","1.025",.99,1.035,1.025],["fwa","Fresh water allowance","m","",0,.9,0],["silt","Silting or sand waves","m","0",0,10,0],["press","Air pressure","hPa","1013",900,1080,1013],["surge","Gauge less table","m","0",-3,5,0],["width","Width between close banks","m","",20,9e3,"open water"],["meth","Squat"],["own","Squat from her table","m","0.60",0,5,null]]],["Bridge or cable",[["high","Highest point above the keel","m","",5,95,null],["light","Least draft","m","",.5,30,null],["clr","Clearance on the chart","m","",2,120,null],["lvl","Its level above chart datum","m","",0,17,null],["marg","Margin to keep","m","2",0,20,0]]]],Ou=[["block","Barrass, any water"],["open","Quick rule, open: \xF7 100"],["conf","Quick rule, confined: \xF7 50"],["ico","ICORELS"],["ery","Eryuzlu"],["own","Her own squat table"]],Vo=Object.fromEntries([...ga.flatMap(n=>n[1]).filter(n=>n.length>3).map(n=>[n[0],n[3]]),["meth","block"],["zoc","B"],["tm","table"],["rb","co"]]),Bu=Object.fromEntries([...Object.keys(Vo).map(n=>[n,""]),["meth","block"],["zoc","U"],["tm","know"],["rb","co"]]),Ec=n=>{n=String(n??"").trim().replace(",",".").replace(/[−–]/,"-");let e=/^([+-]?(?:\d+\.?\d*|\.\d+))\s*(ft|feet|'|m)?$/i.exec(n);return e?+e[1]*(e[2]&&e[2].toLowerCase()!=="m"?.3048:1):n===""?null:NaN},Fu=n=>{let e=/^(\d{1,2})[:.]?(\d{2})$/.exec(String(n??"").trim());return e&&+e[1]<24&&+e[2]<60?+e[1]*60+ +e[2]:null},ku=ga.flatMap(n=>n[1]),Ov=n=>ku.find(e=>e[0]===n)[1],Xm=["pct","min"],Ym=["local","ppct"],Go=(n,e)=>Xm.includes(e)&&n.rb==="port"||Ym.includes(e)&&n.rb!=="port"&&n.rb!=="both"||e==="own"&&n.meth!=="own"||e==="tide"&&n.tm!=="know"||["t1","h1","t2","h2","eta"].includes(e)&&n.tm!=="table",Uu=["high","light","clr","lvl","marg"]});var Wo,Gu,$u,Hu,xa,Rc,Ct,Us,Yt,Cc,Jm,Km,jm=Yn(()=>{Wo=["Furuno FMD-3200 / 3300 manual","https://static.helpjuice.com/helpjuice_production/uploads/upload/image/9727/3765631/1705323311932-OME44732B7_FMD3200_FMD3300.pdf"],Gu=["Navi-Sailor 4000 quick guide","https://maredu.hcg.gr/modules/document/file.php/ASP533/QuickGuide4000.pdf"],$u=["Furuno","Right-click the place on the chart, then Pick Report.",Wo],Hu=["Navi-Sailor","Use the button for information on a chart or its objects, then click the place.",Gu],xa={loa:["Pitch lifts one end and drops the other. The longer she is, the deeper that end goes.","Ship\u2019s particulars or the general arrangement plan. Use the length overall.","poster"],beam:["Heel pushes one side down. The wider she is, the deeper that side goes.","Ship\u2019s particulars. Use the full breadth of her bottom.","poster"],cb:["It tells how full her hull is: 1.00 is a box. Fuller ships squat more. Tankers about 0.80, container ships about 0.58.","Trim and stability book, hydrostatic table, on the line of your draft. Or displacement \xF7 (length between perpendiculars \xD7 beam \xD7 draft \xD7 density).","book"],deep:["Everything starts from here: it is where her keel is when she lies still.","Read all the marks, forward, midships and aft, on both sides. The deepest one counts. Check it against the loading computer.","marks",[["Furuno","The UKC alarm needs it too: Overlay/NAV Tools, UKC, Current Draught.",Wo]]],rr:["Her draft is only true for the water where you read it.","Hydrometer, in a bucket of dock water taken near midships.","hydro"],rt:["In less salty water she sinks deeper.","Ask the port or the agent. In open sea use 1.025.","hydro"],fwa:["It tells how much she sinks from sea water to fresh water.","Load line certificate, or the trim and stability book. It is written in millimetres: 450 mm is 0.45 m.","book"],roll:["It pushes one edge of her bottom down.","Inclinometer on the bridge. Take the greatest angle you expect: list, roll and the lean of a turn together.","incl"],pitch:["It pushes her bow or stern down. On a big ship 0.3\xB0 is already about a metre.","Motion sensor or weather routing, if fitted. Otherwise the pilot, the port\u2019s swell limits and her own past records on this bar.","incl"],heave:["The swell drops the whole ship.","Port\u2019s swell report or wave buoy. In sheltered water it may be nothing.","incl"],speed:["She squats by it. Twice the speed is about four times the squat.","The log, speed through the water. Not GPS speed when there is a stream.","sensor",[["Furuno","Own ship information box. Right-click it to choose the log. The label LOG shows that speed is through the water.",Wo],["Navi-Sailor","The speed stands in the panel beside the chart. Check that its source is the log.",null]]],meth:["It chooses how squat is worked.","Her own squat table comes first. It is on the wheelhouse poster and in the manoeuvring booklet. Without one, keep Barrass.","poster"],own:["The best squat figure there is for her.","Wheelhouse poster or manoeuvring booklet. Read it for your speed and for your depth of water.","poster"],width:["Close banks make her squat more.","Measure across the channel on the chart, between the lines where the water becomes too shallow for her.","pick"],depth:["This is the water that is always there, when the tide is at chart datum.","The least depth on your track on the chart. Look at soundings, contours, wrecks and dredged depths. On a chart in feet type 76 ft.","pick",[$u,Hu]],zoc:["It tells how far the charted depth may be wrong.","On the ECDIS ask for information on the place and read Quality of data, or show the data quality layer: the more stars, the better. On paper look at the source diagram.","zoc",[$u,Hu]],silt:["Mud and sand waves take water away after the survey.","Latest sounding list from the port, the agent or the pilot. Notices to Mariners too.","book"],press:["High pressure presses the sea down.","Barometer on the bridge, or the forecast for the time she crosses.","baro"],surge:["Wind can hold the sea above or below the table.","Port\u2019s live tide gauge: what it shows now less what the table says for now.","tide"],tide:["It is the extra water on top of the charted depth.","Tide tables for the nearest port: the high and low water around your time. The pilot card or the port may give it too.","tide",[["Navi-Sailor","Open the display panel list and choose Environment Data. It shows tides and streams. Check them against the tide table.",Gu]],["QScmzEEgoU4","Height of tide from the tables"]],pct:["It is the water you must still have when everything has been taken off.","Company\u2019s UKC policy in the safety management system. Policies often differ for open sea, coast, port approach and berth, so take the line for this place. If it gives only metres, leave the part of the draft empty.","book",[["Furuno","To be warned: Overlay/NAV Tools, UKC, then UKC Limit and ON.",Wo]],["i4SpFQRU8WE","Furuno: set the UKC alarm"]],local:["It is the clearance the port, canal or strait asks for.","Port\u2019s rules or guide, sailing directions, the agent and the pilot. Ask if the figure is for a ship lying still or moving. Here it is what must be left after squat, roll and pitch, which is the stricter way. If company and port both have a rule, choose Both: the larger one counts.","book"],high:["It decides whether she passes under.","Ship\u2019s particulars or pilot card: height from the keel to the top. Count aerials and flags.","poster"],light:["She stands highest at her least draft.","The least of the marks at the time she passes the bridge.","marks"],clr:["It is the room under the bridge or cable.","The figure on the chart beside the bridge. On the ECDIS ask for information on the bridge.","bridge",[$u,Hu]],lvl:["The clearance is measured from this level, not from chart datum.","Chart notes for the name of the level, HAT, MHWS or MHW. Tide tables for its height.","tide"],marg:["Air you want to keep above her.","Company\u2019s policy or the port. For a power cable, the safe distance the authority gives.","book"],safety:["It sets the line where the ECDIS warns you.","After you have worked the clearance, type the result in the ECDIS.","set",[["Furuno","DISP, SET, Chart Alert. Type Safety Depth and Safety Contour, then Save.",Wo],["Navi-Sailor","To check it: System Information in the display panel shows the safety contour, depth and tide.",Gu]],["WHEva3v29sA","JRC JAN-9201: set the contours"]]},Rc={ukc:"deep",draft:"deep",trim:"deep",hog:"deep",list:"deep",speed:"speed",cb:"cb",density:"rt",heel:"roll",pitch:"pitch",heave:"heave",squat:"speed",datum:"depth",depth:"depth",tide:"tide",pressure:"press",silt:"silt",shallow:"depth",influence:"width",blockage:"width",catzoc:"zoc",position:"zoc",dynamic:"speed",minimum:"pct",window:"tide",contour:"safety",airdraft:"high",hat:"lvl",overhead:"clr",cable:"marg",table:"tide",surge:"surge",stream:"speed",both:"tide",spring:"tide"},Ct=(n,e,t,i=13,s="#dfeaf0",r="start")=>`<text x="${n}" y="${e}" font-size="${i}" fill="${s}" text-anchor="${r}">${t}</text>`,Us=(n,e,t,i)=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" rx="9" fill="none" stroke="#fff" stroke-width="3"/>`,Yt=(n,e,t,i,s,r=6)=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" rx="${r}" fill="${s}"/>`,Cc=(n,e="")=>Yt(0,0,360,190,"#0d1d28")+`<path d="M6 6H246V184H6Z" fill="#20465a"/><path d="M6 6H120Q92 70 130 100T96 184H6Z" fill="#2d6f8d"/><path d="M6 6H62Q40 60 66 104T40 184H6Z" fill="#9a8a58"/><path d="M120 6Q92 70 130 100T96 184" fill="none" stroke="#c9d6dc" stroke-width="3"/><path d="M200 184L168 20" stroke="#ff7468" stroke-width="2"/><circle cx="188" cy="124" r="8" fill="none" stroke="#fff" stroke-width="2"/><circle cx="188" cy="124" r="4" fill="none" stroke="#fff" stroke-width="1.5"/>${Ct(150,60,"23",14)}${Ct(205,64,"27",14)}${Ct(216,150,"31",14)}${Ct(108,140,"14",14,"#fff")}`+[["HDG","355.0\xB0"],["STW","6.8 kn"],["SOG","7.9 kn"],["Depth","4.1 m"]].map(([t,i],s)=>Yt(252,6+s*31,102,27,"#17303e",4)+Ct(259,24+s*31,t,11,"#9db6c2")+Ct(348,24+s*31,i,13,"#fff","end")).join("")+Yt(252,132,102,24,"#2a5063",4)+Ct(303,149,"Settings",12,"#fff","middle")+Yt(252,160,102,24,"#2a5063",4)+Ct(303,177,"Object info",12,"#fff","middle")+e+(n?Us(...n):""),Jm={pick:()=>Cc([143,40,36,29],'<path d="M178 66L252 170" stroke="#fff" stroke-dasharray="4 4"/>')+Us(250,158,106,28),zoc:()=>Cc(null,Yt(104,104,140,72,"#0b1820")+Ct(114,124,"Quality of data",13,"#fff")+Ct(114,144,"Zone B",14,"#f29cf2")+Ct(114,166,"\u2605\u2605\u2605\u2605",15,"#f29cf2")+Us(100,100,148,80)),set:()=>Cc([250,130,106,28],Yt(84,60,162,92,"#0b1820")+Ct(96,82,"Safety contour",12)+Yt(192,68,44,20,"#e9f1f4",3)+Ct(214,83,"26",13,"#0b1820","middle")+Ct(96,110,"Safety depth",12)+Yt(192,96,44,20,"#e9f1f4",3)+Ct(214,111,"26",13,"#0b1820","middle")+Yt(186,124,50,20,"#86e3ea",3)+Ct(211,139,"Save",12,"#0b1820","middle")),sensor:()=>Cc([249,34,108,33]),marks:()=>Yt(0,0,360,190,"#0d1d28")+Yt(110,0,140,116,"#24344d",0)+Yt(110,100,140,90,"#7e2f2b",0)+[["4","20"],["2","66"],["20 M","112"],["8","158"]].map(([n,e])=>Ct(180,+e+18,n,26,"#fff","middle")).join("")+`<path d="M0 128Q45 118 90 128T180 128T270 128T360 128V190H0Z" fill="#2c7f97" opacity=".72"/><path d="M0 128Q45 118 90 128T180 128T270 128T360 128" fill="none" stroke="#c4f3f7" stroke-width="3"/><path d="M322 128H262" stroke="#fff" stroke-width="3"/>${Ct(326,118,"Read here",12,"#fff","end")}`,hydro:()=>Yt(0,0,360,190,"#0d1d28")+'<path d="M140 50H220L212 180H148Z" fill="#2c7f97"/>'+Yt(174,14,12,104,"#dfeaf0",5)+Yt(166,112,28,46,"#ffcf66",14)+Ct(196,44,"1.015",14,"#fff")+Ct(196,62,"1.020",12)+'<path d="M130 50H230" stroke="#c4f3f7" stroke-width="3"/>'+Us(168,34,78,34),book:()=>Yt(0,0,360,190,"#0d1d28")+'<path d="M40 28Q110 14 180 32Q250 14 320 28V172Q250 158 180 176Q110 158 40 172Z" fill="#e9eef0"/><path d="M180 32V176" stroke="#9aa9b1" stroke-width="2"/>'+[0,1,2,3,4].map(n=>`<path d="M58 ${60+n*20}H164M196 ${60+n*20}H302" stroke="#8fa1ab" stroke-width="${n===2?6:3}"/>`).join("")+Us(190,84,120,30).replace("#fff","#c23b2e"),poster:()=>Yt(0,0,360,190,"#0d1d28")+Yt(70,12,220,166,"#e9eef0")+Ct(180,34,"Wheelhouse poster",14,"#17303e","middle")+Yt(86,48,86,40,"#c6d3d9",3)+'<path d="M94 74H164L156 82H102Z" fill="#7e2f2b"/>'+Yt(186,48,88,74,"#fff",3)+Ct(194,64,"Speed   Squat",11,"#17303e")+[["6 kn","0.4 m"],["8 kn","0.7 m"],["10 kn","1.1 m"]].map(([n,e],t)=>Ct(194,82+t*15,n,11,"#17303e")+Ct(266,82+t*15,e,11,"#17303e","end")).join("")+[0,1,2].map(n=>`<path d="M86 ${108+n*20}H${n?274:172}" stroke="#8fa1ab" stroke-width="3"/>`).join("")+Us(182,44,96,82).replace("#fff","#c23b2e"),incl:()=>Yt(0,0,360,190,"#0d1d28")+'<path d="M60 60A170 170 0 0 0 300 60" fill="none" stroke="#dfeaf0" stroke-width="3"/>'+[-30,-20,-10,0,10,20,30].map(n=>{let e=n*Math.PI/180,t=Math.sin(e),i=Math.cos(e);return`<path d="M${180+t*150} ${-20+i*150}L${180+t*164} ${-20+i*164}" stroke="#dfeaf0" stroke-width="2"/>`+Ct(180+t*182,-14+i*182,Math.abs(n),13,"#dfeaf0","middle")}).join("")+'<path d="M180 14L206 122" stroke="#ffcf66" stroke-width="5"/><circle cx="180" cy="14" r="7" fill="#ffcf66"/>'+Us(186,98,44,76),baro:()=>Yt(0,0,360,190,"#0d1d28")+'<circle cx="180" cy="95" r="80" fill="#e9eef0"/><circle cx="180" cy="95" r="80" fill="none" stroke="#b08d4c" stroke-width="8"/>'+[["980",-60],["1000",-22],["1020",22],["1040",60]].map(([n,e])=>{let t=e*Math.PI/180;return Ct(180+Math.sin(t)*56,100-Math.cos(t)*56,n,12,"#17303e","middle")}).join("")+'<path d="M180 95L188 46" stroke="#c23b2e" stroke-width="4"/><circle cx="180" cy="95" r="6" fill="#17303e"/>'+Ct(180,140,"hPa",14,"#17303e","middle"),tide:()=>Yt(0,0,360,190,"#0d1d28")+Yt(50,14,260,162,"#e9eef0")+Ct(66,38,"Los Angeles, December 2026",14,"#17303e")+Ct(66,62,"Date",12,"#51646e")+Ct(120,62,"Time",12,"#51646e")+Ct(226,62,"m",12,"#51646e","end")+[["24","02:06","0.65"],["","08:27","2.22"],["","15:52","\u22120.57"],["","22:30","1.21"]].map(([n,e,t],i)=>Ct(66,84+i*22,n,15,"#17303e")+Ct(120,84+i*22,e,15,"#17303e")+Ct(226,84+i*22,t,15,"#17303e","end")).join("")+Us(110,68,126,44).replace("#fff","#c23b2e")};Jm.bridge=null;Km=n=>n==="bridge"?'<img src="chart-vt.webp" alt="Official chart of a bridge at Los Angeles, with clr 164ft printed beside it" width="640" height="490">':`<svg viewBox="0 0 360 190" role="img" aria-label="Where to look">${Jm[n]()}</svg>`;for(let n of["df","dm","da"])xa[n]=xa.deep});function e0(n){let e=(o,l)=>ks(o,3+.22*Math.sin(l*1.7),.62)*(.86+.14*Math.sin(l*4.2+o)),t=o=>{let l=1e9;for(let h=0;h<=240;h++){let c=h*bn/240;l=Math.min(l,Qm(c,Wn)-o*e(c,Wn))}return l},i=0,s=70;for(let o=0;o<40;o++){let l=(i+s)/2;t(l)>n?i=l:s=l}let r=(i+s)/2,a=new Float32Array(Ot*Vn);for(let o=0;o<Vn;o++)for(let l=0;l<Ot;l++){let h=l*bn/(Ot-1),c=o*zn/(Vn-1);a[o*Ot+l]=Qm(h,c)-r*e(h,c)}return a}function t0(n,e,t){let i=n.width,s=n.height;if(!i||!s)return;let r=n.getContext("2d"),a=zv[t.pal],o=Math.max(i/bn,s/zn),l=Xo(t.ship-i/o/2,0,bn-i/o),h=Xo(Wn-.12-s/o/2,0,zn-s/o),c=f=>(f-l)*o,d=f=>s-(f-h)*o,u=Math.max(.8,Math.min(i,s*1.5)/720);qo||=document.createElement("canvas");let p=480,x=320;qo.width=p,qo.height=x;let v=qo.getContext("2d"),m=v.createImageData(p,x);for(let f=0;f<x;f++)for(let y=0;y<p;y++){let P=Ic(e,l+y/p*i/o,h+(1-f/x)*s/o),E=P<-2?a.land:P<0?a.it:P<t.shallow?a.vs:P<t.contour?a.ms:P<t.deep?a.md:a.dw,L=(f*p+y)*4;m.data[L]=E[0],m.data[L+1]=E[1],m.data[L+2]=E[2],m.data[L+3]=255}v.putImageData(m,0,0),r.imageSmoothingEnabled=!0,r.drawImage(qo,0,0,i,s);let g=(f,y,P)=>{r.strokeStyle=y,r.lineWidth=P,r.lineCap="round",r.beginPath();for(let[E,L]of Bv(e,f))r.moveTo(c(E[0]),d(E[1])),r.lineTo(c(L[0]),d(L[1]));r.stroke()};t.zoc.on&&t.zoc.pos&&(r.save(),r.globalAlpha=.34,g(t.contour,a.mg,Math.max(2,2*t.zoc.pos/1e3*o)),r.restore());for(let f of t.list)f!==t.contour&&f>=0&&g(f,a.ln,1.1*u);if(g(-2,a.fr,1.6*u),g(t.contour,a.sc,4.2*u),r.textAlign="center",r.textBaseline="middle",t.zoc.on){r.strokeStyle=a.mg,r.fillStyle=a.mg,r.globalAlpha=.75,r.lineWidth=1.1*u;for(let f=0;f<3;f++)for(let y=0;y<5;y++){let P=(y+.5+f%2*.35)*i/5.3,E=(f+.5)*s/3,L=21*u;r.beginPath(),r.moveTo(P-L,E-L*.62),r.lineTo(P+L,E-L*.62),r.lineTo(P,E+L),r.closePath(),r.stroke(),r.font=`700 ${9*u}px sans-serif`;let G=t.zoc.stars;G?(G===6?[3,2,1]:G===5?[3,2]:G===4?[2,2]:G===3?[2,1]:[2]).forEach((H,Y)=>{for(let re=0;re<H;re++)r.fillText("\u2605",P+(re-(H-1)/2)*9.5*u,E-L*.36+Y*8.6*u)}):r.fillText("U",P,E-L*.1)}r.globalAlpha=1}let S=68*u/o;for(let f=0;f*S<zn-.1;f++)for(let y=0;y*S<bn-.1;y++){let P=y*S+.2+f%2*S*.5,E=f*S+.17;if(P>bn-.12)continue;let L=Ic(e,P,E);if(L<.5||Math.hypot(P-ci.x,E-ci.y)<.24||Math.abs(E-Wn)<.09)continue;let G=Math.floor(L),D=Math.floor((L-G)*10),H=L<=t.least;r.fillStyle=H?a.s2:a.s1,r.font=`${H?700:400} ${12.5*u}px "Source Sans",sans-serif`;let Y=String(G);r.textAlign="right",r.fillText(Y,c(P)+3*u,d(E)),L<31&&(r.font=`${H?700:400} ${9*u}px "Source Sans",sans-serif`,r.textAlign="left",r.fillText(D,c(P)+4*u,d(E)+4*u))}{let f=c(ci.x),y=d(ci.y),P=11*u;r.fillStyle=a.mg,r.beginPath(),r.arc(f,y,P,0,7),r.fill(),r.strokeStyle=t.pal==="day"?"#fff":"#0a0c0e",r.lineWidth=2.6*u,r.beginPath(),r.moveTo(f-P*.5,y-P*.5),r.lineTo(f+P*.5,y+P*.5),r.moveTo(f+P*.5,y-P*.5),r.lineTo(f-P*.5,y+P*.5),r.stroke()}r.strokeStyle=a.rt,r.lineWidth=2.4*u,r.setLineDash([11*u,6*u]),r.beginPath(),r.moveTo(0,d(Wn)),r.lineTo(i,d(Wn)),r.stroke(),r.setLineDash([]),r.lineWidth=1*u;for(let f of[-.16,.16])r.beginPath(),r.moveTo(0,d(Wn+f)),r.lineTo(i,d(Wn+f)),r.stroke();let A=c(t.ship),b=d(Wn);r.strokeStyle=a.tx,r.lineWidth=1.8*u;let I=.19*o,M=Math.max(4*u,.033*o);r.beginPath(),r.moveTo(A+I,b),r.lineTo(A+I*.6,b-M),r.lineTo(A-I,b-M),r.lineTo(A-I,b+M),r.lineTo(A+I*.6,b+M),r.closePath(),r.stroke(),r.beginPath(),r.moveTo(A+I,b),r.lineTo(A+I+.62*o,b),r.stroke(),r.strokeStyle=a.fr,r.lineWidth=2,r.strokeRect(1,1,i-2,s-2)}function Pc(n){let e=new ss,t=new hn(33,1,.05,100),i=1/55,s=new On(bn,zn,Ot-1,Vn-1),r=new Float32Array(Ot*Vn);s.setAttribute("dep",new Gt(r,1));let a={uNeed:{value:27},uCon:{value:30},uErr:{value:.8},uLit:{value:1},uT:{value:0},uStep:{value:0}},o=new gt(s,new xn({uniforms:a,side:Ft,vertexShader:"attribute float dep;varying float d;varying vec3 n;varying vec2 p;void main(){d=dep;n=normal;p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float uNeed,uCon,uErr,uLit,uT,uStep;varying float d;varying vec3 n;varying vec2 p;float ln(float v,float w){return 1.-smoothstep(w*.5,w*.5+1.,abs(d-v)/max(fwidth(d),1e-5));}
 void main(){vec3 N=normalize(n);if(N.y<0.)N=-N;float l=.38+.85*max(dot(N,normalize(vec3(-.5,.75,-.45))),0.);vec3 c=d<0.?mix(vec3(.42,.38,.20),vec3(.24,.34,.16),smoothstep(0.,-9.,d)):d<uNeed?vec3(.74,.16,.13):d<uCon?vec3(.86,.60,.16):mix(vec3(.10,.50,.56),vec3(.05,.20,.42),smoothstep(uCon,64.,d));
 if(d>=0.&&d<uNeed)c*=.86+.18*step(.5,fract((p.x+p.y)*9.));c*=l;float k=0.;k=max(k,ln(2.,.8));k=max(k,ln(5.,.8));k=max(k,ln(10.,.8));k=max(k,ln(20.,.8));k=max(k,ln(30.,.8));k=max(k,ln(50.,.8));c=mix(c,vec3(.03,.06,.1),k*.75);c=mix(c,vec3(1.),ln(uCon,3.6));c=mix(c,vec3(1.,.86,.35),ln(uNeed,2.2));gl_FragColor=vec4(c*(.55+.5*uLit),1.);
 #include <colorspace_fragment>
 }`}));e.add(o);let l=new gt(new On(bn,zn),new cn({color:8376550,transparent:!0,opacity:.16,side:Ft,depthWrite:!1}));l.rotation.x=-Math.PI/2,e.add(l);let h=new gt(new On(bn,zn),new cn({color:16768106,transparent:!0,opacity:.2,side:Ft,depthWrite:!1}));h.rotation.x=-Math.PI/2,e.add(h);let c=new Ja(new zt().setFromPoints([[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,f])=>new O(M*bn/2,0,f*zn/2))),new _i({color:16768106}));e.add(c);let d=new Float32Array((Ot*2+Vn*2)*6*3),u=new zt;u.setAttribute("position",new Gt(d,3));let p=new gt(u,new cn({color:2760728,side:Ft}));p.frustumCulled=!1,e.add(p);let x=new tn,v=new ti;v.moveTo(-.19,-.033),v.lineTo(.12,-.033),v.lineTo(.19,0),v.lineTo(.12,.033),v.lineTo(-.19,.033);let m=new gt(new co(v,{depth:1,bevelEnabled:!1}),new cn({color:14172986}));m.rotation.x=-Math.PI/2,x.add(m);let g=new gt(new nr(v),new cn({color:16054267}));g.rotation.x=-Math.PI/2,x.add(g),e.add(x);let S=new gt(new On(bn,.02),new cn({color:16738898,transparent:!0,opacity:.9}));S.rotation.x=-Math.PI/2,S.position.set(0,.004,zn/2-Wn),e.add(S);let A=[0,0],b=null,I={C:t,VE:i,orb:A,set(M,f){let y=s.attributes.position;for(let D=0;D<Vn;D++)for(let H=0;H<Ot;H++){let Y=D*Ot+H;y.setXYZ(Y,H*bn/(Ot-1)-bn/2,Math.min(.16,-M[Y]*i),zn/2-D*zn/(Vn-1)),r[Y]=M[Y]}y.needsUpdate=s.attributes.dep.needsUpdate=!0,s.computeVertexNormals();let P=0,E=-72*i,L=(D,H)=>{d.set([D[0],D[1],D[2],H[0],H[1],H[2],H[0],E,H[2],D[0],D[1],D[2],H[0],E,H[2],D[0],E,D[2]],P),P+=18},G=D=>[y.getX(D),y.getY(D),y.getZ(D)];for(let D=0;D<Ot-1;D++)L(G(D),G(D+1)),L(G((Vn-1)*Ot+D),G((Vn-1)*Ot+D+1));for(let D=0;D<Vn-1;D++)L(G(D*Ot),G((D+1)*Ot)),L(G(D*Ot+Ot-1),G((D+1)*Ot+Ot-1));u.attributes.position.needsUpdate=!0,I.upd(f)},upd(M){a.uNeed.value=M.least,a.uCon.value=M.contour,a.uLit.value=M.lit??1,I.goal=-M.least*i,m.scale.z=M.dyn*i,m.position.y=-M.dyn*i,I.tide=M.tide,g.position.y=.003},project(M,f,y,P,E){let L=new O(M-bn/2,-f*i,zn/2-y).project(t);return[(L.x*.5+.5)*P,(-L.y*.5+.5)*E]},frame(M,f,y,P){let E=M.clientWidth,L=M.clientHeight;if(!E||!L)return;let G=Math.min(devicePixelRatio||1,1.6);(M.width!==Math.round(E*G)||M.height!==Math.round(L*G))&&(n.setPixelRatio(G),n.setSize(E,L,!1)),h.position.y+=((I.goal??-.5)-h.position.y)*Math.min(1,f*5),c.position.y=h.position.y,x.position.set(P-bn/2,0,zn/2-Wn),t.aspect=E/L;let D=Math.max(7.6,9.6/t.aspect),H=.42+A[0],Y=Xo(.62+A[1],.12,1.35);t.position.set(D*Math.cos(Y)*Math.sin(H),D*Math.sin(Y)-.35,D*Math.cos(Y)*Math.cos(H)),t.lookAt(0,-.45,0),t.updateProjectionMatrix(),n.render(e,t)}};return e.background=new ft(464162),I}var Ot,Vn,bn,zn,Wn,ci,ks,Xo,Qm,Ic,Bv,zv,qo,n0=Yn(()=>{Lo();Ot=241,Vn=161,bn=6,zn=4,Wn=2.05,ci={x:4.35,y:1.25,d:16.4},ks=(n,e,t)=>Math.exp(-(((n-e)/t)**2)),Xo=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Qm=(n,e)=>58+3*Math.sin(n*1.9+e)+2*Math.sin(e*3.1-n*1.3)+1.1*Math.sin(n*6.3)*Math.sin(e*5.1+1)-72*ks(e,4.55+.25*Math.sin(n*1.4),1.05)-26*ks(n,1.2,.55)*ks(e,.35,.5)-41*ks(n,3.45,.55)*ks(e,.62,.62)-34*ks(n,ci.x,.1)*ks(e,ci.y,.1)*.35;Ic=(n,e,t)=>{let i=Xo(e/bn)*(Ot-1.001),s=Xo(t/zn)*(Vn-1.001),r=i|0,a=s|0,o=i-r,l=s-a,h=a*Ot+r;return(n[h]*(1-o)+n[h+1]*o)*(1-l)+(n[h+Ot]*(1-o)+n[h+Ot+1]*o)*l},Bv=(n,e)=>{let t=[];for(let i=0;i<Vn-1;i++)for(let s=0;s<Ot-1;s++){let r=i*Ot+s,a=[n[r],n[r+1],n[r+Ot+1],n[r+Ot]],o=[],l=(h,c,d,u,p,x)=>{if(h<e!=c<e){let v=(e-h)/(c-h);o.push([(s+d+(p-d)*v)*bn/(Ot-1),(i+u+(x-u)*v)*zn/(Vn-1)])}};l(a[0],a[1],0,0,1,0),l(a[1],a[2],1,0,1,1),l(a[2],a[3],1,1,0,1),l(a[3],a[0],0,1,0,0);for(let h=0;h+1<o.length;h+=2)t.push([o[h],o[h+1]])}return t},zv={day:{land:[201,185,122],it:[131,178,149],vs:[115,182,239],ms:[152,197,242],md:[186,213,225],dw:[212,234,238],ln:"#6f7c86",sc:"#4a545c",s1:"#707c86",s2:"#0a0c0e",tx:"#0a0c0e",rt:"#e0301e",mg:"#c81fc8",bg:"#dfe6ea",fr:"#1a2126"},dusk:{land:[74,66,36],it:[40,62,50],vs:[22,50,84],ms:[18,40,66],md:[12,28,44],dw:[4,12,18],ln:"#5a6872",sc:"#a9b7c0",s1:"#5e6d78",s2:"#e6edf2",tx:"#cdd7de",rt:"#c23a28",mg:"#b23cb2",bg:"#0c1216",fr:"#9fb0ba"},night:{land:[34,30,16],it:[18,30,24],vs:[10,26,46],ms:[8,20,34],md:[5,13,21],dw:[2,5,8],ln:"#333d44",sc:"#74828b",s1:"#36424b",s2:"#93a1aa",tx:"#84929b",rt:"#7e2318",mg:"#7a297a",bg:"#04070a",fr:"#64727b"}}});var xw=I0(()=>{wr();wm();Iu();Hm();Wm();Iu();qm();Zm();jm();Uo();n0();var _e=n=>document.querySelector(n),yn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),q=n=>(Math.abs(n)<.005?0:n).toFixed(2),Ti=matchMedia("(prefers-reduced-motion: reduce)").matches,vr=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},ps=(n,e)=>{try{localStorage.setItem(n,JSON.stringify(e))}catch{}},W={...vs,hour:9,all:23},ui=window.UKC={v:W},Qe=0,sn="",he=vt(W),Zt=Zn(W),Zi=()=>{he=vt(W),Zt=Zn(W),W.all=he.deep,W.trimx=+(W.aft-W.fwd).toFixed(2)},ds="midS",$v={},Bs=!0,$n=28,Hc=!1,jo=!0,ya=null,xr=1,pt=null,Yu={trimx:["Trim, + is by the stern","pitch",-4,4,.1,"m"],fwd:["Forward","draft",19.5,24.5,.05,"m"],aft:["Aft","draft",19.5,24.5,.05,"m"],midP:["Midships, port","draft",19.5,24.5,.05,"m"],midS:["Midships, starboard","draft",19.5,24.5,.05,"m"],rhoRead:["Density where you read the marks","dens",1,1.03,.001,""],rhoThere:["Density at the shallow place","dens",1,1.03,.001,""],fwa:["Fresh water allowance","dens",.2,.6,.01,"m"],heel:["Greatest angle of heel","heel",0,4,.1,"\xB0"],pitch:["Sinkage from pitching","pitch",0,3,.05,"m"],heave:["Allowance for sea and swell","heave",0,2,.05,"m"],speed:["Speed through the water","squat",0,16,.5,"kn"],cb:["Block coefficient","squat",.55,.88,.01,""],width:["Width of the river or canal","squat",.08,1,.01,"nm"],depth:["Charted depth","tide",18,45,.1,"m"],tide:["Height of tide","tide",-1,6,.1,"m"],high:["Highest point above the keel","draft",50,75,.1,"m"],lightDraft:["Least draft","draft",9,24,.1,"m"],charted:["Charted vertical clearance","tide",35,75,.5,"m"],hat:["Highest tide on the chart (HAT)","tide",0,8,.1,"m"],overTide:["Height of tide now","tide",-1,8,.1,"m"],margin:["Margin you want","good",0,8,.1,"m"],all:["Her draft, all four marks","draft",19.5,24.5,.05,"m"],local:["Local minimum, if there is one","good",0,6,.1,"m"],press:["Air pressure","tide",960,1050,1,"hPa"],silt:["Lost to silting or sand waves","heave",0,3,.05,"m"],hour:["Time of day","tide",6,18.4,.05,"h"],mh:["Hours since the Moon was overhead","tide",0,24.8,.1,"h"],mday:["Day in December 2026","tide",2,30,1,""],thour:["Hour of the day","tide",0,23,1,"h"],dist:["Distance of the Moon, in 1000 km","draft",356,407,1,""],decl:["Moon north or south of the equator","heel",0,28,1,"\xB0"],surge:["Wind and surge","heave",-.6,1.5,.05,"m"],sog:["Speed over the ground","squat",0,14,.5,"kn"],stream:["Stream: + with her, \u2212 against her","tide",-4,4,.5,"kn"],safe:["Keep-out distance for the spark","warn",0,12,.5,"m"]},Zu=n=>String(n).split(".")[1]?.length||0,Lt=n=>{let[e,t,i,s,r,a]=Yu[n];return`<div class="ctl" style="--c:var(--${t})"><label for="r-${n}">${e}</label><span class="num"${n==="hour"?" hidden":""}><input type="number" inputmode="decimal" data-k="${n}" value="${W[n].toFixed(Zu(r))}" min="${i}" max="${s}" step="${r}" aria-label="${e}"><i>${a}</i></span><input type="range" id="r-${n}" data-k="${n}" value="${W[n]}" min="${i}" max="${s}" step="${r}"></div>`},qn=(n,e)=>`<div class="f"><b>${n}</b>${e?`<small>${e}</small>`:""}</div>`,Pn=(n,e,t)=>`<p class="say ${n}"><b>${e}</b>${t}</p>`,bt=(n,e)=>{let t=()=>{let i=_e("#"+n);i&&(i.innerHTML=e())};return di.push(t),`<div id="${n}">${e()}</div>`},di=[],kc=()=>{let n=he;return n.state==="stop"?Pn("bad","She would touch","There is no water under the keel. Do not proceed."):n.state==="short"?Pn("bad","Not enough",`${q(n.ukc)} m is less than the ${q(n.need)} m the company asks for. Wait for tide, slow down, or go another way.`):n.state==="zoc"?Pn("warn","Enough on paper only",`After the survey error only ${q(n.worst)} m may be left, less than ${q(n.need)} m. This needs a risk assessment and the office.`):n.state==="unknown"?Pn("warn","The survey cannot be trusted","The depth error is not known, and she has less than half her draft under her. This needs a risk assessment."):Pn("good","She can go",n.worst==null?`${q(n.ukc)} m is left, but nobody can say how good the depth is.`:`${q(n.ukc)} m is left, and at least ${q(n.worst)} m if the survey is at its worst. The company asks for ${q(n.need)} m.`)},Os=(n=[he,W,Qe])=>{let[e,t,i]=n,s=390,r=330,a=26,o=20,l=212,h=62,c=Math.max(e.water,e.dyn)+.35,d=Math.min(e.deep,t.depth)-1.6,u=(r-a-22)/(c-d),p=f=>a+(yn(f,d,99)-d)*u,x="",v=(f,y,P,E)=>{let L=p(y),G=p(P)-L;G<.6||(x+=`<rect x="${f}" y="${L.toFixed(1)}" width="${h}" height="${G.toFixed(1)}" fill="${E}"/>`)},m=[],g=(f,y,P,E,L,G)=>m.push({x:f+h+9,y:(p(y)+p(P))/2+5,t:E,q:L,c:G}),S=t.tide;v(o,0,Math.max(0,S),"var(--tide)"),v(o,S>0?S:0,e.water,"#2b6f8f"),x+=`<text x="${o}" y="16">Water there</text><text x="${l}" y="16">Water she needs</text>`,m.push({x:o+h+9,y:p(d)+22,t:"Tide + depth",q:q(e.water)});let A=0,b=[["Draft",e.deep,"draft"],["Density",e.dens,"dens"],["Heel",e.heel,"heel"],["Pitch",e.pitch,"pitch"],["Heave",e.heave,"heave"],["Squat",e.squat,"squat"]],I=[0,1,2,3,4,99,99,99][Math.min(i,7)]??99;if(b.forEach(([f,y,P],E)=>{!(i>=7||i<0||E===0||E<=[0,1,2,4,5,5,5][i])||Math.abs(y)<.005||(v(l,A,A+y,`var(--${P})`),g(l,Math.max(A,d),A+y,f,q(y),`var(--${P})`),A+=y)}),i>=5||i<0){let f=e.water-A;if(f>0){let y=e.state==="ok"?"good":e.state==="short"||e.state==="stop"?"bad":"warn";x+=`<rect x="${l+.75}" y="${(p(A)+.75).toFixed(1)}" width="${h-1.5}" height="${Math.max(0,f*u-1.5).toFixed(1)}" fill="none" stroke="var(--${y})" stroke-width="1.5" stroke-dasharray="5 4"/>`,g(l,A,e.water,"Left",q(f),`var(--${y})`)}}let M=p(e.water);x+=`<rect x="0" y="${M.toFixed(1)}" width="${s}" height="${(r-M).toFixed(1)}" fill="#6d5636"/>`,i>=6&&e.err!=null&&(x+=`<rect x="${o-8}" y="${p(e.water-e.err).toFixed(1)}" width="${h+16}" height="${(e.err*2*u).toFixed(1)}" fill="var(--zoc)" opacity=".45"/>`),x+=[o,l].map(f=>`<path d="M${f-3} ${p(d)+13}l${h/4+1.5} -7 ${h/4+1.5} 7 ${h/4+1.5} -7 ${h/4+1.5} 7" fill="none" stroke="#071824" stroke-width="4"/>`).join("");for(let f of[o+h+9,l+h+9]){let y=m.filter(E=>E.x===f).sort((E,L)=>E.y-L.y);for(let E=1;E<y.length;E++)y[E].y=Math.max(y[E].y,y[E-1].y+17);let P=r-6;for(let E=y.length-1;E>=0;E--)y[E].y=Math.min(y[E].y,P),P=y[E].y-17;for(let E of y)x+=`<text x="${E.x}" y="${E.y.toFixed(1)}" style="fill:${E.c||"#f2f7fa"}">${E.t} <tspan class="v">${E.q}</tspan></text>`}return`<svg class="lad" viewBox="0 0 ${s} ${r}" role="img" aria-label="Water there ${q(e.water)} metres. Water she needs ${q(A)} metres.">${x}</svg>`},Hv=()=>{let n=(W.midP+W.midS)/2,e=(W.fwd+W.aft)/2,t=n-e,i=o=>70+(o-e)*34,s=i(W.aft),r=i(W.fwd),a=2*i(n)-(s+r)/2;return`<svg class="lad" viewBox="0 0 390 132" role="img" aria-label="The bend of the hull, exaggerated"><path d="M14 ${s-44}L14 ${s}Q195 ${a} 372 ${r}L382 ${r-44}Q195 ${a-44} 14 ${s-44}Z" fill="#31507e"/><path d="M0 50H390" stroke="var(--ac)" stroke-dasharray="5 5"/><path d="M14 ${s}L372 ${r}" stroke="#fff" stroke-dasharray="3 4" opacity=".7"/><text x="14" y="126">Aft ${q(W.aft)}</text><text x="195" y="126" text-anchor="middle">Mid ${q(n)}</text><text x="376" y="126" text-anchor="end">Fwd ${q(W.fwd)}</text></svg><p>${Math.abs(t)<.02?"She is straight.":t>0?`Her middle hangs ${q(t)} m lower than her ends: she is <b>sagging</b>, so midships is her deepest part.`:`Her ends hang ${q(-t)} m lower than her middle: she is <b>hogging</b>.`}</p>`},h0=(n,e)=>{let s=Math.min(30,Math.max(16,Math.ceil(e/2)*2+2)),r=[];for(let m=0;m<=40;m++){let g=s*m/40,S=n(g);r.push([g,S.ukc,S.squat])}let a=r[0][1],o=n(e),l=o.need,h=Math.max(a,l)*1.12+.1,c=m=>30+m/s*346,d=m=>160-yn(isFinite(m)?m:0,0,h)/h*146,u=r.map(m=>`${c(m[0]).toFixed(1)},${d(m[1]).toFixed(1)}`).join(" "),p=m=>m.ukc<l?"bad":m.worst!=null&&m.worst<l?"warn":"good",x=c(e),v=[...new Set([4,8,12,16,e])].filter(m=>m<=s).sort((m,g)=>m-g);return`<svg class="lad" viewBox="0 0 390 190" role="img" aria-label="Water left under the keel against speed. At ${e} knots squat takes ${q(o.squat)} metres and ${q(o.ukc)} metres are left."><polygon points="${u} ${c(s)},${d(a)} ${c(0)},${d(a)}" fill="var(--squat)" opacity=".5"/><polygon points="${u} ${c(s)},160 ${c(0)},160" fill="var(--good)" opacity=".3"/><rect x="30" y="${d(l).toFixed(1)}" width="346" height="${(160-d(l)).toFixed(1)}" fill="#5e2430"/><polyline points="${u}" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M30 160H376" stroke="var(--ln)"/><path d="M${x} ${d(a)}V160" stroke="#fff" stroke-dasharray="4 4" opacity=".7"/><circle cx="${x}" cy="${d(o.ukc)}" r="7" fill="var(--${p(o)})" stroke="#fff" stroke-width="2"/><text x="376" y="${Math.max(14,d(a)-5)}" text-anchor="end">Stopped: ${q(a)} m left</text><text x="36" y="${Math.min(155,d(l)+17)}">Must keep ${q(l)}</text><text x="30" y="182">0</text><text x="376" y="182" text-anchor="end">${s} kn</text><text x="${yn(x,60,330)}" y="182" text-anchor="middle">${e} kn</text></svg><table class="sp"><thead><tr><th scope="col">Speed</th><td>Squat</td><td>Left</td></tr></thead><tbody>${v.map(m=>{let g=n(m);return`<tr${m===e?' class="now"':""}><th scope="row">${m} kn</th><td style="color:var(--squat)">${isFinite(g.squat)?q(g.squat):"\u2013"}</td><td style="color:var(--${p(g)})">${isFinite(g.squat)?g.ukc>0?q(g.ukc):"Touches":"\u2013"}</td></tr>`}).join("")}</tbody></table>${p(o)==="warn"?"<p>Amber: enough on the chart, but not if the survey is at its worst.</p>":""}`},c0=()=>h0(n=>vt({...W,speed:n}),W.speed),Gv=()=>`<div class="pr"><table><tbody>${[["Draft forward",q(W.fwd)],["Draft aft",q(W.aft)],["Draft midships, port",q(W.midP)],["Draft midships, starboard",q(W.midS)],["Deepest draft","","The greatest of the four",q(he.deep)],...Math.abs(he.dens)>.001?[["Change of density",q(he.dens),"FWA \xD7 (density read \u2212 density there) \xF7 0.025"]]:[],["Heel "+W.heel+"\xB0",q(he.heel),"Beam \xF7 2 \xD7 sin heel"],["Pitch",q(W.pitch),"Length \xF7 2 \xD7 sin pitch angle"],["Heave",q(W.heave)],["Squat at "+W.speed+" kn",q(he.squat),"Cb \xD7 S^0.81 \xD7 V^2.08 \xF7 20"],["Greatest dynamic draft","","",q(he.dyn)],["Charted depth",q(W.depth),"Less any sandwaves, silting or obstructions"],...W.silt?[["Silting or sand waves","\u2212"+q(W.silt)]]:[],["Height of tide",q(W.tide)],...W.press===1013?[]:[["Air pressure "+W.press+" hPa",q(he.press),"1 hPa is about 1 cm"]],["Depth of water","","",q(he.water)],["Under-keel clearance","",`${(he.ukc*3.28084).toFixed(1)} feet`,q(he.ukc)],["CATZOC "+W.zoc,he.worst==null?(he.worse?"worse than ":"")+(he.err==null?"unknown":"\xB1 "+q(he.err)):"\xB1 "+q(he.err)],...he.worst==null?[]:[["At the worst of the survey",q(he.worst)]],["Required clearance",q(he.need),he.need>he.rule?"Local minimum":W.place==="sea"?"10% of the draft, 1 m at least":"1.5% of the beam, 0.30 m at least"],["Least tide she needs",q(he.worst==null?he.tideNeed:he.tideZoc),"With the survey error allowed for"]].map(([e,t,i,s])=>`<tr${s?' class="sum"':""}><th scope="row">${e}${i?`<small>${i}</small>`:""}</th><td>${s||t} m</td></tr>`).join("").replace(/unknown m/,"unknown")}</tbody></table></div>`,Vv=()=>{let n=(S,A,b)=>Math.round((S+Math.random()*(A-S))/b)*b,e=n(32,65,1),t=n(9,22,.1),i=[0,0,0,0].map(()=>t+n(-.3,.3,.1)),s=Math.max(...i),r=n(.5,3,.5),a=n(.1,.5,.1),o=n(.1,.6,.1),l=n(.1,.9,.05),h="A1 A2 B C".split(" ")[Math.random()*4|0],c=s<10?1:.1*s,d=e/2*Math.sin(r*Math.PI/180),u=s+d+a+o+l,p=n(.2,3,.1),x=c+n(-1.4,3.4,.1),v=Math.max(5,Math.round((u+x-p)*10)/10),m=v+p-u,g=mn[h].a+mn[h].b*v;pt={b:e,t:i,deep:s,heel:r,pit:a,hv:o,sq:l,z:h,need:c,up:d,dyn:u,ti:p,dep:v,left:m,err:g,ans:m<c?0:m-g<c?1:2,at:0,ok:0}},Lc=[["What is her deepest draft?",()=>pt.deep,()=>`The greatest of the four, ${q(pt.deep)} m.`],["How much deeper does the heel make her?",()=>pt.up,()=>`${pt.b} \xF7 2 \xD7 sin ${pt.heel}\xB0 = ${q(pt.up)} m.`],["What is her greatest dynamic draft?",()=>pt.dyn,()=>`${q(pt.deep)} + ${q(pt.up)} + ${q(pt.pit)} + ${q(pt.hv)} + ${q(pt.sq)} = ${q(pt.dyn)} m.`],["What is the under-keel clearance?",()=>pt.left,()=>`${q(pt.dep)} + ${q(pt.ti)} \u2212 ${q(pt.dyn)} = ${q(pt.left)} m.`],["May she pass?",null,()=>`She must keep ${q(pt.need)} m. She has ${q(pt.left)} m, and ${q(pt.left-pt.err)} m when the \xB1 ${q(pt.err)} m of CATZOC ${pt.z} is taken off.`]],Wv=()=>(pt||Vv(),`<table><tbody>${[["Beam",pt.b+" m"],["Drafts F, A, P, S",pt.t.map(q).join(", ")],["Heel",pt.heel+"\xB0"],["Pitch, heave",q(pt.pit)+" m, "+q(pt.hv)+" m"],["Squat, from her table",q(pt.sq)+" m"],["Charted depth",q(pt.dep)+" m, CATZOC "+pt.z],["Height of tide",q(pt.ti)+" m"],["Minimum",pt.deep<10?"1.00 m":"10% of the draft"]].map(([e,t])=>`<tr><th scope="row">${e}</th><td style="white-space:normal">${t}</td></tr>`).join("")}</tbody></table><div id="asks"></div>`),d0=()=>{let n=_e("#asks");if(!n)return;let e=pt.at;if(e>=Lc.length){let s=Math.max(pt.ok,vr("ukc.best")||0);ps("ukc.best",s),n.insertAdjacentHTML("beforeend",Pn(pt.ok>3?"good":"warn",`${pt.ok} of 5`,pt.ok===5?"Every line right.":"Look at the lines you missed, then take a new one.")+'<div class="ask"><button class="btn" id="again">New figures</button></div>'),_e("#again").onclick=()=>{pt=null,Yi(Qe,1)};return}let t=document.createElement("form");t.className="ask",t.noValidate=!0,t.innerHTML=`<label for="a${e}">${Lc[e][0]}</label>`+(e<4?`<div class="row"><span class="num"><input id="a${e}" type="number" step="any" inputmode="decimal" autocomplete="off"><i>m</i></span><button class="btn">Check</button></div>`:`<div class="seg">${["No, not enough water","Only after a risk assessment","Yes"].map((s,r)=>`<button type="button" data-a="${r}">${s}</button>`).join("")}</div>`)+'<p role="status"></p>',n.append(t);let i=s=>{s&&pt.ok++;let r=t.querySelector("p");r.className=s?"ok":"no",r.textContent=(s?"Right. ":"Not quite. ")+Lc[e][2](),t.querySelectorAll("button,input").forEach(a=>a.disabled=!0),pt.at++,d0(),(n.lastElementChild.querySelector("input,button")||n).focus({preventScroll:!0}),n.lastElementChild.scrollIntoView({block:"nearest",behavior:Ti?"auto":"smooth"})};t.onsubmit=s=>{s.preventDefault();let r=t.querySelector("input");!r||r.value===""||i(Math.abs(+r.value-Lc[e][1]())<=.0501)},t.querySelectorAll("[data-a]").forEach(s=>s.onclick=()=>i(+s.dataset.a===pt.ans))},Zo=()=>`<div class="seg" role="group" aria-label="Zone of confidence">${Object.keys(mn).map(n=>`<button data-zoc="${n}" aria-pressed="${W.zoc===n}">${n}</button>`).join("")}</div>`,Ln=[{t:"Read the draft",v:[["mark","Marks"],["side","Whole ship"]],h:()=>`<p class="big">Each figure is 10 cm high and stands 10 cm above the last one. Its foot is the draft it names.</p><p>The water moves, so take the middle between crest and trough.</p><div class="seg" role="group" aria-label="Place">${[["fwd","Forward"],["midS","Mid, starboard"],["midP","Mid, port"],["aft","Aft"]].map(([n,e])=>`<button data-stn="${n}" aria-pressed="${ds===n}">${e}</button>`).join("")}</div><form class="ask" id="rd" novalidate><label for="rdv">What do you read here?</label><div class="row"><span class="num"><input id="rdv" type="number" step="0.01" inputmode="decimal" autocomplete="off"><i>m</i></span><button class="btn">Check</button></div><p role="status" id="rda"></p></form><details><summary>Show her drafts and change them</summary>${bt("bd",Hv)}${["fwd","aft","midP","midS"].map(Lt).join("")}</details><p>Read all four. For under-keel clearance use the deepest one, not the mean: it touches first.</p>`},{t:"Fresh water or salt?",v:[["mark","Marks"],["side","Whole ship"]],h:()=>`<p class="big">Fresh water is lighter, so she sinks deeper in it.</p><p>If the shallow place is less salty than where you read the marks, add the difference.</p>${Lt("rhoRead")}${Lt("rhoThere")}${Lt("fwa")}${bt("fx",()=>qn(`${he.dens<-.004?"\u2212":"+"} ${q(Math.abs(he.dens))} m`,`${q(W.fwa)} \xD7 (${W.rhoRead.toFixed(3)} \u2212 ${W.rhoThere.toFixed(3)}) \xF7 0.025`))}${bt("ld",Os)}`},{t:"Heel puts one side down",v:[["section","Cut through"]],h:()=>`<p class="big">When she leans, the low corner of her bottom goes deeper. A wide ship feels it most.</p><p>Take the list, the roll and the heel of the turn together.</p>${Lt("heel")}${bt("fx",()=>qn(`+ ${q(he.heel)} m`,`Beam ${W.beam} \xF7 2 \xD7 sin ${W.heel}\xB0`))}${bt("ld",Os)}`},{t:"Pitch and heave",v:[["side","Whole ship"],["near","Bow"]],h:()=>`<p class="big">Pitching drops one end. Heaving drops the whole ship.</p>${Lt("pitch")}${bt("pa",()=>`<p>${q(W.pitch)} m is a pitch of only ${(Math.asin(yn(W.pitch/(W.loa/2)))*57.2958).toFixed(2)}\xB0: half her ${W.loa} m length \xD7 sin of the angle.</p>`)}${Lt("heave")}${bt("fx",()=>qn(`+ ${q(W.pitch)} + ${q(W.heave)} m`,"Sheltered water: both may be nothing."))}${bt("ld",Os)}`},{t:"Squat",v:[["section","Cut through"],["side","Whole ship"]],h:()=>`<p class="big">Moving, she pushes water back under herself. It runs faster, its pressure falls, and she sinks.</p>${Lt("speed")}${bt("cv",c0)}<p>Speed through the water, not over the ground. Half the speed is about a quarter of the squat.</p>${Lt("width")}${bt("wt",()=>he.confined?Pn("warn","Confined water",`The banks are closer than her width of influence, ${he.wi.toFixed(2)} nm, so the water has less room and she sinks more.`):`<p>Her width of influence is ${he.wi.toFixed(2)} nm. The banks are outside it, so this counts as open water.</p>`)}${Lt("cb")}${bt("fx",()=>qn(`+ ${q(he.squat)} m`,`${W.cb} \xD7 ${he.S.toFixed(3)}^0.81 \xD7 ${W.speed}^2.08 \xF7 20<br>S, the blockage: ${W.beam} \xD7 ${q(he.deep)} \xF7 (${Math.round(he.W*1852)} \xD7 ${q(he.water)})<br>Quick check for open water: Cb \xD7 V\xB2 \xF7 100 = ${q(he.open)} m`))}${bt("ld",Os)}`},{t:"Depth and tide",v:[["near","Bow"],["section","Cut through"],["side","Whole ship"]],h:()=>`<p class="big">The chart gives the depth below chart datum. The tide stands on top of it.</p><p>First take off anything the chart cannot know: sandwaves, silting, an obstruction. Check that the tide table uses the same datum.</p>${Lt("depth")}${Lt("silt")}${Lt("tide")}${Lt("press")}${bt("fx",()=>qn(`${q(W.depth)}${W.silt?" \u2212 "+q(W.silt):""} ${W.tide<0?"\u2212":"+"} ${q(Math.abs(W.tide))}${W.press===1013?"":(he.press<0?" \u2212 ":" + ")+q(Math.abs(he.press))} = ${q(he.water)} m`,"Now take her greatest dynamic draft away: "+q(he.dyn)+" m"))}${bt("ld",Os)}`},{t:"How good is the depth?",v:[["near","Bow"],["section","Cut through"]],h:()=>`<p class="big">Every charted depth has an error. The zone of confidence, CATZOC, says how large.</p>${Zo()}${bt("zt",()=>{let n=mn[W.zoc];return qn(n.a==null?"Not assessed":`${n.worse?"Worse than ":""}\xB1 ${q(he.err)} m`,n.a==null?n.sea:`${n.a.toFixed(1)} m + ${n.b*100}% of ${q(W.depth)} m<br>Position: ${n.worse?"worse than ":""}\xB1 ${pi(W.zoc,W.depth)<20?pi(W.zoc,W.depth).toFixed(1):n.pos} m. ${n.stars} stars.<br>${n.sea}`)})}<p>The bottom may lie anywhere in the purple band. Plan for the top of it.</p>${Lt("depth")}${bt("vd",kc)}${bt("ld",Os)}`},{t:"What is left?",v:[["section","Cut through"],["near","Bow"],["side","Whole ship"]],h:()=>`${bt("ld",Os)}${bt("fx",()=>qn(`${q(he.water)} \u2212 ${q(he.dyn)} = ${q(he.ukc)} m`,"Water there, less the water she needs"))}${bt("vd",kc)}<div class="seg" role="group" aria-label="Where"><button data-place="sea" aria-pressed="${W.place==="sea"}">At sea or at anchor</button><button data-place="jetty" aria-pressed="${W.place==="jetty"}">Alongside</button></div>${bt("nd",()=>`<p>${W.place==="sea"?"The minimum is 10% of the deepest draft, and never under 1 m.":"The minimum is 1.5% of the beam, and never under 0.30 m. Use the height of tide at low water."} Your own company may ask for more.</p><p>Least height of tide for this passage: <b>${q(he.worst==null?he.tideNeed:he.tideZoc)} m</b>${he.worst==null?"":", with the survey error allowed for"}.</p>`)}${Lt("local")}${Lt("speed")}${Lt("tide")}${Lt("depth")}`},{t:"Contours on the ECDIS",split:1,v:[],h:()=>`${bt("fx",()=>qn(`She needs ${q(he.least)} m charted`,`Dynamic draft ${q(he.dyn)} + minimum ${q(he.need)}${he.worst==null?"":" + survey error"} \u2212 tide ${q(W.tide)}`))}<p class="big">The chart holds only some contours. Ask for <span id="cs"></span> and the ECDIS takes the next deeper one it has.</p><div class="ctl"><label for="sc">Safety contour setting</label><span class="num"><input type="number" id="scn" min="5" max="50" step="1" aria-label="Safety contour setting"><i>m</i></span><input type="range" id="sc" min="5" max="50" step="1"></div>${bt("ct",()=>{let n=_a();return $n<he.least-.001?Pn("bad","Set too shallow",`The alarm would stay silent over water she cannot use. Set at least ${Math.ceil(he.least)} m.`):Pn("good",`The ${n} m contour is now the safety contour`,n-he.least>1?`Water between ${q(he.least)} and ${n} m is enough for her, but the ECDIS treats it as unsafe. There, the black soundings tell you more.`:"It lies close to what she needs.")})}<label class="chk"><input type="checkbox" id="hd" ${Hc?"checked":""}>This chart has a contour for every metre</label><label class="chk"><input type="checkbox" id="zl" ${jo?"checked":""}>Show the CATZOC layer</label>${Zo()}<p>Red: too shallow for her. Amber: enough, but inside the safety contour. Blue: outside it. The yellow sheet lies at the depth she needs. Heights are drawn 18 times too large, her draft too.</p><p>Soundings no deeper than the safety depth are printed black. The purple edge is how far the contour itself may be out of place. The round purple sign is a danger, a wreck at ${ci.d} m.</p><div class="ctl"><label for="sx">Move her along the track</label><span></span><input type="range" id="sx" min="0.3" max="5.6" step="0.02" value="${xr}"></div>${bt("sd",()=>'<p id="sdv"></p>')}${Lt("depth")}`},{t:"Overhead clearance",v:[["over","Bridge"],["side","Whole ship"]],h:()=>`<p class="big">The same sum, upside down. Now the lightest draft is the bad one: it lifts the mast.</p><div class="seg" role="group" aria-label="Overhead"><button data-cab="0" aria-pressed="${!W.cable}">Bridge</button><button data-cab="1" aria-pressed="${!!W.cable}">Power cable</button></div>${Lt("high")}${Lt("lightDraft")}${bt("f1",()=>qn(`Air draft ${q(Zt.air)} m`,`${q(W.high)} above the keel \u2212 ${q(W.lightDraft)} in the water`))}${Lt("charted")}${Lt("hat")}${Lt("overTide")}${bt("f2",()=>qn(`Room now ${q(Zt.room)} m`,`${q(W.charted)} on the chart + (${q(W.hat)} \u2212 ${q(W.overTide)}) because the tide is below HAT`))}${bt("f3",()=>qn(`${q(Zt.room)} \u2212 ${q(Zt.air)} \u2212 ${q(Zt.rise)} = ${q(Zt.clear)} m`,"The last part is for pitch and heave lifting the mast"))}${Lt("margin")}${bt("vd",()=>(Zt.clear<=0?Pn("bad","She would hit it","Do not proceed."):Zt.ok?Pn("good","She clears it",`With ${q(Zt.clear-W.margin)} m more than your margin.`):Pn("bad","Too close",`${q(Zt.clear)} m is less than your ${q(W.margin)} m.`))+`<p>She keeps your margin while the tide is below ${q(Zt.tideMax)} m.</p>`)}<p>${W.cable?"Electricity can jump to a mast that never touches the cable. Use the safe vertical clearance on the chart. If only the physical height is given, ask the authority how far to stay below.":"Do not count on squat to help you. She may be slower than planned."}</p><p>Check which level the chart measures heights from. Many use HAT, some use mean high water springs or another level.</p>`},{t:"The whole sheet",v:[["section","Cut through"],["near","Bow"],["side","Whole ship"]],h:()=>`${bt("vd",kc)}${bt("sh",Gv)}<button class="btn ln" id="pr">Print the sheet</button><button class="tx" id="rs">Put back the first figures</button>`},{t:"Your turn",v:[["section","Cut through"],["side","Whole ship"]],h:()=>`<p class="big">A new ship and a new place. Work it on paper, one line at a time. Answers within 5 cm count.</p>${Wv()}`}];for(let[n,e,t]of[[0,"draft","draft trim hog list"],[1,"density","density"],[2,"heel","heel"],[3,"heave","pitch heave"],[4,"speed","speed squat cb influence blockage"],[5,"tide","datum depth tide pressure silt"],[6,"catzoc","catzoc position"],[7,"ukc","ukc dynamic minimum window"],[8,"","contour"],[9,"overhead","airdraft hat overhead cable"]])Ln[n].m=e,Ln[n].w=t.split(" "),e&&Ln[n].v.unshift(["d3","In 3D"]);Ln[4].v.splice(1,1);Ln[0].v.reverse();[Ln[0].v[0],Ln[0].v[1]]=[Ln[0].v[1],Ln[0].v[0]];var u0=[0,2,5,10,15,20,30,50],_a=()=>{let n=Hc?Array.from({length:61},(e,t)=>t):u0;return il($n,n)??50},ct=_e("#panel"),ba=_e("#stage"),_t=Vm(_e("#view")),Vi=vm(_t.R,_t),rn=null,Mt=null,va="w",Xi=!0,fs=-99,nn=0,zs=()=>we||Ze||Mt||rn||Ln[Qe],yr=()=>Ze?Ze.scene==="calcair"?Im:zo[Ze.scene]||Rm:Mt?Mt.scene==="why"?Fm:Jo(Mt.scene):we?we.split?null:Jo(we.scene):rn?rn.split?null:zo[va]&&rn.marks?zo[va]:rn:sn==="d3"?In.find(n=>n.id===(Qe===9&&W.cable?"cable":Ln[Qe].m)):null;ui.M=Vi;var Vu=n=>{let e=Math.round(n*60);return`${String(e/60|0).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`},Ju=()=>{let n=he.dyn+he.need-W.depth+W.silt,e=null,t=null;for(let i=360;i<=1105;i++)Nn(i/60)>=n-1e-9&&(e??=i,t=i);return e===null?null:[Vu(e/60),Vu(t/60),"06:00","18:25",e/60,t/60]},f0=()=>{let n=s=>14+(s-6)/12.42*362,e=s=>112-s/2.6*92,t=Ju(),i=[];for(let s=6;s<=18.42;s+=.2)i.push(n(s).toFixed(1)+","+e(Nn(s)).toFixed(1));return`<svg class="lad" viewBox="0 0 390 140" role="img" aria-label="The tide through the day">${t?`<rect x="${n(t[4])}" y="8" width="${n(t[5])-n(t[4])}" height="106" fill="var(--good)" opacity=".2"/>`:""}<path d="M14 114H376" stroke="var(--ln)"/><polyline points="${i.join(" ")}" fill="none" stroke="var(--tide)" stroke-width="3"/><circle cx="${n(W.hour)}" cy="${e(Nn(W.hour))}" r="6.5" fill="#fff"/>${Xc.map((s,r)=>`<text x="${n(s.t)}" y="134" text-anchor="${["start","middle","end"][r]}">${Vu(s.t)}</text>`).join("")}</svg>`},p0=n=>`<div class="seg words">${n.map(e=>`<button data-w="${e}">${In.find(t=>t.id===e).t}</button>`).join("")}</div>`,Wi=()=>{document.body.classList.toggle("word",!!rn),document.body.classList.toggle("flat",!!yr()),_e("#mw").setAttribute("aria-pressed",!!rn),_e("#mc").setAttribute("aria-pressed",!rn&&!we&&!Ze&&!Mt),_e("#gw").setAttribute("aria-pressed",Mt?.kind==="why"),_e("#gf").setAttribute("aria-pressed",Mt?.kind==="forms"),_e("#mt").setAttribute("aria-pressed",!!Ze);{let e=we&&we.scene==="pic"&&we.p.pic,t=_e("#pic");if(!(e&&!t.hidden&&t.dataset.k===e.join())){if(e){t.dataset.k=e.join();let[i,s]=e[0]==="chart-lb.webp"?[840,1240]:[640,490];t.innerHTML=`<div style="aspect-ratio:${i}/${s}"><img src="${e[0]}" alt="Official NOAA chart with the place in question ringed" width="${i}" height="${s}"><i style="left:${e[1]/i*100}%;top:${e[2]/s*100}%"></i></div>`,t.hidden=!1,t.scrollTop=t.firstChild.offsetHeight*e[2]/s-t.clientHeight/2}}_e("#note").hidden=t.hidden=!e}_e("#mx").setAttribute("aria-pressed",!!we);let n=yr();_e("#cap").hidden=!n},Oc={},Ma=()=>{for(let n in Oc)W[n]===Oc[n]&&(W[n]=vs[n]),delete Oc[n]},$s=n=>{let e=Math.max(0,In.findIndex(r=>r.id===n)),t=(Sa(),rn=In[e]);Qe=-1,_e("#next").classList.remove("ln"),_e("#back").textContent="Back",sn="",di=[],Ma();for(let r in t.ex||{})W[r]===vs[r]&&(Oc[r]=t.ex[r],W[r]=t.ex[r]);Zi(),Xi=!0,fs=-99,nn=0,W.all=he.deep;let i=()=>({v:W,r:he,o:Zt,con:_a(),win:Ju()});va="w",ct.innerHTML=`<h2 tabindex="-1">${t.t}</h2><p class="say1">${t.say}</p>${bt("fx",()=>qn(...t.fx(i())))}${t.curve?bt("tc",()=>m0(t.curve)):""}${t.ctl.map(r=>r==="zoc"?Zo():Lt(r)).join("")}${["ukc","minimum","catzoc"].includes(n)?bt("vd",kc):""}${t.how?`<ol class="how">${t.how.map(r=>`<li>${r}</li>`).join("")}</ol>`:""}<p>${t.why}</p>${Rc[n]?`<div class="fd wide"><button class="btn ln" data-i="${Rc[n]}" aria-expanded="false">Where to read it on board</button></div><div class="ib" id="i-${Rc[n]}" hidden></div>`:""}${i0[n]?`<button class="btn ln" data-x="${i0[n]}">Solve a problem on this</button>`:""}${t.src?`<p class="src">Source: ${t.src.split(",").map(r=>`<a href="${Mc[r][1]}" target="_blank" rel="noopener">${Mc[r][0]}</a>`).join(", ")}</p>`:""}`,ct.scrollTop=0,innerWidth<=860&&scrollY>10&&scrollTo(0,0),_e("#steps").innerHTML=`<li class="pick"><select id="pk" aria-label="Choose a word">${Ru.map((r,a)=>`<optgroup label="${r}">${In.filter(o=>o.g===a).map(o=>`<option value="${o.id}"${o===t?" selected":""}>${o.t}</option>`).join("")}</optgroup>`).join("")}</select><span>${e+1} of ${In.length}</span></li>`,_e("#back").disabled=!e,_e("#next").textContent=e===In.length-1?"Now work it out":"Next: "+In[e+1].t,ba.classList.toggle("split",!!t.split),_e("#chart").hidden=!t.split,_e("#views").innerHTML=t.marks?Ku("w",va):"",t.split&&(qi||=Pc(_t.R),Bs=!0),history.replaceState(null,"","#"+t.id),us(1),Wi();let s=new Set(vr("ukc.words")||[]);s.add(t.id),ps("ukc.words",[...s])},qi=null;ui.A=_t;var qv=[["f","Forward"],["m","Midship"],["a","Aft"]],Ku=(n,e,t="")=>[[n,"Whole ship"],...qv.map(([i,s])=>[t+i,s])].map(([i,s])=>`<button data-v="${i}" aria-pressed="${e===i}">${s}</button>`).join(""),Xv=()=>{let n=W.mday,e=r=>16+r/24*360,t=r=>104-(r+.8)/3.3*88,i=cr((n-1)*1440+W.thour*60),s=[];for(let r=0;r<=24;r++)s.push(e(r)+","+t(dr(n,r)).toFixed(1));return`<svg class="lad" viewBox="0 0 390 134" role="img" aria-label="Height of tide on this day"><path d="M10 ${t(0)}H382" stroke="var(--tide)" stroke-dasharray="4 4"/><polyline points="${s.join(" ")}" fill="none" stroke="var(--tide)" stroke-width="3"/>${No(n).map(r=>{let a=e(r[0]%1440/60),o=t(r[1]/100);return`<circle cx="${a}" cy="${o}" r="3.5" fill="var(--tide)"/><text x="${yn(a,28,356)}" y="130" text-anchor="middle">${$t(r[0])}</text>`}).join("")}<circle cx="${e(W.thour)}" cy="${t(i.h)}" r="7" fill="#fff"/></svg>`},Yv=()=>{let n=i=>12+(i-1)/31*366,e=i=>92-(i+.7)/3*78,t=[];for(let i=0;i<744;i+=2)t.push(n(1+i/24).toFixed(1)+","+e(dr(1,i)).toFixed(1));return`<svg class="lad" viewBox="0 0 390 126" role="img" aria-label="The tide through December 2026: large ranges near new and full Moon"><rect x="${n(W.mday)}" y="4" width="${366/31}" height="94" fill="#fff" opacity=".22"/><polyline points="${t.join(" ")}" fill="none" stroke="var(--tide)" stroke-width="1.6"/>${[[8.7,"New","#26343f"],[16.9,"First quarter",""],[23.7,"Full","#fff"],[30.5,"Last",""]].map(([i,s,r])=>`<circle cx="${n(i)}" cy="106" r="5" fill="${r||"#8fa1ab"}" stroke="#fff"/><text x="${yn(n(i),20,362)}" y="124" text-anchor="middle">${s}</text>`).join("")}</svg>`},m0=n=>n==="spd"?c0():n==="day"?Xv():n==="month"?Yv():f0(),Zv=n=>{let[e,t,i,s,r]=xa[n];return`<div class="card">${Km(i)}<p><b>What it is for</b>${e}</p><p><b>Where to read it</b>${t}</p>${(s||[]).map(([a,o,l])=>`<p><b>${a}</b>${o}${l?` <a href="${l[1]}" target="_blank" rel="noopener">Manual</a>`:""}</p>`).join("")}${r?`<button class="btn ln" data-vid="${r[0]}">Watch: ${r[1]}</button>`:""}${i==="bridge"?'<p class="src">Chart: NOAA. Not for navigation.</p>':""}</div>`};ct.addEventListener("click",n=>{let e=n.target.closest("[data-vid],[data-i]");if(!e)return;if(e.dataset.vid){let s=document.createElement("div");s.className="vid",s.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${e.dataset.vid}?autoplay=1" title="${e.textContent}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><p class="src">A video by others, on YouTube. Your own manual comes first.</p>`,e.replaceWith(s);return}let t=_e("#i-"+e.dataset.i),i=t.hidden;ct.querySelectorAll(".ib").forEach(s=>{s.hidden=!0,s.innerHTML=""}),ct.querySelectorAll("[data-i]").forEach(s=>s.setAttribute("aria-expanded","false")),i&&(t.innerHTML=Zv(e.dataset.i),t.hidden=!1,e.setAttribute("aria-expanded","true"))});var Ze=null,ju=ga.flatMap(n=>n[1]),g0=()=>{let n=zu(Ze.T);Ze.s=n,n.r&&(Ze.ok=n),ps("ukc.tool",Ze.T)},Si=(n,e,t)=>`<tr${t?' class="sum"':""}><th scope="row">${n}</th><td>${e}</td></tr>`,Jv=()=>{let n=Ze.s;if(!n.r)return`<div class="res wait"><b>${n.bad.length?"Check this":"Not ready"}</b><p>${n.bad.length?n.bad.map(i=>i[1]).join("<br>"):"Still needed: "+n.need.map(i=>({t1:"time of the water before",h1:"its height",t2:"time of the water after",h2:"its height",eta:"time she crosses",pct:"the clearance your company asks for",local:"the clearance the port asks for"})[i]||ju.find(s=>s[0]===i)[1].toLowerCase()).join(", ")+"."}</p></div>`;let e=n.r;return`<div class="res ${{ok:"good",zoc:"warn",unknown:"warn",short:"bad",stop:"bad"}[e.state]}"><b>${q(e.ukc)} m under the keel</b><p>${{ok:"Enough. ",zoc:"Enough on the chart only. ",unknown:"The survey cannot be trusted. ",short:"Not enough. ",stop:"She would touch. "}[e.state]}${n.by==="port"?"The port asks":"Your company asks"} ${q(e.need)} m.${Ze.T.rb==="both"?` ${n.by==="port"?"The company asks":"The port asks"} ${q(n.by==="port"?n.co:n.po)} m, so the larger counts.`:""}${e.worst==null?" The depth error is not known.":` At the worst of the survey ${q(e.worst)} m.`}</p></div>`},Kv=()=>{let n=Ze.s,e=n.o;return n.oNeed?.length?`<div class="res wait"><b>Overhead</b><p>Still needed: ${n.oNeed.map(t=>ju.find(i=>i[0]===t)[1].toLowerCase()).join(", ")}.</p></div>`:e?`<div class="res ${e.clear<=0?"bad":e.ok?"good":"warn"}"><b>${q(e.clear)} m overhead</b><p>${e.clear<=0?"She would hit it. ":e.ok?"Enough. ":"Less than your margin. "}${q(e.room)} m of room \u2212 ${q(e.air)} m air draft \u2212 ${q(e.rise)} m of motion. Highest tide to pass: ${q(e.tideMax-n.r.press-n.v.surge)} m.</p></div>`:""},jv=()=>{let n=Ze.s,e=n.r;if(!e)return"";let t=(s,r)=>Math.abs(r)>.004?Si(s,(r<0?"\u2212 ":"+ ")+q(Math.abs(r))):"",i=Ze.T;return`<h3>What she can do</h3><table><tbody>${Si("Deepest draft here",n.maxDraft==null?"None":q(n.maxDraft)+" m")}${i.meth==="own"?"":Si("Greatest speed",n.maxSpeed==null?"None":n.maxSpeed>=29.9?"Not limited":(Math.floor(n.maxSpeed*2+1e-6)/2).toFixed(1)+" kn")}${Si("Least height of tide",q(n.minTide)+" m")}${n.hours?Si("Safe hours on this tide",n.hours.length?`${$t(n.hours[0])} to ${$t(n.hours[1])}`:"None"):""}</tbody></table><p class="src">Each keeps ${q(e.need)} m${e.worst==null?"":", even at the worst of the survey"}.</p>
<details><summary>Show the whole sum</summary><table><tbody>${Si("Charted depth",q(n.v.depth))}${t("Silting",-n.v.silt)}${t("Tide",n.v.tide)}${t("Wind and surge",n.v.surge)}${t("Air pressure",e.press)}${Si("Water there",q(e.water),1)}${Si("Deepest draft",q(e.deep))}${t("Density",e.dens)}${t("Roll and heel",e.heel)}${t("Pitch",e.pitch)}${t("Heave",e.heave)}${t("Squat",e.squat)}${Si("Water she needs",q(e.dyn),1)}${Si("Under-keel clearance",q(e.ukc),1)}${e.err==null?"":t("Survey error, zone "+n.v.zoc,-e.err)+Si("At the worst",q(e.worst),1)}</tbody></table><p>${e.confined?"Banks are close, so this is confined water. ":""}${n.spread?`The published squat formulas that hold here give ${q(n.spread[0])} to ${q(n.spread[1])} m.`:""}${n.limits?"":" This squat formula is outside the limits it was tested for. Use her own table."}</p></details>`},Qv=()=>{let n=Ze.s.win;if(!n)return"";let e=60,t=l=>14+(l-n.a)/(n.b-n.a)*362,i=Math.min(n.h1,n.h2),s=Math.max(n.h1,n.h2),r=l=>74-(l-i)/Math.max(.1,s-i)*56,a=[];for(let l=0;l<=e;l++)a.push(t(n.a+(n.b-n.a)*l/e).toFixed(1)+","+r(ha(n.h1,n.h2,l/e)).toFixed(1));let o=Ze.s.hours;return`<svg class="lad" viewBox="0 0 390 104" role="img" aria-label="The tide between the two waters">${o?.length?`<rect x="${t(o[0])}" y="6" width="${Math.max(2,t(o[1])-t(o[0]))}" height="74" fill="var(--good)" opacity=".22"/>`:""}<polyline points="${a.join(" ")}" fill="none" stroke="var(--tide)" stroke-width="3"/><circle cx="${t(n.t)}" cy="${r(Ze.s.v?.tide??0)}" r="7" fill="#fff"/><text x="14" y="100">${$t(n.a)}</text><text x="376" y="100" text-anchor="end">${$t(n.b)}</text><text x="195" y="100" text-anchor="middle">${$t(n.t)}: ${q(Ze.s.v?.tide??0)} m</text></svg>`},x0=()=>{for(let[t,i]of[["#to",Jv],["#ta",Kv],["#ts",jv],["#tt",Qv],["#tv",ew],["#tl",tw]]){let s=_e(t);if(s){let r=s.querySelector("details")?.open;s.innerHTML=i(),r&&(s.querySelector("details").open=!0)}}let n=Ze.s.win,e=_e("#te");e&&(e.parentElement.hidden=!n,n&&document.activeElement!==e&&(e.min=n.a,e.max=n.b,e.value=n.t)),ct.querySelectorAll("[data-r]").forEach(t=>{let i=parseFloat(Ze.T[t.dataset.r]);document.activeElement!==t&&isFinite(i)&&(t.value=i)}),ct.querySelectorAll("[data-t]").forEach(t=>t.toggleAttribute("aria-invalid",Ze.s.bad.some(i=>i[0]===t.dataset.t))),ct.querySelectorAll("[data-for]").forEach(t=>{t.hidden=Go(Ze.T,t.dataset.for)}),!Ze.s.o&&Ze.scene==="calcair"&&(Ze.scene="calc"),y0()},y0=()=>{_e("#views").innerHTML=Ku("calc",Ze.scene,"c")+(Ze.ok?.o?`<button data-v="calcair" aria-pressed="${Ze.scene==="calcair"}">Overhead</button>`:"")},ew=()=>Ze.s.at?h0(Ze.s.at,Ze.s.v.speed):"",tw=()=>Ze.s.r?`<h3>The sum, drawn</h3>${Os([Ze.s.r,Ze.s.v,-1])}`:"",Dc={cb:[.5,.95,.01],speed:[0,20,.5]},Nc=n=>xa[n]?`<button class="qm" type="button" data-i="${n}" aria-expanded="false" aria-label="Where to read it, and what it is for">?</button>`:"",Fc=n=>xa[n]?`<div class="ib" id="i-${n}" hidden></div>`:"",nw=([n,e,t])=>{let i=Ze.T,s=["own","tide","t1","h1","t2","h2","eta","pct","min","local","ppct"].includes(n)?` data-for="${n}"`:"";if(n==="zoc")return`<div class="fd wide"><span class="lb">${e}</span>${Nc(n)}<div class="seg zs">${Object.keys(mn).map(a=>`<button type="button" data-tz="${a}" aria-pressed="${i.zoc===a}">${a}</button>`).join("")}</div></div>${Fc(n)}`;if(n==="tm")return`<div class="fd wide"><div class="seg zs">${[["table","From the tide table"],["know","I know the height"]].map(([a,o])=>`<button type="button" data-tm="${a}" aria-pressed="${i.tm===a}">${o}</button>`).join("")}</div>${Nc("tide")}</div>${Fc("tide")}`;if(n==="rb")return`<div class="fd wide"><div class="seg zs" role="group" aria-label="UKC required by">${[["co","Company policy"],["port","Port"],["both","Both"]].map(([a,o])=>`<button type="button" data-rb="${a}" aria-pressed="${i.rb===a}">${o}</button>`).join("")}</div></div>`;if(n==="meth")return`<div class="fd"><label for="f-meth">${e}</label>${Nc(n)}<select id="f-meth" data-t="meth">${Ou.map(([a,o])=>`<option value="${a}"${i.meth===a?" selected":""}>${o}</option>`).join("")}</select></div>${Fc(n)}`;let r=["t1","t2","eta"].includes(n);return`<div class="fd"${s}><label for="f-${n}">${e}</label>${n==="tide"||["t1","h1","t2","h2","eta","min","ppct"].includes(n)?"<span></span>":Nc(n)}<span class="num"><input id="f-${n}" data-t="${n}" type="text" inputmode="${["tide","h1","h2","surge"].includes(n)?"text":r?"numeric":"decimal"}" value="${i[n]??""}" placeholder="${r?"08:27":""}" autocomplete="off" maxlength="9"><i>${t}</i></span>${Dc[n]?`<input class="rg" type="range" data-r="${n}" min="${Dc[n][0]}" max="${Dc[n][1]}" step="${Dc[n][2]}" value="${parseFloat(i[n])||0}" aria-label="${e}">`:""}</div>${Fc(n)}`},_r=()=>{Sa(),Ma(),rn=null,Qe=-1,sn="",di=[];{let t={...Bu,...vr("ukc.tool")||Vo};t.deep&&!t.df&&!t.da&&(t.df=t.dm=t.da=t.deep),delete t.deep,Ze={T:t,scene:"calc"}}g0(),Ze.ok||(Ze.ok=zu(Vo)),nn=0,history.replaceState(null,"","#calculator"),ba.classList.remove("split"),_e("#chart").hidden=!0,_e("#steps").innerHTML='<li class="pick"><b>Your own ship</b><span>Type over the example</span></li>',ct.innerHTML=`<h2 tabindex="-1" class="vh">Clearance calculator</h2><div id="to" role="status"></div><div id="ta"></div>${ga.map(([t,i],s)=>{let r=i.map(nw).join("")+(t==="Tide"?'<div id="tt"></div><div class="fd wide"><label for="te" class="vh">Time she crosses</label><input type="range" id="te" step="1"></div>':"")+(t==="Speed and squat"?'<div id="tv"></div>':"")+(t.startsWith("Drafts")?'<p class="src">The yellow bars on her side in the picture show these.</p>':"");return s<ga.length-2?`<h3>${t}</h3><div class="fs">${r}</div>`:`<details class="fg"><summary>${t}</summary><div class="fs">${r}</div></details>`}).join("")}<div id="tl"></div><div id="ts"></div><div class="help"><button class="btn ln" id="tx">Load the example</button><button class="btn ln" id="tp">Print or save as PDF</button></div><p class="src">You may type feet, such as 76 ft. The figures stay in this browser. This is a check, not a passage plan: the company\u2019s own sheet and the master decide.</p>`,ct.scrollTop=0,innerWidth<=860&&scrollY>10&&scrollTo(0,0);let n=_e("#back"),e=_e("#next");n.disabled=!1,n.textContent="Clear all",e.textContent="Copy the result",e.classList.remove("ln"),x0(),Wi()},Bc=(n,e)=>{Ze.T[n]=e,g0(),x0()};ct.addEventListener("input",n=>{if(!Ze)return;let e=n.target;if(e.dataset.t)Ze.T.df!==void 0&&["df","dm","da"].includes(e.dataset.t)&&zo[Ze.scene]&&(Ze.scene="c"+{df:"f",dm:"m",da:"a"}[e.dataset.t]),Bc(e.dataset.t,e.value);else if(e.dataset.r){let t=e.dataset.r,i=(+e.value).toFixed(t==="cb"?2:1).replace(/\.0$/,"");_e("#f-"+t).value=i,Bc(t,i)}else if(e.id==="te"){let t=$t(+e.value);_e("#f-eta").value=t,Bc("eta",t)}});ct.addEventListener("click",n=>{let e=Ze&&n.target.closest("button");if(!e)return;let t=e.dataset;t.tz||t.tm||t.rb?(ct.querySelectorAll(".ib").forEach(i=>{i.hidden=!0,i.innerHTML=""}),ct.querySelectorAll("[data-i]").forEach(i=>i.setAttribute("aria-expanded","false")),e.parentElement.querySelectorAll("button").forEach(i=>i.setAttribute("aria-pressed",i===e)),Bc(t.tz?"zoc":t.tm?"tm":"rb",t.tz||t.tm||t.rb)):e.id==="tx"?(ps("ukc.tool",Vo),_r()):e.id==="tp"&&(ct.querySelectorAll("#ts details").forEach(i=>i.open=!0),print())});var iw=()=>{let n=Ze.s,e=n.r;return e?["Under-keel clearance check, cadetship.in/ukc",...ju.filter(t=>t.length>3&&Ze.T[t[0]]!==""&&!Go(Ze.T,t[0])).map(t=>`${t[1]}: ${Ze.T[t[0]]} ${t[2]}`.trim()),`Survey zone: ${n.v.zoc}`,`Squat: ${q(e.squat)} m, ${Ou.find(t=>t[0]===Ze.T.meth)[1]}`,`Height of tide: ${q(n.v.tide)} m`,`Water there: ${q(e.water)} m`,`Water she needs: ${q(e.dyn)} m`,`UNDER-KEEL CLEARANCE: ${q(e.ukc)} m`,`Required: ${q(e.need)} m, ${n.by==="port"?"port requirement":"company policy"}`,e.worst==null?"Survey error not known":`At the worst of the survey: ${q(e.worst)} m`,...n.o?[`OVERHEAD CLEARANCE: ${q(n.o.clear)} m`]:[]].join(`
`):""},sw=async()=>{let n=iw(),e=_e("#next");if(!n)e.textContent="Fill in the figures first";else try{await navigator.clipboard.writeText(n),e.textContent="Copied"}catch{e.textContent="Copying was not allowed"}setTimeout(()=>{Ze&&(e.textContent="Copy the result")},1800)};ui.tool=_r;ui.tl=()=>Ze;var we=null,_0="ukc.ex",Gs=()=>vr(_0)||{},Qu=n=>hi.find(e=>e.id===n),Jo=n=>Nm[n]||In.find(e=>e.id===(n==="pic"?we.p.w:n)),i0={ukc:"ukc",draft:"draft",trim:"draft",hog:"draft",cb:"squat",density:"density",heel:"heel",pitch:"motion",heave:"motion",squat:"squat",datum:"water",depth:"water",tide:"water",pressure:"water",silt:"water",influence:"banks",blockage:"banks",catzoc:"zoc",dynamic:"dynamic",minimum:"need",window:"tide",contour:"contour",airdraft:"overhead",hat:"overhead",overhead:"overhead",cable:"cable",moon:"moon",spring:"moon",differ:"moon",table:"table",surge:"effect",stream:"effect",both:"effect"},v0=()=>we&&!we.open&&!we.show,s0=()=>{if(Ze)return[Ze.ok.r,Ze.ok.o];if(Mt?.src)return[Mt.src.r,Mt.src.o];let n=we?.p.over?{...he,...we.p.over(he)}:he;return v0()?[{...n,q:1},{...Zt,q:1}]:[n,Zt]},rw=n=>{if(!v0())return n;let e=we.p.hide;if(we.tut>=0||e!=="all"){for(let t of[...Array.isArray(e)?e:[],...we.p.pick?[]:[q(we.p.ans),q(we.p.ans).replace("-","\u2212")]])n=n.split(t).join("?");return n}return n.replace(/[−-]?\d+([.:]\d+)?/g,"?")},Sa=()=>{if(Ze=null,Mt){let n=Mt.keep;Mt=null,n&&Object.assign(W,n)}we&&(Object.assign(W,we.keep),we=null,Bs=!0,jo=!0,Xi=!0)},aw=()=>{let n=Gs(),e=hi.map(s=>{let r=n[s.id];return r?.m?1:r?.n?4:2}),t=e.reduce((s,r)=>s+r,0),i=Math.random()*t;return hi[Math.max(0,e.findIndex(s=>(i-=s)<0))].id},Hs=(n,e={})=>{let t=we;Sa(),Ma();let i=n==="mix",s=i?aw():Qu(n)?n:hi[0].id,r={...W,cable:W.cable};rn=null,Qe=-1,sn="",di=[];let a=zm(s,t?.p.id===s?t.p.kind:-1,e.kind??(Gs()[s]?.n||t?.p.id===s?void 0:0));we={p:a,mix:i,keep:r,tries:0,help:0,open:0,show:0,tut:-1,scene:a.pic?"pic":a.w,split:a.split},Object.assign(W,a.set,a.hold||{}),a.split?(qi||=Pc(_t.R),Bs=!1,$n=5,jo=!1,xr=1):Bs=!0,Xi=!1,fs=-99,nn=0,Zi(),b0(),history.replaceState(null,"","#x-"+(i?"mix":s))},ow=()=>{let n=we.p;Object.assign(W,n.set,n.after||{}),n.chart>1&&($n=n.chart)},Gc=()=>{let n=we.p,e=hi,t=Gs();ba.classList.toggle("split",!!n.split),_e("#chart").hidden=!n.split,_e("#views").innerHTML=we.tut<0&&(n.pic||(we.open||we.show)&&n.sim)?[...n.pic?[["pic","The chart"]]:[],[n.w,"The figures"],...(we.open||we.show)&&n.sim?[[n.sim,"Sail it"]]:[]].map(([a,o])=>`<button data-v="${a}" aria-pressed="${we.scene===a}">${o}</button>`).join(""):"",_e("#steps").innerHTML=`<li class="pick"><select id="px" aria-label="Choose a topic">${[...new Set(e.map(a=>a.g))].map(a=>`<optgroup label="${a}">${e.filter(o=>o.g===a).map(o=>`<option value="${o.id}"${!we.mix&&o.id===n.id?" selected":""}>${o.t}${t[o.id]?.m?" \u2713":""}</option>`).join("")}${a==="All together"?`<option value="mix"${we.mix?" selected":""}>Mixed, weak topics first</option>`:""}</optgroup>`).join("")}</select><span>${e.filter(a=>t[a.id]?.m).length} of ${e.length} known</span></li>`;let i=e.findIndex(a=>a.id===n.id),s=_e("#back"),r=_e("#next");we.tut>=0?(s.disabled=!1,s.textContent="Back",r.textContent=we.tut<n.steps.length-1?"Next step":"Now solve one yourself"):(s.textContent="Back",s.disabled=we.mix||!i,r.textContent=we.open?we.mix||!t[n.id]?.m||i===e.length-1?"Another one":"Next: "+e[i+1].t:"Skip this one"),r.classList.toggle("ln",we.tut<0&&!we.open),us(1),Wi()},w0=n=>`<table class="gv"><tbody>${n.give.map(([e,t])=>`<tr><th scope="row">${e}</th><td>${t}</td></tr>`).join("")}</tbody></table>`,ef=n=>{let e=Gs()[n]||{},t=e.m?3:Math.min(3,e.s||0);return`<p class="dots" aria-label="${e.m?"Known":t+" of 3 right in a row"}">${[0,1,2].map(i=>`<i${i<t?' class="on"':""}></i>`).join("")}<span>${e.m?"You know this one":t?`${3-t} more in a row`:"Three right in a row and you know it"}</span></p>`},b0=()=>{let n=we.p;di=[],ct.innerHTML=`<h2 tabindex="-1">${Qu(n.id).t}</h2>${ef(n.id)}<p class="say1">${n.say}</p>${w0(n)}<form class="ask" id="xf" novalidate>${n.pick?`<p class="q">${n.ask}</p><div class="seg picks">${n.pick.map((e,t)=>`<button type="button" data-pk="${t}">${e}</button>`).join("")}</div>`:`<label for="xa" class="q">${n.ask}</label><div class="row"><span class="num"><input id="xa" type="text" inputmode="${n.neg?"text":"decimal"}" autocomplete="off" maxlength="9"><i>${n.unit}</i></span><button class="btn">Check</button></div>`}</form><div id="xo" role="status"></div><div class="help"><button class="btn ln" id="xt">Show me how</button><button class="btn ln" id="xh">Hint</button></div><div id="xm"></div>`,ct.scrollTop=0,innerWidth<=860&&scrollY>10&&scrollTo(0,0),Gc()},tf=n=>{let e=we.p,t=e.steps[n],i=n===e.steps.length-1;we.help=1,we.tut=n,we.show=0,we.open=0,we.scene=Jo(t[2])&&!e.split?t[2]:e.w,Object.assign(W,e.set,e.id==="plan"&&i?{}:e.hold||{}),e.split&&i&&($n=e.chart>1?e.chart:e.ans),i&&(we.show=1),fs=-99,nn=0,Zi(),di=[],ct.innerHTML=`<h2 tabindex="-1">${Qu(e.id).t}</h2><p class="cnt">Step ${n+1} of ${e.steps.length}</p><p class="say1">${t[0]}</p>${t[1]?qn(t[1]+(i&&!e.pick&&t[1].includes(" = ")&&e.unit?" "+e.unit:"")):""}${i?`<p>${e.why}</p>`:""}<details${n?"":" open"}><summary>The problem</summary><p>${e.say}</p>${w0(e)}</details>${n?`<div class="done">${e.steps.slice(0,n).map(s=>`<p>${s[0]}${s[1]?` <b>${s[1]}</b>`:""}</p>`).join("")}</div>`:""}`,ct.scrollTop=0,Gc(),ct.querySelector("h2").focus({preventScroll:!0})},Wu=n=>{let e=Gs(),t=e[we.p.id]||{s:0,n:0,k:0};t.n++,n?(t.k++,t.s=we.help||we.tries?t.s:t.s+1,t.s>=3&&(t.m=1)):t.s=0,e[we.p.id]=t,ps(_0,e)},r0=(n,e)=>{let t=we.p;(!n||we.tries)&&(we.missed=1),n&&Wu(!t.pick||n),we.open=1,we.show=1,ow(),t.split&&!(t.chart>1)&&($n=t.ans),Xi=!Ti,fs=-99,nn=0,t.sim&&(we.scene=t.sim),Zi();let i=Jo(t.w),s=_e("#xo"),r=()=>t.over?{...he,...t.over(he)}:he;ct.querySelectorAll("#xf button,#xf input").forEach(a=>a.disabled=!0),ct.querySelector(".help").hidden=!0,ct.querySelector(".dots").outerHTML=ef(t.id),s.innerHTML=Pn(n?"good":"bad",n?"Right":"Not this time",e||t.why)+(e?`<p>${t.why}</p>`:"")+`<div class="done">${t.steps.map(a=>`<p>${a[0]}${a[1]?` <b>${a[1]}</b>`:""}</p>`).join("")}</div>`,!t.split&&!t.lock&&(_e("#xm").innerHTML=`<h3>Now change the figures and watch</h3>${bt("fx",()=>qn(...i.fx({v:W,r:r(),o:Zt,con:_a(),win:Ju()})))}${i.curve&&!(i.curve==="spd"&&t.over)?bt("tc",()=>m0(i.curve)):""}${i.ctl.map(a=>a==="zoc"?Zo():Lt(a)).join("")}<div class="see"><p>Read about it</p>${p0([t.w])}</div>`),W.all=he.deep,Gc(),s.scrollIntoView({block:"nearest",behavior:Ti?"auto":"smooth"})},M0=n=>{let e=we.p,t=$m(e,n);if(t.ok)return r0(!0,t.t);if(e.pick)return Wu(!1),r0(!1,t.t);!we.tries&&!we.help&&Wu(!1),we.tries++,e.try&&(W[e.try]=yn(n,0,16),we.show=1,we.scene=e.sim,nn=0,Zi()),e.split&&($n=yn(Math.round(n),5,50)),_e("#xo").innerHTML=Pn("bad",we.tries>1?"Still not right":"Not quite",t.t+(e.try?" Watch her cross at that speed.":e.split?" The chart shows your setting.":"")),ct.querySelector(".dots").outerHTML=ef(e.id),Gc();let i=_e("#xa");i.focus({preventScroll:!0}),i.select()};ct.addEventListener("submit",n=>{if(n.target.id!=="xf")return;n.preventDefault();let e=_e("#xa");if(!e||e.disabled)return;let t=e.value.trim().replace(",",".").replace(/[−–]/,"-"),i=parseFloat(t);if(!t||!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)){_e("#xo").innerHTML="<p>Type your answer as a number, for example 2.35.</p>";return}M0(i)});ct.addEventListener("click",n=>{let e=n.target.closest("button");e&&(e.dataset.x?Hs(e.dataset.x):we&&e.dataset.pk!=null?M0(+e.dataset.pk):e.id==="xt"?tf(0):e.id==="xh"&&(we.help=1,e.disabled=!0,_e("#xo").innerHTML=`<p class="hint">${we.p.hint}</p>`))});_e("#steps").addEventListener("change",n=>{n.target.id==="px"&&Hs(n.target.value)});var lw=()=>{if(we.tut>=0)we.tut<we.p.steps.length-1?tf(we.tut+1):Hs(we.mix?"mix":we.p.id,{kind:we.p.kind});else{let n=hi.findIndex(t=>t.id===we.p.id),e=we.open&&!we.mix&&Gs()[we.p.id]?.m&&n<hi.length-1;Hs(we.mix?"mix":e?hi[n+1].id:we.p.id)}ct.querySelector("h2").focus({preventScroll:!0})},hw=()=>{we.tut>0?tf(we.tut-1):we.tut===0?(we.tut=-1,we.show=0,we.scene=we.p.pic?"pic":we.p.w,Object.assign(W,we.p.set,we.p.hold||{}),we.p.split&&($n=5),Zi(),b0()):Hs(hi[Math.max(0,hi.findIndex(n=>n.id===we.p.id)-1)].id)},zc=()=>Hs(hi.find(n=>!Gs()[n.id]?.m)?.id||"mix");ui.task=Hs;ui.ex=()=>we;var cw={...vs,fwd:23,aft:23,midP:23,midS:23,speed:10},dw=n=>{let e=he.water-he.deep,t=[["Squat",he.squat,"squat"],["Roll",he.heel,"heel"],["Pitch and swell",he.pitch+he.heave,"heave"],["Survey error",he.err,"zoc"]].slice(0,Math.min(n,4)),i=390,s=i/e,r=0,a=e,o=t.map(([h,c,d])=>{a-=c;let u=`<rect x="${r.toFixed(1)}" y="22" width="${(c*s).toFixed(1)}" height="34" fill="var(--${d})"/>`;return r+=c*s,u}).join(""),l=a>=he.need;return`<svg class="lad" viewBox="0 0 ${i} 82" role="img" aria-label="${q(e)} metres at rest, ${q(a)} metres left"><text x="0" y="14">At rest ${q(e)} m</text>${o}<rect x="${r.toFixed(1)}" y="22" width="${Math.max(0,i-r).toFixed(1)}" height="34" fill="${n<5?"#e9f2f6":l?"var(--good)":"var(--bad)"}"/>${n>=5?`<path d="M${(i-he.need*s).toFixed(1)} 16V62" stroke="#fff" stroke-width="3"/><text x="${(i-he.need*s-7).toFixed(1)}" y="76" text-anchor="end">Must keep ${q(he.need)}</text>`:""}<text x="${i}" y="76" text-anchor="end">Left ${q(a)} m</text></svg><p class="keys">${t.map(([h,c,d])=>`<span style="--c:var(--${d})">${h} ${q(c)}</span>`).join("")}</p>`},qu=[{t:"Why do we calculate?",s:()=>`The chart says ${q(W.depth)} m, and the tide adds ${q(W.tide)}. Her draft is ${q(he.deep)} m.`,p:()=>`So ${q(he.water-he.deep)} m is left. Is that not plenty? It would be, if she lay still in calm water on a perfect chart. At sea none of that is true. Press Next and watch the water go.`},{t:"Moving, she sinks",s:()=>`At ${W.speed} knots she sinks ${q(he.squat)} m. This is squat.`,p:()=>"She pushes the water out of her way and it rushes back under her. Fast water has less pressure, so she sits lower. Twice the speed, about four times the squat."},{t:"She rolls",s:()=>`Only ${W.heel}\xB0 of roll puts one edge ${q(he.heel)} m deeper.`,p:()=>`She is ${W.beam} m wide. A small lean at the middle is a long way down at the side.`},{t:"The sea moves her",s:()=>`Pitch and swell take ${q(he.pitch+he.heave)} m more.`,p:()=>"The swell drops one end, then the whole ship. The lowest moment is the one that counts."},{t:"The chart can be wrong",s:()=>`The floor may be ${q(he.err)} m higher than printed.`,p:()=>`Every survey has an error, and the chart tells how large: this is zone ${W.zoc}, the best there is. In older surveys the error is several metres.`},{t:"So what is really left?",s:()=>`Not ${q(he.water-he.deep)} m. Only ${q(he.worst)} m.`,p:()=>`The company says she must keep ${q(he.need)} m, a tenth of her draft. She has less. Nobody could see that by looking at the chart. That is why we calculate.`},{t:"If nobody does the sum",x:{depth:24.6,speed:13},scene:"run",s:()=>"She touches the bottom.",p:()=>`Here the depth was ${q(W.depth)} m and she kept ${W.speed} knots. On paper she had ${q(he.water-he.deep)} m to spare. A touch can open her hull, spill the cargo and close the channel. Even before she touches, a ship close to the bottom steers and stops badly. <a href="${Mc[7][1]}" target="_blank" rel="noopener">MCA, MGN 199</a>`},{t:"Now put it right",x:{},free:1,s:()=>"Slow down, or wait for more tide.",p:()=>"Move the sliders until the bar turns green. This is what the calculation is for: it tells you what to change before you go."},{t:"That is all it is",s:()=>"Water there, less the water she needs, is what is left.",p:()=>"Then one question: is it more than she must keep? Everything else here only finds those two figures.",end:1}],wa=n=>{Mt?.kind!=="why"&&(Sa(),Ma(),Mt={kind:"why",keep:{...W}}),rn=null,Qe=-1,sn="",di=[];let e=qu[n];Mt.scene=e.scene||"why",Mt.step=n,Object.assign(W,cw,e.x||{},e.end?{speed:5}:{}),Zi(),Xi=!0,fs=-99,nn=0,Mt.i=e.scene?n:Math.min(n,5),ct.innerHTML=`<h2 tabindex="-1">${e.t}</h2>${bt("wy",()=>`<p class="say1">${e.s()}</p>`)}${e.scene?"":bt("wb",()=>dw(Math.min(n,5)))}${e.free?`${bt("wv",()=>he.worst>=he.need?Pn("good","She can go",`${q(he.worst)} m is left at the worst, and she must keep ${q(he.need)}.`):Pn("bad","Not enough yet",`${q(Math.max(0,he.worst))} m is left at the worst. She must keep ${q(he.need)}.`))}${Lt("speed")}${Lt("tide")}`:""}${bt("wp",()=>`<p>${e.p()}</p>`)}${e.end?'<div class="help"><button class="btn ln" data-go="forms">All formulas</button><button class="btn ln" data-go="calc">Calculator</button></div>':""}`,ct.scrollTop=0,innerWidth<=860&&scrollY>10&&scrollTo(0,0),S0(`<b>Step ${n+1} of ${qu.length}</b>`),_e("#back").disabled=!n,_e("#back").textContent="Back",_e("#next").textContent=e.end?"Start the exercises":"Next",e.end&&ps("ukc.why",1),history.replaceState(null,"","#why")},S0=n=>{ba.classList.remove("split"),_e("#chart").hidden=!0,_e("#views").innerHTML="",_e("#next").classList.remove("ln"),_e("#steps").innerHTML=`<li class="pick">${n}</li>`,Wi()},Xu=()=>Mt.src?[Mt.src.v,Mt.src.r,Mt.src.o]:[W,he,Zt],a0=n=>n.t?`<b>${n.t}</b>`:n.x&&Nu(n)?`${n.x} = <b>${Nu(n)}</b>${n.e?` ${n.e}`:""}`:n.e||"",Vc=()=>{let n=Ze?.ok&&Ze.s.r?{v:{...W,...Ze.s.v,...Ze.s.o?.v||{},cable:!1},r:Ze.s.r,o:Ze.s.o||Zt}:null;Sa(),Ma(),Zi(),rn=null,Qe=-1,sn="",di=[],Mt={kind:"forms",src:n,scene:"ukc",i:0,k:"0.0"},Xi=!0,fs=-99,nn=0;let e=Ac(...Xu());ct.innerHTML=`<h2 tabindex="-1">All formulas</h2><p class="say1">Press one to see it in 3D.</p><p>${n?"These are the figures from your calculator.":"The colours are the same in the words, the sums and the pictures."}</p>${e.map(([t,i],s)=>`<h3>${t}</h3><div class="fl">${i.map((r,a)=>`<div class="fc"><button class="fm" data-f="${s}.${a}" aria-pressed="${s+a===0}"><b>${r.n}</b><span>${r.w.replace(/\{(\w+):([^}]*)\}/g,(o,l,h)=>`<em style="--c:var(--${l})">${h}</em>`)}</span><i data-n="${s}.${a}">${a0(r)}</i></button></div>`).join("")}</div>`).join("")}`,ct.scrollTop=0,innerWidth<=860&&scrollY>10&&scrollTo(0,0),di.push(()=>{let t=Ac(...Xu());ct.querySelectorAll("[data-n]").forEach(i=>{let[s,r]=i.dataset.n.split(".");i.innerHTML=a0(t[s][1][r])})}),S0(`<b>${e.reduce((t,i)=>t+i[1].length,0)} formulas</b><span>${n?"Your ship":"The example ship"}</span>`),_e("#back").disabled=!1,_e("#back").textContent=n?"Calculator":"Words",_e("#next").textContent="Practise them",history.replaceState(null,"","#formulas")},uw=n=>{let[e,t]=n.dataset.f.split("."),i=Ac(...Xu())[e][1][t];Mt.scene=i.s,Mt.k=n.dataset.f,nn=0,Xi=!0,ct.querySelectorAll(".fm").forEach(r=>r.setAttribute("aria-pressed",r===n)),ct.querySelectorAll(".fx").forEach(r=>r.remove());let s=Jo(i.s);if(!Mt.src&&s.ctl?.length){let r=document.createElement("div");r.className="fx",r.innerHTML=s.ctl.map(a=>a==="zoc"?Zo():Lt(a)).join(""),n.after(r)}Wi()};ct.addEventListener("click",n=>{let e=n.target.closest("[data-f],[data-go]");e&&(e.dataset.go?e.dataset.go==="calc"?_r():Vc():Mt&&uw(e))});_e("#gw").onclick=()=>wa(0);_e("#gf").onclick=()=>Vc();ui.why=wa;ui.formulas=Vc;ui.pg=()=>Mt;var fw=()=>{let n=new Set(vr("ukc.done")||[]);n.add(Qe),ps("ukc.done",[...n])},Yi=(n,e)=>{Sa(),_e("#next").classList.remove("ln"),Ma(),Zi(),rn=null,Qe=yn(n,0,Ln.length-1);let t=Ln[Qe];di=[],e||(sn=t.v[0]?.[0]||""),ct.innerHTML=`<h2 tabindex="-1">${t.t}</h2>`+t.h()+(t.w?`<div class="see"><p>The words, one at a time in 3D</p>${p0(t.w)}</div>`:""),e||(ct.scrollTop=0,innerWidth<=860&&scrollY>10&&scrollTo(0,0));let i=vr("ukc.done")||[];_e("#steps").innerHTML=Ln.map((s,r)=>`<li><button data-i="${r}" aria-label="${r+1}. ${s.t}" title="${s.t}"${r===Qe?' aria-current="step"':""}${i.includes(r)?' class="did"':""}></button></li>`).join(""),_e("#back").disabled=!Qe,_e("#next").textContent=Qe===Ln.length-1?"Start again":"Next",ba.classList.toggle("split",!!t.split),_e("#chart").hidden=!t.split,t.split&&(qi||=Pc(_t.R),Bs&&($n=Math.ceil(he.least-1e-6))),_e("#views").innerHTML=t.v.length>1?t.v.map(([s,r])=>`<button data-v="${s}" aria-pressed="${s===sn}">${r}</button>`).join(""):"",us(1),Qe===11&&d0(),Wc(e),Wi(),e||history.replaceState(null,"","#"+(Qe+1))},Wc=n=>{if(zs().split||yr())return;let e=sn;_t.cable=!!W.cable;let t=e==="section"&&Qe===4?yn(he.W*1852/108,1,5.4):1,i=Qe===9&&e==="over"?{t:[-120,44,0],p:[-20,40,250],f:30}:e==="section"&&Qe>=5?{t:[0,-15,0],p:[132,-5,16],f:30}:e==="section"?{t:[0,-9,0],p:[150*t,2*t,18],f:32}:{};_t.view(e,{...i,stn:e==="mark"?ds:void 0})},us=n=>{Zi(),Bs&&($n=Math.ceil(he.least-1e-6));for(let e of di)e();if(zs().split){ya=e0(W.depth),qi.set(ya,{...T0()}),Ko();let e=_e("#sc"),t=_e("#scn");e&&document.activeElement!==t&&(e.value=$n,t.value=$n),_e("#cs")&&(_e("#cs").textContent=$n+" m")}!n&&sn==="section"&&Qe===4&&Wc(1)},T0=()=>({least:he.least,contour:_a(),dyn:he.dyn,tide:W.tide,lit:.5+.5*_t.U.uLit.value}),pw=()=>_t.el>0?"day":_t.el>-8?"dusk":"night",Ko=()=>{let n=_e("#chart"),e=Math.min(devicePixelRatio||1,1.75);if(n.width=Math.round(n.clientWidth*e),n.height=Math.round(n.clientHeight*e),!ya)return;let t=Hc?Array.from({length:61},(a,o)=>o).filter(a=>a%5===0||Math.abs(a-_a())<4):u0,i=_a();t0(n,ya,{least:$n,contour:i,shallow:Math.min(20,i),deep:Math.max(50,i),list:t,zoc:{on:jo,...mn[W.zoc],pos:pi(W.zoc,W.depth)},pal:pw(),ship:xr});let s=Ic(ya,xr,Wn),r=_e("#sdv");r&&(r.innerHTML=`Charted depth under her: <b>${q(s)} m</b>. ${s<he.least?'<span style="color:var(--bad)">Too shallow for her.</span>':s<i?'<span style="color:var(--warn)">Enough water, but the ECDIS alarms.</span>':'<span style="color:var(--good)">Safe, and outside the safety contour.</span>'}`)};new ResizeObserver(()=>{Qe!==-2&&zs()?.split&&Ko()}).observe(ba);ct.addEventListener("input",n=>{let e=n.target,t=e.dataset.k;if(t){let[,,i,s,r]=Yu[t];if(e.value===""||isNaN(+e.value))return;let a=+e.value;if(e.type==="number"&&(a<i||a>s))return;if(W[t]=a,fs=nn,t==="hour"&&(Xi=!1),t==="all"){let o=a-he.deep;for(let l of["fwd","aft","midP","midS"])W[l]=+(W[l]+o).toFixed(2)}if(t==="trimx"){let o=(W.fwd+W.aft)/2;W.fwd=o-a/2,W.aft=o+a/2}if(t==="tide"&&(W.overTide=yn(a,-1,8)),ct.querySelectorAll(`[data-k="${t}"]`).forEach(o=>{o!==e&&(o.value=a.toFixed(Zu(r)))}),["trimx","fwd","aft"].includes(t)){for(let o of["trimx","fwd","aft"])if(o!==t){let l=o==="trimx"?W.aft-W.fwd:W[o];ct.querySelectorAll(`[data-k="${o}"]`).forEach(h=>h.value=l.toFixed(2))}}us()}else if(e.id==="sc"||e.id==="scn"){let i=+e.value;if(!(i>=5&&i<=50))return;Bs=!1,$n=i,us()}else e.id==="hd"?(Hc=e.checked,us()):e.id==="zl"?(jo=e.checked,Ko()):e.id==="sx"&&(xr=+e.value,Ko())});ct.addEventListener("change",n=>{let e=n.target.dataset.k;if(e&&n.target.type==="number"){let[,,t,i,s]=Yu[e];W[e]=yn(+n.target.value||W[e],t,i),ct.querySelectorAll(`[data-k="${e}"]`).forEach(r=>r.value=W[e].toFixed(Zu(s))),us()}});ct.addEventListener("submit",n=>{if(n.target.id!=="rd")return;n.preventDefault();let e=+_e("#rdv").value,t=_e("#rda");if(!_e("#rdv").value)return;let i=Math.abs(e-W[ds])<=.051;t.className=i?"ok":"no",t.textContent=i?`Yes, ${q(W[ds])} m.`:`Look again. ${Math.abs(e-W[ds])<.3?"Which figure has its foot nearest the water?":"Find the metre mark first, then count up in tens of centimetres."}`,i&&($v[ds]=1)});ct.addEventListener("click",n=>{let e=n.target.closest("button");if(!e)return;let t=e.dataset;if(t.w){$s(t.w);return}let i=s=>ct.querySelectorAll(s).forEach(r=>r.setAttribute("aria-pressed",r===e));t.stn?(ds=t.stn,i("[data-stn]"),_e("#rda").textContent="",_e("#rdv").value="",sn!=="mark"&&(sn="mark",_e("#views").querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",s.dataset.v==="mark"))),Wc(1)):t.zoc?(W.zoc=t.zoc,i("[data-zoc]"),us()):t.place?(W.place=t.place,i("[data-place]"),us()):t.cab?(W.cable=+t.cab,Yi(Qe,1)):e.id==="pr"?print():e.id==="rs"&&(Object.assign(W,vs),Bs=!0,Yi(Qe,1))});_e("#steps").onclick=n=>{let e=n.target.dataset.i;e!=null&&Yi(+e)};_e("#next").onclick=()=>{if(Ze)return sw();if(Mt)return Mt.kind==="why"?Mt.step<qu.length-1?wa(Mt.step+1):(ps("ukc.why",1),zc()):zc();if(we)return lw();if(rn){let n=In.indexOf(rn)+1;n<In.length?$s(In[n].id):Yi(0),ct.querySelector("h2").focus({preventScroll:!0});return}fw(),Yi(Qe===Ln.length-1?0:Qe+1),ct.querySelector("h2").focus({preventScroll:!0})};_e("#back").onclick=()=>Ze?(ps("ukc.tool",Bu),_r()):Mt?Mt.kind==="why"?wa(Mt.step-1):Mt.src?_r():$s("ukc"):we?hw():rn?$s(In[In.indexOf(rn)-1].id):Yi(Qe-1);_e("#steps").addEventListener("change",n=>{n.target.id==="pk"&&$s(n.target.value)});_e("#mw").onclick=()=>$s(rn?.id||"ukc");_e("#mc").onclick=()=>Yi(Math.max(0,Qe));_e("#mx").onclick=zc;_e("#mt").onclick=_r;_e("#views").onclick=n=>{let e=n.target.dataset.v;if(e){if(Ze){Ze.scene=e,y0(),Wi();return}if(rn){va=e,_e("#views").innerHTML=Ku("w",va),Wi();return}if(we){we.scene=e,nn=0,[..._e("#views").children].forEach(t=>t.setAttribute("aria-pressed",t===n.target)),Wi();return}sn=e,[..._e("#views").children].forEach(t=>t.setAttribute("aria-pressed",t===n.target)),Wc(),Wi()}};document.querySelectorAll("[data-z]").forEach(n=>n.onclick=()=>(yr()?Vi:_t).zoomBy(+n.dataset.z));{let n=null,e=_e("#view");e.addEventListener("pointerdown",t=>n=[t.clientX,t.clientY]),e.addEventListener("pointermove",t=>{if(n){if(yr()){Vi.orbit(t.clientX-n[0],t.clientY-n[1]),n=[t.clientX,t.clientY];return}zs().split&&(qi.orb[0]-=(t.clientX-n[0])*.006,qi.orb[1]=yn(qi.orb[1]+(t.clientY-n[1])*.004,-.5,.7),n=[t.clientX,t.clientY])}});for(let t of["pointerup","pointercancel"])e.addEventListener(t,()=>n=null)}var $c=_e("#hr"),A0=()=>{let n=+$c.value,e=_t.time(n),t=n<12;_e("#clk").textContent=`${String(n|0).padStart(2,"0")}:${String(Math.round(n%1*60)).padStart(2,"0")}, ${e>6?"day":e>-.8?t?"sunrise":"sunset":e>-13?t?"dawn":"dusk":"night"}`,$c.setAttribute("aria-valuetext",_e("#clk").textContent),zs()?.split&&ya&&(Ko(),qi.upd(T0()))};$c.oninput=A0;var E0=()=>{let n=new Date;$c.value=Math.round((n.getHours()+n.getMinutes()/60)*4)/4,A0()};_e("#now").onclick=E0;E0();var mw=_e("#ov"),gw=_e("#tags"),Uc=[],o0=()=>{let n=[],e=[],t=_e("#view").clientWidth,i=_e("#view").clientHeight,s=_t.cur==="section",r=35.2,a=(d,u)=>s?_t.project(.4,u,d):_t.project(d,u,r),o=(d,u,p,x,v)=>{let m=a(x,d),g=a(v,d);if(m[2]>1||g[2]>1)return;n.push([m,g,p,1]);let S=m[0]<g[0]?m:g;e.push([Math.max(S[0],8),S[1],u,p,0])},l=(d,u,p,x,v)=>{let m=a(d,u),g=a(d,p);m[2]>1||(n.push([m,g,v,2]),e.push([m[0]+9,(m[1]+g[1])/2,x,v,1]))};if(yr())for(let d of Vi.tags(t,i))d[5]<1&&e.push([d[0]+(d[4]===1?10:d[4]===2?-10:0),d[1],d[2],d[3],d[4]]);else if(zs().split){let d=(u,p,x,v,m)=>{let g=qi.project(u,p,x,t,i);e.push([g[0],g[1],v,m,0])};d(xr,-6,Wn,"Your ship","#fff"),d(ci.x,ci.d-3,ci.y,`Wreck ${ci.d} m`,"#fff"),d(.05,he.least,.1,`${q(he.least)} m`,"#ffdc6a")}else if(_t.cur!=="mark"&&Qe!==11){let d=W.tide,u=Xn.wl-Xn.sink,p=-W.depth,x=_t.cur==="near",v=s?-44:x?80:-230,m=s?44:x?152:230;if(_t.cur==="over"){let S=_t.over,A=_t.project(-142,_t.over,0),b=_t.project(-142,Xn.wl-Xn.sink+W.high,0),I=_t.project(-142,d,40);n.push([b,A,Zt.ok?"#5fe0a0":"#ff7468",2]),e.push([A[0]+10,(A[1]+b[1])/2,`${q(Zt.clear)} m left`,Zt.ok?"#5fe0a0":"#ff7468",1]);let M=_t.project(-108,d,0),f=_t.project(-108,S,0);n.push([M,f,"#86e3ea",2]),e.push([M[0]+9,(M[1]+f[1])/2,`Room now ${q(Zt.room)} m`,"#86e3ea",1]);let y=_t.project(-172,d,0),P=_t.project(-172,d+Zt.air,0);n.push([y,P,"#7fa8ff",2]),e.push([y[0]-9,(y[1]+P[1])/2,`Air draft ${q(Zt.air)} m`,"#7fa8ff",2])}else if(Qe!==9){o(d,Qe>=5?`Water level, tide ${q(W.tide)} m`:"Water level","#d9f6ff",v,m),Qe>=5&&(Math.abs(W.tide)>.15&&(x||s)&&o(0,"Chart datum","#86e3ea",v,m),o(p,`Sea floor, charted ${q(W.depth)} m`,"#ffd9a0",v,m));let g=s?36:x?128:-120,S=Qe>=5?he.dyn:Xn.sink;if(Qe>=5){let A=d-he.dyn;l(s?37:x?122:-40,d,A,`She needs ${q(he.dyn)} m`,"#7fa8ff"),l(s?-38:x?142:60,A,p,`${q(he.ukc)} m left`,he.state==="ok"?"#5fe0a0":he.state==="short"||he.state==="stop"?"#ff7468":"#ffc04d")}else if(Qe===2){let A=Xn.heel*Math.PI/180,b=u-32.5*Math.sin(Math.abs(A));n.push([a(-44,u),a(44,u),"#fff",1]),l(36,u,u-he.heel,`${q(he.heel)} m deeper`,"#ffcf66")}else if(Qe===4&&s){let A=he.wi*1852/2,b=_t.project(.4,d+7,-A),I=_t.project(.4,d+7,A);n.push([b,I,"#c79bff",2]),e.push([(b[0]+I[0])/2-90,b[1]-16,`Width of influence ${he.wi.toFixed(2)} nm`,"#c79bff",1])}}}for(mw.innerHTML=n.map(([d,u,p,x])=>{let v=d[0].toFixed(1),m=d[1].toFixed(1),g=u[0].toFixed(1),S=u[1].toFixed(1);if(x===1)return`<path d="M${v} ${m}L${g} ${S}" stroke="${p}" stroke-width="1.4" stroke-dasharray="6 5" opacity=".9"/>`;let A=Math.atan2(u[1]-d[1],u[0]-d[0])+Math.PI/2,b=Math.cos(A)*7,I=Math.sin(A)*7;return`<path d="M${v} ${m}L${g} ${S}M${d[0]-b} ${d[1]-I}L${d[0]+b} ${d[1]+I}M${u[0]-b} ${u[1]-I}L${u[0]+b} ${u[1]+I}" stroke="${p}" stroke-width="2.4"/>`}).join("");Uc.length<e.length;){let d=document.createElement("span");gw.append(d),Uc.push(d)}let h=e.map(d=>({x:d[0],y:d[1],t:rw(d[2]),c:d[3],k:d[4]}));Uc.forEach((d,u)=>{let p=h[u];d.hidden=!p,p&&(d.textContent!==p.t&&(d.textContent=p.t),d.style.setProperty("--c",p.c),p.w=d.offsetWidth,p.h=d.offsetHeight,p.k===2&&(p.x-=p.w),p.k===3&&(p.x-=p.w/2),p.k===0&&!zs().split?p.y-=p.h*.5:p.y-=p.h/2,p.x=yn(p.x,6,Math.max(6,t-p.w-6)))});let c=[...h].sort((d,u)=>d.y-u.y);for(let d=1;d<c.length;d++)for(let u=0;u<d;u++){let p=c[u],x=c[d];p.x<x.x+x.w&&x.x<p.x+p.w&&x.y<p.y+p.h+3&&(x.y=p.y+p.h+3)}h.forEach((d,u)=>{d.y=yn(d.y,4,i-d.h-4),Uc[u].style.transform=`translate(${d.x.toFixed(1)}px,${d.y.toFixed(1)}px)`})},Xn=_t.pose,l0=0,Yo=0,gr=(n,e,t)=>n+(e-n)*t,nf=n=>{if(requestAnimationFrame(nf),document.hidden)return;let e=Math.min(.1,(n-l0)/1e3||.016);l0=n,Yo+=e,nn+=e;let t=yr();if(t){let d=(nn-.4)%7,u=g=>g*g*(3-2*g),p=Ti||nn-fs<9||!t.loop?1:t.loop===2?.5-.5*Math.cos(nn*1.1):d<0?0:d<1.6?u(d/1.6):d<5.4?1:d<6.6?1-u((d-5.4)/1.2):0;if(t.run&&Xi&&!Ti&&!we&&nn-fs>9){let[g,S,A,b,I]=t.run,M=S+nn*b%A;if(I&&(M=Math.floor(M)),Math.abs(M-W[g])>(I?.5:.05)){W[g]=+M.toFixed(2),ct.querySelectorAll(`[data-k=${g}]`).forEach(f=>f.value=I?M:M.toFixed(1));for(let f of di)f()}}if(t.curve===1&&Xi&&!Ti&&(W.hour=6+nn*.9%12.41,(Yo*12|0)!==((Yo-e)*12|0))){ct.querySelectorAll("[data-k=hour]").forEach(S=>S.value=W.hour.toFixed(2));let g=_e("#tc");g&&(g.innerHTML=f0())}Vi.frame(_e("#view"),e,n/1e3,t.id,t,{y:Mt?.i??0,v:Ze?Ze.ok.v:Mt?.src?Mt.src.v:W,r:s0()[0],o:s0()[1],x:Ti?9.5:nn,a:p,s:Ti?1:Math.sin(nn*.75),t:n/1e3,h:W.hour,win:null});let x=Vi.k,v=_e("#cap"),m=Vi.note?Vi.note:x<1.05?"Drawn to true scale":Vi.far?`Movement drawn ${Math.round(x)} times too large, the sea floor not to scale`:`Movement and depth below the keel drawn ${Math.round(x*10)/10} times too large`;v.textContent!==m&&(v.textContent=m),o0();return}let i=zs(),s=1-Math.exp(-e*4),r=Ti?1:.5-.5*Math.cos(Yo*.9),a=Ti?1:Math.sin(Yo*.8),o=he.deep,l=0,h=0;Qe===0&&(o=sn==="mark"?W[ds]:he.deep),Qe>=1&&(o+=he.dens),Qe===1&&sn==="mark"&&(o=W[ds]+he.dens),Qe===2&&(l=W.heel*a),Qe===3&&(h=-Math.asin(yn(W.pitch/190))*a,o+=W.heave*r),Qe===4&&(o+=he.squat),(Qe===5||Qe===6||Qe===7||Qe>=10)&&(l=sn==="section"?W.heel:0,h=sn==="section"?0:-Math.asin(yn(W.pitch/190)),o+=W.heave+he.squat+(sn==="section"?W.pitch:he.heel)),Qe===9&&(o=W.lightDraft);let c=Qe>=5?Qe===9?W.overTide:W.tide:Qe<2&&sn==="mark"?0:.3;Xn.wl=gr(Xn.wl,c,s),Xn.sink=gr(Xn.sink,o,Qe===3&&!Ti?1:s),Xn.heel=Qe===2?l:gr(Xn.heel,l,s),Xn.pitch=Qe===3?h:gr(Xn.pitch,h,s),_t.over=W.charted+W.hat,_t.U.uDepth.value=gr(_t.U.uDepth.value,Qe>=5&&Qe!==9?W.depth:Math.max(W.depth,30),s),_t.U.uHalf.value=Qe===4&&W.width<.95?W.width*926:0,_t.U.uZoc.value=Qe>=6&&Qe!==9&&he.err!=null&&Qe<11?he.err:0,_t.U.uFresh.value=gr(_t.U.uFresh.value,Qe===1?yn((1.025-W.rhoThere)/.025):0,s),_t.U.uAmp.value=gr(_t.U.uAmp.value,sn==="mark"?.09:.12+W.heave*.9,s),_t.flowOn=Qe===4?W.speed/6:0,i.split?qi.frame(_e("#view"),e,n/1e3,xr):_t.frame(e,n/1e3),o0()};ui.go=Yi;ui.tick=()=>nf(performance.now());ui.word=$s;var C0=()=>{let n=location.hash.slice(1),e=parseInt(n);e?Yi(e-1):n==="calculator"?_r():n==="why"?wa(0):n==="formulas"?Vc():n.startsWith("x-")?Hs(n.slice(2)):In.some(t=>t.id===n)?$s(n):!vr("ukc.why")&&!Object.keys(Gs()).length?wa(0):zc()};addEventListener("hashchange",C0);_t.load.then(()=>Vi.ready).then(()=>{_e("#load").hidden=!0,C0(),requestAnimationFrame(nf)}).catch(n=>{_e("#load").textContent="The ship could not be loaded. Check the connection and reload the page.",console.error(n)})});xw();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

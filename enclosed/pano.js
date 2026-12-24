/* Walks through path-traced panoramas. Each standing point has the light as it falls (a), the light of a lamp held at the eye (b) and distance (d).
   The picture is a sphere pushed out to its true distance, so stepping from one point to the next has real parallax. */
(function(){
'use strict';
const OUT=/^(deck|ccr)/;            // places that need no torch
const VS=`#version 300 es
in vec2 q;uniform sampler2D D;uniform mat4 M;uniform vec3 O;out vec3 w,l;const float P=3.14159265;
void main(){float th=(q.x-.5)*2.*P,f=(.5-q.y)*P;vec3 d=vec3(cos(f)*cos(th),-cos(f)*sin(th),sin(f));float r=exp2((textureLod(D,q,0.).r*255.-64.)/32.);l=d*r;w=l+O;gl_Position=M*vec4(w,1.);}`;
const FS=`#version 300 es
precision highp float;in vec3 w,l;out vec4 o;uniform sampler2D A,B,D;uniform float cut;uniform vec2 S;uniform vec3 F;uniform float torch,ex,al,T,dim,red;uniform vec2 R;uniform vec4 fx;const float P=3.14159265;
vec3 dec(vec3 c,float s){return pow(c,vec3(2.2))*s;}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){float r=length(w);vec3 d=w/r,n=normalize(l);                       // the picture is looked up by direction from where it was made, so nothing stretches
 vec2 t=vec2(atan(-n.y,n.x)/(2.*P)+.5,.5-asin(clamp(n.z,-1.,1.))/P);vec2 a=dFdx(t),b=dFdy(t);vec3 nx=dFdx(n),ny=dFdy(n);float k2=2.*P*max(dot(n.xy,n.xy),1e-5);a.x=(n.y*nx.x-n.x*nx.y)/k2;b.x=(n.y*ny.x-n.x*ny.y)/k2;       // worked out, not differenced: no seam where the picture closes
 float st=0.;if(cut>.5){float e=exp2((textureLod(D,t,0.).r*255.-64.)/32.);st=smoothstep(.03,.22,abs(length(l)-e)/e);}          // where the skin is only stretched between near and far, let what lies beyond show
 vec3 c=dec(textureGrad(A,t,a,b).rgb,S.x)*dim;
 float m=dot(d,F),cone=smoothstep(.80,.985,m)*.75+smoothstep(.93,.997,m)*.95+smoothstep(.2,.95,m)*.10;
 float ring=1.-.13*smoothstep(.975,.982,m)*(1.-smoothstep(.986,.993,m));
 c+=dec(textureGrad(B,t,a,b).rgb,S.y)*torch*(cone*ring+.028)*1.9;
 c+=vec3(.9,.95,1.)*torch*.0035*pow(max(m,0.),26.)*min(r,7.);                      // damp air in the beam
 c*=ex;c=aces(c);c=pow(c,vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.14);c=clamp(mix(c,c*c*(3.-2.*c),.32),0.,1.);vec2 u=gl_FragCoord.xy/R,v=u-.5;v.x*=mix(1.,R.x/R.y,.35);float k=dot(v,v);
 c*=1.-k*.62;c+=(h(gl_FragCoord.xy+fract(T)*917.)-.5)*.030;
 float g=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(g),fx.x);c*=1.-smoothstep(fx.y,fx.y+.22,length(v));c=mix(c,c*vec3(1.2,.35,.3)+vec3(.10,0.,0.),red);
 if(cut>1.5)c*=1.-.72*st;o=vec4(c,cut>.5&&cut<1.5?al*(1.-st):al);}`;
const VP=`#version 300 es
in vec4 p;uniform mat4 M;uniform vec3 F,C;uniform float T,H;out float a;void main(){vec3 q=p.xyz+vec3(sin(T*.13+p.w*6.),cos(T*.11+p.w*9.),sin(T*.09+p.w*4.)*.7)*.35;q.z-=T*.012;q=mod(q-C+3.,6.)-3.;float r=length(q);float m=dot(q/r,F);a=smoothstep(.86,.99,m)*smoothstep(.25,.6,r)*smoothstep(3.2,1.2,r)*(.35+.65*p.w);gl_Position=M*vec4(q,1.);gl_PointSize=min(H*.0032/r*(.5+p.w),7.);}`;
const FP=`#version 300 es
precision mediump float;in float a;out vec4 o;uniform float torch;void main(){float r=length(gl_PointCoord-.5);o=vec4(vec3(1.,.96,.88)*a*torch*.42*smoothstep(.5,.1,r),0.);}`;
class Pano{
 constructor(cv,base){this.cv=cv;this.base=base;const g=this.g=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)throw Error('webgl2');
  this.yaw=0;this.pitch=0;this.fov=74;this.torch=0;this.torchT=0;this.dim=1;this.dimT=1;this.ex=1;this.T=0;this.tex={};this.fx=[0,2,0,0];this.red=0;this.sway=0;this.aim=[0,0];
  this.P=this.prog(VS,FS);this.Q=this.prog(VP,FP);const nx=512,ny=256,v=[],ix=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(i/nx,j/ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}
  this.va=this.arr(new Float32Array(v),2,this.P,'q');this.ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),g.STATIC_DRAW);this.n=ix.length;g.bindVertexArray(null);
  const p=[];for(let i=0;i<520;i++)p.push(Math.random()*6,Math.random()*6,Math.random()*6,Math.random());this.vp=this.arr(new Float32Array(p),4,this.Q,'p');g.bindVertexArray(null);this.size()}
 prog(a,b){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,a],[g.FRAGMENT_SHADER,b]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=g.getActiveUniform(p,i).name;u[k]=g.getUniformLocation(p,k)}return{p,u}}
 arr(d,n,P,name){const g=this.g,a=g.createVertexArray();g.bindVertexArray(a);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);const l=g.getAttribLocation(P.p,name);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,0,0);return a}
 size(){const c=this.cv,k=Math.min(devicePixelRatio||1,1.5)*(this.scale||1),w=Math.round(c.clientWidth*k),h=Math.round(c.clientHeight*k);if(w&&(c.width!==w||c.height!==h)){c.width=w;c.height=h}}
 async open(){this.J=await(await fetch(this.base+'pano.json?v=2')).json();return this}
 img(u){return new Promise((ok,no)=>{const m=new Image();m.onload=()=>Promise.race([m.decode?m.decode().catch(()=>{}):0,new Promise(r=>setTimeout(r,700))]).then(()=>ok(m));m.onerror=no;m.src=this.base+u+'?v=2'})}
 up(m,mip,gray){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);const mx=g.getParameter(g.MAX_TEXTURE_SIZE);if(m.width>mx){const c=document.createElement('canvas');c.width=mx;c.height=mx/2;c.getContext('2d').drawImage(m,0,0,mx,mx/2);m=c}g.texImage2D(g.TEXTURE_2D,0,g.RGB8||g.RGB,g.RGB,g.UNSIGNED_BYTE,m);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,gray?g.CLAMP_TO_EDGE:g.REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);if(mip)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,gray?g.NEAREST:mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,gray?g.NEAREST:g.LINEAR);return t}
 /* small pictures first, the sharp ones as they arrive; keep the last few places in memory */
 load(n){let e=this.tex[n];if(e){e.used=performance.now();return e.first}const j=this.J[n];if(!j)return Promise.reject(Error('no place '+n));e=this.tex[n]={used:performance.now()};const hasB=j.b!=null;
  e.first=Promise.all([this.img(n+'_d.png'),this.img(n+'_as.webp'),hasB?this.img(n+'_bs.webp'):null]).then(([d,a,b])=>{e.d=this.up(d,false,true);if(!e.a)e.a=this.up(a,true);if(hasB&&!e.b)e.b=this.up(b,true)});
  const sharp=k=>this.img(n+'_'+k+'.webp').then(m=>{if(!this.tex[n])return;const o=e[k];e[k]=this.up(m,true);if(o)this.g.deleteTexture(o)}).catch(()=>{});e.full=e.first.then(()=>Promise.all([sharp('a'),hasB?sharp('b'):0]));this.trim(n);return e.first}
 trim(keep){const k=Object.keys(this.tex).filter(n=>n!==keep&&n!==this.at&&!(this.move&&n===this.move.to)).sort((a,b)=>this.tex[a].used-this.tex[b].used);while(k.length>4){const n=k.shift(),e=this.tex[n];['a','b','d'].forEach(q=>e[q]&&this.g.deleteTexture(e[q]));delete this.tex[n]}}
 async go(n,sec=1.2){await this.load(n);if(!this.at||!sec){this.at=n;this.pos=[...this.J[n].at];this.trim(n);return}if(this.move)await this.move.done;let f;const done=new Promise(r=>f=r);this.move={from:this.at,to:n,t:0,sec,f,done};return done}
 dir(){const y=this.yaw,p=this.pitch;return[Math.cos(p)*Math.cos(y),-Math.cos(p)*Math.sin(y),Math.sin(p)]}
 mat(){const c=this.cv,f=this.dir(),A=c.width/c.height,s=1/Math.tan(this.fv/2),n=.05,z=400,y=this.yaw,r=[-Math.sin(y),-Math.cos(y),0],u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]],a=s/A,k=(z+n)/(n-z),l=2*z*n/(n-z);return[r[0]*a,u[0]*s,-f[0]*k,f[0],r[1]*a,u[1]*s,-f[1]*k,f[1],r[2]*a,u[2]*s,-f[2]*k,f[2],0,0,l,0]}
 /* a point in the ship to pixels on the canvas, or null when behind */
 project(p){const m=this.M;if(!m)return null;const x=p[0]-this.pos[0],y=p[1]-this.pos[1],z=p[2]-this.pos[2],w=m[3]*x+m[7]*y+m[11]*z;if(w<.12)return null;return[(m[0]*x+m[4]*y+m[8]*z)/w*.5+.5,.5-(m[1]*x+m[5]*y+m[9]*z)/w*.5,w]}
 lum(n){const j=this.J[n],f=this.aimD||this.dir();let a=0,b=0,w=0;for(let v=0;v<8;v++)for(let u=0;u<16;u++){const th=((u+.5)/16-.5)*2*Math.PI,ph=(.5-(v+.5)/8)*Math.PI,d=[Math.cos(ph)*Math.cos(th),-Math.cos(ph)*Math.sin(th),Math.sin(ph)],k=Math.pow(Math.max(0,d[0]*f[0]+d[1]*f[1]+d[2]*f[2]),5)*Math.cos(ph);a+=j.la[v*16+u]*k;if(j.lb)b+=j.lb[v*16+u]*k*k;w+=k}return[a/w,b/w]}
 frame(dt){const g=this.g;if(!this.at||!this.tex[this.at])return;this.size();this.T+=dt;const c=this.cv;this.fv=this.fov*Math.PI/180*(c.width<c.height?1.12:1)/Math.max(1,Math.min(1.35,c.width/c.height/1.45));
  this.torch+=(this.torchT-this.torch)*Math.min(1,dt*14);this.dim+=(this.dimT-this.dim)*Math.min(1,dt*3);const mv=this.move;let t=0;if(mv){mv.t=Math.min(1,mv.t+dt/mv.sec);const q=mv.t;t=q*q*(3-2*q);const a=this.J[mv.from].at,b=this.J[mv.to].at;this.pos=a.map((v,i)=>v+(b[i]-v)*t);this.pos[2]+=Math.sin(q*Math.PI*Math.max(2,Math.round(mv.sec*2)))*.035*Math.sin(q*Math.PI)}
  else{const a=this.J[this.at].at;this.pos=[a[0],a[1],a[2]+Math.sin(this.T*1.5)*.004]}
  const f=this.dir(),lag=Math.min(1,dt*11);this.aimD=(this.aimD||f).map((v,i)=>v+(f[i]-v)*lag);const L=Math.hypot(...this.aimD);this.aimD=this.aimD.map(v=>v/L);
  const l=this.lum(mv&&t>.5?mv.to:this.at),lm=l[0]*this.dim+l[1]*this.torch*(OUT.test(this.at)?0:3.4)+.0006,want=Math.min(this.maxEx||34,.30/Math.pow(lm,.86));this.ex+=(want-this.ex)*Math.min(1,dt*(want<this.ex?3.2:.9))*(this.snap?1e3:1);if(this.snap){this.ex=want;this.snap=false}
  const M=this.M=this.mat();g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);
  const draw=(n,al,cut)=>{const e=this.tex[n],j=this.J[n],{p,u}=this.P;if(!e||!e.a||!e.d)return;g.useProgram(p);g.bindVertexArray(this.va);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.ib);[['D',e.d],['A',e.a],['B',e.b||e.a]].forEach(([k,x],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.uniform1i(u[k],i)});g.uniformMatrix4fv(u.M,false,M);g.uniform3f(u.O,...j.at.map((v,i)=>v-this.pos[i]));g.uniform2f(u.S,j.a,j.b||0);g.uniform3f(u.F,...this.aimD);g.uniform1f(u.torch,this.torch);g.uniform1f(u.ex,this.ex);g.uniform1f(u.al,al);g.uniform1f(u.cut,cut);g.uniform1f(u.T,this.T);g.uniform1f(u.dim,OUT.test(n)?1:this.dim);g.uniform1f(u.red,this.red);g.uniform2f(u.R,c.width,c.height);g.uniform4f(u.fx,...this.fx);g.drawElements(g.TRIANGLES,this.n,g.UNSIGNED_INT,0)};
  g.disable(g.BLEND);if(mv){const s=Math.min(1,Math.max(0,(t-.30)/.45));draw(mv.to,1,OUT.test(mv.to)?0:2);g.clear(g.DEPTH_BUFFER_BIT);if(s<1){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);draw(this.at,1-s,1)}}else draw(this.at,1,0);
  if(this.torch>.05&&!OUT.test(this.at)){const{p,u}=this.Q;g.useProgram(p);g.bindVertexArray(this.vp);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.uniformMatrix4fv(u.M,false,M);g.uniform3f(u.F,...this.aimD);g.uniform3f(u.C,...this.pos.map(v=>v%6));g.uniform1f(u.T,this.T);g.uniform1f(u.H,c.height);g.uniform1f(u.torch,this.torch);g.drawArrays(g.POINTS,0,520)}
  g.bindVertexArray(null);if(mv&&mv.t>=1){this.at=mv.to;this.move=null;this.tex[this.at].used=performance.now();mv.f()}
  // a slow machine draws fewer pixels rather than fewer frames
  this.ft=(this.ft||.016)*.95+dt*.05;if(this.T>4&&this.ft>.034&&(this.scale||1)>.55){this.scale=(this.scale||1)*.85;this.T=1;this.ft=.016}}
}
window.Pano=Pano})();

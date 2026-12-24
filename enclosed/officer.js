/* The officer in view: path-traced pictures from behind the right shoulder, standing and through one full walk, in three lights
   (day; amb: the tank's own lamps; tor: what the torch throws back). They are mixed here as the tank around them is lit. */
(function(){
'use strict';
const BASE='officer/',N=17,K=2*Math.tan(37*Math.PI/180);
class Officer{
 constructor(cv){this.cv=cv;this.x=cv.getContext('2d');this.im={};this.on=true;this.op=0;this.key='';this.dx=0;this.y0=null;this.t=0}
 async open(){this.J=await(await fetch(BASE+'person.json?v=2')).json();const m=await this.get('day',0);this.cv.width=m.width;this.cv.height=m.height;return this}
 get(p,i){const k=p+i;return this.im[k]||(this.im[k]=new Promise((ok,no)=>{const m=new Image();m.onload=()=>{this.im[k].img=m;ok(m)};m.onerror=no;m.src=BASE+p+String(i).padStart(2,'0')+'.webp?v=2'}))}
 has(p,i){const e=this.im[p+i];return e&&e.img}
 /* the standing picture first, then the walk */
 warm(p){if(this[p])return;this[p]=1;this.get(p,0).then(async()=>{for(let i=1;i<N;i++)await this.get(p,i)}).catch(()=>{this[p]=0})}
 /* o: show, tank, amb, tor, walk (seconds into the walk, or null), lcd */
 frame(dt,P,o){if(!this.J)return;const c=this.cv;if(o.tank){this.warm('amb');this.warm('tor')}else this.warm('day');this.t+=dt;
  let i=o.walk==null?0:1+Math.floor(o.walk/1.055*(N-1))%(N-1);const L=o.tank?['amb','tor']:['day'];if(!L.every(p=>this.has(p,i)))i=0;const ok=L.every(p=>this.has(p,i)),pit=P.pitch,vis=this.on&&ok&&o.show&&pit>-.52&&pit<.75;
  this.op+=((vis?1:0)-this.op)*Math.min(1,dt*(vis?5:9));if(this.op<.01){c.style.opacity=0;c.hidden=!vis;if(!vis)return}c.hidden=false;c.style.opacity=this.op.toFixed(3);
  const W=P.cv.clientWidth,H=P.cv.clientHeight,b=this.J.box,f=H/2/Math.tan(P.fv/2),up=W<H,s=up?.92:1,w=(b[2]-b[0])*K*f*s;
  const dy=this.y0==null?0:Math.atan2(Math.sin(P.yaw-this.y0),Math.cos(P.yaw-this.y0));this.y0=P.yaw;this.dx+=((dt?Math.max(-1,Math.min(1,dy/dt*.35)):0)*.05*f-this.dx)*Math.min(1,dt*6);
  const X=W/2+(up?.20*W:0)+b[0]*K*f*s-this.dx,Y=Math.max(H+3-w*c.height/c.width,H/2+(up?-.02*H:0)+b[1]*K*f*s+Math.tan(Math.max(-.6,Math.min(.8,pit)))*f*.92+Math.sin(this.t*1.5)*1.2);
  c.style.width=w.toFixed(1)+'px';c.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
  const a=Math.round(o.amb*40)/40,t=Math.round(o.tor*40)/40,k=[i,L[0],a,t,o.tick].join();if(k===this.key||!ok)return;this.key=k;this.draw(i,L,a,t,o.lcd)}
 draw(i,L,a,t,lcd){const x=this.x,c=this.cv,w=c.width,h=c.height,j=this.J.f[i];x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w,h);x.drawImage(this.im[L[0]+i].img,0,0,w,h);
  if(L.length>1){x.globalCompositeOperation='source-atop';x.globalAlpha=Math.max(0,1-a);x.fillStyle='#000';x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';x.globalAlpha=t;x.drawImage(this.im[L[1]+i].img,0,0,w,h)}
  if(lcd){const q=j.lcd,W=lcd.width,H=lcd.height;x.save();x.globalCompositeOperation='multiply';x.globalAlpha=1;x.setTransform((q[1][0]-q[0][0])*w/W,(q[1][1]-q[0][1])*h/W,(q[3][0]-q[0][0])*w/H,(q[3][1]-q[0][1])*h/H,q[0][0]*w,q[0][1]*h);x.drawImage(lcd,0,0);x.restore()}
  if(t>.05){const[u,v]=j.torch,r=w*.13,g=x.createRadialGradient(u*w,v*h,0,u*w,v*h,r);g.addColorStop(0,`rgba(255,240,208,${.75*t})`);g.addColorStop(.18,`rgba(255,232,190,${.26*t})`);g.addColorStop(1,'rgba(255,225,170,0)');x.globalCompositeOperation='destination-over';x.globalAlpha=1;x.fillStyle=g;x.fillRect(u*w-r,v*h-r,2*r,2*r)}
  x.globalCompositeOperation='source-over';x.globalAlpha=1}
}
window.Officer=Officer})();

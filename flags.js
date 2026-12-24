// Signal flags of the International Code, drawn to their proper pattern and set flying.
// <canvas class="flag" data-f="U"></canvas>; change data-f and the new flag is run up in place of the old one.
(()=>{
const R='#c8102e',Y='#ffc915',B='#0a3a8f',W='#ffffff',K='#12161c',still=matchMedia('(prefers-reduced-motion: reduce)').matches,SW=300,SH=240,memo={};
const D={ // drawn on a field of 300 by 240, hoist on the left
 B(g){g.fillStyle=R;g.beginPath();g.moveTo(0,0);g.lineTo(SW,0);g.lineTo(SW*.74,SH/2);g.lineTo(SW,SH);g.lineTo(0,SH);g.fill()},
 C(g){[B,W,R,W,B].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*SH/5,SW,SH/5+1)})},
 D(g){g.fillStyle=Y;g.fillRect(0,0,SW,SH);g.fillStyle=B;g.fillRect(0,SH/4,SW,SH/2)},
 J(g){[B,W,B].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*SH/3,SW,SH/3+1)})},
 K(g){g.fillStyle=Y;g.fillRect(0,0,SW/2,SH);g.fillStyle=B;g.fillRect(SW/2,0,SW/2,SH)},
 N(g){for(let i=0;i<16;i++){const x=i%4,y=i>>2;g.fillStyle=(x+y)%2?W:B;g.fillRect(x*SW/4,y*SH/4,SW/4+1,SH/4+1)}},
 P(g){g.fillStyle=B;g.fillRect(0,0,SW,SH);g.fillStyle=W;g.fillRect(SW/3,SH/3,SW/3,SH/3)},
 Q(g){g.fillStyle=Y;g.fillRect(0,0,SW,SH)},
 U(g){[[R,0,0],[W,1,0],[W,0,1],[R,1,1]].forEach(([c,x,y])=>{g.fillStyle=c;g.fillRect(x*SW/2,y*SH/2,SW/2,SH/2)})},
 V(g){g.fillStyle=W;g.fillRect(0,0,SW,SH);g.strokeStyle=R;g.lineWidth=48;g.beginPath();g.moveTo(0,0);g.lineTo(SW,SH);g.moveTo(SW,0);g.lineTo(0,SH);g.stroke()},
 Y(g){const n=10,s=(SW+SH)/n;for(let i=0;i<n;i++){g.fillStyle=i%2?R:Y;g.beginPath();g.moveTo(i*s,0);g.lineTo((i+1)*s,0);g.lineTo((i+1)*s-SH,SH);g.lineTo(i*s-SH,SH);g.fill()}}
};
const cloth=f=>{if(memo[f])return memo[f];const c=document.createElement('canvas');c.width=SW;c.height=SH;const g=c.getContext('2d');g.save();g.beginPath();g.rect(0,0,SW,SH);g.clip();D[f](g);g.restore();g.fillStyle='#e9e4d6';g.fillRect(0,0,7,SH);return memo[f]=c};
const all=[];
class Flag{
 constructor(cv){this.cv=cv;this.g=cv.getContext('2d');this.f=cv.dataset.f;this.ph=all.length*1.7;this.vis=false;this.up=still?1:0;this.next=null;
  new IntersectionObserver(([e])=>{this.vis=e.isIntersecting;if(this.vis)kick()}).observe(cv);new ResizeObserver(()=>this.paint(last)).observe(cv);
  new MutationObserver(()=>{const n=cv.dataset.f;if(n===this.f&&!this.next)return;if(still){this.f=n;this.paint(last)}else{this.next=n;kick()}}).observe(cv,{attributes:true,attributeFilter:['data-f']})}
 step(dt){if(this.next){this.up-=dt*4.5;if(this.up<=0){this.up=0;this.f=this.next;this.next=null}}else if(this.up<1)this.up=Math.min(1,this.up+dt*1.9)}
 paint(t){const cv=this.cv,dpr=Math.min(devicePixelRatio||1,2),w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(!w||!h||!D[this.f])return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const g=this.g,src=cloth(this.f),pad=h*.09,H=h-2*pad,st=Math.max(1,Math.round(dpr)),e=1-Math.pow(1-this.up,3),drop=(1-e)*h;g.clearRect(0,0,w,h);
  for(let x=0;x<w;x+=st){const u=x/w,a=pad*.95*Math.min(1,u*1.7),p=u*7.2-t*2.6+this.ph,y=a*Math.sin(p)+a*.35*Math.sin(p*1.9+1),k=Math.cos(p)*Math.min(1,u*2.2);
   g.globalAlpha=1;g.drawImage(src,u*SW,0,Math.max(1,st/w*SW),SH,x,pad+y+drop,st,H);
   if(this.f!=='B'||u<.74){g.globalAlpha=Math.abs(k)*(k>0?.17:.13);g.fillStyle=k>0?'#050b16':'#fff';g.fillRect(x,pad+y+drop,st,H)}}
  g.globalAlpha=1}
}
let raf=0,last=0,prev=0;const loop=n=>{raf=0;const t=n/1000,dt=Math.min(.05,t-prev);prev=t;last=t;let on=false;for(const f of all)if(f.vis){on=true;f.step(dt);f.paint(t)}if(on&&!still)kick()},kick=()=>{raf||=requestAnimationFrame(loop)};
const add=()=>document.querySelectorAll('canvas.flag').forEach(c=>{if(!c._f){c._f=1;all.push(new Flag(c))}});add();window.addFlags=add;
})();

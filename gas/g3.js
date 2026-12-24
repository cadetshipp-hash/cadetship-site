/* The GX-3R, the small monitor clipped to the pocket (LEL, O2, CO, H2S), as its catalogue PC0E-1003 and operator's manual describe it. No page code in here.
   No pump and no hose: gas drifts in, so it knows only the air at the wearer's chest. const m=new G3({air:()=>({o2,hc,co,h2s})}) */
(function(root){
'use strict';
const GX=root.GX||(typeof require!=='undefined'?require('./gx.js'):null),{LEL_VOL,seg7}=GX,AIR={o2:20.9,hc:0,co:0,h2s:0},CH=['hc','o2','co','h2s'];
const SP={hc:{a:10,b:25,c:50,over:100},o2:{lo:19.5,ll:18,hi:23.5,over:40},co:{a:25,b:50,c:1200,over:2000,twa:25,stel:200},h2s:{a:5,b:30,c:100,over:200,twa:1,stel:5}};
const BOOT=[['all',2],['batt',3],['gas',3],['fs',3],['warn',3],['alarm',3],['stel',3],['twa',3]],MENU=['peak','stel','twa','batt'];
const rank=l=>({WARNING:1,TWA:2,STEL:3,ALARM:4,'ALARM H':5,OVER:6})[l]||0,P2=n=>String(n).padStart(2,'0');
class G3{
 constructor(o={}){Object.assign(this,{air:()=>AIR,battery:.92,clock:()=>new Date(),on:()=>{}},o);this.t=0;this.state='off';this.held={};this.drift={o2:0,hc:0,co:0,h2s:0};this.zero={...this.drift};this.dead={};this.clear()}
 clear(){this.s={...AIR};this.lat={};this.peak=null;this.ring=[];this.acc={co:0,h2s:0};this.fail=null}
 go(s,x){this.state=s;this.t0=this.t;Object.assign(this,x||{});this.on('state',s)}
 get age(){return this.t-(this.t0||0)}
 down(k){if(this.held[k]!=null)return;this.held[k]=this.t;this.used=this.t;this.fired=false;if(this.state==='off'||this.state==='boot')return;this.on('click',k);
  if(this.fail){this.fail=null;this.fired=true;return}if(this.state==='meas'&&this.alarm){this.reset();this.fired=true}}
 up(k){const a=this.held[k];delete this.held[k];if(a==null)return;if(this.state==='aircal'&&k==='air'){if(this.phase==='release')this.zeroNow();else this.go('meas');return}
  if(k==='mode'&&!this.fired&&this.t-a<1.5){if(this.state==='meas')this.go('menu',{mi:0});else if(this.state==='menu'){this.mi++;this.t0=this.t;if(this.mi>=MENU.length)this.go('meas')}}}
 reset(){const r=this.read();let left=0;for(const k in this.lat)if(this.level(k,r)||this.avg(k))left++;else delete this.lat[k];this.on('reset',left)}
 step(dt){const n=Math.max(1,Math.ceil(dt/.25));for(let i=0;i<n;i++)this.tick(dt/n)}
 tick(dt){this.t+=dt;const h=this.held;
  if(this.state==='off'){if(h.mode!=null&&!this.fired&&this.t-h.mode>=1){this.fired=true;this.clear();this.go('boot',{bi:0});this.on('beep',1)}return}
  if(this.state==='boot'){if(this.age>=BOOT[this.bi][1]){this.bi++;this.t0=this.t;if(this.bi>=BOOT.length){this.go('meas');this.on('beep',2)}}return}
  if(h.mode!=null&&!this.fired&&this.t-h.mode>=5){this.fired=true;this.state='off';this.clear();this.on('state','off');return}
  this.battery=Math.max(0,this.battery-dt/90000);const g=this.air()||AIR,ox=Math.min(1,Math.max(0,(this.s.o2-1)/10));
  for(const k of CH){const v=k==='hc'?Math.min(130,(g.vol!=null?g.vol/LEL_VOL*100:g.hc))*ox:g[k];this.s[k]+=(v-this.s[k])*(1-Math.exp(-dt*2.303/27))}     // the hot-wire sensor needs oxygen: useless in inert gas
  if(this.state==='meas'&&h.air!=null&&!this.fired&&this.t-h.air>=1){this.fired=true;this.go('aircal',{phase:'hold'})}
  if(this.state==='aircal'&&this.phase==='hold'&&this.age>=4)this.phase='release';if(this.state==='end'&&this.age>1.2)this.go('meas');if(this.state==='menu'&&this.t-this.used>20)this.go('meas');
  const r=this.read(),p=this.peak||(this.peak={...r});p.o2=Math.min(p.o2,r.o2);for(const k of['hc','co','h2s'])p[k]=Math.max(p[k],r[k]);for(const k of['co','h2s'])this.acc[k]+=r[k]*dt;
  this.rt=(this.rt||0)+dt;if(this.rt>=5){this.ring.push([r.co,r.h2s,this.rt]);this.rt=0;while(this.ring.length>180)this.ring.shift()}
  if(this.state!=='aircal')for(const k of CH){const l=this.level(k,r)||this.avg(k);if(l&&rank(l)>rank(this.lat[k])){this.lat[k]=l;this.on('alarm',{ch:k,level:l});if(this.state==='menu')this.go('meas')}}}
 read(){const q=(v,s)=>Math.round(Math.max(0,v)/s)*s,v=k=>this.dead[k]?(k==='o2'?20.9:0):this.s[k]+this.drift[k]-this.zero[k];return{o2:q(v('o2'),.1),hc:q(v('hc'),1),co:q(v('co'),1),h2s:q(v('h2s'),.1)}}
 level(k,r){const v=r[k]+1e-6,p=SP[k];if(k==='o2')return v>=p.over?'OVER':r.o2<=p.ll+1e-6||v>=p.hi?'ALARM':r.o2<=p.lo+1e-6?'WARNING':0;return v>=p.over?'OVER':v>=p.c?'ALARM H':v>=p.b?'ALARM':v>=p.a?'WARNING':0}
 stel(k){const i=k==='co'?0:1;let a=0;for(const q of this.ring)a+=q[i]*q[2];return a/900}
 twa(k){return this.acc[k]/28800}
 avg(k){if(k!=='co'&&k!=='h2s')return 0;return this.stel(k)>=SP[k].stel?'STEL':this.twa(k)>=SP[k].twa?'TWA':0}
 zeroNow(){const s=this.s,b=CH.filter(k=>Math.abs(s[k]+this.drift[k]-AIR[k])>{o2:2.5,hc:12,co:40,h2s:6}[k]);if(b.length){this.go('meas');this.fail={kind:'cal',ch:b[0]};this.on('cal',false);return}const dirty=Math.abs(s.o2-20.9)>.15||s.hc>1||s.co>2||s.h2s>.3;for(const k of CH)this.zero[k]=s[k]+this.drift[k]-AIR[k];this.lat={};this.peak=null;this.on('cal',true,dirty);this.go('end')}
 get alarm(){let l=null;for(const k in this.lat)if(rank(this.lat[k])>rank(l))l=this.lat[k];return l}
 /* lamps run round the case; the tone goes high and low; it shakes once a second in warning, twice in alarm */
 get sound(){if(this.state==='boot'&&this.bi===0)return{lamp:1,tone:this.age<.6?1:0,shake:this.age<.6};if(this.fail){const p=this.t%1;return{lamp:p<.5?1:0,tone:p<.3?1:0,kind:'fail',shake:p<.3}}const l=this.alarm;if(!l)return{lamp:0,tone:0,shake:false};const T=rank(l)>=4?.5:1,p=(this.t%T)/T;return{lamp:p<.6?1:.25,tone:p<.5?1:.55,low:p>=.5,kind:l,shake:p<.5}}
 get light(){return this.state!=='off'&&(this.t-(this.used||-99)<20||!!this.alarm||!!this.fail||this.state==='boot')}
 screen(){if(this.state==='off')return null;const b=this.t%1<.5,S={d:['','','',''],text:'',lab:true,blink:[true,true,true,true],batt:this.battery>.5?2:this.battery>.2?1:0},f=r=>[String(r.hc),r.o2.toFixed(1),String(r.co),r.h2s.toFixed(1)],r=this.read(),c=this.clock(),hm=P2(c.getHours())+':'+P2(c.getMinutes());
  if(this.state==='boot'){const k=BOOT[this.bi][0];if(k==='all')S.all=true;else if(k==='batt'){S.lab=false;S.text='BATTERY';S.d=['',(3.4+.5*this.battery).toFixed(1),'','']}else if(k==='gas')S.text='GAS NAME';else{S.text={fs:'FULL SCALE',warn:'WARNING',alarm:'ALARM',stel:'STEL',twa:'TWA'}[k];S.d={fs:['100','40.0','2000','200'],warn:['10','19.5','25','5.0'],alarm:['25','18.0','50','30.0'],stel:['','','200','5.0'],twa:['','','25','1.0']}[k]}return S}
  if(this.fail){S.d=['','','',''];S.text='FAIL AIR';return S}
  if(this.state==='aircal'){S.d=['','','',''];S.text=this.phase==='release'?'RELEASE':'HOLD AIR';return S}if(this.state==='end'){S.text='OK';return S}
  if(this.state==='menu'){const m=MENU[this.mi];S.text=m.toUpperCase();if(m==='peak')S.d=f(this.peak||r);else if(m==='batt'){S.lab=false;S.d=['',(3.4+.5*this.battery).toFixed(1),'','']}else S.d=['','',this[m]('co').toFixed(0),this[m]('h2s').toFixed(1)];return S}
  S.d=f(r);S.text=this.alarm&&this.t%4<3?this.alarm:hm;S.heart=this.t%2<1;CH.forEach((k,i)=>{if(this.lat[k])S.blink[i]=b});return S}
 draw(x,W,H,o={}){x.setTransform(W/720,0,0,H/421,0,0);x.clearRect(0,0,720,421);const S=this.screen();if(!S)return;const ink=o.ink||'rgba(12,20,24,.94)',gh=o.ghost||'rgba(20,30,30,.04)',all=S.all;
  const T=(t,a,b,s,on=1)=>{x.fillStyle=on||all?ink:gh;x.font='italic 700 '+s+'px Arial,Helvetica,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b)};
  x.fillStyle=S.heart||all?ink:gh;x.beginPath();x.moveTo(44,50);x.bezierCurveTo(14,28,32,10,44,26);x.bezierCurveTo(56,10,74,28,44,50);x.fill();T(all?'88:88':S.text,390,34,38);
  const L=!!(S.lab||all);T('HC',120,86,28,L);T('%LEL',262,86,26,L);T('O2',500,86,28,L);T('%',664,86,28,L);T('CO',120,238,28,L);T('ppm',262,238,26,L);T('H2S',500,238,28,L);T('ppm',650,238,26,L);
  S.d.forEach((v,i)=>{const X=i%2?400:54,Y=i<2?106:258,q=[];for(const c of v)c==='.'?q[q.length-1][1]=true:q.push([c,false]);while(q.length<4)q.unshift([' ',false]);q.slice(-4).forEach((c,j)=>seg7(x,all?'8':c[0],X+j*70,Y,48,104,ink,gh,c[1]||all,S.blink[i]))});
  x.strokeStyle=ink;x.lineWidth=4;x.strokeRect(40,378,62,34);x.fillStyle=ink;x.fillRect(32,386,8,18);for(let i=0;i<(all?2:S.batt);i++)x.fillRect(76-i*26,384,18,22)}
}
Object.assign(G3,{SP,AIR,BOOT,MENU});root.G3=G3;if(typeof module!=='undefined')module.exports=G3;
})(typeof window!=='undefined'?window:globalThis);

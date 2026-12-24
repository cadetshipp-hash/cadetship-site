/* The RX-8000 (HC by infrared, O2 by galvanic cell) as its operating manual PT0-119 describes it. No page code in here.
   const r=new RX({probe:()=>({o2,vol,hc,blocked}),hose:3}); same keys and calls as GX: down, up, step, read, draw, sound, light.
   vol is flammable gas in % by volume; without it, hc in %LEL is used. Infrared needs no oxygen, so it reads right in inert gas. */
(function(root){
'use strict';
const GX=root.GX||(typeof require!=='undefined'?require('./gx.js'):null),{LEL_VOL,seg7,seg14}=GX,AIR={o2:20.9,vol:0};
const T90={o2:20,hc:30},FLOW=.75/60,BORE=.0196;
const BOOT=[['all',2],['date',1.8],['batt',1.8],['gas',1.8],['fs',1.8],['id',1.8]],MENU=['peak','clock','id','rec'],SPAN=['lel','vol','o2','esc'];
const P2=n=>String(n).padStart(2,'0');
class RX{
 constructor(o={}){Object.assign(this,{probe:()=>AIR,hose:3,battery:.95,clock:()=>new Date(),on:()=>{}},o);this.t=0;this.state='off';this.held={};
  this.off={hc:0,o2:0};this.zero={hc:0,o2:0};             // what the sensors have drifted by, and what the last air calibration took away
  this.age_={lel:1,vol:1,o2:1};this.gain={lel:1,vol:1,o2:1}; // sensitivity left in each sensor, and what the last span calibration made up for
  this.log=[];this.id=0;this.line=[];this.spans={};this.clear()}
 clear(){this.s={o2:20.9,vol:0};this.volMode=false;this.peak=null;this.fail=null;this.pump=true;this.lowT=0;this.pumpT=0}
 get delay(){return this.hose*BORE/FLOW}
 go(s,x){this.state=s;this.t0=this.t;Object.assign(this,x||{});this.on('state',s)}
 get age(){return this.t-(this.t0||0)}
 end(to){this.go('end',{next:to})}
 /* ------------------------------------------------ keys: air (up), pump (down), peak (escape), power (enter) */
 down(k){if(this.held[k]!=null)return;this.held[k]=this.t;this.used=this.t;this.fired=false;const s=this.state,both=(a,b)=>(k===a&&this.held[b]!=null)||(k===b&&this.held[a]!=null);
  if(s==='off'||s==='boot'||s==='purge'||s==='warm')return;this.on('click',k);
  if(this.fail){if(k==='pump'){const f=this.fail;if(f.kind==='flow'&&this.blockedNow||f.kind==='battery')return this.on('reset',1);this.fail=null;this.lowT=0;this.go('meas');this.on('reset',0)}return}
  if(s==='filter'){if(k==='power'){this.fired=true;this.go('warm')}}
  else if(s==='meas'){if(both('peak','air')){this.go('snap');this.fired=true}else if(k==='peak'&&this.held.air==null)this.peakKey=true}
  else if(s==='pumpoff'){if(k==='pump'){this.fired=true;this.pump=true;this.go('meas')}}
  else if(s==='menu'){const m=MENU[this.mi];if(k==='peak'){this.mi++;this.t0=this.t;if(this.mi>=MENU.length)this.go('meas')}else if(k==='power'){this.fired=true;if(m==='id')this.go('idset',{pick:this.id});if(m==='rec')this.go('rec',{ri:this.log.length-1})}}
  else if(s==='idset'){if(k==='air')this.pick=(this.pick+1)%128;if(k==='pump')this.pick=(this.pick+127)%128;if(k==='peak')this.go('menu');if(k==='power'){this.fired=true;this.id=this.pick;this.end('menu')}}
  else if(s==='rec'){if(k==='peak')this.go('menu');if(k==='air')this.ri=Math.min(this.log.length-1,this.ri+1);if(k==='pump')this.ri=Math.max(0,this.ri-1)}
  else if(s==='snap'){if(k==='peak')this.go('meas');if(k==='power'){this.fired=true;const r=this.read();this.log.push({at:this.clock(),...r});if(this.log.length>256)this.log.shift();this.on('saved',r);this.end('meas')}}
  else if(s==='cal'){if(k==='air')this.pick=(this.pick+3)%4;if(k==='pump')this.pick=(this.pick+1)%4;if(k==='power'){this.fired=true;const c=SPAN[this.pick];if(c==='esc')this.go('meas');else this.go('span',{ch:c,set:this.raw(c)*this.gain[c],touched:false})}}
  else if(s==='span'){const st={lel:.5,vol:.5,o2:.1}[this.ch];if(!this.touched)this.set=Math.round(this.now(this.ch)/st)*st;
   if(k==='air'){this.set+=st;this.touched=true}if(k==='pump'){this.set=Math.max(0,this.set-st);this.touched=true}if(k==='peak')this.go('cal');if(k==='power'){this.fired=true;this.adjust()}}
 }
 up(k){const a=this.held[k];delete this.held[k];if(a==null)return;
  if(this.state==='aircal'&&k==='air'){if(this.phase==='release')this.zeroNow();else this.go('meas')}
  if(this.state==='meas'&&k==='peak'&&this.peakKey&&!this.fired)this.go('menu',{mi:0});if(k==='peak')this.peakKey=false}
 /* ------------------------------------------------ measuring */
 step(dt){const n=Math.max(1,Math.ceil(dt/.25));for(let i=0;i<n;i++)this.tick(dt/n)}
 tick(dt){this.t+=dt;const h=this.held,hold=(k,s)=>h[k]!=null&&!this.fired&&this.t-h[k]>=s;
  if(this.state==='off'){if(hold('power',3)){this.fired=true;if(this.battery<=.01)return this.on('dead');this.clear();this.go('boot',{bi:0});this.on('beep',1)}return}
  if(this.state==='purge'){this.flow(dt);if(this.clean()||this.age>30)this.powerOff();return}
  if(!['boot','filter','warm'].includes(this.state)&&hold('power',3)){this.fired=true;this.on('off',this.clean());if(this.clean())this.powerOff();else{this.fail=null;this.go('purge')}return}
  this.battery=Math.max(0,this.battery-dt/54000);
  if(this.state==='boot'){if(this.age>=BOOT[this.bi][1]){this.bi++;this.t0=this.t;if(this.bi>=BOOT.length)this.go('filter')}return}
  if(this.state==='filter')return;
  if(this.state==='warm'){this.flow(dt);if(this.age>=30){this.go('meas');this.on('beep',2)}return}
  if(this.pump){this.flow(dt);this.pumpT=0}else{this.pumpT+=dt;if(this.pumpT>=180){this.pumpT=0;this.on('beep',2)}}
  if(!this.fail){if(this.battery<=.01)this.fault('battery');if(this.pump&&this.blockedNow){this.lowT+=dt;if(this.lowT>4)this.fault('flow')}else this.lowT=0}
  if(this.state==='meas'&&!this.fail){
   if(h.air!=null&&h.pump!=null){if(this.t-Math.max(h.air,h.pump)>=1&&!this.fired){this.fired=true;this.go('cal',{pick:0})}}
   else if(h.air!=null&&h.peak==null&&hold('air',1)){this.fired=true;this.go('aircal',{phase:'hold'})}
   else if(hold('pump',3)){this.fired=true;this.pump=false;this.go('pumpoff')}}
  if(this.state==='aircal'&&this.phase==='hold'&&this.age>=5)this.phase='release';
  if(this.state==='span'&&['air','pump'].some(k=>h[k]!=null&&this.t-h[k]>.6)){this.rep=(this.rep||0)+dt;const st={lel:.5,vol:.5,o2:.1}[this.ch];while(this.rep>.12){this.rep-=.12;this.set=Math.max(0,this.set+(h.air!=null?st:-st))}}
  if(this.state==='end'&&this.age>1.4)this.go(this.next);
  if(['menu','idset','rec'].includes(this.state)&&this.t-this.used>20)this.go('meas');
  if(['meas','menu'].includes(this.state)){const r=this.read(),p=this.peak||(this.peak={...r});p.o2=Math.min(p.o2,r.o2);p.true=Math.max(p.true||0,r.vt);if(p.true===r.vt){p.lel=r.lel;p.vol=r.vol;p.volMode=r.volMode}}
 }
 flow(dt){const p=this.probe()||AIR;this.blockedNow=!!p.blocked;if(!p.blocked)this.line.push([this.t,p]);const at=this.t-this.delay;while(this.line.length>1&&this.line[1][0]<=at)this.line.shift();
  const g=this.line.length&&this.line[0][0]<=at?this.line[0][1]:(this.first||AIR);this.first=g;if(p.blocked)return;const v=g.vol!=null?g.vol:(g.hc||0)/100*LEL_VOL;
  this.s.o2+=(g.o2-this.s.o2)*(1-Math.exp(-dt*2.303/T90.o2));this.s.vol+=(v-this.s.vol)*(1-Math.exp(-dt*2.303/T90.hc))}
 /* what a sensor gives before its span factor. Air fixes oxygen at 20.9, so a tired cell errs low down, where inert gas is measured */
 raw(c){return c==='o2'?(20.9-this.s.o2)*this.age_.o2-(this.off.o2-this.zero.o2):c==='lel'?this.s.vol/LEL_VOL*100*this.age_.lel:this.s.vol*this.age_.vol}
 now(c){return c==='o2'?20.9-this.raw('o2')*this.gain.o2:Math.max(0,this.raw(c)*this.gain[c]+(this.off.hc-this.zero.hc)*(c==='vol'?LEL_VOL/100:1))}
 read(){const q=(v,s)=>Math.round(Math.max(0,v)/s)*s,lel=this.now('lel'),vol=this.now('vol');if(lel>100)this.volMode=true;else if(lel<95)this.volMode=false;return{o2:q(this.now('o2'),.1),lel:q(lel,.5),hc:q(lel,.5),vol:q(vol,.5),vt:this.s.vol,volMode:this.volMode}}
 clean(){const r=this.read();return Math.abs(r.o2-20.9)<.35&&!r.volMode&&r.lel<=.5}
 powerOff(){this.state='off';this.clear();this.line=[];this.on('state','off')}
 fault(kind,ch){this.fail={kind,ch};if(kind!=='span')this.state='meas';this.on('fail',kind)}
 zeroNow(){const s=this.s,o=(20.9-s.o2)*this.age_.o2-this.off.o2,hc=s.vol/LEL_VOL*100+this.off.hc;if(Math.abs(o)>2.5||hc>12){this.go('meas');this.fault('air',Math.abs(o)>2.5?'O2':'HC');this.on('cal',false);return}
  const dirty=Math.abs(s.o2-20.9)>.15||s.vol/LEL_VOL*100>1;this.zero={hc,o2:-o};this.peak=null;this.zeroed={dirty,at:this.t};this.on('cal',true,dirty);this.end('meas')}
 /* the value on the cylinder is set against what the sensor gives now */
 adjust(){const c=this.ch,raw=this.raw(c),want=c==='o2'?20.9-this.set:this.set,g=want/raw;if(!(raw>(c==='lel'?5:c==='vol'?1:3))||g<.5||g>2){this.go('cal');this.fault('span',c==='o2'?'O2':'HC');this.on('span',{ch:c,ok:false});return}
  const before=this.now(c);this.gain[c]=g;this.spans[c]={at:this.clock(),before,set:this.set};this.on('span',{ch:c,ok:true,before,set:this.set});this.end('cal')}
 get alarm(){return null}
 get sound(){const x=this.t;if(this.state==='boot'&&this.bi===0)return{lamp:1,tone:this.age<.7?1:0};if(this.fail){const p=x%1;return{lamp:p<.5?1:0,tone:p<.12||p>.25&&p<.7?1:0,kind:'fail'}}return{lamp:0,tone:0}}
 get light(){return this.state!=='off'&&(this.t-(this.used||-99)<30||!!this.fail||this.state==='boot')}
 /* ------------------------------------------------ the screen, 720 x 415: two arcs, two figures */
 screen(){if(this.state==='off')return null;const f=v=>v.toFixed(1),b=this.t%1<.5,c=this.clock(),S={hc:'',o2:'',text:'',vol:false,arc:[0,0],lab:false,b},r=this.read(),live=r=>{S.lab=true;S.vol=r.volMode;S.hc=f(r.volMode?r.vol:r.lel);S.o2=f(r.o2);S.arc=[Math.min(1,r.volMode?r.vol/100:r.lel/100),Math.min(1,r.o2/25)]};S.fan=this.pump&&!['boot','filter'].includes(this.state)?this.t*2.2:null;S.batt=this.battery>.5?2:this.battery>.2?1:0;
  if(this.state==='boot'){const k=BOOT[this.bi][0];if(k==='all')S.all=true;else if(k==='date'){S.hc=P2(c.getMonth()+1)+'.'+P2(c.getDate());S.o2=P2(c.getHours())+P2(c.getMinutes())}else if(k==='batt'){S.hc='bAtt';S.o2=(3.4+.55*this.battery).toFixed(1)}else if(k==='gas'){S.lab=true;S.text='I-C4H10'}else if(k==='fs'){S.lab=true;S.hc='100.0';S.o2='25.0';S.text='F. S.'}else{S.hc='id';S.o2=String(this.id).padStart(3,'0')}return S}
  if(this.fail){S.hc='FAiL';S.o2={flow:'FLo',battery:'bAt'}[this.fail.kind]||'CAL';S.text={flow:'LOW FLOW',battery:'BATTERY',air:'AIR CAL',span:'SPAN'}[this.fail.kind]+(this.fail.ch?' '+this.fail.ch:'');S.text=S.text.slice(0,9);S.blink=b;return S}
  switch(this.state){
   case'filter':if(this.t%3<1.5){S.hc='FiL';S.text='FILTER'}else{S.hc='FiL';S.text='ENTER'}break;
   case'warm':S.hc='';S.o2=String(Math.max(0,Math.ceil(30-this.age)));S.text='WARM UP';break;
   case'purge':live(r);S.text='PURGE';break;
   case'end':S.hc='End';break;
   case'aircal':S.hc=this.age<1.6?'Air':'AdJ';S.o2='CAL';S.text=this.phase==='release'?'RELEASE':'HOLD AIR';break;
   case'pumpoff':live(r);S.text='PUMP OFF';S.blink=b;break;
   case'menu':{const m=MENU[this.mi];if(m==='peak'){live(this.peak||r);S.text='PEAK'}else if(m==='clock'){S.hc=P2(c.getMonth()+1)+'.'+P2(c.getDate());S.o2=P2(c.getHours())+P2(c.getMinutes())}else if(m==='id'){S.hc='id';S.o2=String(this.id).padStart(3,'0');S.text='SELECT'}else{S.hc='rEC';S.text='REC.DATA'}break}
   case'idset':S.hc='id';S.o2=String(this.pick).padStart(3,'0');S.blink=b;S.text='SELECT';break;
   case'rec':if(!this.log.length){S.hc='rEC';S.o2='no'}else{const q=this.log[this.ri];live(q);S.text='NO.'+String(this.ri+1).padStart(3,'0')}break;
   case'snap':live(r);S.text=this.age%2<1?'NO.'+String(this.log.length+1).padStart(3,'0'):'ENTER';break;
   case'cal':{const k=SPAN[this.pick];S.lab=k!=='esc';S.hc=k==='esc'?'ESC':k==='o2'?'':'HC';S.o2=k==='o2'?'O2':'';S.vol=k==='vol';S.text=k==='esc'?'ESCAPE':'ONE CAL';break}
   case'span':{S.lab=true;S.vol=this.ch==='vol';const v=f(this.touched?this.set:this.now(this.ch));if(this.ch==='o2')S.o2=v;else S.hc=v;S.text='ONE CAL';S.flash=this.ch==='o2'?1:0;break}
   default:live(r);S.noalarm=true;S.heart=this.t%2<1}
  return S}
 draw(x,W,H,o={}){x.setTransform(W/720,0,0,H/415,0,0);x.clearRect(0,0,720,415);const S=this.screen();if(!S)return;const ink=o.ink||'rgba(14,20,24,.93)',gh=o.ghost||'rgba(20,30,30,.045)',all=S.all;x.lineJoin='round';x.lineCap='butt';
  const T=(t,a,b,s=24,on=1)=>{x.fillStyle=on||all?ink:gh;x.font='italic 700 '+s+'px Arial,Helvetica,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b)};
  const heart=all||S.heart!==false&&S.heart!=null;x.fillStyle=heart?ink:gh;x.beginPath();x.moveTo(34,40);x.bezierCurveTo(10,22,24,8,34,20);x.bezierCurveTo(44,8,58,22,34,40);x.fill();
  if(all||S.noalarm){x.strokeStyle=ink;x.lineWidth=2;x.strokeRect(128,8,182,28);T('NO ALARM',219,23,22)}
  x.save();x.translate(690,26);x.rotate(S.fan!=null?Math.floor(S.fan*4)*Math.PI/8:0);x.fillStyle=S.fan!=null||all?ink:gh;for(let i=0;i<2;i++){x.rotate(Math.PI);x.beginPath();x.ellipse(0,-9,6,10,.6,0,7);x.fill()}x.restore();
  // a quarter ring each side: scale, then blocks filling from the foot upward
  const arc=(cx,dir,v,lab,u,top)=>{const cy=300,R=250,a0=Math.PI,n=34;x.strokeStyle=ink;x.lineWidth=2.5;const on=!!(S.lab||all);if(!on)x.strokeStyle=gh;x.beginPath();for(let i=0;i<=40;i++){const a=a0-Math.PI/2*.94*i/40,X=cx+dir*-Math.cos(Math.PI-a)*R*-1,Y=cy-Math.sin(a)*R;i?x.lineTo(cx-dir*Math.cos(Math.PI-a)*R,Y):x.moveTo(cx-dir*Math.cos(Math.PI-a)*R,Y)}x.stroke();
   for(let i=0;i<=10;i++){const a=Math.PI/2*.94*i/10,c=Math.cos(a),s=Math.sin(a);x.beginPath();x.moveTo(cx-dir*c*R,cy-s*R);x.lineTo(cx-dir*c*(R-(i%5?7:13)),cy-s*(R-(i%5?7:13)));x.stroke()}
   for(let i=0;i<n;i++){const a=Math.PI/2*.94*(i+.5)/n,c=Math.cos(a),s=Math.sin(a),k=all||on&&i<Math.round(v*n);x.strokeStyle=k?ink:gh;x.lineWidth=7.5;x.beginPath();x.moveTo(cx-dir*c*(R-16),cy-s*(R-16));x.lineTo(cx-dir*c*(R-42),cy-s*(R-42));x.stroke()}
   T(top,cx-dir*R*.12,cy-R-10+22,15,on);T(u,cx-dir*(R-24),cy+18,16,on)};
  arc(272,1,S.arc[0],'HC',S.vol?'vol%':'%LEL','100');arc(448,-1,S.arc[1],'O2','%','25');
  const lab=!!(S.lab||all);T('HC',222,164,48,lab);T('O',462,164,48,lab);T('2',488,180,28,lab);T('%LEL',286,336,28,!!(all||lab&&!S.vol));T('vol%',190,336,28,!!(all||lab&&S.vol));T('%',598,336,28,lab);
  const put=(t,X,n,on)=>{const D=Array(n).fill(0).map(()=>[' ',false]);let q=[];for(const c of t)c==='.'?q.length&&(q[q.length-1][1]=true):q.push([c,false]);q=q.slice(0,n);q.forEach((v,i)=>D[n-q.length+i]=v);D.forEach((v,i)=>seg7(x,all?'8':v[0],X+i*62,204,41,104,ink,gh,v[1]||all,on))};
  const on=S.blink==null||S.blink;put(S.hc,98,4,on&&!(S.flash===0&&!S.b));put(S.o2,372,4,on&&!(S.flash===1&&!S.b));
  x.strokeStyle=ink;x.lineWidth=3.4;x.strokeRect(30,364,56,32);x.fillStyle=ink;x.fillRect(22,372,8,16);for(let i=0;i<(all?2:S.batt);i++){x.beginPath();const X=78-i*24;x.moveTo(X-16,391);x.lineTo(X-1,391);x.lineTo(X-1,369);x.lineTo(X-7,369);x.fill()}
  let j=0;const t=all?'*********':S.text;for(const ch of t){if(ch==='.'&&j){x.fillStyle=ink;x.fillRect(120+(j-1)*62+44,392,6,6);continue}if(j<9)seg14(x,ch,120+j*62,362,36,38,ink,null);j++}
 }}
Object.assign(RX,{AIR,LEL_VOL,BOOT,MENU,SPAN});root.RX=RX;if(typeof module!=='undefined')module.exports=RX;
})(typeof window!=='undefined'?window:globalThis);

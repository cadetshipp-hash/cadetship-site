/* The GX-8000 (type A: HC, O2, CO, H2S) as its operating manual PT0-098 describes it. No page code in here.
   const g=new GX({probe:()=>({o2,hc,co,h2s,blocked}),hose:3}); g.step(dt); g.down('air'); g.up('air'); g.draw(ctx,w,h) */
(function(root){
'use strict';
const LEL_VOL=1.8;                                  // isobutane: 100 %LEL is 1.8 % by volume
const SP={o2:{lo:19.5,hi:23.5,over:40},hc:{a:10,b:50,over:100},co:{a:25,b:50,over:500,twa:25,stel:200},h2s:{a:5,b:30,over:100,twa:10,stel:15}};
const T90={o2:20,hc:30,co:30,h2s:30}, CH=['hc','o2','co','h2s'], AIR={o2:20.9,hc:0,co:0,h2s:0};
const FLOW=.75/60, BORE=.0196;                      // litres a second; litres in a metre of 5 mm hose
const BOOT=[['all',2],['date',1.8],['batt',1.8],['gas',1.8],['fs',1.8],['warn',2],['alarm',2],['stel',1.8],['twa',1.8],['id',1.8]];
const MENU=['range','peak','stel','twa','alarmp','pump','id','rec'], POINTS=['fs','warn','alarm','stel','twa'], RANGES=['AUTO','VOL','LEL'];
class GX{
 constructor(o={}){Object.assign(this,{probe:()=>AIR,hose:3,battery:.95,clock:()=>new Date(),on:()=>{}},o);this.t=0;this.state='off';this.held={};this.zero={o2:0,hc:0,co:0,h2s:0};this.drift={o2:0,hc:0,co:0,h2s:0};this.log=[];this.id=0;this.range=0;this.badSensor=null;this.line=[];this.clear()}
 clear(){this.s={...AIR};this.vol=0;this.volMode=false;this.lat={};this.peak=null;this.ring=[];this.acc={co:0,h2s:0};this.run=0;this.fail=null;this.pump=true;this.test=null;this.lowT=0;this.mem=null;this.dead={}}
 get delay(){return this.hose*BORE/FLOW}
 go(s,x){this.state=s;this.t0=this.t;Object.assign(this,x||{});this.on('state',s)}
 get age(){return this.t-(this.t0||0)}
 /* ------------------------------------------------ keys */
 down(k){if(this.held[k]!=null)return;this.held[k]=this.t;this.used=this.t;this.fired=false;
  if(this.state==='off'||this.state==='boot'||this.state==='purge')return;
  this.on('click',k);
  if(this.test){this.test=null;this.fired=true;return}
  if(this.fail){if(k==='reset')this.resetFail();return}
  const s=this.state;
  if(s==='meas'){
   if((k==='air'&&this.held.reset!=null)||(k==='reset'&&this.held.air!=null)){this.go('snap');this.fired=true;return}
   if(k==='reset')this.reset();
   if(k==='display')this.go('menu',{mi:0})}
  else if(s==='menu'){const m=MENU[this.mi];
   if(k==='display'){this.mi++;this.t0=this.t;if(this.mi>=MENU.length)this.go('meas')}
   else if(k==='power'){this.fired=true;
    if(m==='range')this.go('range',{pick:this.range});else if(m==='alarmp')this.go('points',{pi:0});else if(m==='pump'){this.pump=false;this.go('pumpoff')}else if(m==='id')this.go('idset',{pick:this.id});else if(m==='rec')this.go('rec',{ri:this.log.length-1,open:false})}}
  else if(s==='range'){if(k==='air')this.pick=(this.pick+2)%3;if(k==='reset')this.pick=(this.pick+1)%3;if(k==='display')this.go('menu');if(k==='power'){this.fired=true;this.range=this.pick;this.end('menu')}}
  else if(s==='points'){if(k==='air')this.pi=(this.pi+4)%5;if(k==='reset')this.pi=(this.pi+1)%5;if(k==='display')this.go('menu');if(k==='power'){this.fired=true;const p=POINTS[this.pi];this.test=p==='fs'?'over':p;this.on('test',p)}}
  else if(s==='pumpoff'){if(k==='power'){this.fired=true;this.pump=true;this.go('menu')}}
  else if(s==='idset'){if(k==='air')this.pick=(this.pick+1)%256;if(k==='reset')this.pick=(this.pick+255)%256;if(k==='display')this.go('menu');if(k==='power'){this.fired=true;this.id=this.pick;this.end('menu')}}
  else if(s==='rec'){if(k==='display')this.go('menu');else if(this.log.length){if(k==='power'){this.fired=true;this.open=!this.open}if(!this.open){if(k==='air')this.ri=Math.min(this.log.length-1,this.ri+1);if(k==='reset')this.ri=Math.max(0,this.ri-1)}}}
  else if(s==='snap'){if(k==='display')this.go('meas');if(k==='power'){this.fired=true;const r=this.read();this.log.push({at:this.clock(),...r});if(this.log.length>256)this.log.shift();this.on('saved',r);this.end('meas')}}
 }
 up(k){const a=this.held[k];delete this.held[k];if(a==null)return;
  if(this.state==='aircal'&&k==='air'){if(this.phase==='release'){this.phase='count';this.t0=this.t}else if(this.phase==='hold')this.go('meas')}}
 end(to){this.go('end',{next:to})}
 reset(){const r=this.read();let left=0;for(const k in this.lat){if(this.level(k,r)||(k==='co'||k==='h2s')&&this.avgAlarm(k))left++;else delete this.lat[k]}this.on('reset',left)}
 resetFail(){const f=this.fail;if(f.kind==='flow'&&this.blockedNow)return this.on('reset',1);if(f.kind==='battery')return this.on('reset',1);if(f.kind==='sensor')this.dead[f.ch]=true;this.fail=null;this.lowT=0;this.on('reset',0);if(this.state!=='meas')this.go('meas')}
 powerOff(){this.state='off';this.clear();this.line=[];this.on('state','off')}
 /* ------------------------------------------------ measuring */
 step(dt){const n=Math.max(1,Math.ceil(dt/.25));for(let i=0;i<n;i++)this.tick(dt/n)}
 tick(dt){this.t+=dt;const h=this.held;
  if(this.state==='off'){if(h.power!=null&&this.t-h.power>=3&&!this.fired){this.fired=true;if(this.battery<=.01){this.on('dead');return}this.clear();this.go('boot',{bi:0});this.on('beep',1)}return}
  if(this.state==='purge'){this.flow(dt);const r=this.read();if(this.clean(r)||this.age>30)this.powerOff();return}
  if(h.power!=null&&!this.fired&&this.t-h.power>=3){this.fired=true;const r=this.read();this.on('off',this.clean(r));if(this.clean(r))this.powerOff();else{this.lat={};this.fail=null;this.go('purge')}return}
  this.battery=Math.max(0,this.battery-dt/43200);
  if(this.state==='boot'){if(this.age>=BOOT[this.bi][1]){this.bi++;this.t0=this.t;if(this.bi>=BOOT.length){this.go('meas');this.on('beep',2);if(this.badSensor)this.fault('sensor',this.badSensor)}}this.flow(dt);return}
  if(this.pump)this.flow(dt);
  if(!this.fail){if(this.battery<=.01)this.fault('battery');if(this.pump&&this.blockedNow){this.lowT+=dt;if(this.lowT>4)this.fault('flow')}else this.lowT=0}
  if(this.state==='meas'&&!this.fail){
   if(h.air!=null&&h.reset==null&&this.t-h.air>=1&&!this.fired){this.fired=true;this.go('aircal',{phase:'hold'})}}
  if(this.state==='aircal'){if(this.phase==='hold'&&this.age>=4)this.phase='release';else if(this.phase==='count'&&this.age>=30)this.calibrate()}
  if(this.state==='end'&&this.age>1.4)this.go(this.next);
  if(['menu','range','points','idset','rec'].includes(this.state)&&!this.test&&this.t-this.used>20)this.go('meas');
  this.run+=dt;const r=this.read();
  if(this.state!=='aircal'){const p=this.peak||(this.peak={...r,volMode:false});p.o2=Math.min(p.o2,r.o2);if(r.volMode){p.vol=Math.max(p.vol||0,r.vol);p.volMode=true}else p.hc=Math.max(p.hc,r.hc);p.co=Math.max(p.co,r.co);p.h2s=Math.max(p.h2s,r.h2s)}
  for(const k of['co','h2s'])this.acc[k]+=r[k]*dt;
  this.ringT=(this.ringT||0)+dt;if(this.ringT>=5){this.ring.push([r.co,r.h2s,this.ringT]);this.ringT=0;while(this.ring.length>180)this.ring.shift()}
  if(this.pump&&['meas','menu','range','points','idset','rec','snap','end'].includes(this.state)&&!this.fail)for(const k of CH){if(this.dead[k])continue;const l=this.level(k,r)||this.avgAlarm(k);if(l){const o=this.lat[k];if(!o||rank(l)>rank(o)){this.lat[k]=l;this.on('alarm',{ch:k,level:l});if(this.state!=='meas'&&this.state!=='snap')this.go('meas')}}}
 }
 flow(dt){const p=this.probe()||AIR;this.blockedNow=!!p.blocked;if(!p.blocked){this.line.push([this.t,p]);}
  const at=this.t-this.delay;while(this.line.length>1&&this.line[1][0]<=at)this.line.shift();
  const g=this.line.length&&this.line[0][0]<=at?this.line[0][1]:(this.first||AIR);this.first=g;if(p.blocked)return;
  for(const k of['o2','co','h2s']){const v=g[k];this.s[k]+=(v-this.s[k])*(1-Math.exp(-dt*2.303/T90[k]))}
  const vol=(g.vol!=null?g.vol:g.hc/100*LEL_VOL);const ox=Math.min(1,Math.max(0,(this.s.o2-1)/10));   // the hot-wire sensor burns the gas, so it needs oxygen
  const lel=vol/LEL_VOL*100*ox;this.s.hc+=(lel-this.s.hc)*(1-Math.exp(-dt*2.303/T90.hc));this.vol+=(vol-this.vol)*(1-Math.exp(-dt*2.303/T90.hc))}
 read(){const q=(v,s)=>Math.round(v/s)*s,z=this.zero,s=this.s;let hc=s.hc+this.drift.hc-z.hc,co=s.co+this.drift.co-z.co+Math.max(0,hc-100)*.12;
  const mode=RANGES[this.range],low=s.o2<10;
  if(mode==='VOL')this.volMode=true;else if(mode==='LEL')this.volMode=false;else if(!this.volMode){if(hc>100||low&&this.vol>=.0)this.volMode=low||hc>100}else if(!low&&hc<60)this.volMode=false;
  const o2=s.o2+this.drift.o2-z.o2;
  return{o2:Math.max(0,q(o2,.1)),hc:Math.max(0,q(hc,1)),vol:Math.max(0,q(this.vol,1)),volMode:this.volMode,co:Math.max(0,q(co,1)),h2s:Math.max(0,q(s.h2s+this.drift.h2s-z.h2s,.5))}}
 clean(r){return Math.abs(r.o2-20.9)<.35&&(r.volMode?r.vol===0:r.hc===0)&&r.co<=1&&r.h2s<=.5}
 level(k,r){const v=r[k],p=SP[k];
  if(k==='o2')return v>=p.over?'OVER':v>=p.hi?'ALARM':v<=p.lo?'WARNING':0;
  if(k==='hc'){if(RANGES[this.range]==='VOL')return 0;if(r.volMode)return r.vol*100/LEL_VOL>=100?'OVER':0}
  return v>=p.over?'OVER':v>=p.b?'ALARM':v>=p.a?'WARNING':0}
 stel(k){const i=k==='co'?0:1;let a=0;for(const q of this.ring)a+=q[i]*q[2];return a/900}
 twa(k){return this.acc[k]/28800}
 avgAlarm(k){if(k!=='co'&&k!=='h2s')return 0;return this.stel(k)>=SP[k].stel?'STEL':this.twa(k)>=SP[k].twa?'TWA':0}
 fault(kind,ch){this.fail={kind,ch};if(this.state!=='meas'&&this.state!=='off'&&kind!=='cal')this.state='meas';this.on('fail',kind)}
 calibrate(){const s=this.s,bad=[];if(Math.abs(s.o2+this.drift.o2-20.9)>2.5)bad.push('o2');if(s.hc+this.drift.hc>12)bad.push('hc');if(s.co+this.drift.co>40)bad.push('co');if(s.h2s+this.drift.h2s>6)bad.push('h2s');
  if(bad.length){this.go('meas');this.fault('cal',bad[0]);this.on('cal',false);return}
  const dirty=Math.abs(s.o2-20.9)>.15||s.hc>1||s.co>2||s.h2s>.4;
  this.zero={o2:s.o2+this.drift.o2-20.9,hc:s.hc+this.drift.hc,co:s.co+this.drift.co,h2s:s.h2s+this.drift.h2s};this.lat={};this.peak=null;this.zeroed={dirty,at:this.t};this.on('cal',true,dirty);this.end('meas')}
 /* what the lamps and the buzzer do now */
 get sound(){const x=this.t;if(this.state==='off')return{lamp:0,tone:0};
  if(this.state==='boot'&&this.bi===0)return{lamp:1,tone:this.age<.7?1:0};
  if(this.fail){const p=x%1;return{lamp:p<.5?1:0,tone:p<.12||p>.25&&p<.7?1:0,kind:'fail'}}
  let l=this.test?({warn:'WARNING',alarm:'ALARM',over:'OVER',stel:'STEL',twa:'TWA'})[this.test]:null;if(!l)for(const k in this.lat)if(!l||rank(this.lat[k])>rank(l))l=this.lat[k];
  if(!l)return{lamp:0,tone:0};const T=l==='ALARM'||l==='OVER'?.5:1,p=(x%T)/T;return{lamp:p<.5?1:0,tone:p<.5?1:.22,kind:l}}
 get alarm(){let l=null;for(const k in this.lat)if(!l||rank(this.lat[k])>rank(l))l=this.lat[k];return l}
 get light(){return this.state!=='off'&&(this.t-(this.used||-99)<30||!!this.alarm||!!this.fail||this.state==='boot')}
 /* ------------------------------------------------ the screen, in units 720 x 415 */
 screen(){const S={d:[null,null,null,null],u:{},text:'',heart:0,fan:null,bar:[0,0,0,0],axis:true,blink:{}},f=(v,d)=>v.toFixed(d),b=this.t%1<.5,r=this.state==='off'?null:this.read();if(this.state==='off')return null;
  S.heart=1;S.fan=this.pump&&this.state!=='boot'?this.t*2.2:null;S.batt=this.battery>.5?2:this.battery>.2?1:0;S.battBlink=this.battery<.08;
  const four=(a,c)=>{S.d=a;S.lab=true;S.text=c;S.bar=[+a[0]/100,+a[1]/40,+a[2]/500,+a[3]/100]},wide=(p,q,t)=>{S.top=p;S.low=q;S.text=t;S.axis=false},c=this.clock(),hm=c.getHours()+':'+String(c.getMinutes()).padStart(2,'0'),P2=n=>String(n).padStart(2,'0');
  const pts=k=>k==='fs'?four(['100','40.0','500','100.0'],'F. S.'):k==='warn'?four(['10','19.5','25','5.0'],'WARNING'):k==='alarm'?four(['50','23.5','50','30.0'],'ALARM'):k==='stel'?four([null,null,'200','15.0'],'STEL'):four([null,null,'25','10.0'],'TWA');
  if(this.state==='boot'){const k=BOOT[this.bi][0];if(k==='all')S.all=true;else if(k==='date')wide(P2(c.getFullYear()%100)+'-'+String(c.getMonth()+1).padStart(2)+'.'+P2(c.getDate()),hm.padStart(5),'');else if(k==='batt')wide('bAtt.',(3.4+.55*this.battery).toFixed(1).padStart(6),'AL-H  V');else if(k==='gas'){S.names=true;S.top=' HC O2';S.low=' COH2S'}else if(k==='id')wide('id','','ST-ID'+String(this.id).padStart(3,'0'));else pts(k);return S}
  if(this.fail){const k=this.fail.kind;wide('FAiL','',{flow:'LOW FLOW',battery:'BATTERY',sensor:'SENSOR',cal:'AIR CAL'}[k]);if(this.fail.ch)S.only=CH.indexOf(this.fail.ch);S.textBlink=b;return S}
  const live=(r)=>{S.lab=true;S.d=[r.volMode?f(r.vol,0):r.hc>100?'nnn':f(r.hc,0),r.o2>40?'nnn':f(r.o2,1),r.co>500?'nnn':f(r.co,0),r.h2s>100?'nnn':f(r.h2s,1)];S.vol=r.volMode;S.bar=[r.volMode?r.vol/100:r.hc/100,r.o2/40,r.co/500,r.h2s/100];CH.forEach((k,i)=>{if(this.dead[k])S.d[i]='---'})};
  switch(this.state){
   case'purge':live(r);S.text='PURGE';break;
   case'end':wide('End','','');break;
   case'aircal':if(this.phase==='hold')wide(this.age<1.6?'Air CAL':'AdJ','','HOLD AIR');else if(this.phase==='release')wide('AdJ','','RELEASE');else wide('AdJ',String(Math.max(0,Math.ceil(30-this.age))).padStart(7),'RELEASE');break;
   case'menu':{const m=MENU[this.mi];if(m==='range')wide('HC','SELECt','HC RANGE');else if(m==='peak'){live(this.peak||r);S.text='PEAK'}else if(m==='stel'||m==='twa'){S.lab=true;const v=k=>this[m](k);S.d=[null,null,f(v('co'),0),f(v('h2s'),1)];S.bar=[0,0,v('co')/500,v('h2s')/100];S.text=m.toUpperCase()}else wide(m==='alarmp'?'diSPLAY':m==='pump'?'SELECt':m==='id'?'id':'diSPLAY',m==='id'?'SELECt':'',m==='alarmp'?'ALARM-P':m==='pump'?'PUMP OFF':m==='id'?'ST-ID'+String(this.id).padStart(3,'0'):'REC.DATA');break}
   case'range':wide('HC','SELECt',['AUTO RNG','ONLY VOL','ONLY LEL'][this.pick]);S.textBlink=b;break;
   case'points':pts(POINTS[this.pi]);if(this.test){S.textBlink=b;S.blinkAll=b}break;
   case'pumpoff':wide('PUMP','OFF','PUMP OFF');S.textBlink=b;break;
   case'idset':wide('id','SELECt','ST-ID'+String(this.pick).padStart(3,'0'));break;
   case'rec':if(!this.log.length)wide('rEC','no dAtA','REC.DATA');else{const q=this.log[this.ri];if(this.open){live(q);S.text=P2(q.at.getHours())+':'+P2(q.at.getMinutes())+':'+P2(q.at.getSeconds())}else wide(P2(q.at.getMonth()+1)+'-'+P2(q.at.getDate()),(P2(q.at.getHours())+':'+P2(q.at.getMinutes())).padStart(5),'NO.'+String(this.ri+1).padStart(3,'0'))}break;
   case'snap':{const m=this.age%4.5;if(m<1.5)wide('rEC','','NO.'+String(this.log.length+1).padStart(3,'0'));else if(m<3)wide(P2(c.getMonth()+1)+'-'+P2(c.getDate()),hm.padStart(5),'ENTER');else{live(r);S.text='ENTER'}break}
   default:live(r);S.clock=hm;S.heart=this.t%2<1;if(RANGES[this.range]==='VOL')S.noalarm=b;const a=this.alarm;if(a){if(this.t%4<3||a==='OVER'){S.text=a;S.clock='';S.textBlink=b}CH.forEach((k,i)=>{if(this.lat[k])S.blink[i]=b})}
  }return S}
 draw(x,W,H,o={}){x.setTransform(W/720,0,0,H/415,0,0);x.clearRect(0,0,720,415);const S=this.screen();if(!S)return;const ink=o.ink||'rgba(14,20,24,.93)',gh=o.ghost||'rgba(20,30,30,.045)',all=S.all;x.lineJoin='round';
  const T=(t,a,b,s=21,on=1)=>{x.fillStyle=on||all?ink:gh;x.font='italic 700 '+s+'px Arial,Helvetica,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,a,b)};
  // icons
  const heart=S.heart||all;x.fillStyle=heart?ink:gh;x.beginPath();x.moveTo(62,44);x.bezierCurveTo(38,26,52,12,62,24);x.bezierCurveTo(72,12,86,26,62,44);x.fill();
  if(all||S.noalarm!=null){[['NO ALARM',170],['MAINTENANCE',330],['B.H. MODE',500]].forEach(([t,a],i)=>{if(all||i===0&&S.noalarm){x.strokeStyle=ink;x.lineWidth=2;const w=[128,166,130][i];x.strokeRect(a-w/2,16,w,28);T(t,a,31,19)}})}
  x.save();x.translate(662,30);x.rotate(S.fan!=null?Math.floor(S.fan*4)*Math.PI/8:0);x.fillStyle=S.fan!=null||all?ink:gh;for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.ellipse(0,-9,4.6,8,.5,0,7);x.fill()}x.restore();
  const lab=S.lab||all,un=S.names||lab;
  T('HC',74,66,22,lab);T('%LEL',262,66,20,all||un&&!S.vol);T('vol%',188,66,20,all||S.vol&&lab);T('O2',398,66,22,lab);T('%',640,66,22,un);T('CO',80,312,22,lab);T('ppm',272,312,20,un);T('H2S',402,312,22,lab);T('ppm',636,312,20,un);
  // four numbers, or two wide lines of seven places
  const cell=(ch,X,Y,w,h,dot,on=1)=>seg7(x,all?'8':ch,X,Y,w,h,ink,gh,dot||all,on);
  const PX=[96,174,252,376,454,532,610].map(v=>v-22),dw=52,dh=78,rows=[86,222];
  const put=(r,line,on=1)=>{let i=0;const out=Array(7).fill(null).map(()=>[' ',false,false]);for(const ch of line){if(ch==='.'){if(i)out[i-1][1]=true;continue}if(ch===':'){if(i)out[i-1][2]=true;continue}if(i<7)out[i++][0]=ch}out.forEach((q,j)=>{cell(q[0],PX[j],rows[r],dw,dh,q[1],on);if(q[2]||all){x.fillStyle=ink;x.fillRect(PX[j]+dw+12,rows[r]+22,8,9);x.fillRect(PX[j]+dw+7,rows[r]+50,8,9)}})};
  if(S.top!=null||S.low!=null){put(0,S.top||'');put(1,S.low||'')}
  else[[0,0,3,0],[0,3,4,1],[1,0,3,2],[1,3,4,3]].forEach(([r,o_,n,i])=>{const on=S.blinkAll!=null?S.blinkAll:S.blink[i]!=null?S.blink[i]:true;let v=S.d[i];const w=v==null?'':String(v),dg=[];for(const c of w)c==='.'?dg[dg.length-1][1]=true:dg.push([c,false]);while(dg.length<n)dg.unshift([' ',false]);dg.forEach((q,j)=>cell(q[0],PX[o_+j],rows[r],dw,dh,q[1],on))});
  // bars either side of the axis
  const AX=[[40,350],[372,682]];if(S.axis||all||S.names){x.strokeStyle=ink;x.lineWidth=4;for(const[a,b]of AX){x.beginPath();x.moveTo(a,192);x.lineTo(b,192);x.stroke();x.lineWidth=3;for(let i=0;i<=5;i++){const X=a+(b-a)*i/5;x.beginPath();x.moveTo(X,184);x.lineTo(X,200);x.stroke()}x.lineWidth=4}}
  S.bar.forEach((v,i)=>{const[a,b]=AX[i%2],y=i<2?171:201,n=30,k=all?n:Math.min(n,v>0?Math.max(1,Math.round(v*n)):0);for(let j=0;j<n;j++){x.fillStyle=j<k&&!S.names?ink:gh;x.fillRect(a+2+j*(b-a-4)/n,y,(b-a-4)/n-2.6,11)}});
  // battery, message line, clock
  const bo=all||!S.battBlink||this.t%1<.5;x.strokeStyle=ink;x.lineWidth=3.4;x.strokeRect(52,342,54,30);x.fillStyle=ink;x.fillRect(45,350,7,14);if(bo)for(let i=0;i<(all?2:S.batt);i++){x.beginPath();const X=98-i*24;x.moveTo(X-14,366);x.lineTo(X,366);x.lineTo(X,348);x.lineTo(X-6,348);x.fill()}if(!S.batt&&!all&&bo){x.beginPath();x.moveTo(88,366);x.lineTo(100,366);x.lineTo(100,350);x.fill()}
  const line=(all?'********':S.text?S.text:S.clock?S.clock.replace(':','').padStart(8):'');let j=0;const LX=i=>132+i*70,on=S.textBlink!=null?S.textBlink:true;for(let i=0;i<8;i++)seg14(x,' ',LX(i),336,44,52,ink,gh);
  for(const ch of line){if(ch==='.'&&j){x.fillStyle=on?ink:gh;x.fillRect(LX(j-1)+49,382,7,7);continue}if(ch===':'&&j){x.fillStyle=ink;x.fillRect(LX(j-1)+54,350,7,7);x.fillRect(LX(j-1)+50,372,7,7);continue}if(j<8&&on)seg14(x,ch,LX(j),336,44,52,ink,null);j++}
  if((S.clock&&!S.text||all)){x.fillStyle=ink;x.fillRect(LX(5)+56,350,7,7);x.fillRect(LX(5)+52,372,7,7)}
 }}
const rank=l=>({WARNING:1,TWA:2,STEL:3,ALARM:4,OVER:5})[l]||0;
/* ---------------------------------------------------- segment letters */
const S7={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgedc','7':'abcf','8':'abcdefg','9':'abcdfg','-':'g',' ':'',A:'abcefg',b:'cdefg',C:'adef',d:'bcdeg',E:'adefg',F:'aefg',G:'acdef',H:'bcefg',h:'cefg',i:'c',I:'ef',J:'bcde',L:'def',n:'ceg',o:'cdeg',O:'abcdef',P:'abefg',r:'eg',S:'afgcd',t:'defg',U:'bcdef',u:'cde',Y:'bcdfg',M:'abcef'};
const SK=.17;
function poly(x,P,X,Y,w,h){x.beginPath();P.forEach(([a,b],i)=>{const px=X+a*w+(1-b)*h*SK,py=Y+b*h;i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fill()}
function seg7(x,ch,X,Y,w,h,ink,gh,dot,on){const t=.155,v=t*w/h,G={a:[[.04,0],[.96,0],[1-t,v],[t,v]],d:[[t,1-v],[1-t,1-v],[.96,1],[.04,1]],g:[[.05,.5],[t,.5-v*.52],[1-t,.5-v*.52],[.95,.5],[1-t,.5+v*.52],[t,.5+v*.52]],f:[[0,.03],[t,v+.03],[t,.47-v*.45],[0,.485]],e:[[0,.515],[t,.53+v*.45],[t,.97-v],[0,.97]],b:[[1,.03],[1-t,v+.03],[1-t,.47-v*.45],[1,.485]],c:[[1,.515],[1-t,.53+v*.45],[1-t,.97-v],[1,.97]]},s=on?S7[ch]||'':'';for(const k in G){const o=s.includes(k);if(!o&&!gh)continue;x.fillStyle=o?ink:gh;poly(x,G[k],X,Y,w,h)}x.fillStyle=dot&&on?ink:gh;x.fillRect(X+w+5,Y+h-9,9,9)}
/* 14 segments: a top, b c right, d foot, e f left, g h middle left and right, i j k upper diagonals, l m n lower */
const S14={A:'abcefgh',B:'abcdhjm',C:'adef',D:'abcdjm',E:'adefg',F:'aefg',G:'acdefh',H:'bcefgh',I:'adjm',J:'bcde',K:'efgkn',L:'def',M:'bcefik',N:'bcefin',O:'abcdef',P:'abefgh',Q:'abcdefn',R:'abefghn',S:'acdfgh',T:'ajm',U:'bcdef',V:'efkl',W:'bcefln',X:'ikln',Y:'ikm',Z:'adkl','0':'abcdefkl','1':'bck','2':'abdegh','3':'abcdh','4':'bcfgh','5':'acdfgh','6':'acdefgh','7':'abc','8':'abcdefgh','9':'abcdfgh','-':'gh',' ':'','*':'abcdefghijklmn'};
function seg14(x,ch,X,Y,w,h,ink,gh){const q=.13,L={a:[0,0,1,0],b:[1,0,1,.5],c:[1,.5,1,1],d:[0,1,1,1],e:[0,.5,0,1],f:[0,0,0,.5],g:[0,.5,.5,.5],h:[.5,.5,1,.5],i:[.12,.1,.42,.42],j:[.5,.06,.5,.46],k:[.88,.1,.58,.42],l:[.42,.58,.12,.9],m:[.5,.54,.5,.94],n:[.58,.58,.88,.9]},s=S14[ch]||'';x.lineCap='round';x.lineWidth=w*q;for(const k in L){const o=s.includes(k);if(!o&&!gh)continue;x.strokeStyle=o?ink:gh;let[a,b,c,d]=L[k];const e=.07;if(a===c){b+=e*.7;d-=e*.7}else if(b===d){a+=e;c-=e}x.beginPath();x.moveTo(X+a*w+(1-b)*h*SK,Y+b*h);x.lineTo(X+c*w+(1-d)*h*SK,Y+d*h);x.stroke()}}
/* ---------------------------------------------------- buzzer, pump and key sounds */
class Buzzer{constructor(){this.vol=.5}
 wake(){if(this.c){this.c.resume();return}const C=root.AudioContext||root.webkitAudioContext;if(!C)return;const c=this.c=new C(),m=this.m=c.createGain();m.gain.value=this.vol;m.connect(c.destination);const g=this.g=c.createGain();g.gain.value=0;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=2900;f.Q.value=2.2;f.connect(g);g.connect(m);for(const[h,a]of[[2850,1],[2862,.5]]){const o=c.createOscillator(),v=c.createGain();o.type='square';o.frequency.value=h;v.gain.value=a*.5;o.connect(v);v.connect(f);o.start()}
  const n=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1);n.buffer=b;n.loop=true;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=320;const pg=this.p=c.createGain();pg.gain.value=0;const am=c.createGain();am.gain.value=.6;const lfo=c.createOscillator();lfo.frequency.value=38;const la=c.createGain();la.gain.value=.5;lfo.connect(la);la.connect(am.gain);lfo.start();n.connect(lp);lp.connect(am);am.connect(pg);pg.connect(m);n.start()}
 set(tone,pump){if(!this.c)return;const t=this.c.currentTime;this.g.gain.setTargetAtTime(tone*.34,t,.006);this.p.gain.setTargetAtTime(pump?.13:0,t,.12)}
 beep(n=1,d=.16){if(!this.c)return;for(let i=0;i<n;i++){const t=this.c.currentTime+i*(d+.12);this.g.gain.setValueAtTime(.3,t);this.g.gain.setValueAtTime(0,t+d)}this.hold=performance.now()+n*(d+.12)*1000}
 click(){if(!this.c)return;const c=this.c,o=c.createOscillator(),g=c.createGain();o.frequency.value=190;g.gain.setValueAtTime(.18,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.05);o.connect(g);g.connect(this.m);o.start();o.stop(c.currentTime+.06)}
 level(v){this.vol=v;if(this.m)this.m.gain.value=v}
 run(g){if(this.hold&&performance.now()<this.hold){this.p&&(this.p.gain.value=.13);return}const s=g.sound;this.set(s.tone,g.state!=='off'&&g.pump)}}
/* the CSS matrix that lays a w x h element on four corners */
function quad(w,h,p){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=p,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,k=(dx1*sy-sx*dy1)/D,a=x1-x0+g*x1,b=x3-x0+k*x3,d=y1-y0+g*y1,e=y3-y0+k*y3;return`matrix3d(${[a/w,d/w,0,g/w,b/h,e/h,0,k/h,0,0,1,0,x0,y0,0,1].map(v=>+v.toFixed(9)).join(',')})`}
Object.assign(GX,{SP,AIR,LEL_VOL,BOOT,MENU,POINTS,Buzzer,quad,seg7,seg14});root.GX=GX;if(typeof module!=='undefined')module.exports=GX;
})(typeof window!=='undefined'?window:globalThis);

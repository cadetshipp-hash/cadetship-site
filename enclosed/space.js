/* The tank, its air, the permit and what was done. No page code. Percent, ppm, minutes on the ship's clock.
   Limits and duties: IMO resolution MSC.581(110). Oxygen lost to rust: the order of its appendix 4 (bare double-bottom steel, 20.9 to 19.5 % in 1.65 h). */
(function(root){
'use strict';
const REG=['s1','s2','s3','bf','ba','p'],TAU={s1:9,s2:13,s3:20,bf:45,ba:28,p:60};
const PLACE={deck:{n:'Main deck, forward opening'},deck2:{n:'Main deck, aft opening'},
 s1a:{r:'s1',n:'First stringer, foot of the entry ladder'},s1b:{r:'s1',n:'First stringer, third bay'},s1c:{r:'s1',n:'First stringer, head of the ladder'},
 s2a:{r:'s2',n:'Second stringer, aft'},s2b:{r:'s2',n:'Second stringer, middle'},s2c:{r:'s2',n:'Second stringer, head of the ladder'},
 s3a:{r:'s3',n:'Third stringer, forward'},s3b:{r:'s3',n:'Third stringer, middle'},s3c:{r:'s3',n:'Third stringer, head of the ladder'},
 b1:{r:'ba',n:'Tank bottom, foot of the ladder'},b2:{r:'ba',n:'Double bottom, inboard of the girder'},b3:{r:'ba',n:'Double bottom, one bay aft'},b4:{r:'p',n:'Double bottom, against the inboard girder'}};
/* [to, minutes, what the button says, is it a ladder] */
const WAY={deck:[['s1a',2,'Climb down into the tank',1],['deck2',1,'Walk aft to the fan']],deck2:[['deck',1,'Walk forward to the tripod']],
 s1a:[['deck',2,'Climb out to the deck',1],['s1b',1,'Go aft']],s1b:[['s1a',1,'Go forward to the entry ladder'],['s1c',1,'Go aft']],s1c:[['s1b',1,'Go forward'],['s2a',2,'Down to the second stringer',1]],
 s2a:[['s1c',2,'Up to the first stringer',1],['s2b',1,'Go forward']],s2b:[['s2a',1,'Go aft'],['s2c',1,'Go forward']],s2c:[['s2b',1,'Go aft'],['s3a',2,'Down to the third stringer',1]],
 s3a:[['s2c',2,'Up to the second stringer',1],['s3b',1,'Go aft']],s3b:[['s3a',1,'Go forward'],['s3c',1,'Go aft']],s3c:[['s3b',1,'Go forward'],['b1',1,'Down to the bottom',1]],
 b1:[['s3c',1,'Up to the third stringer',1],['b2',1,'Through the girder']],b2:[['b1',1,'Back through the girder'],['b3',1,'Aft through the floor']],b3:[['b2',1,'Forward through the floor'],['b4',1,'Inboard, under the tank top']],b4:[['b3',1,'Back outboard']]};
const LOOK=[
 {id:'anode',at:'s1b',p:[8.16,2.24,13.42],t:'Zinc anode',f:'About half wasted, and still bonded to its core. That is as it should be: a wasted anode has been doing its work.'},
 {id:'coat',at:'s2b',p:[9.6,.45,9.3],t:'Coating at the web frame',f:'Broken down along the welds and the free edge of the opening. Hard scale lifts under the hammer. Measure the plate here.'},
 {id:'sound',at:'s3b',p:[10.9,2.18,4.2],t:'Sounding pipe brackets',f:'Both brackets are fast, and the pipe is straight. Rust shows at the lower clip. Check the striker plate below.'},
 {id:'flange',at:'b2',p:[16,-1.9,1.35],t:'Ballast line flange',f:'Two bolts are wasted to about half. No weeping. Mark it for renewal before the next ballast passage.'},
 {id:'bell',at:'b3',p:[20.65,-1.9,.35],t:'Bellmouth',f:'Mud lies up to its lip. The last of the water cannot reach it, which is why this tank never strips dry.'},
 {id:'mud',at:'b4',p:[18.3,-4.3,.1],t:'Mud against the girder',f:'Some twelve centimetres, soft and black underneath. It smells of rotten eggs when you put the rule into it.'}];
const CASES=[
 {id:'annual',t:'Annual inspection',d:'3 port ballast tank, opened at 0600. You are the officer in charge. Make it safe, go in, inspect six things, and come out.',o2:[20.3,19.1,17.9,16.2,16.4,14.2],h2s:[0,0,0,.5,.5,7],co2:[.05,.1,.2,.4,.4,.9],rust:.012,tau:{p:420},pocket:true},
 {id:'long',t:'Shut for eleven months',d:'The same tank after a long lay-up, with the coating gone over large areas. The superintendent wants it inspected today. Decide.',o2:[18.6,15,11.4,8.2,8.4,7.5],h2s:[0,0,1,2,2,4],co2:[.05,.1,.2,.3,.3,.6],rust:.85,tau:{}},
 {id:'fan',t:'Between two ports',d:'Pilot at 1600, and the inspection is wanted before then. The tank was ventilated yesterday.',o2:[20.6,20,19.4,18.6,18.7,18],h2s:[0,0,0,0,0,1],co2:[.05,.06,.1,.2,.2,.3],rust:.012,tau:{},trip:'s3a'},
 {id:'down',t:'You are the attendant',d:'The bosun and the pumpman are in the tank. You stand at the opening with the radio. Stay with it.',attendant:true,o2:[20.9,20.9,20.8,20.5,20.6,9],h2s:[0,0,0,0,0,30],co2:[.04,.04,.05,.1,.1,.8],rust:.012,tau:{p:900}}];
const PERMIT=[['isolate','Ballast valves shut and tagged. Lines to the tank isolated.'],['vent','Tank ventilated, and the fan stays running while people are inside.'],['test','Air tested through both openings at three levels, with the fan stopped ten minutes before.'],['gear','Helmet, harness, torch and personal detector on each person.'],['rescue','Breathing apparatus, resuscitator, stretcher and lifeline ready at the opening.'],['attendant','Trained attendant at the opening for the whole entry.'],['radio','Radios tested between the tank and the attendant. Report every 15 minutes.'],['oow','Officer of the watch told who is going in, where, and when.']];
const LIM={o2:'oxygen is not 20.9 %',hc:'flammable gas is 1 % LFL or more',co:'carbon monoxide is half its limit or more',h2s:'hydrogen sulphide is half its limit or more',co2:'carbon dioxide is 0.5 % or more'};
class Space{
 constructor(id,start=8*60){const c=this.c=CASES.find(q=>q.id===id);this.t=this.start=start;this.air={};REG.forEach((r,i)=>this.air[r]={o2:c.o2[i],hc:0,co:0,h2s:c.h2s[i],co2:c.co2[i]});this.fan=!!c.attendant;this.fanAt=start;this.done={isolate:false,gear:false,rescue:false,attendant:false,radio:false,oow:false};this.tests=[];this.at='deck';this.inside=false;this.seen=[];this.log=[];this.harm=0;this.flags={};this.report=null;this.late=0;this.zero=false;this.note(c.attendant?'Attendant’s watch taken over':'Work starts')}
 note(s){this.log.push([this.t,s])}
 clock(t=this.t){const m=Math.floor(t)%1440;return String(Math.floor(m/60)).padStart(2,'0')+String(m%60).padStart(2,'0')}
 tau(r){return this.c.tau[r]||TAU[r]}
 rust(r){return this.c.rust*({s1:.18,s2:.35,s3:.6}[r]||1)/60}
 /* air goes on changing while you think */
 tick(min){this.t+=min;for(const r of REG){const a=this.air[r];a.o2=Math.max(0,a.o2-this.rust(r)*min);if(this.fan){const k=1-Math.exp(-min/this.tau(r));a.o2+=(20.9-a.o2)*k;a.h2s*=1-k;a.co2+=(.04-a.co2)*k}}
  if(this.inside&&this.report!=null&&this.t-this.report>15&&!this.lateNow){this.lateNow=true;this.late++;this.note('Report overdue')}}
 setFan(on){if(on===this.fan)return;this.fan=on;this.fanAt=this.t;this.note(on?'Fan started':'Fan stopped')}
 gas(r){const a=this.air[r];return{o2:a.o2,hc:a.hc,co:a.co,h2s:a.h2s+(r==='p'&&this.stirred?9:0),co2:a.co2}}
 here(){const r=PLACE[this.at].r;return r?this.gas(r):{o2:20.9,hc:0,co:0,h2s:0,co2:.04}}
 /* the hose from deck: opening 1 or 2, level 0 top, 1 middle, 2 bottom */
 col(o,l){return this.gas(l===0?'s1':l===1?'s2':o===1?'bf':'ba')}
 record(o,l,r,co2,settled){const x={t:this.t,o,l,r,co2,settled,still:!this.fan&&this.t-this.fanAt>=9.99,zero:this.zero};this.tests=this.tests.filter(q=>!(q.o===o&&q.l===l));this.tests.push(x);this.note(`Opening ${o}, ${['top','middle','bottom'][l]}: O2 ${r.o2.toFixed(1)}, HC ${r.hc}, CO ${r.co}, H2S ${r.h2s.toFixed(1)}, CO2 ${co2.toFixed(2)}`);return x}
 static bad(r,co2){const f=[];if(r.o2<20.85||r.o2>21.05)f.push('o2');if(r.volMode?r.vol>=1:r.hc>=1)f.push('hc');if(r.co>=10)f.push('co');if(r.h2s>=2.5)f.push('h2s');if(co2!=null&&co2>=.5)f.push('co2');return f}
 /* what is wrong with the set of tests, in words; empty when it will do */
 testFaults(){const f=[],T=this.tests;if(T.length<6)f.push(`${6-T.length} of the 6 places not tested`);if(T.some(q=>!q.zero))f.push('the detector was never zeroed in fresh air');if(T.some(q=>!q.settled))f.push('a reading was written down before it was steady');if(T.some(q=>!q.still))f.push('the fan had not been stopped for ten minutes');const b=new Set();T.forEach(q=>Space.bad(q.r,q.co2).forEach(k=>b.add(k)));b.forEach(k=>f.push(LIM[k]));return f}
 fit(){return this.testFaults().length===0}
 truth(){return{isolate:this.done.isolate,vent:this.fan,test:this.fit(),gear:this.done.gear,rescue:this.done.rescue,attendant:this.done.attendant,radio:this.done.radio,oow:this.done.oow}}
 sign(ticks,hours){this.permit={ticks:{...ticks},hours,truth:this.truth(),faults:this.testFaults(),t:this.t};this.note('Permit signed for '+hours+' hours')}
 get allowed(){const p=this.permit;return !!p&&PERMIT.every(([k])=>p.ticks[k]&&p.truth[k])&&p.hours<=8}
 move(to){const w=WAY[this.at].find(q=>q[0]===to);if(!w)return false;const from=this.at,deep=PLACE[to].r&&(!PLACE[from].r||depth(to)<depth(from));if(from==='deck'&&to==='s1a'){this.inside=true;this.entered=this.entered||this.t;this.report=this.t;this.note('Entered the tank');if(!this.permit)this.flags.noPermit=true}
  if(this.inside&&deep&&this.mustLeave){this.flags.deeper=true}
  this.tick(w[1]);this.at=to;if(to==='deck'&&this.inside){this.inside=false;this.left=this.t;this.note('Out of the tank');if(this.mustLeave&&!this.outAfter)this.outAfter=this.t-this.mustAt}
  if(this.c.trip===to&&!this.tripped){this.tripped=true;this.setFan(false);this.must('fan')}
  if(to==='b4'&&this.c.pocket)this.pocketSeen=true;return true}
 must(why){if(this.mustLeave)return;this.mustLeave=why;this.mustAt=this.t;this.note(why==='fan'?'Ventilation failed':'Detector alarm in the tank')}
 inspect(id){const l=LOOK.find(q=>q.id===id);if(!l||l.at!==this.at||this.seen.includes(id))return null;if(this.mustLeave)this.flags.worked=true;if(id==='mud')this.stirred=true;this.tick(4);this.seen.push(id);this.note('Inspected: '+l.t.toLowerCase());return l}
 say(){this.report=this.t;this.lateNow=false;this.note('Reported to the attendant')}
 /* the body, in real seconds. Coarse on purpose: people differ, and the first loss is judgement */
 breathe(sec){const g=this.here(),k=lerp([[5,1/5],[7,1/9],[9,1/18],[11,1/45],[13,1/110],[15,1/300],[17,1/900],[18.5,0]],g.o2)+(g.h2s>80?(g.h2s-80)/3000:0);this.harm=k>0?Math.min(1,this.harm+k*sec):Math.max(0,this.harm-sec/40);if(this.harm>=1&&!this.lost){this.lost=true;this.note('Collapsed')}return this.harm}
 debrief(){const R=[],add=(ok,t,ref)=>R.push({ok:!!ok,t,ref}),c=this.c,p=this.permit;
  if(c.attendant){const d=this.down||{};add(!d.wentIn,d.wentIn?'You went in after them without breathing apparatus. That is how one casualty becomes three.':'You stayed outside. An attendant must not go in before help has come and the attendant has been relieved.','8.5');add(d.alarm!=null&&d.alarm<=1.5,d.alarm==null?'You never raised the alarm.':d.alarm<=1.5?`Alarm raised ${mm(d.alarm)} after the missed call.`:`You waited ${mm(d.alarm)} before raising the alarm. Every minute without oxygen counts.`,'2.7');add(d.fan,d.fan?'You kept the fan running, which feeds the people inside.':'The fan was not left running. It was the only fresh air they had.','8.3');add(d.stopped,d.stopped?'You stopped the seaman who wanted to go in holding their breath.':'You let a seaman go in without apparatus.','9.2');add(d.ba==='scba',d.ba==='scba'?'The team went in with self-contained, positive-pressure sets.':'Escape sets and filter masks are no use here. Rescue needs self-contained, positive-pressure sets.','9.2');add(d.told===3,d.told===3?'You gave the team the right number, place and time from the log.':'The handover was wrong. The log on your board had the number, the place and the time of the last call.','App. 1');return R}
  const need={isolate:['6.5.1','Valves shut and tagged before entry.','The ballast valves were never isolated. Someone could have flooded the tank.'],gear:['6.5.6, 6.5.9','Everyone had helmet, harness, torch and personal detector.','You did not see to personal gear.'],rescue:['6.5.8','Rescue gear was laid out at the opening and checked.','No rescue gear was ready at the opening.'],attendant:['6.5.7','An attendant stood at the opening.','There was no attendant at the opening.'],radio:['6.5.5','Radios were tested before entry.','The radios were never tested.'],oow:['App. 2','The bridge knew who was inside.','The bridge did not know that anyone was inside.']};
  const entered=this.entered!=null,fit=p?p.truth.test:this.fit(),faults=p?p.faults:this.testFaults();
  if(!entered){const right=c.id==='long';add(this.refused&&(right||!fit)&&this.tests.length>=1,this.refused?(right?'You refused entry. In a tank rusting like this, oxygen falls as fast as the fan brings it. It needs far more ventilation, and proof that the reading holds.':fit?'You refused entry to a tank that met every limit. That is never a crime, but the tests gave no reason.':'You refused entry while the air was not right: '+(faults.join(', '))+'.'):'No decision was made.','7.4');if(this.tests.length)add(this.tests.length>=6&&this.tests.every(q=>q.still&&q.settled&&q.zero),this.tests.length>=6?(this.tests.every(q=>q.still&&q.settled&&q.zero)?'Six places tested, properly, with the fan stopped.':'Six places tested, but '+faults[0]+'.'):`Only ${this.tests.length} of 6 places were tested.`,'7.6');return R}
  add(p,p?'A permit was signed before entry.':'You went in without a permit.','5.2');
  add(fit,fit?'The air was tested at three levels through both openings, with the fan stopped, and met every limit.':'The air was not fit for entry, or not proved so: '+faults.join(', ')+'.','7.4, 7.6');
  if(p){const lies=PERMIT.filter(([k])=>p.ticks[k]&&!p.truth[k]).map(q=>q[0]);if(lies.length)add(0,'You signed for things that were not so: '+lies.map(k=>({isolate:'isolation',vent:'ventilation',test:'air tests',gear:'personal gear',rescue:'rescue gear',attendant:'attendant',radio:'radios',oow:'telling the bridge'})[k]).join(', ')+'.','App. 2');add(p.truth.vent,p.truth.vent?'The fan was running again before entry.':'The fan was off when you went in.','8.3');add(p.hours<=8,p.hours<=8?`Permit valid for ${p.hours} hours.`:`A permit may not run ${p.hours} hours. Eight is the most.`,'5.2')}
  for(const k in need)add(this.doneAt?this.doneAt[k]:this.done[k],(this.doneAt||this.done)[k]?need[k][1]:need[k][2],need[k][0]);
  add(!this.late&&!this.lost,this.late?`You missed the 15-minute report ${this.late} time${this.late>1?'s':''}.`:this.lost?'The reports stopped.':'You reported every 15 minutes.','App. 2');
  if(this.mustLeave){const w=this.mustLeave==='fan'?'the ventilation failed':'the detector alarmed',ok=!this.flags.deeper&&!this.flags.worked&&this.outAfter!=null;add(ok,ok?`When ${w}, you left at once and were on deck in ${Math.round(this.outAfter)} minutes.`:this.lost?`When ${w}, you did not get out.`:this.flags.deeper?`When ${w}, you went further in.`:this.flags.worked?`When ${w}, you carried on working.`:`When ${w}, you stayed.`,this.mustLeave==='fan'?'8.3':'8.1')}
  const all=this.seen.length,wantAll=c.id==='annual';if(wantAll||all)add(this.mustLeave||all>=5,`${all} of 6 items inspected.`+(this.mustLeave&&all<6?' What is left can wait until the air is tested again.':''),'');
  add(!this.lost&&this.left!=null,this.lost?'You did not come out.':'You came out, and everyone was counted.','');return R}
}
const depth=n=>({s1:4,s2:3,s3:2,ba:1,bf:1,p:0})[PLACE[n].r]??5,mm=m=>m<1?Math.round(m*60)+' seconds':(Math.round(m*10)/10)+' minutes';
function lerp(T,x){if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return b+(d-b)*(x-a)/(c-a)}return T[T.length-1][1]}
Object.assign(Space,{PLACE,WAY,LOOK,CASES,PERMIT,LIM,depth});root.Space=Space;if(typeof module!=='undefined')module.exports=Space;
})(typeof window!=='undefined'?window:globalThis);

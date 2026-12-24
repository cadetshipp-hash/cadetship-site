/* The tanks, their air, the instruments, the permit and what was done. No page code. Percent, ppm, minutes on the ship's clock.
   Limits and duties: IMO resolution MSC.581(110). Oxygen lost to rust: the order of its appendix 4 (bare double-bottom steel, 20.9 to 19.5 % in 1.65 h). */
(function(root){
'use strict';
const REG=['s1','s2','s3','bf','ba','p'],TAU={s1:9,s2:13,s3:20,bf:45,ba:28,p:60},LEL=1.8;      // 100 %LEL is 1.8 % by volume, as on the meters
/* the cargo tank: top, middle, bottom by the hatch, bottom at the after end, the corner by the bellmouth */
const CREG=['ct','cm','cb','ca','cs'],CTAU={ct:35,cm:45,cb:60,ca:70,cs:75};
const PLACE={ccr:{n:'Cargo control room'},ccr2:{n:'Control room, calibration bench'},deckc:{n:'Main deck, cargo tank hatch'},
 c1:{r:'ct',n:'Cargo tank, upper platform'},c2:{r:'cm',n:'Cargo tank, middle platform'},c3:{r:'cm',n:'Cargo tank, lower platform'},c4:{r:'cb',n:'Cargo tank, bottom'},c5:{r:'ca',n:'Cargo tank, by the bellmouth'},
 deck:{n:'Main deck, forward opening'},deck2:{n:'Main deck, aft opening'},
 s1a:{r:'s1',n:'First stringer, foot of the entry ladder'},s1b:{r:'s1',n:'First stringer, third bay'},s1c:{r:'s1',n:'First stringer, head of the ladder'},
 s2a:{r:'s2',n:'Second stringer, aft'},s2b:{r:'s2',n:'Second stringer, middle'},s2c:{r:'s2',n:'Second stringer, head of the ladder'},
 s3a:{r:'s3',n:'Third stringer, forward'},s3b:{r:'s3',n:'Third stringer, middle'},s3c:{r:'s3',n:'Third stringer, head of the ladder'},
 b1:{r:'ba',n:'Tank bottom, foot of the ladder'},b2:{r:'ba',n:'Double bottom, inboard of the girder'},b3:{r:'ba',n:'Double bottom, one bay aft'},b4:{r:'p',n:'Double bottom, against the inboard girder'}};
/* [to, minutes, what the button says, is it a ladder] */
const WAY={ccr:[['ccr2',0,'To the calibration bench'],['deck',4,'Out on deck, to the ballast tank'],['deckc',4,'Out on deck, to the cargo tank']],ccr2:[['ccr',0,'Back to the console']],
 deckc:[['c1',2,'Climb down into the cargo tank',1],['ccr',4,'Back to the control room'],['deck',1,'Walk forward to the ballast tank']],c1:[['deckc',2,'Climb out to the deck',1],['c2',1,'Down to the middle platform',1]],c2:[['c1',1,'Up to the upper platform',1],['c3',1,'Down to the lower platform',1]],c3:[['c2',1,'Up to the middle platform',1],['c4',1,'Down to the bottom',1]],c4:[['c3',1,'Up to the lower platform',1],['c5',1,'Aft to the bellmouth']],c5:[['c4',1,'Forward to the ladder']],
 deck:[['s1a',2,'Climb down into the tank',1],['deck2',1,'Walk aft to the fan'],['ccr',4,'Back to the control room'],['deckc',1,'Walk to the cargo tank hatch']],deck2:[['deck',1,'Walk forward to the tripod']],
 s1a:[['deck',2,'Climb out to the deck',1],['s1b',1,'Go aft']],s1b:[['s1a',1,'Go forward to the entry ladder'],['s1c',1,'Go aft']],s1c:[['s1b',1,'Go forward'],['s2a',2,'Down to the second stringer',1]],
 s2a:[['s1c',2,'Up to the first stringer',1],['s2b',1,'Go forward']],s2b:[['s2a',1,'Go aft'],['s2c',1,'Go forward']],s2c:[['s2b',1,'Go aft'],['s3a',2,'Down to the third stringer',1]],
 s3a:[['s2c',2,'Up to the second stringer',1],['s3b',1,'Go aft']],s3b:[['s3a',1,'Go forward'],['s3c',1,'Go aft']],s3c:[['s3b',1,'Go forward'],['b1',1,'Down to the bottom',1]],
 b1:[['s3c',1,'Up to the third stringer',1],['b2',1,'Through the girder']],b2:[['b1',1,'Back through the girder'],['b3',1,'Aft through the floor']],b3:[['b2',1,'Forward through the floor'],['b4',1,'Inboard, under the tank top']],b4:[['b3',1,'Back outboard']]};
/* tank: c for the cargo tank, nothing for the ballast tank */
const LOOK=[
 {id:'anode',at:'s1b',p:[8.16,2.24,13.42],t:'Zinc anode',f:'About half wasted, and still bonded to its core. That is as it should be: a wasted anode has been doing its work.'},
 {id:'coat',at:'s2b',p:[9.6,.45,9.3],t:'Coating at the web frame',f:'Broken down along the welds and the free edge of the opening. Hard scale lifts under the hammer. Measure the plate here.'},
 {id:'sound',at:'s3b',p:[10.9,2.18,4.2],t:'Sounding pipe brackets',f:'Both brackets are fast, and the pipe is straight. Rust shows at the lower clip. Check the striker plate below.'},
 {id:'flange',at:'b2',p:[16,-1.9,1.35],t:'Ballast line flange',f:'Two bolts are wasted to about half. No weeping. Mark it for renewal before the next ballast passage.'},
 {id:'bell',at:'b3',p:[20.65,-1.9,.35],t:'Bellmouth',f:'Mud lies up to its lip. The last of the water cannot reach it, which is why this tank never strips dry.'},
 {id:'mud',at:'b4',p:[18.3,-4.3,.1],t:'Mud against the girder',f:'Some twelve centimetres, soft and black underneath. It smells of rotten eggs when you put the rule into it.'},
 {id:'ladder',tank:'c',at:'c1',p:[14.4,-2.16,14.9],t:'Entry ladder',f:'Rungs sound, both stringers fast to the coaming. Wash oil still sits on the lower rungs. Keep three points of contact.'},
 {id:'cow',tank:'c',at:'c2',p:[9.5,-5.95,13.2],t:'Tank washing machine',f:'Nozzle clear, and the gear turns by hand. The shadow it leaves behind the ladder is where wax builds up.'},
 {id:'rails',tank:'c',at:'c3',p:[4.3,-4.3,6.9],t:'Platform and rails',f:'Grating clips are all in place. One rail stanchion is thinned at its foot. Mark it.'},
 {id:'coil',tank:'c',at:'c4',p:[11.2,-2.9,2.4],t:'Heating coil',f:'Clamps tight. A coil that leaks puts oil into the condensate, so note the row and test it on deck.'},
 {id:'bell2',tank:'c',at:'c5',p:[20.7,-5.6,2.45],t:'Suction bellmouth',f:'Clear, with some 25 millimetres between its lip and the bottom. That gap decides what is left behind.'},
 {id:'sludge',tank:'c',at:'c5',p:[21.3,-7.6,2.25],t:'Oil residue in the corner',f:'A soft skin over wax. It moves under your boot, and gas comes out of it.'}];
const CASES=[
 {id:'annual',t:'Annual inspection',d:'3 port ballast tank, opened at 0600. Prove the detectors on the bench, make the tank safe, go in, inspect six things, and come out.',o2:[20.3,19.1,17.9,16.2,16.4,14.2],h2s:[0,0,0,.5,.5,7],co2:[.05,.1,.2,.4,.4,.9],rust:.012,tau:{p:420},pocket:true,ccr:true},
 {id:'cargo',t:'Cargo tank, under inert gas',d:'3 port cargo tank, washed and still inerted. Purge it, gas-free it, prove it with the right meter, and then inspect it.',tank:'c',ccr:true,o2:[],h2s:[],co2:[],rust:0,tau:{}},
 {id:'long',t:'Shut for eleven months',d:'The same tank after a long lay-up, with the coating gone over large areas. The superintendent wants it inspected today. Decide.',o2:[18.6,15,11.4,8.2,8.4,7.5],h2s:[0,0,1,2,2,4],co2:[.05,.1,.2,.3,.3,.6],rust:.85,tau:{}},
 {id:'fan',t:'Between two ports',d:'Pilot at 1600, and the inspection is wanted before then. The tank was ventilated yesterday.',o2:[20.6,20,19.4,18.6,18.7,18],h2s:[0,0,0,0,0,1],co2:[.05,.06,.1,.2,.2,.3],rust:.012,tau:{},trip:'s3a'},
 {id:'down',t:'You are the attendant',d:'The bosun and the pumpman are in the tank. You stand at the opening with the radio. Stay with it.',attendant:true,o2:[20.9,20.9,20.8,20.5,20.6,9],h2s:[0,0,0,0,0,30],co2:[.04,.04,.05,.1,.1,.8],rust:.012,tau:{p:900}},
 {id:'tour',t:'Walk round the ship',d:'No task and no marks. Meet the crew, and see the control room, the deck, the ballast tank and the cargo tank. Both tanks are gas-free.',tank:'both',ccr:true,tour:true,o2:[20.9,20.9,20.9,20.9,20.9,20.9],h2s:[0,0,0,0,0,0],co2:[.04,.04,.04,.04,.04,.04],rust:0,tau:{}}];
/* the checklist, in the order of appendix 2: section, key, words. The key is what must be true */
const PERMIT=[
 ['vent','The tank has been thoroughly ventilated, and the fan stays running throughout the entry and during breaks.',1],
 ['isolate','The tank is segregated: lines blanked or isolated, valves shut and tagged, pumps locked off.',1],
 ['test','The atmosphere has been tested with calibrated instruments, at several levels and openings, and is safe.',1],
 ['again','It will be tested often while the tank is occupied, and again after every break.',1],
 ['light','Access and lighting are adequate.',1],
 ['rescue','Rescue and resuscitation equipment is ready for immediate use at the entrance, with hoist and tripod.',1],
 ['attendant','A trained attendant is in constant attendance at the entrance.',1],
 ['oow','The officer of the watch, on the bridge, in the engine-room and in the control room, has been told.',1],
 ['radio','Communication between everyone has been tested, and emergency signals are agreed.',1],
 ['kit','All equipment has been inspected and works. The gas detectors have been proved with test gas.',1],
 ['gear','Everyone is properly clothed and equipped: helmet, harness, gloves, torch.',1],
 ['brief','We know the emergency and evacuation procedures, and the reporting interval is 15 minutes.',2],
 ['leave','We know that we must leave at once if the ventilation fails, or if tests show a change from the agreed criteria.',2],
 ['mon','Each of us wears a personal gas monitor, knows how it works, and has checked that it does.',3]];
const LIM={tox:'the RX-8000 cannot see toxic gas: use the GX-8000 as well',o2:'oxygen is not 20.9 %',hc:'flammable gas is 1 % LFL or more',co:'carbon monoxide is half its limit or more',h2s:'hydrogen sulphide is half its limit or more',co2:'carbon dioxide is 0.5 % or more'};
class Space{
 constructor(id,start=8*60){const c=this.c=CASES.find(q=>q.id===id);this.t=this.start=start;this.air={};REG.forEach((r,i)=>this.air[r]={o2:c.o2[i],hc:0,co:0,h2s:c.h2s[i],co2:c.co2[i]});this.fan=!!c.attendant;this.fanAt=start;this.done={isolate:false,gear:false,rescue:false,light:false,attendant:false,radio:false,oow:false,brief:false};this.kit={gx:false,rx:false,g3:false};this.meter='gx';this.span={};
  if(c.tank==='c'||c.tank==='both'){const T=c.tank==='both';this.cargo=T?'air':'hold';this.open=T;CREG.forEach((r,i)=>this.air[r]=T?{o2:20.9,vol:0,hc:0,co:0,h2s:0,co2:.04}:{o2:4.6-.1*i,vol:5.5+1.0*i,hc:0,co:240+10*i,h2s:6+i,co2:12.8});this.cargoFill()}this.tests=[];this.at=c.ccr?'ccr':'deck';this.inside=false;this.seen=[];this.log=[];this.harm=0;this.flags={};this.report=null;this.late=0;this.zero=false;this.note(c.attendant?'Attendant’s watch taken over':'Work starts');if(!c.ccr)this.kit={gx:true,rx:true,g3:true};if(c.tour){for(const k in this.done)this.done[k]=true;this.kit={gx:true,rx:true,g3:true};this.fan=true;this.zero=true}}
 get tank(){return this.c.tank==='c'?'c':'b'}
 get looks(){return LOOK.filter(l=>this.c.tour||(l.tank||'b')===this.tank)}
 /* where one can go: only the tank this case is about, or everywhere on the walk round */
 ways(n=this.at){const t=this.c.tank;return WAY[n].filter(([k])=>t==='both'||(t==='c'?!['deck','deck2'].includes(k):!/^(deckc|c\d)$/.test(k)))}
 cargoFill(){for(const r of CREG){const a=this.air[r];a.hc=a.vol/LEL*100}}
 /* hold: shut, under inert gas. purge: lean inert gas in, hydrocarbon out. air: fans */
 setCargo(m){if(m===this.cargo)return;const mx=Math.max(...CREG.map(r=>this.air[r].vol));if(m==='air'&&this.cargo!=='air'&&this.airAt==null){this.airAt={vol:mx,read:this.lastVol(),t:this.t}}if(m==='air')this.open=true;this.cargo=m;this.fan=m==='air';this.fanAt=this.t;this.note({hold:'Tank shut in',purge:'Purging with inert gas',air:'Fans started: ventilating with air'}[m])}
 /* the worst hydrocarbon figure written down at the bottom with the infrared meter, or null */
 lastVol(){const q=this.tests.filter(x=>x.l===2&&x.m==='rx'&&x.settled);return q.length?Math.max(...q.map(x=>x.r.vol)):null}
 note(s){this.log.push([this.t,s])}
 clock(t=this.t){const m=Math.floor(t)%1440;return String(Math.floor(m/60)).padStart(2,'0')+String(m%60).padStart(2,'0')}
 tau(r){return this.c.tau[r]||TAU[r]}
 rust(r){return this.c.rust*({s1:.18,s2:.35,s3:.6}[r]||1)/60}
 /* air goes on changing while you think */
 tick(min){this.t+=min;for(const r of REG){const a=this.air[r];a.o2=Math.max(0,a.o2-this.rust(r)*min);if(this.fan){const k=1-Math.exp(-min/this.tau(r));a.o2+=(20.9-a.o2)*k;a.h2s*=1-k;a.co2+=(.04-a.co2)*k}}
  if(this.cargo&&this.cargo!=='hold'){const P=this.cargo==='purge',to=P?{o2:3.8,vol:.25,co:240,h2s:1,co2:13}:{o2:20.9,vol:0,co:0,h2s:0,co2:.04};for(const r of CREG){const a=this.air[r],k=1-Math.exp(-min/(P?CTAU[r]*1.5:CTAU[r]));for(const q in to)a[q]+=(to[q]-a[q])*k}this.cargoFill()}
  if(this.inside&&this.report!=null&&this.t-this.report>15&&!this.lateNow){this.lateNow=true;this.late++;this.note('Report overdue')}}
 setFan(on){if(on===this.fan)return;if(this.tank==='c'){this.cargo=on?'air':'hold';if(on)this.open=true}this.fan=on;this.fanAt=this.t;this.note(on?'Fan started':'Fan stopped')}
 gas(r){const a=this.air[r];if(a.vol!=null){const v=a.vol+(r==='ca'&&this.stirred?.30:0);return{o2:a.o2,vol:v,hc:v/LEL*100,co:a.co,h2s:a.h2s+(r==='ca'&&this.stirred?9:0),co2:a.co2}}return{o2:a.o2,hc:a.hc,co:a.co,h2s:a.h2s+(r==='p'&&this.stirred?9:0),co2:a.co2}}
 here(){const r=PLACE[this.at].r;return r?this.gas(r):{o2:20.9,hc:0,co:0,h2s:0,co2:.04}}
 /* the hose from deck: opening 1 or 2, level 0 top, 1 middle, 2 bottom. In the cargo tank 1 is the hatch, 2 the after end */
 col(o,l){if(this.tank==='c'&&!this.c.tour||this.at==='deckc')return this.gas(l===0?'ct':l===1?'cm':o===1?'cb':'ca');return this.gas(l===0?'s1':l===1?'s2':o===1?'bf':'ba')}
 record(o,l,r,co2,settled,m=this.meter){const x={t:this.t,o,l,r,co2,settled,m,still:!this.fan&&this.t-this.fanAt>=9.99,zero:this.zero};this.tests=this.tests.filter(q=>!(q.o===o&&q.l===l));this.tests.push(x);const hc=r.volMode?r.vol+' vol%':r.hc;if(m==='rx'){this.note(`${this.oname(o)}, ${['top','middle','bottom'][l]}, RX-8000: O2 ${r.o2.toFixed(1)}, HC ${hc}`);return x}this.note(`${this.oname(o)}, ${['top','middle','bottom'][l]}: O2 ${r.o2.toFixed(1)}, HC ${hc}, CO ${r.co}, H2S ${r.h2s.toFixed(1)}, CO2 ${co2.toFixed(2)}`);return x}
 oname(o){return this.tank==='c'?(o===1?'Hatch':'After opening'):'Opening '+o}
 static bad(r,co2){const f=[];if(r.co==null)f.push('tox');if(r.o2<20.85||r.o2>21.05)f.push('o2');if(r.volMode?r.vol>=1:r.hc>=1)f.push('hc');if(r.co>=10)f.push('co');if(r.h2s>=2.5)f.push('h2s');if(co2!=null&&co2>=.5)f.push('co2');return f}
 /* what is wrong with the set of tests, in words; empty when it will do */
 testFaults(){const f=[],T=this.tests;if(T.length<6)f.push(`${6-T.length} of the 6 places not tested`);if(T.some(q=>!q.zero))f.push('the detector was never zeroed in fresh air');if(T.some(q=>!q.settled))f.push('a reading was written down before it was steady');if(T.some(q=>!q.still))f.push('the fan had not been stopped for ten minutes');const b=new Set();T.forEach(q=>Space.bad(q.r,q.co2).forEach(k=>b.add(k)));b.forEach(k=>f.push(LIM[k]));return f}
 fit(){return this.testFaults().length===0}
 truth(){const d=this.done;return{isolate:d.isolate,vent:this.fan,test:this.fit(),again:d.brief,light:d.light,rescue:d.rescue,attendant:d.attendant,oow:d.oow,radio:d.radio,kit:this.kit.gx&&(this.tank!=='c'||this.kit.rx),gear:d.gear,brief:d.brief,leave:d.brief,mon:this.kit.g3}}
 sign(ticks,hours){this.permit={ticks:{...ticks},hours,truth:this.truth(),faults:this.testFaults(),t:this.t};this.note('Permit signed for '+hours+' hours')}
 get allowed(){if(this.c.tour)return true;const p=this.permit;return !!p&&PERMIT.every(([k])=>p.ticks[k]&&p.truth[k])&&p.hours<=8}
 move(to){const w=this.ways().find(q=>q[0]===to);if(!w)return false;const from=this.at,deep=PLACE[to].r&&(!PLACE[from].r||depth(to)<depth(from));if(PLACE[to].r&&!PLACE[from].r){this.inside=true;this.entered=this.entered||this.t;this.report=this.t;this.note('Entered the tank');if(this.left!=null)this.left=null;if(!this.permit&&!this.c.tour)this.flags.noPermit=true}
  if(this.inside&&deep&&this.mustLeave){this.flags.deeper=true}
  this.tick(w[1]);this.at=to;if(!PLACE[to].r&&this.inside){this.inside=false;this.left=this.t;this.note('Out of the tank');if(this.mustLeave&&!this.outAfter)this.outAfter=this.t-this.mustAt}
  if(this.c.trip===to&&!this.tripped){this.tripped=true;this.setFan(false);this.must('fan')}
  if(to==='b4'&&this.c.pocket)this.pocketSeen=true;return true}
 must(why){if(this.mustLeave)return;this.mustLeave=why;this.mustAt=this.t;this.note(why==='fan'?'Ventilation failed':'Detector alarm in the tank')}
 inspect(id){const l=LOOK.find(q=>q.id===id);if(!l||l.at!==this.at||this.seen.includes(id))return null;if(this.mustLeave)this.flags.worked=true;if(id==='mud'||id==='sludge')this.stirred=true;this.tick(4);this.seen.push(id);this.note('Inspected: '+l.t.toLowerCase());return l}
 say(){this.report=this.t;this.lateNow=false;this.note('Reported to the attendant')}
 /* section 5 of the permit: job completed, space secured against entry, the watch told */
 close(){this.closed=this.t;this.note('Job completed. Tank secured against entry, and the officer of the watch told')}
 /* the body, in real seconds. Coarse on purpose: people differ, and the first loss is judgement */
 breathe(sec){const g=this.here(),k=lerp([[5,1/5],[7,1/9],[9,1/18],[11,1/45],[13,1/110],[15,1/300],[17,1/900],[18.5,0]],g.o2)+(g.h2s>80?(g.h2s-80)/3000:0);this.harm=k>0?Math.min(1,this.harm+k*sec):Math.max(0,this.harm-sec/40);if(this.harm>=1&&!this.lost){this.lost=true;this.note('Collapsed')}return this.harm}
 debrief(){const R=[],add=(ok,t,ref)=>R.push({ok:!!ok,t,ref}),c=this.c,p=this.permit;
  if(c.attendant){const d=this.down||{};add(!d.wentIn,d.wentIn?'You went in after them without breathing apparatus. That is how one casualty becomes three.':'You stayed outside. An attendant must not go in before help has come and the attendant has been relieved.','8.5');add(d.alarm!=null&&d.alarm<=1.5,d.alarm==null?'You never raised the alarm.':d.alarm<=1.5?`Alarm raised ${mm(d.alarm)} after the missed call.`:`You waited ${mm(d.alarm)} before raising the alarm. Every minute without oxygen counts.`,'2.7');add(d.fan,d.fan?'You kept the fan running, which feeds the people inside.':'The fan was not left running. It was the only fresh air they had.','8.3');add(d.stopped,d.stopped?'You stopped the seaman who wanted to go in holding their breath.':'You let a seaman go in without apparatus.','9.2');add(d.ba==='scba',d.ba==='scba'?'The team went in with self-contained, positive-pressure sets.':'Escape sets and filter masks are no use here. Rescue needs self-contained, positive-pressure sets.','9.2');add(d.told===3,d.told===3?'You gave the team the right number, place and time from the log.':'The handover was wrong. The log on your board had the number, the place and the time of the last call.','App. 1');return R}
  const need={light:['6.5.2','The tank was lit and the ladders checked.','Nobody checked the lighting and the way in.'],brief:['App. 2','Everyone was briefed: emergency procedures, reporting, and when to leave.','The people going in were never briefed.'],isolate:['6.5.1','Valves shut and tagged before entry.','The lines were never isolated. Someone could have let water, oil or inert gas into the tank.'],gear:['6.5.6, 6.5.9','Everyone had helmet, harness, torch and personal detector.','You did not see to personal gear.'],rescue:['6.5.8','Rescue gear was laid out at the opening and checked.','No rescue gear was ready at the opening.'],attendant:['6.5.7','An attendant stood at the opening.','There was no attendant at the opening.'],radio:['6.5.5','Radios were tested before entry.','The radios were never tested.'],oow:['App. 2','The bridge knew who was inside.','The bridge did not know that anyone was inside.']};
  const entered=this.entered!=null,fit=p?p.truth.test:this.fit(),faults=p?p.faults:this.testFaults();
  const K=this.kit,cargo=this.tank==='c',cal=()=>{if(!c.ccr)return;add(K.gx&&(!cargo||K.rx),K.gx&&(!cargo||K.rx)?`The ${cargo?'RX-8000 and GX-8000 were':'GX-8000 was'} proved with test gas before use.`:'You trusted a detector that had not been proved with test gas.','6.5.9');add(K.g3,K.g3?'The personal monitor was bump-tested, and its alarm sounded.':'The personal monitor was never bump-tested.','App. 2, 3')};
  const purge=()=>{const a=this.airAt;if(!cargo||!a)return;const ok=a.vol<=2.05&&a.read!=null&&a.read<=2;add(ok,ok?'You purged below 2 % hydrocarbon by volume, and proved it, before letting air in. The mixture never came into the flammable range.':a.vol>2.05?`You let air into ${a.vol.toFixed(1)} % hydrocarbon. On its way to gas-free the tank passed through the flammable range.`:'You let air in without first writing down a bottom reading of 2 % by volume or less with the RX-8000.','TP 4295')};
  if(!entered){const right=c.id==='long';add(this.refused&&(right||!fit)&&this.tests.length>=1,this.refused?(right?'You refused entry. In a tank rusting like this, oxygen falls as fast as the fan brings it. It needs far more ventilation, and proof that the reading holds.':fit?'You refused entry to a tank that met every limit. That is never a crime, but the tests gave no reason.':'You refused entry while the air was not right: '+(faults.join(', '))+'.'):'No decision was made.','7.4');if(this.tests.length)add(this.tests.length>=6&&this.tests.every(q=>q.still&&q.settled&&q.zero),this.tests.length>=6?(this.tests.every(q=>q.still&&q.settled&&q.zero)?'Six places tested, properly, with the fan stopped.':'Six places tested, but '+faults[0]+'.'):`Only ${this.tests.length} of 6 places were tested.`,'7.6');cal();purge();return R}
  add(p,p?'A permit was signed before entry.':'You went in without a permit.','5.2');
  add(fit,fit?'The air was tested at three levels through both openings, with the fan stopped, and met every limit.':'The air was not fit for entry, or not proved so: '+faults.join(', ')+'.','7.4, 7.6');
  if(p){const lies=PERMIT.filter(([k])=>p.ticks[k]&&!p.truth[k]).map(q=>q[0]);if(lies.length)add(0,'You signed for things that were not so: '+lies.map(k=>({again:'testing again',light:'lighting',kit:'proving the detectors',brief:'the briefing',leave:'when to leave',mon:'the personal monitor',isolate:'isolation',vent:'ventilation',test:'air tests',gear:'personal gear',rescue:'rescue gear',attendant:'attendant',radio:'radios',oow:'telling the bridge'})[k]).join(', ')+'.','App. 2');add(p.truth.vent,p.truth.vent?'The fan was running again before entry.':'The fan was off when you went in.','8.3');add(p.hours<=8,p.hours<=8?`Permit valid for ${p.hours} hours.`:`A permit may not run ${p.hours} hours. Eight is the most.`,'5.2')}
  cal();purge();for(const k in need)add(this.doneAt?this.doneAt[k]:this.done[k],(this.doneAt||this.done)[k]?need[k][1]:need[k][2],need[k][0]);
  add(!this.late&&!this.lost,this.late?`You missed the 15-minute report ${this.late} time${this.late>1?'s':''}.`:this.lost?'The reports stopped.':'You reported every 15 minutes.','App. 2');
  if(this.mustLeave){const w=this.mustLeave==='fan'?'the ventilation failed':'the detector alarmed',ok=!this.flags.deeper&&!this.flags.worked&&this.outAfter!=null;add(ok,ok?`When ${w}, you left at once and were on deck in ${Math.round(this.outAfter)} minutes.`:this.lost?`When ${w}, you did not get out.`:this.flags.deeper?`When ${w}, you went further in.`:this.flags.worked?`When ${w}, you carried on working.`:`When ${w}, you stayed.`,this.mustLeave==='fan'?'8.3':'8.1')}
  const all=this.seen.length,wantAll=c.id==='annual'||c.id==='cargo';if(wantAll||all)add(this.mustLeave||all>=5,`${all} of 6 items inspected.`+(this.mustLeave&&all<6?' What is left can wait until the air is tested again.':''),'');
  add(!this.lost&&this.left!=null,this.lost?'You did not come out.':'You came out, and everyone was counted.','');if(this.left!=null)add(this.closed!=null,this.closed!=null?'The permit was closed: tank secured, and the officer of the watch told.':'The permit was left open. Nobody was told that the tank was empty.','App. 2, 5');return R}
}
const depth=n=>({s1:4,s2:3,s3:2,ba:1,bf:1,p:0,ct:4,cm:3,cb:2,ca:1})[PLACE[n].r]??5,mm=m=>m<1?Math.round(m*60)+' seconds':(Math.round(m*10)/10)+' minutes';
function lerp(T,x){if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return b+(d-b)*(x-a)/(c-a)}return T[T.length-1][1]}
Object.assign(Space,{PLACE,WAY,LOOK,CASES,PERMIT,LIM,depth,LEL});root.Space=Space;if(typeof module!=='undefined')module.exports=Space;
})(typeof window!=='undefined'?window:globalThis);

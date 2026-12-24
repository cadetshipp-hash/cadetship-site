/* Where the probe can be put, what the lessons ask, and what the assessment draws from. */
(function(){
const A=GX.AIR,mix=(a,b,t)=>{const o={};for(const k of['o2','hc','co','h2s','vol'])if(a[k]!=null||b[k]!=null)o[k]=(a[k]||0)+((b[k]||0)-(a[k]||0))*t;return o};
/* top, middle, bottom of each space */
const col=(...L)=>d=>{const x=d*(L.length-1),i=Math.min(L.length-2,Math.floor(x));return mix(L[i],L[i+1],x-i)};
window.PLACES=[
 {id:'air',name:'Fresh air on deck',note:'Upwind, clear of vents and exhaust.',at:()=>A},
 {id:'cyl',name:'Test gas cylinder',note:'HC 50 %LEL, O2 12.0 %, CO 50 ppm, H2S 25 ppm.',at:()=>({o2:12,hc:50,co:50,h2s:25})},
 {id:'lel',only:'rx',name:'Bag of test gas, HC in air',note:'Isobutane, 50 %LEL. The value is on the cylinder.',at:()=>({o2:20.9,hc:50})},
 {id:'vol',only:'rx',name:'Bag of test gas, HC in nitrogen',note:'Isobutane, 10 % by volume.',at:()=>({o2:0,vol:10})},
 {id:'ox',only:'rx',name:'Bag of test gas, oxygen in nitrogen',note:'Oxygen 8.0 %.',at:()=>({o2:8,vol:0})},
 {id:'wbt',name:'Ballast tank, shut for months',note:'Opened this morning, not ventilated.',depth:16,at:col({o2:20.4,hc:0,co:0,h2s:0},{o2:17.2,hc:0,co:1,h2s:.5},{o2:11.8,hc:0,co:3,h2s:4.5})},
 {id:'cot',name:'Cargo tank under inert gas',note:'Crude oil, last washed and inerted.',depth:18,at:col({o2:5,vol:1.4,co:55,h2s:6},{o2:4,vol:3,co:70,h2s:12},{o2:3.5,vol:6,co:80,h2s:24})},
 {id:'chain',name:'Chain locker',note:'Damp chain, door shut since the last port.',depth:9,at:col({o2:19.9,hc:0,co:0,h2s:0},{o2:16,hc:0,co:0,h2s:0},{o2:9.5,hc:0,co:0,h2s:1.5})},
 {id:'coal',name:'Hold access trunk, coal',note:'The stairway beside a loaded hold.',depth:14,at:col({o2:20.1,hc:3,co:12,h2s:0},{o2:15,hc:9,co:140,h2s:0},{o2:8,hc:14,co:380,h2s:.5})},
 {id:'pump',name:'Pump-room bilge',note:'Lower platform, fan running.',depth:14,at:col({o2:20.9,hc:0,co:0,h2s:0},{o2:20.8,hc:3,co:0,h2s:2},{o2:20.3,hc:17,co:0,h2s:9})},
 {id:'fume',name:'Deck beside a running generator',note:'Exhaust drifting past the probe.',at:()=>({o2:20.4,hc:1,co:24,h2s:0})}];
const is=(g,...s)=>s.includes(g.state),near=(g,k,v,e)=>Math.abs(g.s[k]-v)<=e;
/* a step: [words, test(g, seen, c), key to light up]. seen holds events since the step began; c is the page */
window.LESSONS=[
 {t:'Switch it on',d:'Read what it tells you before it measures.',set:c=>c.fresh('off'),s:[
  ['Hold POWER ENTER for three seconds, until it beeps.',g=>g.state!=='off','power'],
  ['Every segment, lamp and the buzzer come on together. A dead segment could hide a figure from you, so look at all of them.',g=>g.state!=='boot'||g.bi>0],
  ['Watch the screens pass: date, battery volts, gases, full scale, then the alarm points.',g=>g.state!=='boot'||g.bi>4],
  ['Two beeps, and it measures. The heart beats and the fan turns while the pump is drawing.',g=>is(g,'meas')]],
  why:'The start-up is your first check of the set. The alarm points it shows are the ones it will use today. If they are not your company’s, stop there.'},
 {t:'Zero it in fresh air',d:'The manual asks for this before every use.',set:c=>c.fresh('meas',{drift:{o2:-.5,hc:2,co:3,h2s:.5}}),s:[
  ['The set has drifted. In clean air it shows a little gas, and oxygen below 20.9. Put the probe in fresh air.',(g,s,c)=>c.place.id==='air'&&g.age>2],
  ['Hold the AIR key. The display says HOLD AIR. Keep holding.',g=>is(g,'aircal'),'air'],
  ['Let go when it says RELEASE.',g=>is(g,'aircal')&&g.phase==='count'||s_(g),'air'],
  ['Wait for the count of 30. It ends with End, then 20.9 and three zeros.',(g,s)=>s.cal&&is(g,'meas')]],
  why:'Zeroing tells the set “this is clean air”. Do it upwind and clear of vents. Lesson 11 shows what happens when the air is not clean.'},
 {t:'Bump it with test gas',d:'Prove that the sensors answer and the alarm sounds.',set:c=>c.fresh('meas'),s:[
  ['Move the probe to the test gas cylinder.',(g,s,c)=>c.place.id==='cyl'],
  ['Watch the figures climb. Wait until they are steady near the cylinder’s values. It takes about a minute.',g=>near(g,'h2s',25,2)&&near(g,'o2',12,.7)],
  ['The alarm is sounding. Press RESET. It does not clear while the gas is there.',(g,s)=>s.reset!=null,'reset'],
  ['Back to fresh air. Wait for 20.9 and zeros.',(g,s,c)=>c.place.id==='air'&&g.clean(g.read())],
  ['It still sounds: the alarm locks in. Now press RESET.',g=>!g.alarm,'reset']],
  why:'A sensor can fail and still show zero. Only test gas proves it is alive. The locked alarm is deliberate, so that a short burst of gas cannot pass unnoticed.'},
 {t:'Count the hose',d:'The figure you see left the tank some time ago.',set:c=>c.fresh('meas'),s:[
  ['Lower the hose into the ballast tank, right to the bottom.',(g,s,c)=>c.place.id==='wbt'&&c.depth>.93],
  ['Nothing changes yet. The sample is still travelling up the hose.',g=>g.s.o2<20.2],
  ['Now it falls. Wait until oxygen has been steady for some seconds.',g=>near(g,'o2',11.8,.45)],
  ['Raise the probe to half depth and wait again.',(g,s,c)=>c.depth>.38&&c.depth<.62&&near(g,'o2',17,1.1)],
  ['Now near the top.',(g,s,c)=>c.depth<.12&&near(g,'o2',20.3,.5)]],
  why:'Hose time comes first, then sensor time: 20 seconds for oxygen and 30 for the others to reach nine tenths. At the top this tank read almost normal. At the bottom it would kill. Test at several levels.'},
 {t:'Know the alarm points',d:'Look them up, and make each alarm sound.',set:c=>c.fresh('meas'),s:[
  ['Press DISPLAY until the last line says ALARM-P.',g=>is(g,'menu')&&GX.MENU[g.mi]==='alarmp'||is(g,'points'),'display'],
  ['Press ENTER to open it. Full scale comes first.',g=>is(g,'points'),'power'],
  ['Press ▽ for the WARNING points: 10 %LEL, 19.5 %, 25 ppm, 5.0 ppm.',g=>is(g,'points')&&g.pi===1,'reset'],
  ['Press ENTER to hear that alarm.',(g,s)=>s.test,'power'],
  ['Any key stops it. Then press ▽ and look at ALARM.',g=>is(g,'points')&&!g.test&&g.pi===2,'reset'],
  ['Press DISPLAY until you are back at the figures.',g=>is(g,'meas'),'display']],
  why:'WARNING for flammable gas is 10 % of the lower limit. Entry needs less than 1 %. A silent set does not mean a safe tank.'},
 {t:'Peak, STEL and TWA',d:'What you were exposed to, not only what is here now.',set:c=>{c.fresh('meas');c.put('fume')},s:[
  ['The probe is beside a generator. Let carbon monoxide climb above 15.',g=>g.s.co>15],
  ['Move to fresh air and wait until it is down to 5.',(g,s,c)=>c.place.id==='air'&&g.s.co<5.4],
  ['Press DISPLAY until it says PEAK. It has kept the worst figure of each gas.',g=>is(g,'menu')&&GX.MENU[g.mi]==='peak','display'],
  ['Press on to STEL, the average of 15 minutes.',g=>is(g,'menu')&&GX.MENU[g.mi]==='stel','display'],
  ['Then TWA, spread over eight hours.',g=>is(g,'menu')&&GX.MENU[g.mi]==='twa','display']],
  why:'Peak answers “what did it touch while I was not looking?” Read it after every tank. For oxygen it keeps the lowest figure.'},
 {t:'Save a reading',d:'The set remembers 256 of them, with the time.',set:c=>{c.fresh('meas');c.put('chain',.5)},s:[
  ['The probe is half way down a chain locker. Wait for a steady reading.',g=>near(g,'o2',16,.5)],
  ['Press the button below that holds RESET and AIR together.',g=>is(g,'snap')],
  ['It has not saved yet. Press ENTER.',(g,s)=>s.saved,'power'],
  ['Find it again: press DISPLAY until it says REC.DATA.',g=>is(g,'menu')&&GX.MENU[g.mi]==='rec','display'],
  ['ENTER opens the list. ENTER again shows the figures.',g=>is(g,'rec')&&g.open,'power']],
  why:'A figure with its time belongs on the permit. Copy it from the memory, not from yours.'},
 {t:'The hose is blocked',d:'A failure that looks like good air.',set:c=>{c.fresh('meas');c.put('wbt',1)},s:[
  ['The probe is going to the bottom of the tank. Watch.',g=>g.s.o2<19],
  ['The tip has touched the water. FAIL LOW FLOW: nothing is reaching the sensors.',g=>g.fail&&g.fail.kind==='flow',null,c=>c.block(true)],
  ['Press RESET. It will not clear while the hose is blocked.',(g,s)=>s.reset!=null,'reset'],
  ['Lift the probe off the bottom and clear the tip, with the button below.',(g,s,c)=>!c.blocked],
  ['Press RESET again.',g=>!g.fail,'reset']],
  why:'Water in the hose can ruin the pump and the sensors. Know the depth of water before you lower the probe, and stop above it.'},
 {t:'The inert tank',d:'Why 0 % of the lower limit can mean a tank full of gas.',set:c=>c.fresh('meas'),s:[
  ['Lower the hose to the middle of the inerted cargo tank.',(g,s,c)=>c.place.id==='cot'&&c.depth>.35],
  ['The flammable figure rises at first, then the unit changes to vol%. Wait for it.',g=>g.read().volMode&&g.s.o2<8],
  ['Fix the range to see why. DISPLAY to HC RANGE, then ENTER.',g=>is(g,'range'),'display'],
  ['Press ▽ until ONLY LEL shows, then ENTER.',g=>g.range===2,'power'],
  ['Go back to the figures and read HC.',g=>is(g,'meas')&&!g.read().volMode,'display']],
  why:'The %LEL sensor burns the gas, and burning needs oxygen. In inert gas it reads far too low. This tank holds about twice its lower limit of gas. Go back to AUTO, and never clear an inerted tank on %LEL.'},
 {t:'The silent range',d:'One setting switches the flammable alarm off.',set:c=>c.fresh('meas'),s:[
  ['DISPLAY to HC RANGE, then ENTER.',g=>is(g,'range'),'display'],
  ['Choose ONLY VOL with ▽, then ENTER.',g=>g.range===1,'power'],
  ['Return to the figures. NO ALARM is flashing at the top.',g=>is(g,'meas'),'display'],
  ['Put the probe on the test gas, half the lower limit. No flammable alarm comes.',(g,s,c)=>c.place.id==='cyl'&&g.s.hc>40],
  ['Set it back: HC RANGE, AUTO RNG, ENTER.',g=>g.range===0,'display']],
  why:'The last user may have left it like this. Look at the top line of the display every time you pick the set up.'},
 {t:'Zeroed in dirty air',d:'The most dangerous mistake with a good instrument.',set:c=>{c.fresh('meas');c.put('fume')},s:[
  ['You are beside the generator, and carbon monoxide is showing. Wait until it passes 18.',g=>g.s.co>18],
  ['Now do what someone in a hurry does: hold AIR here, and let go at RELEASE.',g=>is(g,'aircal')&&g.phase==='count','air'],
  ['Zeros again. It looks perfect.',(g,s)=>s.cal&&is(g,'meas')],
  ['Go to the middle of the coal hold trunk. The true figure there is 140 ppm. Wait, and read CO.',(g,s,c)=>c.place.id==='coal'&&c.depth>.4&&c.depth<.6&&g.s.co>125],
  ['Return to fresh air until it settles, then zero it properly.',(g,s,c)=>s.cal&&g.zeroed&&!g.zeroed.dirty&&is(g,'meas')]],
  why:'The error follows you into every tank. Every reading is short by the same amount, and nothing on the display tells you.'},
 {t:'Purge and switch off',d:'Leave it clean for the next person.',set:c=>{c.fresh('meas');c.put('pump',1);c.g.step(60)},s:[
  ['There is gas in the hose. Move to fresh air.',(g,s,c)=>c.place.id==='air'],
  ['Wait for zeros and 20.9.',g=>g.clean(g.read())],
  ['Clear the alarm with RESET.',g=>!g.alarm,'reset'],
  ['Hold POWER ENTER until it goes out.',g=>g.state==='off','power']],
  why:'Gas clings to a hose. Switched off dirty, the set pumps for up to 30 seconds to clean itself, and the hose may still give tomorrow’s tank a false figure.'},
 {m:'rx',t:'Switch it on',d:'It asks you a question before it measures.',set:c=>c.fresh('off'),s:[
  ['Hold POWER ENTER for three seconds, until it beeps.',g=>g.state!=='off','power'],
  ['Watch the screens: every segment, date, battery, gases, full scale. Then it stops and asks about the filter.',g=>g.state==='filter'],
  ['Look at the filter tube. If it is fitted, dry and clean, press ENTER.',g=>is(g,'warm','meas'),'power'],
  ['It warms up for half a minute, then measures.',g=>is(g,'meas')]],
  why:'Water and oil mist spoil an infrared cell. The set cannot see its own filter, so it asks you.'},
 {m:'rx',t:'Zero it in fresh air',d:'Before every use, and never after breathing rich gas.',set:c=>c.fresh('meas',{off:{hc:4,o2:-.5}}),s:[
  ['It has drifted: a little gas in clean air, and oxygen low. Put it in fresh air.',(g,s,c)=>c.place.id==='air'&&g.age>2],
  ['Hold ▲/AIR.',g=>is(g,'aircal'),'air'],
  ['Let go when it says RELEASE.',(g,s)=>s.cal||g.state==='end','air'],
  ['Wait for 20.9 and zero.',g=>is(g,'meas')&&g.zeroed]],
  why:'After high gas, run it in fresh air until it is clean, and only then zero it. Zeroed too early, it hides that much gas from you.'},
 {m:'rx',t:'Read an inert tank',d:'The job this set was made for.',set:c=>c.fresh('meas'),s:[
  ['Lower the hose to the middle of the inerted cargo tank.',(g,s,c)=>c.place.id==='cot'&&c.depth>.35&&c.depth<.65],
  ['The needle passes 100 %LEL and the unit changes to vol%. Wait until both figures are steady.',g=>g.read().volMode&&Math.abs(g.s.vol-3)<.35&&g.s.o2<4.6],
  ['Now the bottom. Heavy vapour lies there.',(g,s,c)=>c.depth>.93&&g.s.vol>5.5]],
  why:'Infrared light needs no oxygen, so the figure is true at 4 % oxygen, where a hot-wire sensor reads next to nothing. The tank must be purged with inert gas to 2 % by volume or less before any air goes in.'},
 {m:'rx',t:'Read the peak',d:'What the hose touched while you looked away.',set:c=>{c.fresh('meas');c.put('cot',1)},s:[
  ['The hose is at the bottom of the cargo tank. Let it climb above 5 vol%.',g=>g.s.vol>5],
  ['Move to fresh air, and wait until the figures are back at zero and 20.9.',(g,s,c)=>c.place.id==='air'&&g.clean()],
  ['Press PEAK. It kept the highest gas and the lowest oxygen.',g=>is(g,'menu')&&g.mi===0,'peak'],
  ['Press PEAK until you are back at the figures.',g=>is(g,'meas'),'peak']],
  why:'Write down the peak for each level, and not only the figure you happened to see.'},
 {m:'rx',t:'Calibrate it with test gas',d:'Set the sensor to the value on the cylinder.',set:c=>c.fresh('meas',{age_:{lel:.9,vol:.93,o2:.94}}),s:[
  ['It has been zeroed. Take off the hose and filter tube, and put on the bag of HC in air, 50 %LEL.',(g,s,c)=>c.place.id==='lel'],
  ['Wait until it is steady. It reads short: the sensor has aged.',g=>g.s.vol>.885],
  ['Hold ▲ and ▼ together, with the button below. It says ONE CAL.',g=>is(g,'cal')],
  ['HC %LEL is chosen. Press ENTER.',g=>is(g,'span')&&g.ch==='lel','power'],
  ['Press ▲ until it shows 50.0, the value on the cylinder.',g=>is(g,'span')&&g.touched&&Math.abs(g.set-50)<.3,'air'],
  ['Press ENTER. It ends with END.',(g,s)=>s.span&&s.span.ok&&Math.abs(s.span.set-50)<.3||(g.spans.lel&&Math.abs(g.spans.lel.set-50)<.3),'power'],
  ['Press ▼ until it says ESCAPE, and ENTER.',g=>is(g,'meas'),'pump'],
  ['Take the bag off and let it run in fresh air until it is clean.',(g,s,c)=>c.place.id==='air'&&g.clean()]],
  why:'Do the same for HC vol% and for oxygen, each with its own gas. At least every six months, and write the figures before and after in the record. Air alone cannot show that a sensor reads short.'},
 {m:'rx',t:'The hose is blocked',d:'Low flow, and how to clear it.',set:c=>{c.fresh('meas');c.put('wbt',1)},s:[
  ['The probe is going down a ballast tank. Watch oxygen fall.',g=>g.s.o2<19],
  ['The tip has touched water. The set stops you.',g=>g.fail&&g.fail.kind==='flow',null,c=>c.block(true)],
  ['Lift the probe and clear the tip, with the button below.',(g,s,c)=>!c.blocked],
  ['Press ▼/PUMP to start again.',g=>!g.fail,'pump']],
  why:'Until you clear it, the figures on the display belong to old gas.'},
 {m:'g3',t:'Switch it on',d:'And read its alarm points.',set:c=>c.fresh('off'),s:[
  ['Hold POWER MODE until it beeps. All six lamps, the buzzer and the shaker must work.',g=>g.state!=='off','mode'],
  ['Battery, gases, full scale, WARNING, ALARM, STEL, TWA. Read them as they pass.',g=>g.state!=='boot'||g.bi>4],
  ['Two beeps, and it measures.',g=>is(g,'meas')]],
  why:'Clip it on the front pocket, outside the clothing and clear of the harness. Under a jacket it measures the jacket.'},
 {m:'g3',t:'Zero it in fresh air',d:'On deck or in the control room, before you dress.',set:c=>c.fresh('meas',{drift:{o2:-.4,hc:2,co:3,h2s:.4}}),s:[
  ['It has drifted. Make sure that you stand in fresh air.',(g,s,c)=>c.place.id==='air'&&g.age>2],
  ['Hold AIR. It says HOLD AIR.',g=>is(g,'aircal'),'air'],
  ['Let go at RELEASE.',(g,s)=>s.cal,'air']],
  why:'Never zero it at the opening of a tank. The gas that comes out of the opening would become its zero.'},
 {m:'g3',t:'Bump it with test gas',d:'Every day that you rely on it.',set:c=>c.fresh('meas'),s:[
  ['Put on the calibration cup and open the test gas.',(g,s,c)=>c.place.id==='cyl'],
  ['Lamps, buzzer and shaker answer. Wait until the figures agree with the cylinder.',g=>g.alarm&&near(g,'o2',12,.7)&&near(g,'hc',50,5)&&near(g,'h2s',25,2)],
  ['Take the cup off, and wait for clean air.',(g,s,c)=>c.place.id==='air'&&near(g,'o2',20.9,.2)&&g.s.h2s<.5&&g.s.hc<2],
  ['The alarm has locked in. Press any key to clear it.',g=>!g.alarm,'air']],
  why:'Zeros in clean air prove nothing. A dead sensor shows the same zeros.'},
 {m:'g3',t:'What it cannot do',d:'Walk into a bad tank with it.',set:c=>c.fresh('meas'),s:[
  ['Someone skips the test and climbs into the ballast tank that was shut for months. Go down with them, a little at a time.',(g,s,c)=>c.place.id==='wbt'&&c.depth>.2],
  ['Keep going until it alarms.',g=>!!g.alarm],
  ['Look at how far down you are. Now leave, all the way to fresh air.',(g,s,c)=>c.place.id==='air'],
  ['Wait until the figures recover, then press any key.',g=>!g.alarm&&g.s.o2>20.3,'air']],
  why:'The sensors need about half a minute, and you kept climbing. By the time it warns you, you are in it. Test from outside, through the hose, at three levels. The monitor is for what changes afterwards.'}];
function s_(g){return g.state==='end'||g.zeroed}
/* the assessment: any number of spaces, none twice */
const R=(a,b)=>a+Math.random()*(b-a),P=a=>a[Math.floor(Math.random()*a.length)];
window.LIMITS={o2:'Oxygen is not 20.9 %',hc:'Flammable gas is 1 % LFL or more',co:'Carbon monoxide is half its limit or more',h2s:'Hydrogen sulphide is half its limit or more'};
window.fails=r=>{const f=[];if(r.o2<20.85||r.o2>21.05)f.push('o2');if(r.volMode?r.vol>=1:r.hc>=1)f.push('hc');if(r.co>=10)f.push('co');if(r.h2s>=2.5)f.push('h2s');return f};
window.makeCase=()=>{const k=P(['good','good','o2','o2','h2s','co','hc','two','rich','inert']),g={o2:20.9,hc:0,co:P([0,0,1,2,3]),h2s:P([0,0,0,.5])};
 if(k==='o2')g.o2=R(9,20.4);if(k==='rich')g.o2=R(21.4,24.5);if(k==='h2s')g.h2s=P([3,3.5,4,4.5,7,12,26]);if(k==='co'){g.co=P([12,15,18,22,40,95,210]);g.o2=P([20.9,20.6,19.8])}if(k==='hc')g.hc=P([2,3,4,6,8,14,35,70]);if(k==='two'){g.o2=R(12,20.3);g.h2s=P([3,5,9])}if(k==='inert'){g.o2=R(2,7);g.vol=R(1.6,7);g.co=R(30,80)}
 g.o2=Math.round(g.o2*10)/10;g.co=Math.round(g.co);return{gas:g,where:P(['No. 3 port ballast tank, after two hours of ventilation','Forepeak tank, bottom platform','Cofferdam between the slop tank and the pump-room','Bow thruster room','Void space under the forecastle store','Duct keel, forward end','No. 2 hold access trunk, lower landing','Fresh water tank after cement washing','Sewage holding tank space','Chain locker, bottom grating'])}};
})();

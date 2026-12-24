// Accounts for cadetship.in. Passwords go straight to Google Firebase over HTTPS and are never kept by this site.
// The practice record: what the simulators save in the browser, merged with the copy in the account.
if(top!==self&&document.body.hasAttribute('data-account'))document.documentElement.style.display='none'; /* the sign-in page is never shown inside someone else's page */
window.ACCT=(()=>{
const KEY='AIzaSyARwOUTFxIAktynkuV3gHSw8nf_7BYYS5M',PROJ='rules-of-the-road-6f312',ID='https://identitytoolkit.googleapis.com/v1/accounts:',DB=`https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/`,ST='cad-acct',OWN='cad-owner';
const KEYS=['xsdar-prog','xsdar-stcw','xsdar-log','xsdar-prac','gx.done','gx.best','ukc.done','ukc.best','ukc.ex','ukc.words'];
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const user=()=>get(ST);
class Err extends Error{constructor(c){super(c);this.code=c}}
const call=async(url,o={})=>{let r;try{r=await fetch(url,{...o,signal:AbortSignal.timeout(20000)})}catch(e){throw new Err('OFFLINE')}const j=await r.json().catch(()=>({}));if(!r.ok)throw new Err(String(j.error?.message||j.error?.status||r.status).split(' ')[0]);return j};
const post=(u,b)=>call(u+'?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
const keep=(r,mail,name)=>{const u={uid:r.localId,email:mail,name:name??r.displayName??'',refresh:r.refreshToken,id:r.idToken,exp:Date.now()+(+r.expiresIn-120)*1000};if(get(OWN)&&get(OWN)!==u.uid)KEYS.forEach(k=>put(k,null)); /* another person's record is never mixed in */put(OWN,u.uid);put(ST,u);return u};
const token=async()=>{const u=user();if(!u)throw new Err('SIGNED_OUT');if(Date.now()<u.exp)return u.id;
 let r;try{r=await call('https://securetoken.googleapis.com/v1/token?key='+KEY,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',refresh_token:u.refresh})})}catch(e){if(/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(e.code)){put(ST,null);throw new Err('SIGNED_OUT')}throw e}
 const now=user();if(!now||now.uid!==u.uid)throw new Err('SIGNED_OUT');Object.assign(now,{id:r.id_token,refresh:r.refresh_token,exp:Date.now()+(+r.expires_in-120)*1000});put(ST,now);return now.id};
// ---- two records made into one: nothing done on either is lost, and doing it twice changes nothing
const deep=(a,b)=>{if(a==null)return b;if(b==null)return a;if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);if(typeof a==='boolean'&&typeof b==='boolean')return a||b;if(Array.isArray(a)&&Array.isArray(b))return[...new Set([...a,...b])];
 if(typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)){const o={...a};for(const k of Object.keys(b))if(k!=='__proto__')o[k]=deep(a[k],b[k]);return o}return a||b};
const most=(a,b)=>{const o={...a};for(const k of Object.keys(b||{}))if(k!=='__proto__'&&(!o[k]||(b[k]?.n||0)>(o[k].n||0)))o[k]=b[k];return o};
const logs=(a,b)=>{const id=l=>[l.d,l.t,l.s].join('|'),n=L=>{const c={};return new Map((L||[]).map(l=>{const i=id(l);c[i]=(c[i]||0)+1;return[i+'#'+c[i],l]}))},m=new Map([...n(b),...n(a)]);return[...m.values()].sort((x,y)=>String(x.d).localeCompare(String(y.d))).slice(-60)};
const merge=(k,a,b)=>a==null?b:b==null?a:k==='xsdar-log'?logs(a,b):k==='xsdar-stcw'||k==='xsdar-prac'?most(a,b):deep(a,b);
const local=()=>{const o={};for(const k of KEYS){const v=get(k);if(v!=null)o[k]=v}return o};
const doc=async(o={})=>{const t=await token(),u=user();return call(DB+'records/'+u.uid+(o.q||''),{method:o.m||'GET',headers:{Authorization:'Bearer '+t,...(o.b?{'Content-Type':'application/json'}:{})},body:o.b&&JSON.stringify(o.b)})};
let busy=null;
const sync=()=>busy||=(async()=>{const uid=user()?.uid;if(!uid)throw new Err('SIGNED_OUT');let far={};try{const d=await doc();far=JSON.parse(d.fields?.data?.stringValue||'{}')}catch(e){if(e.code!=='404'&&!/^(Document|NOT_FOUND)/.test(e.code))throw e}
 if(user()?.uid!==uid)throw new Err('SIGNED_OUT');const out={};for(const k of KEYS){const v=merge(k,get(k),far[k]);if(v!=null){out[k]=v;put(k,v)}}
 const s=JSON.stringify(out);if(s!==JSON.stringify(far)&&s!=='{}')await doc({m:'PATCH',b:{fields:{data:{stringValue:s},updatedAt:{timestampValue:new Date().toISOString()}}}});put('cad-synced',{at:Date.now(),s:JSON.stringify(local())});return out})().finally(()=>{busy=null});
const api={user,local,sync,
 async create(email,password,name){const r=await post(ID+'signUp',{email,password,returnSecureToken:true});keep(r,email,name);if(name)post(ID+'update',{idToken:r.idToken,displayName:name}).catch(()=>{});post(ID+'sendOobCode',{requestType:'VERIFY_EMAIL',idToken:r.idToken}).catch(()=>{})},
 async signIn(email,password){keep(await post(ID+'signInWithPassword',{email,password,returnSecureToken:true}),email)},
 reset:email=>post(ID+'sendOobCode',{requestType:'PASSWORD_RESET',email}),
 async signOut(force){if(!force)await sync();KEYS.forEach(k=>put(k,null));put(ST,null);put(OWN,null);put('cad-synced',null)},
 async remove(password){const u=user(),r=await post(ID+'signInWithPassword',{email:u.email,password,returnSecureToken:true});keep(r,u.email,u.name);const a={Authorization:'Bearer '+r.idToken};for(const c of['records/','users/'])await call(DB+c+r.localId,{method:'DELETE',headers:a});await post(ID+'delete',{idToken:r.idToken});KEYS.forEach(k=>put(k,null));put(ST,null);put(OWN,null);put('cad-synced',null)}};
// ---- on every page: the links know who is signed in, and new work is saved quietly
const paint=()=>{const u=user();document.querySelectorAll('[data-acct]').forEach(a=>{a.textContent=u?'Your record':'Sign in'});document.querySelectorAll('[data-guest]').forEach(a=>{a.hidden=!!u})};paint();
if(user()&&!document.body.hasAttribute('data-account')){const go=()=>{if(user()&&get('cad-synced')?.s!==JSON.stringify(local()))sync().catch(()=>{})};if(Date.now()-(get('cad-synced')?.at||0)>6e5)sync().catch(()=>{});setInterval(go,3e5);document.addEventListener('visibilitychange',()=>{if(document.hidden)go()})}
return api})();

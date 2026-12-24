// The simulators open for people who are signed in. Anyone else is asked to sign in first, then brought back here.
(()=>{const dev=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!sessionStorage.getItem('cad-gate');if(dev)return;let u=null;try{u=JSON.parse(localStorage.getItem('cad-acct'))}catch(e){}if(u&&u.uid&&u.refresh)return;
const t=location.pathname.includes('/instructor')?'instructor':(location.pathname.match(/\/(radar|enclosed|gas|ukc)\//)||[])[1]||'radar';document.documentElement.style.visibility='hidden';location.replace('../account/?to='+t+location.hash)})();

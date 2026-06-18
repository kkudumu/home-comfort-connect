
let ZIPDATA=null; fetch('/assets/target-zips.json').then(r=>r.json()).then(j=>ZIPDATA=j).catch(()=>{});
function phoneText(){return window.TRACKING_PHONE || 'Tracking number pending';}
document.querySelectorAll('[data-phone]').forEach(el=>el.textContent=phoneText());
function checkZip(){const input=document.getElementById('zip'); const out=document.getElementById('zipResult'); if(!input||!out)return; const z=input.value.trim().padStart(5,'0'); if(!/^\d{5}$/.test(z)){out.className='result bad'; out.textContent='Enter a 5 digit ZIP code.'; return;} const hit=ZIPDATA?.zips?.find(x=>x.zip===z); if(hit){out.className='result good'; out.textContent=`Yes — ${z} is in the current HVAC target list (${hit.area}). Use the phone CTA once tracking is connected.`;} else {out.className='result bad'; out.textContent=`${z} is not in the current fixed HVAC ZIP list. Dynamic routing may still vary, but do not target this ZIP until confirmed.`;}}

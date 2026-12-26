const SHEET_URL='https://script.google.com/macros/s/AKfycbzVJ_mLaCTu1FZSsXZqBfC1OZuBWyZQLlm_dQVTcftI5Y5PV1E2A2Qm4CHqfqBw-ffypw/exec'; // Apps Script web app URL yahan paste karo (SHEET-SETUP.md)
const save=(type,data)=>{
  const day=new Date().toLocaleDateString('en-CA').replaceAll('-','');
  const id=`${type==='supplier'?'SUP':'PKG'}-${day}-${Math.random().toString(36).slice(2,7).toUpperCase().padEnd(5,'X')}`;
  if(SHEET_URL)fetch(SHEET_URL,{method:'POST',mode:'no-cors',keepalive:true,body:new URLSearchParams({...data,type,'Reference ID':id})}).catch(()=>{});
  return id;
};
const PHONE='917821047943',MAIL='connect.packingle@gmail.com';
const GREET='Hello PACKINGLE Team, I am interested in your packaging materials. Please share more details.';
const waURL=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waURL(a.dataset.wa||GREET);a.target='_blank';a.rel='noopener'});
const nav=document.querySelector('nav'),menu=document.getElementById('menu');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
const SPECS={
  bopp:['Tape width (mm)','Tape length (metres)','Thickness (micron)','Core size','Colour / type|Clear|Brown|Printed'],
  stretch:['Film width (mm)','Thickness (micron)','Roll weight or length','Grade|Hand grade|Machine grade'],
  bubble:['Width','Roll length','Bubble size','Thickness (GSM)','Form|Roll|Pouch'],
  box:['Internal length','Internal width','Internal height','Ply|3 ply|5 ply|7 ply','GSM','Flute type','Printing|Plain|Printed']};
const dlg=document.getElementById('pform');
const spec=s=>{const [n,...o]=s.split('|');return `<label>${n}${o.length?`<select name="${n}"><option value="">Not sure</option>${o.map(v=>`<option>${v}</option>`).join('')}</select>`:`<input name="${n}">`}</label>`};
const need=(n,extra='')=>`<label>${n} *<input name="${n}" required ${extra}></label>`;
const openForm=card=>{
  const product=card.querySelector('h3').textContent;
  dlg.innerHTML=`<button class="close" type="button" aria-label="Close">×</button><h3 id="ptitle">${product} enquiry</h3><p>Fields marked * are required. Leave a specification blank if you are not sure.</p><form>${SPECS[card.id].map(spec).join('')}${need('Required quantity')}${need('Your name')}${need('Company name')}${need('Mobile number','type="tel" pattern="(\\+91[ -]?)?[6-9][0-9]{4}[ -]?[0-9]{5}" title="10-digit Indian mobile number"')}${need('Delivery location')}<label class="full">Additional message<textarea name="Message" rows="2"></textarea></label><p class="full">Your details are saved so that we can respond to your enquiry.</p><button class="btn orange full">Send on WhatsApp</button></form>`;
  dlg.querySelector('.close').onclick=()=>dlg.close();
  dlg.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const filled=[...new FormData(e.target)].map(([k,v])=>[k,v.trim()]).filter(([,v])=>v);
    const d=Object.fromEntries(filled),core=['Required quantity','Your name','Company name','Mobile number','Delivery location','Message'];
    const id=save('customer',{Product:product,Name:d['Your name'],Company:d['Company name'],Mobile:d['Mobile number'],Quantity:d['Required quantity'],'Delivery Location':d['Delivery location'],Message:d.Message||'',Source:'Product form',Specifications:filled.filter(([k])=>!core.includes(k)).map(([k,v])=>`${k}: ${v}`).join('; ')});
    const url=waURL(`Hello PACKINGLE Team,\n\nReference ID: ${id}\nProduct enquiry: ${product}\n${filled.map(([k,v])=>`${k}: ${v}`).join('\n')}`);
    window.open(url,'_blank','noopener');
    dlg.innerHTML=`<h3 id="ptitle">Your reference ID: ${id}</h3><p>Press Send in WhatsApp to complete your enquiry.</p><div class="row"><a class="btn orange" href="${url}" target="_blank" rel="noopener">Open WhatsApp again</a><button class="btn navy" type="button">Close</button></div>`;
    dlg.querySelector('button').onclick=()=>dlg.close();
  };
  dlg.showModal();
};
document.querySelectorAll('.card').forEach(c=>c.onclick=e=>{if(!e.target.closest('details'))openForm(c)});

document.querySelectorAll('form[data-title]').forEach(f=>f.onsubmit=e=>{
  e.preventDefault();
  const d=Object.fromEntries([...new FormData(f)].map(([k,v])=>[k,v.trim()])),supplier=f.dataset.title.startsWith('Supplier');
  const id=save(supplier?'supplier':'customer',supplier?d:{...d,'Delivery Location':d['Delivery location'],Source:'Quotation form'});
  const text=`Hello PACKINGLE Team,\n\nReference ID: ${id}\n${f.dataset.title}\n`+Object.entries(d).filter(([,v])=>v).map(([k,v])=>`${k}: ${v}`).join('\n');
  const mail=e.submitter&&e.submitter.value==='mail';
  if(mail)location.href=`mailto:${MAIL}?subject=${encodeURIComponent(f.dataset.title)}&body=${encodeURIComponent(text)}`;
  else window.open(waURL(text),'_blank','noopener');
  f.querySelector('.status').textContent=`Reference ID: ${id}. Your message is ready. Press Send in ${mail?'your email app':'WhatsApp'} to deliver it. If nothing opened, write to ${MAIL} or +91 78210 47943.`});
document.querySelectorAll('form[data-title]').forEach(f=>f.addEventListener('invalid',()=>f.querySelector('.status').textContent='Please fill the highlighted fields correctly.',true));

const items=[...document.querySelectorAll('.stages li')];
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  gsap.registerPlugin(ScrollTrigger);
  const j=document.querySelector('.journey'),road=document.querySelector('.road'),truck=document.getElementById('truck');
  const paths=[...road.querySelectorAll('path')],tar=paths[0];
  document.body.classList.add('drive');j.classList.add('anim');
  const show=p=>{const n=Math.min(3,Math.floor(p*4));items.forEach((li,i)=>li.classList.toggle('on',i===n))};show(0);
  let prog=0;
  const size=()=>innerWidth<640?.6:1;
  let partied=false;
  const celebrate=()=>{
    const r=truck.getBoundingClientRect(),colors=['#ff7a0f','#0b2a5b','#ffc400','#25d366','#e8467c'];
    for(let i=0;i<70;i++){
      const s=document.createElement('span'),star=i%5===0;
      s.className='confetti';s.textContent=star?'✦':'';
      s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;${star?'color':'background'}:${colors[i%5]}`;
      document.body.appendChild(s);
      const x=(Math.random()-.75)*Math.min(520,innerWidth),y=-60-Math.random()*260;
      s.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${x*.7}px,${y}px) rotate(360deg)`,opacity:1,offset:.5},{transform:`translate(${x}px,${y+220}px) rotate(720deg)`,opacity:0}],{duration:1400+Math.random()*700,easing:'ease-out'}).onfinish=()=>s.remove();
    }
  };
  const run=p=>{
    if(p>.98&&!partied){partied=true;requestAnimationFrame(celebrate)}else if(p<.9)partied=false;
    prog=p;show(p);
    const len=tar.getTotalLength(),d=p*len,a=tar.getPointAtLength(Math.max(0,d-25)),b=tar.getPointAtLength(Math.min(len,d+25)),q=tar.getPointAtLength(d);
    truck.style.transform=`translate(${q.x-65}px,${q.y-28}px) rotate(${Math.atan2(b.y-a.y,b.x-a.x)}rad) scale(${size()})`;
  };
  const build=()=>{
    const d=`M65 42 H${road.clientWidth-65}`;
    paths.forEach(e=>e.setAttribute('d',d));run(prog);
  };
  ScrollTrigger.create({trigger:'.pin',start:'top 66px',end:'+=2000',pin:true,onUpdate:s=>run(s.progress),onRefresh:build});
  build();
  addEventListener('load',()=>ScrollTrigger.refresh());
}else items.forEach(li=>li.classList.add('on'));

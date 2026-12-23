const PHONE='917821047943',MAIL='connect.packingle@gmail.com';
const GREET='Hello PACKINGLE, I am interested in your packaging materials. Please share more details.';
const waURL=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waURL(a.dataset.wa||GREET);a.target='_blank';a.rel='noopener'});
const nav=document.querySelector('nav'),menu=document.getElementById('menu');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
document.querySelectorAll('[data-quote]').forEach(b=>b.onclick=()=>{
  document.querySelector('[name=Product]').value=b.dataset.quote;
  document.getElementById('quote').scrollIntoView()});
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{
  e.preventDefault();
  const text=f.dataset.title+'\n'+[...new FormData(f)].filter(([,v])=>v.trim()).map(([k,v])=>`${k}: ${v.trim()}`).join('\n');
  const mail=e.submitter&&e.submitter.value==='mail';
  if(mail)location.href=`mailto:${MAIL}?subject=${encodeURIComponent(f.dataset.title)}&body=${encodeURIComponent(text)}`;
  else window.open(waURL(text),'_blank','noopener');
  f.querySelector('.status').textContent=`Your message is ready. Press Send in ${mail?'your email app':'WhatsApp'} to deliver it. If nothing opened, write to ${MAIL} or +91 78210 47943.`});
document.querySelectorAll('form').forEach(f=>f.addEventListener('invalid',()=>f.querySelector('.status').textContent='Please fill the highlighted fields correctly.',true));

const items=[...document.querySelectorAll('.stages li')];
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  gsap.registerPlugin(ScrollTrigger);
  const j=document.querySelector('.journey'),road=document.querySelector('.road'),truck=document.getElementById('truck');
  j.classList.add('anim');
  const show=p=>{const n=Math.min(3,Math.floor(p*4));items.forEach((li,i)=>li.classList.toggle('on',i===n))};show(0);
  gsap.to(truck,{x:()=>road.clientWidth-truck.offsetWidth,ease:'none',scrollTrigger:{trigger:'.pin',start:'top 66px',end:'+=2200',pin:true,scrub:.6,invalidateOnRefresh:true,onUpdate:s=>show(s.progress)}});
  gsap.to('.bg',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  const vr=document.getElementById('vroad'),vt=document.getElementById('vtruck');
  gsap.to(vt,{y:()=>vr.clientHeight-vt.offsetHeight,ease:'none',scrollTrigger:{trigger:'#products',start:'top 70%',endTrigger:'footer',end:'bottom bottom',scrub:.6,invalidateOnRefresh:true,onToggle:s=>vr.classList.toggle('show',s.isActive)}});
}else items.forEach(li=>li.classList.add('on'));

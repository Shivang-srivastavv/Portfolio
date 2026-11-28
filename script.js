// word-by-word reveal
document.querySelectorAll('.split').forEach(el=>{
  el.innerHTML=el.textContent.trim().split(/\s+/).map((w,i)=>`<span class="w"><i style="transition-delay:${i*45}ms">${w}</i></span>`).join(' ');
  el.setAttribute('data-r','');
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('[data-r]').forEach(el=>io.observe(el));

// big text rows converge from opposite sides as they scroll into view
const rows=[...document.querySelectorAll('.big .row')];
function slide(){
  rows.forEach((r,i)=>{
    const p=Math.max(0,Math.min(1,1.7-r.getBoundingClientRect().top/innerHeight));
    r.style.transform=`translateX(${(i%2?1:-1)*(1-p)*22}vw)`;
  });
}
if(rows.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
  addEventListener('scroll',slide,{passive:true});slide();
}

// custom cursor (small dot, grows a little on links)
const d=document.createElement('div');d.className='dot';document.body.append(d);
addEventListener('pointermove',e=>{
  const s=e.target.closest('a,button,.plan,.svc li')?2.2:1;
  d.style.transform=`translate(${e.clientX}px,${e.clientY}px) scale(${s})`;
});

// nav logo changes colour based on the section behind it
const nav=document.querySelector('nav');
function tone(){
  let el=document.elementFromPoint(innerWidth/2,26),bg='rgba(0,0,0,0)';
  while(el&&el!==document.documentElement){bg=getComputedStyle(el).backgroundColor;if(bg!=='rgba(0, 0, 0, 0)'&&bg!=='transparent')break;el=el.parentElement}
  const m=bg.match(/\d+/g)||[248,238,232];const [r,g,b]=m.map(Number);
  nav.dataset.t=(r>200&&g<120&&b<60)?'or':(r<60&&g<60&&b<60)?'dk':'cr';
}
addEventListener('scroll',tone,{passive:true});addEventListener('load',tone);tone();

// enquiry form: opens WhatsApp with the message ready, and also sends a copy to Netlify Forms
const WA='918707831987'; // <- apna number (91 ke saath)
const f=document.getElementById('enq');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const v=Object.fromEntries(new FormData(f));
  const text=`Hi Shivang, I want a website.\n\nName: ${v.name}\nMy number: ${v.phone}\nPackage: ${v.package}\nAbout my business: ${v.message||'-'}`;
  try{fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString(),keepalive:true}).catch(()=>{})}catch(_){}
  const w=open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`,'_blank');
  if(!w)location.href=`https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  f.reset();
});
